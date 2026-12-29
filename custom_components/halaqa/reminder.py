"""Reminder after a prayer: offer today's work once the prayer is over.

Each device (khatm, hifz, hadith, fiqh, anbiya, sira) may follow a prayer time sensor of
the Muslim Calendar integration. Some minutes after that prayer, if today's
work is not done, the reminder fires: the event entity of the device changes
(for automations) and the chosen ``notify`` entities get a short message.

Muslim Calendar is optional: without it, nothing here is set up. The sensor
is stored by its registry ID, so renaming it does not break the reminder.
"""

from __future__ import annotations

import logging
from collections.abc import Callable
from dataclasses import dataclass
from datetime import date, datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.const import ATTR_ENTITY_ID
from homeassistant.core import (
    CALLBACK_TYPE,
    Event,
    EventStateChangedData,
    HomeAssistant,
    callback,
)
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import (
    async_track_entity_registry_updated_event,
    async_track_point_in_time,
    async_track_state_change_event,
)
from homeassistant.util import dt as dt_util

from .const import (
    CONF_REMINDER_DELAY,
    CONF_REMINDER_NOTIFY,
    CONF_REMINDER_PRAYER,
    DEFAULT_REMINDER_DELAY,
    DOMAIN,
    MODULE_FIQH,
    MODULE_HADITH,
    MODULE_HIFZ,
    MODULE_KHATM,
    STORY_MODULES,
    SUBENTRY_LEARNER,
    subentry_module,
)

if TYPE_CHECKING:
    from . import HalaqaRuntimeData

_LOGGER = logging.getLogger(__name__)

PRAYER_PLATFORM = "muslim_calendar"
# Key of the event entity: translation and unique ID
REMINDER_KEY = "prayer_reminder"

PRAYERS = ("fajr", "dhuhr", "asr", "maghrib", "isha")

# At most this many new passages are named in a message
MAX_NAMED = 3

# Sentences avoid plurals, which each language builds differently
_TEXTS = {
    "fr": {
        "page": "Portion du jour : page {first}",
        "pages": "Portion du jour : pages {first} à {last}",
        "new_hifz": "À mémoriser : {what}",
        "new_hadith": "Hadith à apprendre : {what}",
        "new_fiqh": "À étudier : {what}",
        "new_anbiya": "À lire : {what}",
        "new_sira": "À lire : {what}",
        "due": "Révisions du jour : {count}",
    },
    "en": {
        "page": "Today's portion: page {first}",
        "pages": "Today's portion: pages {first} to {last}",
        "new_hifz": "To memorize: {what}",
        "new_hadith": "Hadith to learn: {what}",
        "new_fiqh": "To study: {what}",
        "new_anbiya": "To read: {what}",
        "new_sira": "To read: {what}",
        "due": "Reviews due today: {count}",
    },
    "id": {
        "page": "Bacaan hari ini: halaman {first}",
        "pages": "Bacaan hari ini: halaman {first} sampai {last}",
        "new_hifz": "Untuk dihafal: {what}",
        "new_hadith": "Hadis untuk dipelajari: {what}",
        "new_fiqh": "Untuk dipelajari: {what}",
        "new_anbiya": "Untuk dibaca: {what}",
        "new_sira": "Untuk dibaca: {what}",
        "due": "Murajaah hari ini: {count}",
    },
    "ar": {
        "page": "ورد اليوم: الصفحة {first}",
        "pages": "ورد اليوم: الصفحات {first} - {last}",
        "new_hifz": "للحفظ: {what}",
        "new_hadith": "حديث للتعلم: {what}",
        "new_fiqh": "للدراسة: {what}",
        "new_anbiya": "للقراءة: {what}",
        "new_sira": "للقراءة: {what}",
        "due": "مراجعات اليوم: {count}",
    },
}


def prayer_sensors(hass: HomeAssistant) -> list[str]:
    """Return the entity IDs of the five prayers of every location."""
    found = [
        (entry.config_subentry_id or "", PRAYERS.index(entry.translation_key), entry.entity_id)
        for entry in er.async_get(hass).entities.values()
        if entry.platform == PRAYER_PLATFORM
        and entry.domain == "sensor"
        and entry.translation_key in PRAYERS
        and entry.disabled_by is None
    ]
    return [entity_id for _, _, entity_id in sorted(found)]


