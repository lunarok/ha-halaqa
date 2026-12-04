"""WebSocket API of the Halaqa Hifz card."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .audio import MODES, RECITERS
from homeassistant.util import dt as dt_util

from .const import (
    CONF_RECORDING_RETENTION,
    CONF_USTADH_PHONE,
    DEFAULT_RECORDING_RETENTION,
    DOMAIN,
)
from .hifz import Passage
from .hifz_coordinator import HifzCoordinator, HifzLearner
from .review import GRADES
from .tajweed import BUILTIN_THEMES, get_theme
from .recording import DATA_RECORDINGS
from .translation import KEY_PATTERN
from .websocket import _verse_payload, async_translation_payload


@callback
def async_setup_hifz_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_hifz_status)
    websocket_api.async_register_command(hass, ws_hifz_passage)
    websocket_api.async_register_command(hass, ws_hifz_review)
    websocket_api.async_register_command(hass, ws_hifz_playlist)


def _coordinator(hass: HomeAssistant) -> HifzCoordinator | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data.hifz
    return None


def _find(
    coordinator: HifzCoordinator, subentry_id: str | None, user_id: str
) -> HifzLearner | None:
    data = coordinator.data or {}
    if subentry_id:
        return data.get(subentry_id)
    for learner in data.values():
        if learner.user_id == user_id:
            return learner
    return None


def _passage(passage: Passage) -> dict[str, Any]:
    return {
        "key": passage.key,
        "surah": passage.surah,
        "from_ayah": passage.start,
        "to_ayah": passage.end,
        "verses": passage.verse_count,
    }


def _learner_payload(hass: HomeAssistant, learner: HifzLearner) -> dict[str, Any]:
    status = learner.status
    sub_id = learner.subentry_id
    device = dr.async_get(hass).async_get_device(identifiers={(DOMAIN, sub_id)})
    return {
        "subentry_id": sub_id,
        "name": learner.name,
        "user_id": learner.user_id,
        "device_id": device.id if device else None,
        "due_entity_id": er.async_get(hass).async_get_entity_id(
            "sensor", DOMAIN, f"{sub_id}_hifz_reviews_due"
        ),
        "tajweed_theme": learner.tajweed_theme,
        "media_player": learner.media_player,
        "ustadh_phone": learner.ustadh_phone,
        "recording_retention": learner.recording_retention,
        "new": [_passage(p) for p in status.new_passages],
        "learned_today": status.learned_today,
        "new_per_day": status.new_per_day,
        "due": [
            {**_passage(d.passage), "stage": d.stage, "overdue_days": d.overdue_days}
            for d in status.due
        ],
        "reviewed_today": status.reviewed_today,
        "memorized_surahs": status.memorized_surahs,
        "memorized_verses": status.memorized_verses,
        "total_verses": status.total_verses,
        "progress": status.progress,
        "next_review": status.next_review.isoformat() if status.next_review else None,
        "stages": status.stages,
        "plan_finished": status.plan_finished,
        "done_today": status.done_today,
    }


@websocket_api.websocket_command(
    {vol.Required("type"): "halaqa/hifz/status", vol.Optional("subentry_id"): str}
)
@websocket_api.async_response
async def ws_hifz_status(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the hifz learners, and today's work of the one asked for.

    Without ``subentry_id``, the learner of the connected user.
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    chapters = await coordinator.source.async_get_chapters()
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
            "surahs": {
                c.number: {"name": c.name, "name_ar": c.name_ar, "ayahs": c.ayahs}
                for c in chapters
            },
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hifz/passage",
        vol.Required("key"): str,
        vol.Optional("theme"): vol.In(list(BUILTIN_THEMES)),
        vol.Optional("translation"): vol.All(str, vol.Match(KEY_PATTERN)),
    }
)
@websocket_api.async_response
async def ws_hifz_passage(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the verses of a passage with their tajweed runs.

    With ``translation`` (a QuranEnc key), also its text for these verses,
    or its download state while it is being downloaded.
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    mushaf = await coordinator.async_mushaf()
    passage = mushaf.parse_key(msg["key"])
    if passage is None:
        connection.send_error(msg["id"], "unknown_item", "Unknown passage")
        return
    wanted = set(passage.verses())
    pages = sorted(
        {ref.page for ref in mushaf.verses if (ref.surah, ref.ayah) in wanted}
    )
    verses = [
        verse
        for page in pages
        for verse in await coordinator.source.async_get_page(page)
        if (verse.surah, verse.ayah) in wanted
    ]
    learner = _find(coordinator, None, connection.user.id)
    theme = get_theme(msg.get("theme") or (learner.tajweed_theme if learner else None))
    connection.send_result(
        msg["id"],
        {
            "passage": _passage(passage),
            "pages": pages,
            "verses": [_verse_payload(v) for v in verses],
            "translation": (
                await async_translation_payload(hass, msg["translation"], verses)
                if msg.get("translation")
                else None
            ),
            "theme": theme.as_dict(),
            "attribution": coordinator.source.attribution,
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hifz/review",
        vol.Required("key"): str,
        vol.Required("grade"): vol.In(GRADES),
        vol.Optional("subentry_id"): str,
    }
)
@websocket_api.async_response
async def ws_hifz_review(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Grade a passage for a learner (by default the connected user)."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    if learner is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    try:
        await coordinator.async_review(learner.subentry_id, msg["grade"], msg["key"])
    except (ValueError, HomeAssistantError) as err:
        connection.send_error(msg["id"], "unknown_item", str(err))
        return
    # A recording of this passage made today is linked to this review.
    store = hass.data.get(DATA_RECORDINGS)
    if store is not None:
        await store.async_set_grade(
            learner.user_id, msg["key"], msg["grade"], dt_util.now().date().isoformat()
        )
    connection.send_result(
        msg["id"], {"learner": _learner_payload(hass, coordinator.data[learner.subentry_id])}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/hifz/playlist",
        vol.Required("key"): str,
        vol.Optional("subentry_id"): str,
        vol.Optional("reciter"): vol.In(list(RECITERS)),
        vol.Optional("repeat"): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
        vol.Optional("mode"): vol.In(MODES),
    }
)
@websocket_api.async_response
async def ws_hifz_playlist(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the verse URLs of a passage, to play it in the browser.

    Same order, reciter and repetitions as the looped playing on a speaker
    (by default the learner's settings). The browser fetches the files from
    EveryAyah itself.
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    try:
        key, urls = await coordinator.async_playlist(
            learner.subentry_id if learner else None,
            msg["key"],
            msg.get("reciter"),
            msg.get("repeat"),
            msg.get("mode"),
        )
    except ValueError as err:
        connection.send_error(msg["id"], str(err), "Cannot play this passage")
        return
    connection.send_result(msg["id"], {"key": key, "urls": urls})
