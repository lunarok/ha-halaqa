"""Sensors: khatm, hifz, hadith, fiqh and anbiya, one set per learner and module."""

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
from .anbiya_coordinator import AnbiyaLearner
from .const import MODULE_ANBIYA, STORY_MODULES
from .coordinator import LearnerStatus
from .entity import (
    HalaqaAnbiyaEntity,
    HalaqaFiqhEntity,
    HalaqaHadithEntity,
    HalaqaHifzEntity,
    HalaqaLearnerEntity,
)
from .fiqh import unit_key
from .fiqh_coordinator import FiqhLearner
from .hadith_coordinator import HadithLearner
from .hifz import Passage
from .hifz_coordinator import HifzLearner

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
        "from_unit": k.portion_from_unit,
        "to_unit": k.portion_to_unit,
        "from_verse": k.portion_from_verse,
        "to_verse": k.portion_to_verse,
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


# Attributes list at most this many passages (the state has the full count)
MAX_LISTED = 50


def _passage(passage: Passage) -> dict[str, Any]:
    return {
        "key": passage.key,
        "surah": passage.surah,
        "from_ayah": passage.start,
        "to_ayah": passage.end,
    }


@dataclass(frozen=True, kw_only=True)
class HifzSensorDescription(SensorEntityDescription):
    """Describe a hifz sensor."""

    value_fn: Callable[[HifzLearner], int | float | date | None]
    attrs_fn: Callable[[HifzLearner], dict[str, Any]] | None = None


HIFZ_SENSORS: tuple[HifzSensorDescription, ...] = (
    HifzSensorDescription(
        key="hifz_new_today",
        value_fn=lambda h: len(h.status.new_passages),
        attrs_fn=lambda h: {
            "passages": [_passage(p) for p in h.status.new_passages],
            "learned_today": h.status.learned_today,
            "new_per_day": h.status.new_per_day,
            "plan_finished": h.status.plan_finished,
        },
    ),
    HifzSensorDescription(
        key="hifz_reviews_due",
        value_fn=lambda h: len(h.status.due),
        attrs_fn=lambda h: {
            "passages": [
                {**_passage(d.passage), "stage": d.stage, "overdue_days": d.overdue_days}
                for d in h.status.due[:MAX_LISTED]
            ],
            "reviewed_today": h.status.reviewed_today,
        },
    ),
    HifzSensorDescription(
        key="hifz_memorized_surahs",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda h: len(h.status.memorized_surahs),
        attrs_fn=lambda h: {"surahs": h.status.memorized_surahs},
    ),
    HifzSensorDescription(
        key="hifz_progress",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda h: h.status.progress,
        attrs_fn=lambda h: {
            "memorized_verses": h.status.memorized_verses,
            "total_verses": h.status.total_verses,
            "stages": h.status.stages,
            "tajweed_theme": h.tajweed_theme,
        },
    ),
    HifzSensorDescription(
        key="hifz_next_review",
        device_class=SensorDeviceClass.DATE,
        value_fn=lambda h: h.status.next_review,
    ),
)


@dataclass(frozen=True, kw_only=True)
class HadithSensorDescription(SensorEntityDescription):
    """Describe a hadith sensor."""

    value_fn: Callable[[HadithLearner], int | float | date | None]
    attrs_fn: Callable[[HadithLearner], dict[str, Any]] | None = None


