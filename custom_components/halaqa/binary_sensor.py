"""Binary sensor: has today's portion been read? Handy for reminders."""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import HalaqaConfigEntry
from .entity import HalaqaLearnerEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HalaqaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the binary sensors."""
    coordinator = entry.runtime_data.coordinator
    for subentry_id in coordinator.learner_subentries():
        async_add_entities(
            [PortionDoneSensor(coordinator, subentry_id, "portion_done")],
            config_subentry_id=subentry_id,
        )


class PortionDoneSensor(HalaqaLearnerEntity, BinarySensorEntity):
    """On when today's portion has been read."""

    @property
    def is_on(self) -> bool | None:
        """Return True if today's portion is read."""
        khatm = self.learner.khatm
        return khatm.done_today if khatm else None
