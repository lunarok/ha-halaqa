"""Coordinator of the fiqh module: every fiqh learner's status for today."""

from __future__ import annotations

import logging
from dataclasses import dataclass

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .const import (
    CONF_BOOK,
    CONF_DAYS_PER_UNIT,
    CONF_EXCLUDE_TAGS,
    CONF_KITABS,
    CONF_KNOWN_KITABS,
    CONF_LANGUAGE,
    CONF_MAX_INTERVAL,
    CONF_USER_ID,
    DOMAIN,
    MODULE_FIQH,
    SUBENTRY_LEARNER,
    learner_name,
    subentry_module,
)
from .fiqh import (
    DEFAULT_DAYS_PER_UNIT,
    DEFAULT_MAX_INTERVAL,
    FiqhPlan,
    FiqhStatus,
    add_known,
    compute_status,
    default_key,
    remove,
    review,
    unit_id_of,
    unit_key,
)
from .fiqh_library import DEFAULT_BOOK, DEFAULT_LANGUAGE, FiqhBook, FiqhLibrary
from .models import Grade
from .store import HalaqaStore

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class FiqhLearner:
    """Computed fiqh state of one learner."""

    subentry_id: str
    user_id: str
    name: str
    language: str
    plan: FiqhPlan
    book: FiqhBook | None
    status: FiqhStatus | None


def plan_from_subentry(subentry: ConfigSubentry) -> FiqhPlan:
    """Build the fiqh plan from a subentry."""
    data = subentry.data
    return FiqhPlan(
        book=data.get(CONF_BOOK, DEFAULT_BOOK),
        days_per_unit=int(data.get(CONF_DAYS_PER_UNIT, DEFAULT_DAYS_PER_UNIT)),
        max_interval=int(data.get(CONF_MAX_INTERVAL, DEFAULT_MAX_INTERVAL)),
        kitabs=tuple(data.get(CONF_KITABS) or ()),
        exclude_tags=tuple(data.get(CONF_EXCLUDE_TAGS) or ()),
    )


class FiqhCoordinator(DataUpdateCoordinator[dict[str, FiqhLearner]]):
    """All fiqh learners of the entry. Recomputed after a change and at midnight."""

    config_entry: ConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: HalaqaStore,
        library: FiqhLibrary,
    ) -> None:
        """Initialize."""
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN}_{MODULE_FIQH}",
            update_interval=None,
        )
        self.store = store
        self.library = library

    def module_subentries(self) -> dict[str, ConfigSubentry]:
        """Return the fiqh subentries, by id."""
        return {
            sub_id: sub
            for sub_id, sub in self.config_entry.subentries.items()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == MODULE_FIQH
        }

    def subentry_for_user(self, user_id: str) -> ConfigSubentry | None:
        """Return the fiqh subentry of a Home Assistant user."""
        for sub in self.module_subentries().values():
            if sub.data[CONF_USER_ID] == user_id:
                return sub
        return None

    async def async_import_known_kitabs(self) -> None:
        """Add the kitabs declared as known when a subentry was set up.

        The list is then removed from the subentry, so that a unit removed
        later by the learner does not come back at the next restart. Called
        before the update listener is registered: this does not reload.
        """
        today = dt_util.now().date()
        changed = False
        for sub in self.module_subentries().values():
            known = sub.data.get(CONF_KNOWN_KITABS)
            if not known:
                continue
            plan = plan_from_subentry(sub)
            if book := await self.library.async_get(plan.book):
                add_known(
                    plan, book, self.store.learner(sub.data[CONF_USER_ID]), known, today
                )
                changed = True
            data = {k: v for k, v in sub.data.items() if k != CONF_KNOWN_KITABS}
            self.hass.config_entries.async_update_subentry(
                self.config_entry, sub, data=data
            )
        if changed:
            self.store.async_schedule_save()

    async def _async_update_data(self) -> dict[str, FiqhLearner]:
        """Compute every fiqh learner's status."""
        today = dt_util.now().date()
        learners = {}
        for sub_id, sub in self.module_subentries().items():
            plan = plan_from_subentry(sub)
            book = await self.library.async_get(plan.book)
            learners[sub_id] = FiqhLearner(
                subentry_id=sub_id,
                user_id=sub.data[CONF_USER_ID],
                name=learner_name(MODULE_FIQH, sub.title),
                language=sub.data.get(CONF_LANGUAGE, DEFAULT_LANGUAGE),
                plan=plan,
                book=book,
                status=(
                    compute_status(
                        plan, book, self.store.learner(sub.data[CONF_USER_ID]), today
                    )
                    if book
                    else None
                ),
            )
        return learners

    def _learner(self, subentry_id: str) -> tuple[ConfigSubentry, FiqhPlan, FiqhBook]:
        sub = self.module_subentries()[subentry_id]
        plan = plan_from_subentry(sub)
        book = self.library.loaded(plan.book)
        if book is None:
            raise ValueError(f"Fiqh book not available: {plan.book}")
        return sub, plan, book

    async def async_review(
        self, subentry_id: str, grade: Grade, key: str | None = None
    ) -> str | None:
        """Grade a unit (by default the next one due). Return its key."""
        sub, plan, book = self._learner(subentry_id)
        if key is None:
            learner = (self.data or {}).get(subentry_id)
            key = default_key(learner.status) if learner and learner.status else None
            if key is None:
                return None
        review(
            plan,
            book,
            self.store.learner(sub.data[CONF_USER_ID]),
            key,
            grade,
            dt_util.now().date(),
        )
        self.store.async_schedule_save()
        await self.async_refresh()
        return unit_key(unit_id_of(key))

    async def async_mark_known(self, subentry_id: str, refs: list[str]) -> int:
        """Mark units or whole kitabs as already studied. Return the number added."""
        sub, plan, book = self._learner(subentry_id)
        added = add_known(
            plan,
            book,
            self.store.learner(sub.data[CONF_USER_ID]),
            refs,
            dt_util.now().date(),
        )
        if added:
            self.store.async_schedule_save()
            await self.async_refresh()
        return added

    async def async_remove(self, subentry_id: str, key: str) -> bool:
        """Remove a unit from the reviews."""
        sub = self.module_subentries()[subentry_id]
        removed = remove(self.store.learner(sub.data[CONF_USER_ID]), key)
        if removed:
            self.store.async_schedule_save()
            await self.async_refresh()
        return removed