HADITH_SENSORS: tuple[HadithSensorDescription, ...] = (
    HadithSensorDescription(
        key="hadith_new_today",
        value_fn=lambda h: h.status.new[0] if h.status.new else None,
        attrs_fn=lambda h: {
            "item": h.plan.key(h.status.new[0]) if h.status.new else None,
            "collection": h.collection,
            "learned_today": h.status.learned_today,
            "next_new": h.status.next_new.isoformat() if h.status.next_new else None,
            "days_per_hadith": h.plan.days_per_hadith,
            "finished": h.status.finished,
        },
    ),
    HadithSensorDescription(
        key="hadith_reviews_due",
        value_fn=lambda h: len(h.status.due),
        attrs_fn=lambda h: {
            "hadiths": [
                {
                    "number": d.number,
                    "item": d.item.key,
                    "stage": d.stage,
                    "overdue_days": d.overdue_days,
                }
                for d in h.status.due[:MAX_LISTED]
            ],
            "reviewed_today": h.status.reviewed_today,
        },
    ),
    HadithSensorDescription(
        key="hadith_learned",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda h: len(h.status.learned),
        attrs_fn=lambda h: {
            "hadiths": h.status.learned,
            "total": h.status.total,
            "stages": h.status.stages,
            "language": h.language,
        },
    ),
    HadithSensorDescription(
        key="hadith_progress",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda h: h.status.progress,
    ),
    HadithSensorDescription(
        key="hadith_next_review",
        device_class=SensorDeviceClass.DATE,
        value_fn=lambda h: h.status.next_review,
    ),
)


def _fiqh_title(f: FiqhLearner, unit_id: str) -> str | None:
    unit = f.book.units.get(unit_id) if f.book else None
    return unit.title_in(f.language)[:255] if unit else None


def _fiqh_unit(f: FiqhLearner, unit_id: str) -> dict[str, Any]:
    unit = f.book.units.get(unit_id) if f.book else None
    return {
        "item": unit_key(unit_id),
        "unit": unit_id,
        "kitab": unit.kitab if unit else None,
        "title": _fiqh_title(f, unit_id),
    }


@dataclass(frozen=True, kw_only=True)
class FiqhSensorDescription(SensorEntityDescription):
    """Describe a fiqh sensor. Only called when the learner's book is read."""

    value_fn: Callable[[FiqhLearner], int | float | str | date | None]
    attrs_fn: Callable[[FiqhLearner], dict[str, Any]] | None = None


FIQH_SENSORS: tuple[FiqhSensorDescription, ...] = (
    FiqhSensorDescription(
        key="fiqh_new_today",
        # The title of today's unit, in the learner's language
        value_fn=lambda f: _fiqh_title(f, f.status.new[0]) if f.status.new else None,
        attrs_fn=lambda f: {
            **(
                _fiqh_unit(f, f.status.new[0])
                if f.status.new
                else {"item": None, "unit": None, "kitab": None, "title": None}
            ),
            "learned_today": f.status.learned_today,
            "next_new": f.status.next_new.isoformat() if f.status.next_new else None,
            "days_per_unit": f.plan.days_per_unit,
            "finished": f.status.finished,
        },
    ),
    FiqhSensorDescription(
        key="fiqh_reviews_due",
        value_fn=lambda f: len(f.status.due),
        attrs_fn=lambda f: {
            "units": [
                {
                    **_fiqh_unit(f, d.unit_id),
                    "stage": d.stage,
                    "overdue_days": d.overdue_days,
                }
                for d in f.status.due[:MAX_LISTED]
            ],
            "reviewed_today": f.status.reviewed_today,
        },
    ),
    FiqhSensorDescription(
        key="fiqh_learned",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda f: len(f.status.learned),
        attrs_fn=lambda f: {
            "book": f.plan.book,
            "total": f.status.total,
            "stages": f.status.stages,
            "language": f.language,
        },
    ),
    FiqhSensorDescription(
        key="fiqh_progress",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda f: f.status.progress,
    ),
    FiqhSensorDescription(
        key="fiqh_next_review",
        device_class=SensorDeviceClass.DATE,
        value_fn=lambda f: f.status.next_review,
    ),
)


@dataclass(frozen=True, kw_only=True)
class AnbiyaSensorDescription(SensorEntityDescription):
    """Describe an anbiya or sira sensor. Only called when the stories are read.

    ``key`` has no module: the entity adds it (``anbiya_read``, ``sira_read``).
    """

    value_fn: Callable[[AnbiyaLearner], int | float | str | None]
    attrs_fn: Callable[[AnbiyaLearner], dict[str, Any]] | None = None


