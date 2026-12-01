"""Base entity of a Halaqa learner."""

from __future__ import annotations

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import HalaqaCoordinator, LearnerStatus


class HalaqaLearnerEntity(CoordinatorEntity[HalaqaCoordinator]):
    """An entity attached to one learner (one Home Assistant user)."""

    _attr_has_entity_name = True

    def __init__(
        self, coordinator: HalaqaCoordinator, subentry_id: str, key: str
    ) -> None:
        """Initialize."""
        super().__init__(coordinator)
        self._subentry_id = subentry_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{subentry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, subentry_id)},
            name=f"Halaqa {coordinator.learner_subentries()[subentry_id].title}",
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def learner(self) -> LearnerStatus:
        """Return the learner status."""
        return self.coordinator.data[self._subentry_id]

    @property
    def available(self) -> bool:
        """Return True if the learner has data."""
        return super().available and self._subentry_id in self.coordinator.data
