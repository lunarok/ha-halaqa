"""Event: today's work is offered after a prayer (see ``reminder``)."""

from __future__ import annotations

from homeassistant.components.event import EventEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import HalaqaConfigEntry
from .const import DOMAIN
from .reminder import REMINDER_KEY, PrayerReminder, Reminder, reminder_attributes

EVENT_TYPE = "portion_due"


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HalaqaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the event entity of each device that has a reminder."""
    for subentry_id, reminder in entry.runtime_data.reminders.items():
        async_add_entities(
            [PrayerReminderEvent(reminder)], config_subentry_id=subentry_id
        )


class PrayerReminderEvent(EventEntity):
    """Fires after the chosen prayer when today's work is not done."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = REMINDER_KEY
    _attr_icon = "mdi:book-clock-outline"
    _attr_event_types = [EVENT_TYPE]

    def __init__(self, reminder: PrayerReminder) -> None:
        """Initialize."""
        self._reminder = reminder
        subentry = reminder.subentry
        self._attr_unique_id = f"{subentry.subentry_id}_{REMINDER_KEY}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, subentry.subentry_id)},
            name=subentry.title,
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        """Listen to the reminder."""
        await super().async_added_to_hass()
        self.async_on_remove(self._reminder.async_add_listener(self._on_reminder))

    @callback
    def _on_reminder(self, reminder: Reminder) -> None:
        self._trigger_event(EVENT_TYPE, reminder_attributes(reminder))
        self.async_write_ha_state()