async def async_message(
    hass: HomeAssistant, runtime: HalaqaRuntimeData, subentry: ConfigSubentry
) -> str | None:
    """Return what is left to do today, or None when it is all done."""
    language = (hass.config.language or "en").split("-")[0]
    if language not in _TEXTS:
        language = "en"
    texts = _TEXTS[language]
    sub_id = subentry.subentry_id
    module = subentry_module(subentry.data)
    new: list[str] = []
    due = 0

    if module == MODULE_KHATM:
        learner = runtime.coordinator.data.get(sub_id)
        if learner is None or learner.khatm is None or learner.khatm.done_today:
            return None
        first, last = learner.khatm.next_page, learner.khatm.portion_to_page
        return texts["page" if first == last else "pages"].format(first=first, last=last)

    if module == MODULE_HIFZ:
        hifz = runtime.hifz.data.get(sub_id)
        if hifz is None or hifz.status.done_today:
            return None
        chapters = {c.number: c for c in await runtime.source.async_get_chapters()}
        for passage in hifz.status.new_passages[:MAX_NAMED]:
            chapter = chapters[passage.surah]
            name = chapter.name_ar if language == "ar" else chapter.name
            if passage.whole_surah:
                new.append(name)
            elif passage.start == passage.end:
                new.append(f"{name} {passage.start}")
            else:
                new.append(f"{name} {passage.start}-{passage.end}")
        if len(hifz.status.new_passages) > MAX_NAMED:
            new.append("…")
        due = len(hifz.status.due)

    elif module == MODULE_HADITH:
        hadith = runtime.hadith.data.get(sub_id)
        if hadith is None or hadith.status.done_today:
            return None
        index = runtime.hadith.library(hadith.collection).index
        for number in hadith.status.new:
            title = index.short_title(number, hadith.language)
            new.append(f"{number}. {title}" if title else str(number))
        due = len(hadith.status.due)

    elif module == MODULE_FIQH:
        fiqh = runtime.fiqh.data.get(sub_id)
        if fiqh is None or fiqh.status is None or fiqh.status.done_today:
            return None
        for unit_id in fiqh.status.new:
            unit = fiqh.book.units.get(unit_id) if fiqh.book else None
            new.append(unit.title_in(fiqh.language) if unit else unit_id)
        due = len(fiqh.status.due)

    elif module in STORY_MODULES:
        reader = getattr(runtime, module).data.get(sub_id)
        if reader is None or reader.status is None or reader.status.done_today:
            return None
        new.append(reader.stories.titles(reader.status.new, reader.language))

    lines = []
    if new:
        lines.append(texts[f"new_{module}"].format(what=", ".join(new)))
    if due:
        lines.append(texts["due"].format(count=due))
    return "\n".join(lines) or None


@dataclass(frozen=True, slots=True)
class Reminder:
    """What a reminder says."""

    message: str
    prayer: str | None
    prayer_time: datetime


