"""Recordings made in the cards: HTTP views and WebSocket API."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.auth.models import User
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState, ConfigSubentry
from homeassistant.core import HomeAssistant, callback

from .const import (
    CONF_RECORDING_RETENTION,
    CONF_USER_ID,
    CONF_USTADH_PHONE,
    DEFAULT_RECORDING_RETENTION,
    DOMAIN,
    SUBENTRY_LEARNER,
)
from .recording import (
    DATA_RECORDINGS,
    MODULES,
    RecordingFileView,
    RecordingStore,
    RecordingUploadView,
    public_meta,
)


def _subentries(hass: HomeAssistant) -> dict[str, ConfigSubentry] | None:
    """Every device (learner subentry) of every module, None when not loaded."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return {
                sub_id: sub
                for sub_id, sub in entry.subentries.items()
                if sub.subentry_type == SUBENTRY_LEARNER
            }
    return None


def recordings(hass: HomeAssistant) -> RecordingStore:
    """Return the recording store."""
    return hass.data[DATA_RECORDINGS]


@callback
def resolve_owner(
    hass: HomeAssistant, user: User, subentry_id: str | None
) -> str | None:
    """Return the user id whose recordings are used, or None if not allowed.

    The user of a device of any module (``subentry_id``, as the card's
    « learner » option): only that user and the administrators may record,
    list, play or delete them. Without a device, the connected user's own
    recordings, even with no module (a teacher recording a lesson).
    """
    subs = _subentries(hass)
    if subs is None:
        return None
    if not subentry_id:
        return user.id
    sub = subs.get(subentry_id)
    if sub is None:
        return None
    owner = sub.data[CONF_USER_ID]
    if owner != user.id and not user.is_admin:
        return None
    return owner


def retention_by_user(hass: HomeAssistant) -> dict[str, int]:
    """Retention in days of the users who chose one (0: keep everything).

    Recordings are kept by user, whatever the module: when a user's devices
    disagree, the longest retention wins.
    """
    result: dict[str, int] = {}
    for sub in (_subentries(hass) or {}).values():
        if CONF_RECORDING_RETENTION not in sub.data:
            continue
        user_id = sub.data[CONF_USER_ID]
        days = int(sub.data[CONF_RECORDING_RETENTION])
        current = result.get(user_id)
        if current is None or days == 0 or (current != 0 and days > current):
            result[user_id] = days
    return result


def share_phone(hass: HomeAssistant, owner: str, subentry_id: str | None) -> str | None:
    """WhatsApp number for the « Open WhatsApp » link: the device's, else the user's."""
    subs = _subentries(hass) or {}
    if subentry_id and (sub := subs.get(subentry_id)) and sub.data.get(CONF_USTADH_PHONE):
        return sub.data[CONF_USTADH_PHONE]
    return next(
        (
            sub.data[CONF_USTADH_PHONE]
            for sub in subs.values()
            if sub.data[CONF_USER_ID] == owner and sub.data.get(CONF_USTADH_PHONE)
        ),
        None,
    )


@callback
def async_setup_recordings(hass: HomeAssistant) -> None:
    """Create the store, register the views and the commands."""
    store = hass.data.setdefault(DATA_RECORDINGS, RecordingStore(hass))
    hass.http.register_view(RecordingUploadView(store, resolve_owner))
    hass.http.register_view(RecordingFileView(store))
    websocket_api.async_register_command(hass, ws_recordings_list)
    websocket_api.async_register_command(hass, ws_recordings_delete)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/recordings/list",
        vol.Optional("subentry_id"): str,
        vol.Optional("key"): str,
        vol.Optional("module"): vol.In(MODULES),
    }
)
@websocket_api.async_response
async def ws_recordings_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Recordings of a user, most recent first.

    Of one item if ``key``, of one card if ``module``.
    """
    owner = resolve_owner(hass, connection.user, msg.get("subentry_id"))
    if owner is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    items: list[dict[str, Any]] = await recordings(hass).async_list(
        owner, msg.get("key"), msg.get("module")
    )
    connection.send_result(
        msg["id"],
        {
            "recordings": [public_meta(m) for m in items],
            "retention": retention_by_user(hass).get(owner, DEFAULT_RECORDING_RETENTION),
            "phone": share_phone(hass, owner, msg.get("subentry_id")),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/recordings/delete",
        vol.Required("recording_id"): str,
        vol.Optional("subentry_id"): str,
    }
)
@websocket_api.async_response
async def ws_recordings_delete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Delete one recording of a user."""
    owner = resolve_owner(hass, connection.user, msg.get("subentry_id"))
    if owner is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    if not await recordings(hass).async_delete(owner, msg["recording_id"]):
        connection.send_error(msg["id"], "not_found", "Unknown recording")
        return
    connection.send_result(msg["id"], {"deleted": msg["recording_id"]})
