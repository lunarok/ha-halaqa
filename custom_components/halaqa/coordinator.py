"""Coordinator: computes every learner's status from the store."""

from __future__ import annotations

import logging
from dataclasses import dataclass
from datetime import date

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .const import (
    CONF_DAILY_AMOUNT,
    CONF_DAYS,
    CONF_END_DATE,
    CONF_PACE,
    CONF_TAJWEED_THEME,
    CONF_UNIT,
    CONF_USER_ID,
    DOMAIN,
    MODULE_KHATM,
    SUBENTRY_LEARNER,
    UNIT_PAGE,
    learner_name,
    subentry_module,
)
from .khatm import KhatmPlan, KhatmStatus, compute_status, mark_read, start_khatm
from .source import QuranDataSource
from .store import HalaqaStore
from .tajweed import get_theme

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class LearnerStatus:
    """Computed state of one learner."""

    subentry_id: str
    user_id: str
    name: str
    plan: KhatmPlan
    khatm: KhatmStatus | None
    completed_khatms: int
    tajweed_theme: str


def plan_from_subentry(subentry: ConfigSubentry) -> KhatmPlan:
    """Build the khatm plan from a learner subentry."""
    data = subentry.data
    end = data.get(CONF_END_DATE)
    return KhatmPlan(
        unit=data.get(CONF_UNIT, UNIT_PAGE),
        pace=data[CONF_PACE],
        days=data.get(CONF_DAYS),
        end_date=date.fromisoformat(end) if end else None,
        daily_amount=data.get(CONF_DAILY_AMOUNT),
    )


class HalaqaCoordinator(DataUpdateCoordinator[dict[str, LearnerStatus]]):
    """One coordinator per config entry, holding all learners.

    Nothing is polled: data is recomputed after each change and at midnight.
    """

    config_entry: ConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: HalaqaStore,
        source: QuranDataSource,
    ) -> None:
        """Initialize."""
        super().__init__(
            hass, _LOGGER, config_entry=entry, name=DOMAIN, update_interval=None
        )
        self.store = store
        self.source = source

    def learner_subentries(self) -> dict[str, ConfigSubentry]:
        """Return the learner subentries, by id."""
        return {
            sub_id: sub
            for sub_id, sub in self.config_entry.subentries.items()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == MODULE_KHATM
        }

    def subentry_for_user(self, user_id: str) -> ConfigSubentry | None:
        """Return the learner subentry of a Home Assistant user."""
        for sub in self.learner_subentries().values():
            if sub.data[CONF_USER_ID] == user_id:
                return sub
        return None

    async def _async_update_data(self) -> dict[str, LearnerStatus]:
        """Compute every learner's status."""
        today = dt_util.now().date()
        result: dict[str, LearnerStatus] = {}
        for sub_id, sub in self.learner_subentries().items():
            user_id = sub.data[CONF_USER_ID]
            learner = self.store.learner(user_id)
            plan = plan_from_subentry(sub)
            khatm = (
                compute_status(plan, learner.khatm, self.source.layout, today)
                if learner.khatm
                else None
            )
            result[sub_id] = LearnerStatus(
                subentry_id=sub_id,
                user_id=user_id,
                name=learner_name(MODULE_KHATM, sub.title),
                plan=plan,
                khatm=khatm,
                completed_khatms=len(learner.completed_khatms),
                tajweed_theme=get_theme(sub.data.get(CONF_TAJWEED_THEME)).id,
            )
        return result

    async def async_mark_read(
        self, subentry_id: str, pages: int | None = None, to_page: int | None = None
    ) -> None:
        """Record a reading for a learner."""
        sub = self.learner_subentries()[subentry_id]
        learner = self.store.learner(sub.data[CONF_USER_ID])
        mark_read(
            plan_from_subentry(sub),
            learner,
            self.source.layout,
            dt_util.now().date(),
            pages=pages,
            to_page=to_page,
        )
        self.store.async_schedule_save()
        await self.async_refresh()

    async def async_start_khatm(self, subentry_id: str) -> None:
        """Start a new khatm for a learner."""
        sub = self.learner_subentries()[subentry_id]
        start_khatm(self.store.learner(sub.data[CONF_USER_ID]), dt_util.now().date())
        self.store.async_schedule_save()
        await self.async_refresh()

    async def async_ensure_khatm(self) -> None:
        """Start a khatm for learners that do not have one yet."""
        today = dt_util.now().date()
        changed = False
        for sub in self.learner_subentries().values():
            learner = self.store.learner(sub.data[CONF_USER_ID])
            if learner.khatm is None:
                start_khatm(learner, today)
                changed = True
        if changed:
            self.store.async_schedule_save()
