"""WebSocket API of the validations: the marks in the cards, the review card."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .validation import DATA_VALIDATION, LANGUAGES, SETTABLE

MAX_KEYS = 50


@callback
def async_setup_validation_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_set)
    websocket_api.async_register_command(hass, ws_summary)
    websocket_api.async_register_command(hass, ws_items)
    websocket_api.async_register_command(hass, ws_item)


def _user(hass: HomeAssistant, connection: websocket_api.ActiveConnection) -> dict:
    return {
        "can_validate": hass.data[DATA_VALIDATION].can_validate(connection.user),
        "user_name": connection.user.name,
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/validation/get",
        vol.Required("keys"): vol.All([str], vol.Length(max=MAX_KEYS)),
        vol.Required("languages"): [vol.In(LANGUAGES)],
    }
)
@websocket_api.async_response
async def ws_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the state of contents: key -> language -> state.

    A content unknown or not available in a language is left out.
    """
    registry = hass.data[DATA_VALIDATION]
    states: dict[str, dict[str, Any]] = {}
    for key in msg["keys"]:
        found = {
            lang: state.as_dict()
            for lang in msg["languages"]
            if (state := await registry.async_get(key, lang))
        }
        if found:
            states[key] = found
    connection.send_result(msg["id"], {"states": states, **_user(hass, connection)})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/validation/set",
        vol.Required("key"): str,
        vol.Required("language"): vol.In(LANGUAGES),
        vol.Required("status"): vol.In(SETTABLE),
        vol.Optional("by"): vol.All(str, vol.Strip, vol.Length(max=100)),
        vol.Optional("note"): vol.All(str, vol.Strip, vol.Length(max=1000)),
    }
)
@websocket_api.async_response
async def ws_set(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Record a decision about one content, and return its new state."""
    registry = hass.data[DATA_VALIDATION]
    if not registry.can_validate(connection.user):
        connection.send_error(
            msg["id"], websocket_api.ERR_UNAUTHORIZED, "Not allowed to validate"
        )
        return
    name = connection.user.name or connection.user.id
    key, language = msg["key"], msg["language"]
    done = await registry.async_set(
        [key], language, msg["status"], msg.get("by") or name, msg.get("note"), name
    )
    if not done:
        connection.send_error(msg["id"], "unknown_item", "Unknown content")
        return
    state = await registry.async_get(key, language)
    connection.send_result(msg["id"], {"state": state.as_dict()})


@websocket_api.websocket_command({vol.Required("type"): "halaqa/validation/summary"})
@websocket_api.async_response
async def ws_summary(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the progress of the validations, for each set of contents."""
    registry = hass.data[DATA_VALIDATION]
    connection.send_result(
        msg["id"],
        {"corpora": await registry.async_summary(), **_user(hass, connection)},
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/validation/items",
        vol.Required("corpus"): str,
        vol.Required("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_items(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """List the contents of a set with their state (``tafsir:jalalayn:112``...)."""
    registry = hass.data[DATA_VALIDATION]
    language = msg["language"]
    try:
        keys = await registry.async_expand(msg["corpus"], language)
    except ValueError:
        connection.send_error(msg["id"], "unknown_item", "Unknown set of contents")
        return
    items = []
    for key in keys:
        if content := await registry.async_content(key, language):
            state = registry.state(content)
            items.append({"key": key, "title": content.title, "status": state.status})
    connection.send_result(msg["id"], {"items": items})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/validation/item",
        vol.Required("key"): str,
        vol.Required("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_item(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the text of a content, to check it."""
    registry = hass.data[DATA_VALIDATION]
    content = await registry.async_content(msg["key"], msg["language"])
    if content is None:
        connection.send_error(msg["id"], "unknown_item", "Unknown content")
        return
    connection.send_result(msg["id"], await registry.async_details(content))
