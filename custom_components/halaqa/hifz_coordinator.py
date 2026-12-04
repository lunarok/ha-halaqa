"""Coordinator of the hifz module: every hifz learner's status for today."""

from __future__ import annotations

import logging
from dataclasses import dataclass

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .audio import DEFAULT_REPEAT, DEFAULT_RECITER, MODE_PASSAGE, async_play, playlist
from .const import (
    CONF_DIRECTION,
    CONF_MEDIA_PLAYER,
    CONF_PLAY_MODE,
    CONF_RECORDING_RETENTION,
    CONF_USTADH_PHONE,
    DEFAULT_RECORDING_RETENTION,
    CONF_RECITER,
    CONF_REPEAT,
    CONF_KNOWN_SURAHS,
    CONF_MAX_INTERVAL,
    CONF_NEW_PER_DAY,
    CONF_SEGMENT,
    CONF_TAJWEED_THEME,
    CONF_USER_ID,
    CONF_VERSES_PER_PASSAGE,
    DEFAULT_MAX_INTERVAL,
    DEFAULT_NEW_PER_DAY,
    DEFAULT_VERSES_PER_PASSAGE,
    DOMAIN,
    MODULE_HIFZ,
    SUBENTRY_LEARNER,
    learner_name,
    subentry_module,
)
from .hifz import (
    DIRECTION_REVERSE,
    DEFAULT_SEGMENT,
    HifzPlan,
    HifzStatus,
    Mushaf,
    VerseRef,
    add_known_surahs,
    compute_status,
    default_key,
    remove,
    review,
)
from .models import Grade
from .source import QuranDataSource
from .store import HalaqaStore
from .tajweed import get_theme

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class HifzLearner:
    """Computed hifz state of one learner."""

    subentry_id: str
    user_id: str
    name: str
    plan: HifzPlan
    status: HifzStatus
    tajweed_theme: str
    media_player: str | None = None
    ustadh_phone: str | None = None
    recording_retention: int = DEFAULT_RECORDING_RETENTION


def plan_from_subentry(subentry: ConfigSubentry) -> HifzPlan:
    """Build the hifz plan from a subentry."""
    data = subentry.data
    return HifzPlan(
        segment=data.get(CONF_SEGMENT, DEFAULT_SEGMENT),
        direction=data.get(CONF_DIRECTION, DIRECTION_REVERSE),
        verses_per_passage=int(
            data.get(CONF_VERSES_PER_PASSAGE, DEFAULT_VERSES_PER_PASSAGE)
        ),
        new_per_day=int(data.get(CONF_NEW_PER_DAY, DEFAULT_NEW_PER_DAY)),
        max_interval=int(data.get(CONF_MAX_INTERVAL, DEFAULT_MAX_INTERVAL)),
    )


async def async_build_mushaf(source: QuranDataSource) -> Mushaf:
    """Index every verse of the source by page."""
    refs = []
    for page in range(1, source.layout.page_count + 1):
        refs.extend(
            VerseRef(v.surah, v.ayah, v.page) for v in await source.async_get_page(page)
        )
    return Mushaf(refs)


