"""WebSocket API of the Halaqa Anbiya and Halaqa Sira cards.

The commands are the same: ``module`` says which book is read.
"""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er

from .anbiya import episode_id_of
from .anbiya_coordinator import AnbiyaCoordinator, AnbiyaLearner
from .anbiya_library import DEFAULT_LANGUAGE, LANGUAGES, Stories
from .const import DOMAIN, MODULE_ANBIYA, STORY_MODULES

_MODULE = {vol.Optional("module", default=MODULE_ANBIYA): vol.In(STORY_MODULES)}


@callback
def async_setup_anbiya_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_anbiya_status)
    websocket_api.async_register_command(hass, ws_anbiya_episode)
    websocket_api.async_register_command(hass, ws_anbiya_mark)


def _coordinator(hass: HomeAssistant, module: str) -> AnbiyaCoordinator | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return getattr(entry.runtime_data, module)
    return None


def _find(
    coordinator: AnbiyaCoordinator, subentry_id: str | None, user_id: str
) -> AnbiyaLearner | None:
    data = coordinator.data or {}
    if subentry_id:
        return data.get(subentry_id)
    return next((item for item in data.values() if item.user_id == user_id), None)


def _contents(stories: Stories, language: str) -> list[dict[str, Any]]:
    """Return the prophets and their episodes, in a language."""
    return [
        {
            "id": prophet.id,
            "title": prophet.title_in(language),
            "title_ar": prophet.title.get("ar"),
            "episodes": [
                {"id": eid, "title": stories.episodes[eid].title_in(language)}
                for eid in prophet.episodes
            ],
        }
        for prophet in stories.prophets
    ]


def _learner_payload(hass: HomeAssistant, learner: AnbiyaLearner) -> dict[str, Any]:
    status = learner.status
    base = {
        "subentry_id": learner.subentry_id,
        "name": learner.name,
        "language": learner.language,
        "read_entity_id": er.async_get(hass).async_get_entity_id(
            "sensor", DOMAIN, f"{learner.subentry_id}_{learner.module}_read"
        ),
        "available": status is not None,
    }
    if status is None:
        return base
    return base | {
        "new": status.new,
        "next": status.next_episode,
        "next_date": status.next_date.isoformat() if status.next_date else None,
        "read": status.read,
        "total": status.total,
        "progress": status.progress,
        "finished": status.finished,
        "done_today": status.done_today,
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/anbiya/status",
        **_MODULE,
        vol.Optional("subentry_id"): str,
        vol.Optional("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_anbiya_status(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the readers, the state of the one asked for, and the contents.

    Without ``subentry_id``, the reader of the connected user.
    """
    coordinator = _coordinator(hass, msg["module"])
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    language = msg.get("language") or (learner.language if learner else DEFAULT_LANGUAGE)
    connection.send_result(
        msg["id"],
        {
            "learners": [
                {"subentry_id": item.subentry_id, "name": item.name}
                for item in (coordinator.data or {}).values()
            ],
            "learner": _learner_payload(hass, learner) if learner else None,
            "prophets": (
                _contents(learner.stories, language)
                if learner and learner.stories
                else []
            ),
            "language": language,
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/anbiya/episode",
        **_MODULE,
        vol.Required("episode"): str,
        vol.Optional("subentry_id"): str,
        vol.Optional("language"): vol.In(LANGUAGES),
    }
)
@websocket_api.async_response
async def ws_anbiya_episode(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the whole text of an episode: Arabic, translation, sources."""
    coordinator = _coordinator(hass, msg["module"])
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    if learner is None or learner.stories is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    episode = learner.stories.episodes.get(episode_id_of(msg["episode"]))
    if episode is None:
        connection.send_error(msg["id"], "unknown_item", "Unknown episode")
        return
    language = msg.get("language") or learner.language
    if not episode.has_language(language):
        language = "ar"
    prophet = learner.stories.prophet(episode.prophet)
    provenance = prophet.provenance if prophet else {}
    connection.send_result(
        msg["id"],
        {
            "key": learner.stories.key(episode.id),
            "language": language,
            "episode": episode.as_dict(language),
            "prophet": prophet.title_in(language) if prophet else None,
            "provenance": {
                "text_ar": provenance.get("text_ar") or {},
                "translations": provenance.get("translations") or {},
            },
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/anbiya/mark",
        **_MODULE,
        vol.Required("episode"): str,
        vol.Optional("read", default=True): bool,
        vol.Optional("subentry_id"): str,
    }
)
@websocket_api.async_response
async def ws_anbiya_mark(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Mark an episode as read, or as not read."""
    coordinator = _coordinator(hass, msg["module"])
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learner = _find(coordinator, msg.get("subentry_id"), connection.user.id)
    if learner is None or learner.stories is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return
    if episode_id_of(msg["episode"]) not in learner.stories.episodes:
        connection.send_error(msg["id"], "unknown_item", "Unknown episode")
        return
    await coordinator.async_mark(learner.subentry_id, msg["episode"], msg["read"])
    connection.send_result(
        msg["id"],
        {"learner": _learner_payload(hass, coordinator.data[learner.subentry_id])},
    )