class PrayerReminder:
    """The reminder of one device."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        subentry: ConfigSubentry,
    ) -> None:
        """Initialize from the settings of the device."""
        self.hass = hass
        self.entry = entry
        self.subentry = subentry
        self._sensor_id: str = subentry.data[CONF_REMINDER_PRAYER]
        self._delay = timedelta(
            minutes=int(subentry.data.get(CONF_REMINDER_DELAY, DEFAULT_REMINDER_DELAY))
        )
        self._notify: list[str] = list(subentry.data.get(CONF_REMINDER_NOTIFY) or [])
        self._listeners: list[Callable[[Reminder], None]] = []
        # Timers by day of the prayer: at midnight the sensor moves to the
        # next day, which must not cancel what is still to come.
        self._timers: dict[date, CALLBACK_TYPE] = {}
        self._last_day: date | None = None
        self._unsub_sensor: list[CALLBACK_TYPE] = []

    @callback
    def async_add_listener(self, listener: Callable[[Reminder], None]) -> CALLBACK_TYPE:
        """Call ``listener`` at each reminder."""
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)

    @callback
    def async_start(self) -> None:
        """Follow the prayer time sensor."""
        entity_id = er.async_resolve_entity_id(er.async_get(self.hass), self._sensor_id)
        if entity_id is None:
            _LOGGER.warning(
                "%s: the prayer time sensor of the reminder no longer exists; "
                "choose one again in the settings of the device",
                self.subentry.title,
            )
            return

        @callback
        def _on_sensor(_event: Event[EventStateChangedData]) -> None:
            self._schedule(entity_id)

        self._unsub_sensor = [
            async_track_state_change_event(self.hass, entity_id, _on_sensor),
            async_track_entity_registry_updated_event(
                self.hass, entity_id, self._on_registry_update
            ),
        ]
        self._schedule(entity_id)

    @callback
    def async_stop(self) -> None:
        """Stop following the sensor and drop the timers."""
        self._stop_sensor()
        for unsub in self._timers.values():
            unsub()
        self._timers.clear()

    @callback
    def _stop_sensor(self) -> None:
        for unsub in self._unsub_sensor:
            unsub()
        self._unsub_sensor = []

    @callback
    def _on_registry_update(
        self, event: Event[er.EventEntityRegistryUpdatedData]
    ) -> None:
        """Follow the sensor under its new name (or stop if it was removed)."""
        if event.data["action"] == "remove" or "entity_id" in event.data.get("changes", {}):
            self._stop_sensor()
            self.async_start()

    @callback
    def _schedule(self, entity_id: str) -> None:
        """Set the timer from the time the sensor gives."""
        state = self.hass.states.get(entity_id)
        prayer_time = dt_util.parse_datetime(state.state) if state else None
        if prayer_time is None or prayer_time.tzinfo is None:
            return  # unknown or unavailable: keep the timer already set
        local = dt_util.as_local(prayer_time)
        day = local.date()
        if day == self._last_day:
            return  # already offered; the time moved by a few minutes
        # Never past midnight: it would be the next day's portion
        last_minute = local.replace(hour=23, minute=59, second=0, microsecond=0)
        at = min(prayer_time + self._delay, max(last_minute, prayer_time))
        if unsub := self._timers.pop(day, None):
            unsub()
        if at <= dt_util.utcnow():
            return  # passed while Home Assistant was stopped

        entry = er.async_get(self.hass).async_get(entity_id)
        prayer = entry.translation_key if entry else None

        async def _due(_now: datetime) -> None:
            self._timers.pop(day, None)
            self._last_day = day
            await self._async_remind(prayer, prayer_time)

        self._timers[day] = async_track_point_in_time(self.hass, _due, at)

    async def _async_remind(self, prayer: str | None, prayer_time: datetime) -> None:
        """Offer today's work, unless it is done."""
        message = await async_message(self.hass, self.entry.runtime_data, self.subentry)
        if message is None:
            return
        reminder = Reminder(message, prayer, prayer_time)
        for listener in list(self._listeners):
            listener(reminder)
        if not self._notify:
            return
        try:
            await self.hass.services.async_call(
                "notify",
                "send_message",
                {
                    ATTR_ENTITY_ID: self._notify,
                    "title": self.subentry.title,
                    "message": message,
                },
                blocking=True,
            )
        except HomeAssistantError as err:
            _LOGGER.warning("%s: reminder not sent: %s", self.subentry.title, err)


@callback
def async_setup_reminders(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, PrayerReminder]:
    """Create the reminders of the devices that have one, by subentry ID.

    The event entity of a device whose reminder was turned off is removed.
    """
    reminders: dict[str, PrayerReminder] = {}
    registry = er.async_get(hass)
    for sub_id, sub in entry.subentries.items():
        if sub.subentry_type != SUBENTRY_LEARNER:
            continue
        if sub.data.get(CONF_REMINDER_PRAYER):
            reminders[sub_id] = PrayerReminder(hass, entry, sub)
        elif entity_id := registry.async_get_entity_id(
            "event", DOMAIN, f"{sub_id}_{REMINDER_KEY}"
        ):
            registry.async_remove(entity_id)
    return reminders


def reminder_attributes(reminder: Reminder) -> dict[str, Any]:
    """Return the attributes of the event."""
    return {
        "message": reminder.message,
        "prayer": reminder.prayer,
        "prayer_time": reminder.prayer_time.isoformat(),
    }
