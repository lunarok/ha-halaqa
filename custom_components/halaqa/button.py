"""Buttons: mark today's portion as read, start a new khatm."""

from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import HalaqaConfigEntry
from .entity import HalaqaLearnerEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HalaqaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the buttons."""
    coordinator = entry.runtime_data.coordinator
    for subentry_id in coordinator.learner_subentries():
        async_add_entities(
            [
                MarkReadButton(coordinator, subentry_id, "mark_read"),
                StartKhatmButton(coordinator, subentry_id, "start_khatm"),
            ],
            config_subentry_id=subentry_id,
        )


class MarkReadButton(HalaqaLearnerEntity, ButtonEntity):
    """Mark today's portion as read (or one more unit if already done)."""

    async def async_press(self) -> None:
        """Handle the press."""
        await self.coordinator.async_mark_read(self._subentry_id)


class StartKhatmButton(HalaqaLearnerEntity, ButtonEntity):
    """Start a new khatm from page 1.

    Disabled by default: one press drops the khatm in progress.
    """

    _attr_entity_registry_enabled_default = False

    async def async_press(self) -> None:
        """Handle the press."""
        await self.coordinator.async_start_khatm(self._subentry_id)
