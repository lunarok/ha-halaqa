"""Coordinator of the hadith module: every hadith learner's status for today."""

from __future__ import annotations

import logging
from dataclasses import dataclass

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .const import (
    CONF_DAYS_PER_HADITH,
    CONF_KNOWN_HADITHS,
    CONF_LANGUAGE,
    CONF_MAX_INTERVAL,
    CONF_USER_ID,
    DOMAIN,
    MODULE_HADITH,
    SUBENTRY_LEARNER,
    learner_name,
    subentry_module,
)
from .hadith import (
    DEFAULT_DAYS_PER_HADITH,
    DEFAULT_MAX_INTERVAL,
    HadithPlan,
    HadithStatus,
    add_known,
    compute_status,
    default_key,
    hadith_key,
    parse_key,
    remove,
    review,
)
from .hadith_library import DEFAULT_LANGUAGE, HadithLibrary
from .models import Grade
from .store import HalaqaStore

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class HadithLearner:
    """Computed hadith state of one learner."""

    subentry_id: str
    user_id: str
    name: str
    language: str
    plan: HadithPlan
    status: HadithStatus


def plan_from_subentry(subentry: ConfigSubentry) -> HadithPlan:
    """Build the hadith plan from a subentry."""
    data = subentry.data
    return HadithPlan(
        days_per_hadith=int(data.get(CONF_DAYS_PER_HADITH, DEFAULT_DAYS_PER_HADITH)),
        max_interval=int(data.get(CONF_MAX_INTERVAL, DEFAULT_MAX_INTERVAL)),
    )


class HadithCoordinator(DataUpdateCoordinator[dict[str, HadithLearner]]):
    """All hadith learners of the entry. Recomputed after a change and at midnight."""

    config_entry: ConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: HalaqaStore,
        library: HadithLibrary,
    ) -> None:
        """Initialize."""
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN}_{MODULE_HADITH}",
            update_interval=None,
        )
        self.store = store
        self.library = library

    def module_subentries(self) -> dict[str, ConfigSubentry]:
        """Return the hadith subentries, by id."""
        return {
            sub_id: sub
            for sub_id, sub in self.config_entry.subentries.items()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == MODULE_HADITH
        }

    def subentry_for_user(self, user_id: str) -> ConfigSubentry | None:
        """Return the hadith subentry of a Home Assistant user."""
        for sub in self.module_subentries().values():
            if sub.data[CONF_USER_ID] == user_id:
                return sub
        return None

    def languages(self) -> set[str]:
        """Return the languages the learners read the hadiths in."""
        return {
            sub.data.get(CONF_LANGUAGE, DEFAULT_LANGUAGE)
            for sub in self.module_subentries().values()
        }

    def async_download_texts(self) -> None:
        """Download the hadiths in every language in use (in the background)."""
        for language in self.languages():
            self.library.async_ensure(language)

    def import_known_hadiths(self) -> None:
        """Add the hadiths declared as known when a subentry was set up.

        The list is then removed from the subentry, so that a hadith removed
        later by the learner does not come back at the next restart. Called
        before the update listener is registered: this does not reload.
        """
        today = dt_util.now().date()
        changed = False
        for sub in self.module_subentries().values():
            known = sub.data.get(CONF_KNOWN_HADITHS)
            if not known:
                continue
            add_known(
                plan_from_subentry(sub),
                self.store.learner(sub.data[CONF_USER_ID]),
                (int(n) for n in known),
                today,
            )
            data = {k: v for k, v in sub.data.items() if k != CONF_KNOWN_HADITHS}
            self.hass.config_entries.async_update_subentry(
                self.config_entry, sub, data=data
            )
            changed = True
        if changed:
            self.store.async_schedule_save()

    async def _async_update_data(self) -> dict[str, HadithLearner]:
        """Compute every hadith learner's status."""
        today = dt_util.now().date()
        return {
            sub_id: HadithLearner(
                subentry_id=sub_id,
                user_id=sub.data[CONF_USER_ID],
                name=learner_name(MODULE_HADITH, sub.title),
                language=sub.data.get(CONF_LANGUAGE, DEFAULT_LANGUAGE),
                plan=(plan := plan_from_subentry(sub)),
                status=compute_status(
                    plan, self.store.learner(sub.data[CONF_USER_ID]), today
                ),
            )
            for sub_id, sub in self.module_subentries().items()
        }

    async def async_review(
        self, subentry_id: str, grade: Grade, key: str | None = None
    ) -> str | None:
        """Grade a hadith (by default the next one due). Return its key."""
        sub = self.module_subentries()[subentry_id]
        if key is None:
            learner = (self.data or {}).get(subentry_id)
            key = default_key(learner.status) if learner else None
            if key is None:
                return None
        review(
            plan_from_subentry(sub),
            self.store.learner(sub.data[CONF_USER_ID]),
            key,
            grade,
            dt_util.now().date(),
        )
        self.store.async_schedule_save()
        await self.async_refresh()
        return hadith_key(parse_key(key) or 0)

    async def async_mark_known(self, subentry_id: str, numbers: list[int]) -> int:
        """Mark hadiths as already learned. Return the number added."""
        sub = self.module_subentries()[subentry_id]
        added = add_known(
            plan_from_subentry(sub),
            self.store.learner(sub.data[CONF_USER_ID]),
            numbers,
            dt_util.now().date(),
        )
        if added:
            self.store.async_schedule_save()
            await self.async_refresh()
        return added

    async def async_remove(self, subentry_id: str, key: str) -> bool:
        """Remove a hadith from the reviews."""
        sub = self.module_subentries()[subentry_id]
        removed = remove(self.store.learner(sub.data[CONF_USER_ID]), key)
        if removed:
            self.store.async_schedule_save()
            await self.async_refresh()
        return removed
