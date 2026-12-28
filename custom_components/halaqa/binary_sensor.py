"""Binary sensors: is today's work done? Handy for reminders."""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import HalaqaConfigEntry
from .const import STORY_MODULES
from .entity import (
    HalaqaAnbiyaEntity,
    HalaqaFiqhEntity,
    HalaqaHadithEntity,
    HalaqaHifzEntity,
    HalaqaLearnerEntity,
)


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
    hifz = entry.runtime_data.hifz
    for subentry_id in hifz.module_subentries():
        async_add_entities(
            [HifzDoneSensor(hifz, subentry_id, "hifz_done_today")],
            config_subentry_id=subentry_id,
        )
    hadith = entry.runtime_data.hadith
    for subentry_id in hadith.module_subentries():
        async_add_entities(
            [HadithDoneSensor(hadith, subentry_id, "hadith_done_today")],
            config_subentry_id=subentry_id,
        )
    fiqh = entry.runtime_data.fiqh
    for subentry_id in fiqh.module_subentries():
        async_add_entities(
            [FiqhDoneSensor(fiqh, subentry_id, "fiqh_done_today")],
            config_subentry_id=subentry_id,
        )
    for module in STORY_MODULES:
        reading = getattr(entry.runtime_data, module)
        for subentry_id in reading.module_subentries():
            async_add_entities(
                [AnbiyaDoneSensor(reading, subentry_id, f"{module}_done_today")],
                config_subentry_id=subentry_id,
            )


class PortionDoneSensor(HalaqaLearnerEntity, BinarySensorEntity):
    """On when today's portion has been read."""

    @property
    def is_on(self) -> bool | None:
        """Return True if today's portion is read."""
        khatm = self.learner.khatm
        return khatm.done_today if khatm else None


class HifzDoneSensor(HalaqaHifzEntity, BinarySensorEntity):
    """On when today's new passages are learned and every review is done."""

    @property
    def is_on(self) -> bool:
        """Return True if nothing is left for today."""
        return self.learner.status.done_today


class HadithDoneSensor(HalaqaHadithEntity, BinarySensorEntity):
    """On when today's new hadith is learned and every review is done."""

    @property
    def is_on(self) -> bool:
        """Return True if nothing is left for today."""
        return self.learner.status.done_today


class FiqhDoneSensor(HalaqaFiqhEntity, BinarySensorEntity):
    """On when today's new unit is studied and every review is done."""

    @property
    def is_on(self) -> bool | None:
        """Return True if nothing is left for today."""
        status = self.learner.status
        return status.done_today if status else None


class AnbiyaDoneSensor(HalaqaAnbiyaEntity, BinarySensorEntity):
    """On when no episode is left to read today."""

    @property
    def is_on(self) -> bool | None:
        """Return True if nothing is left for today."""
        status = self.learner.status
        return status.done_today if status else None
