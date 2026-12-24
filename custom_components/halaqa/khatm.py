"""Khatm (complete reading) planning. Pure functions, no Home Assistant code.

Progress is always kept in pages (``position`` = last page read). The plan's
unit (page, hizb or juz) only decides how the daily portion is rounded: with
juz, every portion ends at the end of a juz.

A hizb can end in the middle of a page. That page counts as read once the hizb
is finished, and the next hizb starts on it again: the page to resume at is
then the last page read, so that no verse is skipped.
"""

from __future__ import annotations

import math
from bisect import bisect_right
from dataclasses import dataclass
from datetime import date, timedelta

from .const import PACE_DAILY, PACE_DAYS, PACE_END_DATE
from .models import CompletedKhatm, KhatmProgress, LearnerData
from .source.base import MushafLayout


@dataclass(frozen=True, slots=True)
class KhatmPlan:
    """A learner's plan, from the learner's settings."""

    unit: str
    pace: str
    days: int | None = None
    end_date: date | None = None
    daily_amount: int | None = None

    def target_end(self, started: date) -> date | None:
        """Return the date the plan should be finished by, if it has one."""
        if self.pace == PACE_DAYS and self.days:
            return started + timedelta(days=self.days - 1)
        if self.pace == PACE_END_DATE:
            return self.end_date
        return None


@dataclass(frozen=True, slots=True)
class KhatmStatus:
    """Everything the entities and the card need about today's reading."""

    started: date
    position: int
    page_count: int
    unit: str
    portion_units: int
    portion_from_page: int | None
    portion_to_page: int | None
    portion_from_unit: int | None  # number of the first hizb, juz... (from 1)
    portion_to_unit: int | None
    # Exact limits, for the units that have them (hizb). No first verse when
    # the portion resumes inside a unit: it starts at the top of the page.
    portion_from_verse: str | None
    portion_to_verse: str | None
    portion_remaining_pages: int
    done_today: bool
    next_page: int | None
    progress: float
    target_end: date | None
    projected_end: date | None
    schedule_delta_pages: int
    finished: date | None

    @property
    def portion_pages(self) -> int:
        """Return the size of today's portion in pages."""
        if self.portion_from_page is None or self.portion_to_page is None:
            return 0
        return self.portion_to_page - self.portion_from_page + 1


class _Units:
    """Helpers to convert between pages and units of a layout."""

    def __init__(self, layout: MushafLayout, unit: str) -> None:
        self.page_count = layout.page_count
        self.starts = layout.unit_start_pages(unit)
        self.ends = layout.unit_end_pages(unit)
        self.verses = layout.unit_verses(unit)

    @property
    def total(self) -> int:
        return len(self.starts)

    def done(self, position: int) -> int:
        """Return the number of complete units at a page position."""
        return bisect_right(self.ends, position)

    def end_page(self, units_done: int) -> int:
        """Return the last page of the first ``units_done`` units."""
        if units_done <= 0:
            return 0
        return self.ends[min(units_done, self.total) - 1]

    def at_unit_start(self, position: int) -> bool:
        """Return True when exactly a number of whole units has been read."""
        return position == self.end_page(self.done(position))

    def resume_page(self, position: int) -> int:
        """Return the page to read next: the last one read if a unit starts on it."""
        if self.at_unit_start(position):
            return self.starts[self.done(position)]
        return position + 1


