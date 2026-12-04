"""Recordings of the recitation: HTTP views and WebSocket API of the card."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.auth.models import User
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback

from .const import (
    CONF_RECORDING_RETENTION,
    CONF_USER_ID,
    DEFAULT_RECORDING_RETENTION,
    DOMAIN,
)
from .hifz_coordinator import HifzCoordinator
from .recording import (
    DATA_RECORDINGS,
    RecordingFileView,
    RecordingStore,
    RecordingUploadView,
    public_meta,
)


def _coordinator(hass: HomeAssistant) -> HifzCoordinator | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data.hifz
    return None


def recordings(hass: HomeAssistant) -> RecordingStore:
    """Return the recording store."""
    return hass.data[DATA_RECORDINGS]


@callback
def resolve_owner(
    hass: HomeAssistant, user: User, subentry_id: str | None
) -> str | None:
    """Return the user id whose recordings are used, or None if not allowed.

    The learner of a hifz device (``subentry_id``, as the card's « learner »
    option), else the connected user's own hifz. Only the learner and the
    administrators may record, list, play or delete a learner's recordings.
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        return None
    subs = coordinator.module_subentries()
    if subentry_id:
        sub = subs.get(subentry_id)
    else:
        sub = coordinator.subentry_for_user(user.id)
    if sub is None:
        return None
    owner = sub.data[CONF_USER_ID]
    if owner != user.id and not user.is_admin:
        return None
    return owner


def retention_by_user(hass: HomeAssistant) -> dict[str, int]:
    """Retention in days of each hifz learner (0: keep everything)."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        return {}
    return {
        sub.data[CONF_USER_ID]: int(
            sub.data.get(CONF_RECORDING_RETENTION, DEFAULT_RECORDING_RETENTION)
        )
        for sub in coordinator.module_subentries().values()
    }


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
    }
)
@websocket_api.async_response
async def ws_recordings_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Recordings of a learner, most recent first (of one passage if ``key``)."""
    owner = resolve_owner(hass, connection.user, msg.get("subentry_id"))
    if owner is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    items: list[dict[str, Any]] = await recordings(hass).async_list(owner, msg.get("key"))
    connection.send_result(
        msg["id"],
        {
            "recordings": [public_meta(m) for m in items],
            "retention": retention_by_user(hass).get(owner, DEFAULT_RECORDING_RETENTION),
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
    """Delete one recording of a learner."""
    owner = resolve_owner(hass, connection.user, msg.get("subentry_id"))
    if owner is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    if not await recordings(hass).async_delete(owner, msg["recording_id"]):
        connection.send_error(msg["id"], "not_found", "Unknown recording")
        return
    connection.send_result(msg["id"], {"deleted": msg["recording_id"]})