def _episode_attrs(a: AnbiyaLearner) -> dict[str, Any]:
    status = a.status
    episode = a.stories.episodes[status.new] if status.new else None
    return {
        "item": a.stories.key(episode.id) if episode else None,
        # The prophet, or the chapter of the sira
        "prophet" if a.module == MODULE_ANBIYA else "chapter": (
            episode.prophet if episode else None
        ),
        "next_new": status.next_date.isoformat() if status.next_date else None,
        "days_per_episode": a.days_per_episode,
        "finished": status.finished,
    }


STORY_SENSORS: tuple[AnbiyaSensorDescription, ...] = (
    AnbiyaSensorDescription(
        key="new_today",
        # « Nuh (Noah): The flood », in the reader's language
        value_fn=lambda a: (
            a.stories.titles(a.status.new, a.language)[:255] if a.status.new else None
        ),
        attrs_fn=_episode_attrs,
    ),
    AnbiyaSensorDescription(
        key="read",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda a: len(a.status.read),
        attrs_fn=lambda a: {
            "total": a.status.total,
            "read_today": a.status.read_today,
            "language": a.language,
        },
    ),
    AnbiyaSensorDescription(
        key="progress",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda a: a.status.progress,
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
    hifz = entry.runtime_data.hifz
    for subentry_id in hifz.module_subentries():
        async_add_entities(
            [HifzSensor(hifz, subentry_id, desc) for desc in HIFZ_SENSORS],
            config_subentry_id=subentry_id,
        )
    hadith = entry.runtime_data.hadith
    for subentry_id in hadith.module_subentries():
        async_add_entities(
            [HadithSensor(hadith, subentry_id, desc) for desc in HADITH_SENSORS],
            config_subentry_id=subentry_id,
        )
    fiqh = entry.runtime_data.fiqh
    for subentry_id in fiqh.module_subentries():
        async_add_entities(
            [FiqhSensor(fiqh, subentry_id, desc) for desc in FIQH_SENSORS],
            config_subentry_id=subentry_id,
        )
    for module in STORY_MODULES:
        reading = getattr(entry.runtime_data, module)
        for subentry_id in reading.module_subentries():
            async_add_entities(
                [AnbiyaSensor(reading, subentry_id, desc) for desc in STORY_SENSORS],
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


class HifzSensor(HalaqaHifzEntity, SensorEntity):
    """A hifz sensor."""

    entity_description: HifzSensorDescription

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


class HadithSensor(HalaqaHadithEntity, SensorEntity):
    """A hadith sensor."""

    entity_description: HadithSensorDescription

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


class FiqhSensor(HalaqaFiqhEntity, SensorEntity):
    """A fiqh sensor."""

    entity_description: FiqhSensorDescription

    def __init__(self, coordinator, subentry_id: str, description) -> None:
        """Initialize."""
        super().__init__(coordinator, subentry_id, description.key)
        self.entity_description = description

    @property
    def native_value(self) -> int | float | str | date | None:
        """Return the state."""
        if self.learner.status is None:
            return None
        return self.entity_description.value_fn(self.learner)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return extra attributes."""
        if self.entity_description.attrs_fn is None or self.learner.status is None:
            return None
        return self.entity_description.attrs_fn(self.learner)


class AnbiyaSensor(HalaqaAnbiyaEntity, SensorEntity):
    """An anbiya or sira sensor."""

    entity_description: AnbiyaSensorDescription

    def __init__(self, coordinator, subentry_id: str, description) -> None:
        """Initialize."""
        super().__init__(
            coordinator, subentry_id, f"{coordinator.module}_{description.key}"
        )
        self.entity_description = description

    @property
    def native_value(self) -> int | float | str | None:
        """Return the state."""
        if self.learner.status is None:
            return None
        return self.entity_description.value_fn(self.learner)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return extra attributes."""
        if self.entity_description.attrs_fn is None or self.learner.status is None:
            return None
        return self.entity_description.attrs_fn(self.learner)