def compute_status(
    plan: KhatmPlan, progress: KhatmProgress, layout: MushafLayout, today: date
) -> KhatmStatus:
    """Compute today's status of a khatm."""
    units = _Units(layout, plan.unit)
    total_pages = layout.page_count
    position = max(0, min(progress.position, total_pages))
    start_of_day = max(0, min(position - progress.read_on(today), total_pages))
    target_end = plan.target_end(progress.started)
    days_elapsed = max(0, (today - progress.started).days)  # days before today

    if progress.finished or position >= total_pages:
        return KhatmStatus(
            started=progress.started,
            position=total_pages,
            page_count=total_pages,
            unit=plan.unit,
            portion_units=0,
            portion_from_page=None,
            portion_to_page=None,
            portion_from_unit=None,
            portion_to_unit=None,
            portion_from_verse=None,
            portion_to_verse=None,
            portion_remaining_pages=0,
            done_today=True,
            next_page=None,
            progress=100.0,
            target_end=target_end,
            projected_end=progress.finished or today,
            schedule_delta_pages=0,
            finished=progress.finished or today,
        )

    done_at_start = units.done(start_of_day)
    remaining_units = units.total - done_at_start

    if plan.pace == PACE_DAILY:
        per_day = max(1, plan.daily_amount or 1)
        portion_units = min(per_day, remaining_units)
    else:
        days_left = 1
        if target_end is not None:
            days_left = max(1, (target_end - today).days + 1)
        portion_units = math.ceil(remaining_units / days_left)

    portion_to = units.end_page(done_at_start + portion_units)
    portion_from = units.resume_page(start_of_day)
    to_unit = done_at_start + portion_units
    from_verse = to_verse = None
    if units.verses:
        if units.at_unit_start(start_of_day):
            from_verse = units.verses[done_at_start][0]
        to_verse = units.verses[to_unit - 1][1]
    done_today = position >= portion_to

    # Where the plan expects the reader to be, at the end of yesterday and of today
    if plan.pace == PACE_DAILY:
        per_day = max(1, plan.daily_amount or 1)
        expected_yesterday = units.end_page(per_day * days_elapsed)
        expected_today = units.end_page(per_day * (days_elapsed + 1))
    elif target_end is not None:
        total_days = max(1, (target_end - progress.started).days + 1)
        expected_yesterday = round(
            total_pages * min(days_elapsed, total_days) / total_days
        )
        expected_today = round(
            total_pages * min(days_elapsed + 1, total_days) / total_days
        )
    else:
        expected_yesterday = expected_today = position

    if position < expected_yesterday:
        delta = position - expected_yesterday  # behind
    elif position > expected_today:
        delta = position - expected_today  # ahead
    else:
        delta = 0  # on track

    return KhatmStatus(
        started=progress.started,
        position=position,
        page_count=total_pages,
        unit=plan.unit,
        portion_units=portion_units,
        portion_from_page=portion_from,
        portion_to_page=portion_to,
        portion_from_unit=done_at_start + 1,
        portion_to_unit=to_unit,
        portion_from_verse=from_verse,
        portion_to_verse=to_verse,
        portion_remaining_pages=max(0, portion_to - position),
        done_today=done_today,
        next_page=units.resume_page(position),
        progress=round(100 * position / total_pages, 1),
        target_end=target_end,
        projected_end=_projected_end(plan, progress, units, position, today),
        schedule_delta_pages=delta,
        finished=None,
    )


def _projected_end(
    plan: KhatmPlan,
    progress: KhatmProgress,
    units: _Units,
    position: int,
    today: date,
) -> date | None:
    """Project the end date from the plan (daily pace) or the actual pace."""
    remaining = units.page_count - position
    if plan.pace == PACE_DAILY:
        per_day = max(1, plan.daily_amount or 1)
        remaining_units = units.total - units.done(position)
        first_day = today + timedelta(days=1) if progress.read_on(today) > 0 else today
        return first_day + timedelta(days=math.ceil(remaining_units / per_day) - 1)
    days_so_far = (today - progress.started).days + 1
    if position <= 0 or days_so_far <= 0:
        return plan.target_end(progress.started)
    pages_per_day = position / days_so_far
    return today + timedelta(days=math.ceil(remaining / pages_per_day))


def mark_read(
    plan: KhatmPlan,
    learner: LearnerData,
    layout: MushafLayout,
    today: date,
    pages: int | None = None,
    to_page: int | None = None,
) -> KhatmProgress:
    """Record a reading and return the updated progress.

    - no argument: finish today's portion (or read one more unit if it is done)
    - ``pages``: advance by that many pages
    - ``to_page``: set the last page read (also used to correct a mistake)
    """
    if learner.khatm is None or learner.khatm.finished:
        start_khatm(learner, today)
    progress = learner.khatm
    assert progress is not None
    total = layout.page_count
    old = progress.position

    if to_page is not None:
        new = to_page
    elif pages is not None:
        new = old + pages
    else:
        status = compute_status(plan, progress, layout, today)
        if status.done_today:
            units = _Units(layout, plan.unit)
            new = units.end_page(units.done(old) + 1)
        else:
            new = status.portion_to_page or old
    new = max(0, min(new, total))

    if new != old:
        key = today.isoformat()
        progress.log[key] = progress.log.get(key, 0) + (new - old)
        progress.position = new
    if new >= total and progress.finished is None:
        progress.finished = today
        learner.completed_khatms.append(
            CompletedKhatm(started=progress.started, finished=today, pages=total)
        )
    return progress


def start_khatm(learner: LearnerData, today: date) -> KhatmProgress:
    """Start a new khatm from page 1."""
    learner.khatm = KhatmProgress(started=today)
    return learner.khatm
