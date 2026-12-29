"""Coordinator of the anbiya and sira modules (one each): every reader's status for today."""

from __future__ import annotations

import logging
from dataclasses import dataclass

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .anbiya import DEFAULT_DAYS_PER_EPISODE, AnbiyaStatus, compute_status, mark
from .anbiya_library import DEFAULT_LANGUAGE, AnbiyaLibrary, Stories
from .const import (
    CONF_DAYS_PER_EPISODE,
    CONF_LANGUAGE,
    CONF_USER_ID,
    DOMAIN,
    MODULE_ANBIYA,
    SUBENTRY_LEARNER,
    learner_name,
    subentry_module,
)
from .store import HalaqaStore

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class AnbiyaLearner:
    """Computed state of one reader."""

    module: str
    subentry_id: str
    user_id: str
    name: str
    language: str
    days_per_episode: int
    stories: Stories | None
    status: AnbiyaStatus | None


class AnbiyaCoordinator(DataUpdateCoordinator[dict[str, AnbiyaLearner]]):
    """All readers of the entry. Recomputed after a change and at midnight."""

    config_entry: ConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: HalaqaStore,
        library: AnbiyaLibrary,
        module: str = MODULE_ANBIYA,
    ) -> None:
        """Initialize for one module and its book."""
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN}_{module}",
            update_interval=None,
        )
        self.store = store
        self.library = library
        self.module = module

    def module_subentries(self) -> dict[str, ConfigSubentry]:
        """Return the subentries of this module, by id."""
        return {
            sub_id: sub
            for sub_id, sub in self.config_entry.subentries.items()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == self.module
        }

    async def _async_update_data(self) -> dict[str, AnbiyaLearner]:
        """Compute every reader's status."""
        subentries = self.module_subentries()
        if not subentries:
            return {}  # the stories are not even read
        today = dt_util.now().date()
        stories = await self.library.async_get()
        learners = {}
        for sub_id, sub in subentries.items():
            user_id = sub.data[CONF_USER_ID]
            days = int(sub.data.get(CONF_DAYS_PER_EPISODE, DEFAULT_DAYS_PER_EPISODE))
            learners[sub_id] = AnbiyaLearner(
                module=self.module,
                subentry_id=sub_id,
                user_id=user_id,
                name=learner_name(self.module, sub.title),
                language=sub.data.get(CONF_LANGUAGE, DEFAULT_LANGUAGE),
                days_per_episode=days,
                stories=stories,
                status=(
                    compute_status(stories, self.store.learner(user_id), days, today)
                    if stories
                    else None
                ),
            )
        return learners

    async def async_mark(
        self, subentry_id: str, key: str | None = None, read: bool = True
    ) -> bool:
        """Mark an episode as read or not; by default the next one to read."""
        learner = (self.data or {}).get(subentry_id)
        if learner is None or learner.stories is None or learner.status is None:
            raise ValueError("The stories are not available")
        key = key or learner.status.next_episode
        if key is None:
            return False
        changed = mark(
            learner.stories,
            self.store.learner(learner.user_id),
            key,
            dt_util.now().date(),
            read,
        )
        if changed:
            self.store.async_schedule_save()
            await self.async_refresh()
        return changed