class HifzCoordinator(DataUpdateCoordinator[dict[str, HifzLearner]]):
    """All hifz learners of the entry. Recomputed after a change and at midnight."""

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
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN}_{MODULE_HIFZ}",
            update_interval=None,
        )
        self.store = store
        self.source = source
        self.mushaf: Mushaf | None = None

    def module_subentries(self) -> dict[str, ConfigSubentry]:
        """Return the hifz subentries, by id."""
        return {
            sub_id: sub
            for sub_id, sub in self.config_entry.subentries.items()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == MODULE_HIFZ
        }

    def subentry_for_user(self, user_id: str) -> ConfigSubentry | None:
        """Return the hifz subentry of a Home Assistant user."""
        for sub in self.module_subentries().values():
            if sub.data[CONF_USER_ID] == user_id:
                return sub
        return None

    async def async_mushaf(self) -> Mushaf:
        """Return the mushaf index (built once, from the source)."""
        if self.mushaf is None:
            self.mushaf = await async_build_mushaf(self.source)
        return self.mushaf

    async def async_import_known_surahs(self) -> None:
        """Add the surahs declared as known when a subentry was set up.

        The list is then removed from the subentry, so that a passage removed
        later by the learner does not come back at the next restart. Called
        before the update listener is registered: this does not reload.
        """
        pending = {
            sub_id: sub
            for sub_id, sub in self.module_subentries().items()
            if sub.data.get(CONF_KNOWN_SURAHS)
        }
        if not pending:
            return
        mushaf = await self.async_mushaf()
        today = dt_util.now().date()
        for sub in pending.values():
            add_known_surahs(
                mushaf,
                plan_from_subentry(sub),
                self.store.learner(sub.data[CONF_USER_ID]),
                (int(s) for s in sub.data[CONF_KNOWN_SURAHS]),
                today,
            )
            data = {k: v for k, v in sub.data.items() if k != CONF_KNOWN_SURAHS}
            self.hass.config_entries.async_update_subentry(
                self.config_entry, sub, data=data
            )
        self.store.async_schedule_save()

    async def _async_update_data(self) -> dict[str, HifzLearner]:
        """Compute every hifz learner's status."""
        subs = self.module_subentries()
        if not subs:
            return {}
        mushaf = await self.async_mushaf()
        today = dt_util.now().date()
        return {
            sub_id: HifzLearner(
                subentry_id=sub_id,
                user_id=sub.data[CONF_USER_ID],
                name=learner_name(MODULE_HIFZ, sub.title),
                plan=(plan := plan_from_subentry(sub)),
                status=compute_status(
                    mushaf, plan, self.store.learner(sub.data[CONF_USER_ID]), today
                ),
                tajweed_theme=get_theme(sub.data.get(CONF_TAJWEED_THEME)).id,
                media_player=sub.data.get(CONF_MEDIA_PLAYER),
                ustadh_phone=sub.data.get(CONF_USTADH_PHONE),
                recording_retention=int(
                    sub.data.get(CONF_RECORDING_RETENTION, DEFAULT_RECORDING_RETENTION)
                ),
            )
            for sub_id, sub in subs.items()
        }

    async def async_review(
        self, subentry_id: str, grade: Grade, key: str | None = None
    ) -> str | None:
        """Grade a passage (by default the next one due). Return its key."""
        sub = self.module_subentries()[subentry_id]
        if key is None:
            learner = (self.data or {}).get(subentry_id)
            key = default_key(learner.status) if learner else None
            if key is None:
                return None
        mushaf = await self.async_mushaf()
        review(
            mushaf,
            plan_from_subentry(sub),
            self.store.learner(sub.data[CONF_USER_ID]),
            key,
            grade,
            dt_util.now().date(),
        )
        self.store.async_schedule_save()
        await self.async_refresh()
        return key

    async def async_mark_memorized(self, subentry_id: str, surahs: list[int]) -> int:
        """Mark surahs as already memorized. Return the passages added."""
        sub = self.module_subentries()[subentry_id]
        added = add_known_surahs(
            await self.async_mushaf(),
            plan_from_subentry(sub),
            self.store.learner(sub.data[CONF_USER_ID]),
            surahs,
            dt_util.now().date(),
        )
        if added:
            self.store.async_schedule_save()
            await self.async_refresh()
        return added

    async def async_remove(self, subentry_id: str, key: str) -> bool:
        """Remove a passage from the reviews."""
        sub = self.module_subentries()[subentry_id]
        passage = (await self.async_mushaf()).parse_key(key)
        removed = remove(
            self.store.learner(sub.data[CONF_USER_ID]), passage.key if passage else key
        )
        if removed:
            self.store.async_schedule_save()
            await self.async_refresh()
        return removed

    async def async_playlist(
        self,
        subentry_id: str | None,
        key: str | None = None,
        reciter: str | None = None,
        repeat: int | None = None,
        mode: str | None = None,
    ) -> tuple[str, list[str]]:
        """Return (passage key, verse URLs in playing order) of a passage.

        Missing values come from the learner's hifz settings; without a
        passage, the one a grade would apply to (most overdue review, then
        the next new passage). Raises ValueError for what cannot be found.
        """
        data = (
            self.module_subentries()[subentry_id].data if subentry_id else {}
        )
        if key is None and subentry_id:
            learner = (self.data or {}).get(subentry_id)
            key = default_key(learner.status) if learner else None
        if key is None:
            raise ValueError("no_passage")
        passage = (await self.async_mushaf()).parse_key(key)
        if passage is None:
            raise ValueError("unknown_item")
        urls = playlist(
            passage,
            reciter or data.get(CONF_RECITER, DEFAULT_RECITER),
            repeat or int(data.get(CONF_REPEAT, DEFAULT_REPEAT)),
            mode or data.get(CONF_PLAY_MODE, MODE_PASSAGE),
        )
        return passage.key, urls

    async def async_play(
        self,
        subentry_id: str | None,
        key: str | None = None,
        media_player: str | None = None,
        reciter: str | None = None,
        repeat: int | None = None,
        mode: str | None = None,
    ) -> tuple[str, str]:
        """Play a passage in a loop. Return (passage key, media player).

        Missing values come from the learner's hifz settings (see
        :meth:`async_playlist`). Raises ValueError for what cannot be found.
        """
        data = (
            self.module_subentries()[subentry_id].data if subentry_id else {}
        )
        player = media_player or data.get(CONF_MEDIA_PLAYER)
        key, urls = await self.async_playlist(subentry_id, key, reciter, repeat, mode)
        if not player:
            raise ValueError("no_media_player")
        await async_play(self.hass, player, urls)
        return key, player
