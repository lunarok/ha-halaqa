"""WebSocket API of the Halaqa Hadith card."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .const import DOMAIN
from .hadith import HADITH_COUNT, hadith_key, parse_key
from .hadith_coordinator import HadithCoordinator, HadithLearner
from .hadith_library import (
    LANGUAGES,
    SOURCE,
    SOURCE_URL,
    STATE_MISSING,
    STATE_READY,
    download_language,
)
from .review import GRADES

TITLE_WORDS = 6


@callback
def async_setup_hadith_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_hadith_status)
    websocket_api.async_register_command(hass, ws_hadith_text)
    websocket_api.async_register_command(hass, ws_hadith_review)


def _coordinator(hass: HomeAssistant) -> HadithCoordinator | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data.hadith
    return None


def _find(
    coordinator: HadithCoordinator, subentry_id: str | None, user_id: str
) -> HadithLearner | None:
    data = coordinator.data or {}
    if subentry_id:
        return data.get(subentry_id)
    for learner in data.values():
        if learner.user_id == user_id:
            return learner
    return None


def _title(hadith: dict[str, Any], language: str) -> str | None:
    """Return the label of a hadith in a list.

    HadeethEnc gives a title in each translation; in Arabic, the first words
    of the hadith stand for it.
    """
    if language != "ar":
        return hadith.get("title")
    text = str(hadith.get("hadeeth_ar") or "")
    # Skip the chain (« عن عمر... قال: ») when the words of the hadith are quoted
    words = (text.split("«", 1)[1] if "«" in text else text).split()
    if not words:
        return None
    return " ".join(words[:TITLE_WORDS]) + (" …" if len(words) > TITLE_WORDS else "")


def _learner_payload(hass: HomeAssistant, learner: HadithLearner) -> dict[str, Any]:
    status = learner.status
    sub_id = learner.subentry_id
    device = dr.async_get(hass).async_get_device(identifiers={(DOMAIN, sub_id)})
    return {
        "subentry_id": sub_id,
        "name": learner.name,
        "user_id": learner.user_id,
        "device_id": device.id if device else None,
        "due_entity_id": er.async_get(hass).async_get_entity_id(
            "sensor", DOMAIN, f"{sub_id}_hadith_reviews_due"
        ),
        "language": learner.language,
        "new": [{"number": n, "key": hadith_key(n)} for n in status.new],
        "learned_today": status.learned_today,
        "next_new": status.next_new.isoformat() if status.next_new else None,
        "due": [
            {
                "number": d.number,
                "key": d.item.key,
                "stage": d.stage,
                "overdue_days": d.overdue_days,
            }
            for d in status.due
        ],
        "reviewed_today": status.reviewed_today,
        "learned": status.learned,
        "total": status.total,
        "progress": status.progress,
        "next_review": status.next_review.isoformat() if status.next_review else None,
        "stages": status.stages,
        "finished": status.finished,
        "done_today": status.done_today,
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hadith/status",
        vol.Optional("subentry_id"): str,
        vol.Optional("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_hadith_status(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the hadith learners, today's work of the one asked for, and titles.

    Without ``subentry_id``, the learner of the connected user. Titles are in
    ``language`` (by default the learner's), once downloaded.
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    language = msg.get("language") or (learner.language if learner else "fr")
    library = coordinator.library
    texts = await library.async_get(language)
    if texts is None and library.status(language)["state"] == STATE_MISSING:
        library.async_ensure(language)
    titles = {
        number: _title(texts.hadiths.get(number, {}), language) if texts else None
        for number in range(1, HADITH_COUNT + 1)
    }
    connection.send_result(
        msg["id"],
        {
            "learners": [
                {
                    "subentry_id": item.subentry_id,
                    "name": item.name,
                    "is_current_user": item.user_id == connection.user.id,
                }
                for item in (coordinator.data or {}).values()
            ],
            "learner": _learner_payload(hass, learner) if learner else None,
            "collection": {
                "id": library.index.collection,
                "title": library.index.title,
                "title_ar": library.index.title_ar,
                "count": HADITH_COUNT,
            },
            "language": language,
            "titles": titles,
            "languages": list(LANGUAGES),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hadith/text",
        vol.Required("number"): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=HADITH_COUNT)
        ),
        vol.Optional("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_hadith_text(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return a hadith in Arabic and in a language, as HadeethEnc wrote them.

    The first request for a language starts its download in the background:
    the answer then carries the download state, and the card asks again.
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, None, connection.user.id)
    language = msg.get("language") or (learner.language if learner else "fr")
    library = coordinator.library
    texts = await library.async_get(language)
    status = library.status(language)
    # After a failed download, the error is shown until the next attempt
    # (at the next start or at midnight), instead of retrying at each request.
    if texts is None and status["state"] == STATE_MISSING:
        library.async_ensure(language)
        status = library.status(language)
    number = msg["number"]
    connection.send_result(
        msg["id"],
        {
            "number": number,
            "key": hadith_key(number),
            "language": language,
            "state": STATE_READY if texts else status["state"],
            "progress": status.get("progress"),
            "total": status.get("total"),
            "hadith": texts.hadiths.get(number) if texts else None,
            # "ar": only the Arabic fields are shown, from the English download
            "arabic_only": language == "ar",
            "downloaded_language": download_language(language),
            "downloaded": texts.downloaded.isoformat() if texts else None,
            "source": SOURCE,
            "source_url": SOURCE_URL,
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hadith/review",
        vol.Required("key"): vol.Any(str, int),
        vol.Required("grade"): vol.In(GRADES),
        vol.Optional("subentry_id"): str,
    }
)
@websocket_api.async_response
async def ws_hadith_review(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Grade a hadith for a learner (by default the connected user)."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    if learner is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    if parse_key(msg["key"]) is None:
        connection.send_error(msg["id"], "unknown_item", "Unknown hadith")
        return
    await coordinator.async_review(learner.subentry_id, msg["grade"], str(msg["key"]))
    connection.send_result(
        msg["id"],
        {"learner": _learner_payload(hass, coordinator.data[learner.subentry_id])},
    )
