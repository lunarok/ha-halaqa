"""Tests of the khatm planning logic (no Home Assistant needed)."""

from __future__ import annotations

from datetime import date

from custom_components.halaqa.const import (
    PACE_DAILY,
    PACE_DAYS,
    PACE_END_DATE,
    UNIT_JUZ,
    UNIT_PAGE,
)
from custom_components.halaqa.khatm import (
    KhatmPlan,
    compute_status,
    mark_read,
    start_khatm,
)
from custom_components.halaqa.models import LearnerData
from custom_components.halaqa.source.bundled import MADANI_JUZ_START_PAGES, MadaniLayout

LAYOUT = MadaniLayout()
D0 = date(2026, 12, 1)


def _learner() -> LearnerData:
    learner = LearnerData()
    start_khatm(learner, D0)
    return learner


def test_juz_start_pages() -> None:
    """Juz 2 starts on page 22, juz 30 on page 582."""
    assert len(MADANI_JUZ_START_PAGES) == 30
    assert MADANI_JUZ_START_PAGES[1] == 22
    assert MADANI_JUZ_START_PAGES[-1] == 582


def test_thirty_days_in_pages() -> None:
    """604 pages in 30 days: 21 pages on day one."""
    plan = KhatmPlan(unit=UNIT_PAGE, pace=PACE_DAYS, days=30)
    learner = _learner()
    status = compute_status(plan, learner.khatm, LAYOUT, D0)
    assert (status.portion_from_page, status.portion_to_page) == (1, 21)
    assert not status.done_today
    assert status.target_end == date(2026, 12, 30)
    assert status.schedule_delta_pages == 0


def test_thirty_days_in_juz_follows_juz_boundaries() -> None:
    """With juz as unit, the portion is exactly one juz."""
    plan = KhatmPlan(unit=UNIT_JUZ, pace=PACE_DAYS, days=30)
    learner = _learner()
    status = compute_status(plan, learner.khatm, LAYOUT, D0)
    assert (status.portion_from_page, status.portion_to_page) == (1, 21)
    mark_read(plan, learner, LAYOUT, D0)
    status = compute_status(plan, learner.khatm, LAYOUT, date(2026, 12, 2))
    assert (status.portion_from_page, status.portion_to_page) == (22, 41)


def test_portion_does_not_shrink_after_reading() -> None:
    """Reading part of the portion keeps the same portion for the day."""
    plan = KhatmPlan(unit=UNIT_PAGE, pace=PACE_DAYS, days=30)
    learner = _learner()
    mark_read(plan, learner, LAYOUT, D0, pages=5)
    status = compute_status(plan, learner.khatm, LAYOUT, D0)
    assert (status.portion_from_page, status.portion_to_page) == (1, 21)
    assert status.portion_remaining_pages == 16


def test_mark_read_twice_reads_one_more_unit() -> None:
    """Pressing "read" again after the portion advances by one unit."""
    plan = KhatmPlan(unit=UNIT_JUZ, pace=PACE_DAILY, daily_amount=1)
    learner = _learner()
    mark_read(plan, learner, LAYOUT, D0)
    assert learner.khatm.position == 21
    mark_read(plan, learner, LAYOUT, D0)
    assert learner.khatm.position == 41
    status = compute_status(plan, learner.khatm, LAYOUT, D0)
    assert status.schedule_delta_pages == 20  # one juz ahead


def test_behind_schedule() -> None:
    """Nothing read for two days: behind by two days of reading."""
    plan = KhatmPlan(unit=UNIT_PAGE, pace=PACE_DAYS, days=30)
    learner = _learner()
    status = compute_status(plan, learner.khatm, LAYOUT, date(2026, 12, 3))
    assert status.schedule_delta_pages == -round(604 * 2 / 30)
    # The remaining pages are spread over the remaining 28 days
    assert status.portion_to_page == 22


def test_end_date_plan() -> None:
    """A plan ending at a date (e.g. the end of Ramadan)."""
    plan = KhatmPlan(unit=UNIT_JUZ, pace=PACE_END_DATE, end_date=date(2026, 12, 15))
    learner = _learner()
    status = compute_status(plan, learner.khatm, LAYOUT, D0)
    assert status.portion_units == 2  # 30 juz in 15 days


def test_completion_is_recorded() -> None:
    """Reaching the last page finishes the khatm and records it."""
    plan = KhatmPlan(unit=UNIT_PAGE, pace=PACE_DAILY, daily_amount=20)
    learner = _learner()
    mark_read(plan, learner, LAYOUT, D0, to_page=604)
    status = compute_status(plan, learner.khatm, LAYOUT, D0)
    assert status.finished == D0
    assert status.progress == 100.0
    assert len(learner.completed_khatms) == 1
    # Reading again starts a new khatm
    mark_read(plan, learner, LAYOUT, date(2026, 12, 2), pages=3)
    assert learner.khatm.started == date(2026, 12, 2)
    assert learner.khatm.position == 3


def test_correction_goes_back() -> None:
    """to_page can move the position backwards."""
    plan = KhatmPlan(unit=UNIT_PAGE, pace=PACE_DAYS, days=30)
    learner = _learner()
    mark_read(plan, learner, LAYOUT, D0, pages=30)
    mark_read(plan, learner, LAYOUT, D0, to_page=10)
    assert learner.khatm.position == 10
    assert learner.khatm.read_on(D0) == 10


def test_learner_data_roundtrip() -> None:
    """The stored format survives serialization."""
    plan = KhatmPlan(unit=UNIT_PAGE, pace=PACE_DAYS, days=30)
    learner = _learner()
    mark_read(plan, learner, LAYOUT, D0, pages=7)
    assert LearnerData.from_dict(learner.as_dict()).as_dict() == learner.as_dict()
