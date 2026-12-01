"""Persistent storage of Halaqa progress, per Home Assistant user."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import STORAGE_KEY, STORAGE_MINOR_VERSION, STORAGE_VERSION
from .models import LearnerData

SAVE_DELAY = 5


class _HalaqaStore(Store[dict[str, Any]]):
    """Store with a migration hook for future schema changes."""

    async def _async_migrate_func(
        self,
        old_major_version: int,
        old_minor_version: int,
        old_data: dict[str, Any],
    ) -> dict[str, Any]:
        """Migrate stored data. Version 1.1 is the first one."""
        return old_data


class HalaqaStore:
    """Load and save learner data, keyed by Home Assistant user id."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize."""
        self._store = _HalaqaStore(
            hass,
            STORAGE_VERSION,
            STORAGE_KEY,
            minor_version=STORAGE_MINOR_VERSION,
            private=True,
            atomic_writes=True,
        )
        self._learners: dict[str, LearnerData] = {}

    async def async_load(self) -> None:
        """Load data from disk."""
        data = await self._store.async_load() or {}
        self._learners = {
            user_id: LearnerData.from_dict(raw)
            for user_id, raw in data.get("learners", {}).items()
        }

    def learner(self, user_id: str) -> LearnerData:
        """Return (and create if needed) the data of a user."""
        return self._learners.setdefault(user_id, LearnerData())

    def has_learner(self, user_id: str) -> bool:
        """Return True if data exists for this user."""
        return user_id in self._learners

    def async_schedule_save(self) -> None:
        """Save soon, batching consecutive changes."""
        self._store.async_delay_save(self._data_to_save, SAVE_DELAY)

    async def async_save(self) -> None:
        """Save now."""
        await self._store.async_save(self._data_to_save())

    def _data_to_save(self) -> dict[str, Any]:
        return {
            "learners": {
                user_id: learner.as_dict()
                for user_id, learner in self._learners.items()
            }
        }
