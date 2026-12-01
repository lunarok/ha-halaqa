"""Khatm sensors, one set per learner."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import date
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.const import PERCENTAGE
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import HalaqaConfigEntry
from .coordinator import LearnerStatus
from .entity import HalaqaLearnerEntity

UNIT_PAGES = "pages"


@dataclass(frozen=True, kw_only=True)
class HalaqaSensorDescription(SensorEntityDescription):
    """Describe a Halaqa sensor."""

    value_fn: Callable[[LearnerStatus], int | float | date | None]
    attrs_fn: Callable[[LearnerStatus], dict[str, Any]] | None = None


def _portion_attrs(learner: LearnerStatus) -> dict[str, Any]:
    k = learner.khatm
    if k is None:
        return {}
    return {
        "from_page": k.portion_from_page,
        "to_page": k.portion_to_page,
        "units": k.portion_units,
        "unit": k.unit,
        "remaining_pages": k.portion_remaining_pages,
        "done_today": k.done_today,
    }


SENSORS: tuple[HalaqaSensorDescription, ...] = (
    HalaqaSensorDescription(
        key="portion_today",
        native_unit_of_measurement=UNIT_PAGES,
        value_fn=lambda s: s.khatm.portion_pages if s.khatm else None,
        attrs_fn=_portion_attrs,
    ),
    HalaqaSensorDescription(
        key="progress",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda s: s.khatm.progress if s.khatm else None,
        attrs_fn=lambda s: (
            {
                "position": s.khatm.position,
                "page_count": s.khatm.page_count,
                "started": s.khatm.started.isoformat(),
                "finished": s.khatm.finished.isoformat() if s.khatm.finished else None,
                "tajweed_theme": s.tajweed_theme,
            }
            if s.khatm
            else {}
        ),
    ),
    HalaqaSensorDescription(
        key="next_page",
        value_fn=lambda s: s.khatm.next_page if s.khatm else None,
    ),
    HalaqaSensorDescription(
        key="target_end",
        device_class=SensorDeviceClass.DATE,
        value_fn=lambda s: s.khatm.target_end if s.khatm else None,
    ),
    HalaqaSensorDescription(
        key="projected_end",
        device_class=SensorDeviceClass.DATE,
        value_fn=lambda s: s.khatm.projected_end if s.khatm else None,
    ),
    HalaqaSensorDescription(
        key="schedule_delta",
        native_unit_of_measurement=UNIT_PAGES,
        value_fn=lambda s: s.khatm.schedule_delta_pages if s.khatm else None,
    ),
    HalaqaSensorDescription(
        key="completed_khatms",
        state_class=SensorStateClass.TOTAL_INCREASING,
        value_fn=lambda s: s.completed_khatms,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HalaqaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up sensors for each learner."""
    coordinator = entry.runtime_data.coordinator
    for subentry_id in coordinator.learner_subentries():
        async_add_entities(
            [HalaqaSensor(coordinator, subentry_id, desc) for desc in SENSORS],
            config_subentry_id=subentry_id,
        )


class HalaqaSensor(HalaqaLearnerEntity, SensorEntity):
    """A khatm sensor."""

    entity_description: HalaqaSensorDescription

    def __init__(self, coordinator, subentry_id: str, description) -> None:
        """Initialize."""
        super().__init__(coordinator, subentry_id, description.key)
        self.entity_description = description

    @property
    def native_value(self) -> int | float | date | None:
        """Return the state."""
        return self.entity_description.value_fn(self.learner)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return extra attributes."""
        if self.entity_description.attrs_fn is None:
            return None
        return self.entity_description.attrs_fn(self.learner)
