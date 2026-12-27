"""Base entities of Halaqa learners, one per module."""

from __future__ import annotations

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .anbiya_coordinator import AnbiyaCoordinator, AnbiyaLearner
from .const import DOMAIN
from .coordinator import HalaqaCoordinator, LearnerStatus
from .fiqh_coordinator import FiqhCoordinator, FiqhLearner
from .hadith_coordinator import HadithCoordinator, HadithLearner
from .hifz_coordinator import HifzCoordinator, HifzLearner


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
            name=coordinator.learner_subentries()[subentry_id].title,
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


class HalaqaHifzEntity(CoordinatorEntity[HifzCoordinator]):
    """An entity attached to one hifz learner."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: HifzCoordinator, subentry_id: str, key: str) -> None:
        """Initialize."""
        super().__init__(coordinator)
        self._subentry_id = subentry_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{subentry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, subentry_id)},
            name=coordinator.module_subentries()[subentry_id].title,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def learner(self) -> HifzLearner:
        """Return the learner's hifz state."""
        return self.coordinator.data[self._subentry_id]

    @property
    def available(self) -> bool:
        """Return True if the learner has data."""
        return super().available and self._subentry_id in self.coordinator.data


class HalaqaHadithEntity(CoordinatorEntity[HadithCoordinator]):
    """An entity attached to one hadith learner."""

    _attr_has_entity_name = True

    def __init__(
        self, coordinator: HadithCoordinator, subentry_id: str, key: str
    ) -> None:
        """Initialize."""
        super().__init__(coordinator)
        self._subentry_id = subentry_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{subentry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, subentry_id)},
            name=coordinator.module_subentries()[subentry_id].title,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def learner(self) -> HadithLearner:
        """Return the learner's hadith state."""
        return self.coordinator.data[self._subentry_id]

    @property
    def available(self) -> bool:
        """Return True if the learner has data."""
        return super().available and self._subentry_id in self.coordinator.data


class HalaqaFiqhEntity(CoordinatorEntity[FiqhCoordinator]):
    """An entity attached to one fiqh learner."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: FiqhCoordinator, subentry_id: str, key: str) -> None:
        """Initialize."""
        super().__init__(coordinator)
        self._subentry_id = subentry_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{subentry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, subentry_id)},
            name=coordinator.module_subentries()[subentry_id].title,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def learner(self) -> FiqhLearner:
        """Return the learner's fiqh state."""
        return self.coordinator.data[self._subentry_id]

    @property
    def available(self) -> bool:
        """Return True if the learner's book could be read."""
        return (
            super().available
            and self._subentry_id in self.coordinator.data
            and self.coordinator.data[self._subentry_id].status is not None
        )


class HalaqaAnbiyaEntity(CoordinatorEntity[AnbiyaCoordinator]):
    """An entity attached to one reader of the stories."""

    _attr_has_entity_name = True

    def __init__(
        self, coordinator: AnbiyaCoordinator, subentry_id: str, key: str
    ) -> None:
        """Initialize."""
        super().__init__(coordinator)
        self._subentry_id = subentry_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{subentry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, subentry_id)},
            name=coordinator.module_subentries()[subentry_id].title,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def learner(self) -> AnbiyaLearner:
        """Return the reader's state."""
        return self.coordinator.data[self._subentry_id]

    @property
    def available(self) -> bool:
        """Return True if the stories could be read."""
        return (
            super().available
            and self._subentry_id in self.coordinator.data
            and self.coordinator.data[self._subentry_id].status is not None
        )
