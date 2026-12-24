"""WebSocket API of the Halaqa Fiqh card."""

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
from .fiqh import unit_id_of, unit_key
from .fiqh_coordinator import FiqhCoordinator, FiqhLearner
from .fiqh_library import DEFAULT_LANGUAGE, LANGUAGES, FiqhBook, localized
from .recording import DATA_RECORDINGS
from .review import GRADES
from .validation import async_get_validation


@callback
def async_setup_fiqh_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_fiqh_status)
    websocket_api.async_register_command(hass, ws_fiqh_unit)
    websocket_api.async_register_command(hass, ws_fiqh_review)


def _coordinator(hass: HomeAssistant) -> FiqhCoordinator | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data.fiqh
    return None


def _find(
    coordinator: FiqhCoordinator, subentry_id: str | None, user_id: str
) -> FiqhLearner | None:
    data = coordinator.data or {}
    if subentry_id:
        return data.get(subentry_id)
    for learner in data.values():
        if learner.user_id == user_id:
            return learner
    return None


def _book_payload(book: FiqhBook, language: str) -> dict[str, Any]:
    """Return the book's table of contents, in a language."""
    return {
        "id": book.id,
        "title": book.title_in(language),
        "title_ar": book.title.get("ar"),
        "author": localized(book.author, language),
        "custom": book.custom,
        "kitabs": [
            {
                "id": kitab.id,
                "title": localized(kitab.title, language) or kitab.id,
                "units": [
                    {"id": uid, "title": book.units[uid].title_in(language)}
                    for uid in kitab.units
                ],
            }
            for kitab in book.kitabs
        ],
    }


def _learner_payload(hass: HomeAssistant, learner: FiqhLearner) -> dict[str, Any]:
    status = learner.status
    sub_id = learner.subentry_id
    device = dr.async_get(hass).async_get_device(identifiers={(DOMAIN, sub_id)})
    base = {
        "subentry_id": sub_id,
        "name": learner.name,
        "user_id": learner.user_id,
        "device_id": device.id if device else None,
        "due_entity_id": er.async_get(hass).async_get_entity_id(
            "sensor", DOMAIN, f"{sub_id}_fiqh_reviews_due"
        ),
        "language": learner.language,
        "book": learner.plan.book,
        "book_available": status is not None,
    }
    if status is None:
        return base
    return base | {
        "new": [{"unit": uid, "key": unit_key(uid)} for uid in status.new],
        "learned_today": status.learned_today,
        "next_new": status.next_new.isoformat() if status.next_new else None,
        "due": [
            {
                "unit": d.unit_id,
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
        vol.Required("type"): "halaqa/fiqh/status",
        vol.Optional("subentry_id"): str,
        vol.Optional("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_fiqh_status(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the fiqh learners, today's work of the one asked for, and the book.

    Without ``subentry_id``, the learner of the connected user. Titles are in
    ``language`` (by default the learner's).
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    language = msg.get("language") or (learner.language if learner else DEFAULT_LANGUAGE)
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
            "book": (
                _book_payload(learner.book, language)
                if learner and learner.book
                else None
            ),
            "language": language,
            "languages": list(LANGUAGES),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/fiqh/unit",
        vol.Required("unit"): str,
        vol.Optional("subentry_id"): str,
        vol.Optional("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_fiqh_unit(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return a unit of the learner's book: Arabic, translation, notes, sources."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    if learner is None or learner.book is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    book = learner.book
    uid = unit_id_of(msg["unit"])
    unit = book.units.get(uid)
    if unit is None:
        connection.send_error(msg["id"], "unknown_item", "Unknown unit")
        return
    language = msg.get("language") or learner.language
    kitab = book.kitab(unit.kitab)
    provenance = kitab.provenance if kitab else {}
    payload = unit.as_dict(language)
    # The states recorded since, and for the current text
    if state := await async_get_validation(hass, unit_key(uid), "ar"):
        payload["validation_ar"] = state.status
    if language != "ar" and (
        state := await async_get_validation(hass, unit_key(uid), language)
    ):
        payload["validation"] = state.status
    connection.send_result(
        msg["id"],
        {
            "key": unit_key(uid),
            "language": language,
            "unit": payload,
            "kitab": {
                "id": unit.kitab,
                "title": localized(kitab.title, language) if kitab else None,
            },
            "book": {"id": book.id, "title": book.title_in(language)},
            "provenance": {
                "text_ar": provenance.get("text_ar") or {},
                "translations": provenance.get("translations") or {},
            },
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/fiqh/review",
        vol.Required("key"): str,
        vol.Required("grade"): vol.In(GRADES),
        vol.Optional("subentry_id"): str,
    }
)
@websocket_api.async_response
async def ws_fiqh_review(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Grade a unit for a learner (by default the connected user)."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    if learner is None or learner.book is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    if unit_id_of(msg["key"]) not in learner.book.units:
        connection.send_error(msg["id"], "unknown_item", "Unknown unit")
        return
    await coordinator.async_review(learner.subentry_id, msg["grade"], msg["key"])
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
