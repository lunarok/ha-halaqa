"""WebSocket API of the Halaqa Hadith card."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .hadith_coordinator import HadithCoordinator, HadithLearner
from .hadith_library import (
    COLLECTIONS,
    DEFAULT_COLLECTION,
    LANGUAGES,
    HadithLibrary,
    SOURCE,
    SOURCE_URL,
    STATE_MISSING,
    STATE_READY,
    download_language,
)
from .recording import DATA_RECORDINGS
from .review import GRADES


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


def _collection_payload(library: HadithLibrary, language: str) -> dict[str, Any]:
    index = library.index
    return {
        "id": index.collection,
        "title": index.title,
        "title_ar": index.title_ar,
        "name": index.name(language),
        "author": index.author_ar if language == "ar" else index.author,
        "count": len(index.numbers),
        "numbers": list(index.numbers),
        "refs": {str(n): ref for n, ref in index.refs.items()},
    }


def _learner_payload(hass: HomeAssistant, learner: HadithLearner) -> dict[str, Any]:
    status = learner.status
    plan = learner.plan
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
        "collection": learner.collection,
        "new": [{"number": n, "key": plan.key(n)} for n in status.new],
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
    library = coordinator.library(learner.collection if learner else DEFAULT_COLLECTION)
    texts = await library.async_get(language)
    if texts is None and library.status(language)["state"] == STATE_MISSING:
        library.async_ensure(language)
    # Short titles are bundled: shown even before the texts are downloaded
    titles = {
        number: library.index.short_title(number, language)
        for number in library.index.numbers
    }
    connection.send_result(
        msg["id"],
        {
            "learners": [
                {
                    "subentry_id": item.subentry_id,
                    "name": item.name,
                    "collection": item.collection,
                    "collection_name": coordinator.library(item.collection)
                    .index.name(language),
                    "is_current_user": item.user_id == connection.user.id,
                }
                for item in (coordinator.data or {}).values()
                if item.collection in coordinator.libraries
            ],
            "learner": _learner_payload(hass, learner) if learner else None,
            "collection": _collection_payload(library, language),
            "language": language,
            "titles": titles,
            "languages": list(LANGUAGES),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hadith/text",
        vol.Required("number"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("language"): vol.In(LANGUAGES),
        # The collection of the number (by default the learner's)
        vol.Optional("collection"): vol.In(COLLECTIONS),
        vol.Optional("subentry_id"): str,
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
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    language = msg.get("language") or (learner.language if learner else "fr")
    collection = msg.get("collection") or (
        learner.collection if learner else DEFAULT_COLLECTION
    )
    if collection not in coordinator.libraries:
        connection.send_error(msg["id"], "unknown_item", "Unknown collection")
        return
    library = coordinator.library(collection)
    number = msg["number"]
    if number not in library.index.ids:
        connection.send_error(msg["id"], "unknown_item", "Unknown hadith")
        return
    texts = await library.async_get(language)
    status = library.status(language)
    # After a failed download, the error is shown until the next attempt
    # (at the next start or at midnight), instead of retrying at each request.
    if texts is None and status["state"] == STATE_MISSING:
        library.async_ensure(language)
        status = library.status(language)
    connection.send_result(
        msg["id"],
        {
            "number": number,
            "collection": collection,
            "key": f"hadith:{collection}:{number}",
            "ref": library.index.refs.get(number),
            "language": language,
            "state": STATE_READY if texts else status["state"],
            "progress": status.get("progress"),
            "total": status.get("total"),
            "hadith": texts.hadiths.get(number) if texts else None,
            # "ar": only the Arabic fields are shown, from the English download
            "arabic_only": language == "ar",
            "downloaded_language": download_language(language),
            # Not translated yet in this language: the text is in this one
            "text_language": (texts.fallback.get(number) if texts else None)
            or download_language(language),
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
    if learner.plan.parse(msg["key"]) is None:
        connection.send_error(msg["id"], "unknown_item", "Unknown hadith")
        return
    await coordinator.async_review(learner.subentry_id, msg["grade"], str(msg["key"]))
    # A recording of this item made today is linked to this review.
    store = hass.data.get(DATA_RECORDINGS)
    if store is not None:
        await store.async_set_grade(
            learner.user_id, str(msg["key"]), msg["grade"], dt_util.now().date().isoformat()
        )
    connection.send_result(
        msg["id"],
        {"learner": _learner_payload(hass, coordinator.data[learner.subentry_id])},
    )
