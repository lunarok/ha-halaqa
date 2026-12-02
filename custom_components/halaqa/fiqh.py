"""Fiqh module: study a book of fiqh unit by unit (fasl), then revise it.

The learner follows the book in order (kitab by kitab, unit by unit), leaving
out the kitabs not chosen and the units with a tag left out (for example the
« sensible » ones, kept for a lesson with a teacher). A new unit is offered
every ``days_per_unit`` days; once studied it becomes an item of the shared
spaced-repetition engine (:mod:`.review`), keyed ``fiqh:<unit id>``
(``fiqh:abu_shuja.siyam.01``).

As for the hadiths, nothing is stored about the plan: the next unit is the
first one of the plan not studied yet, and the date of the next one comes
from the day the last one was studied. Changing the book or the pace never
loses progress: each book keeps its own items.

This module is pure (no Home Assistant import) so it can be tested alone.
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass, field
from datetime import date, timedelta
from typing import Final

from .fiqh_library import FiqhBook
from .models import Grade, LearnerData, ReviewItem
from .review import (
    GRADES,
    ReviewSettings,
    due_items,
    grade_item,
    log_review,
    new_item,
    next_due,
    reviewed_on,
    stage,
)

PREFIX: Final = "fiqh:"
KIND: Final = "fiqh"

DEFAULT_DAYS_PER_UNIT: Final = 3
DEFAULT_MAX_INTERVAL: Final = 60
# Units declared as known are spread over this many days at most.
KNOWN_SPREAD_DAYS: Final = 21


def unit_key(unit_id: str) -> str:
    """Return the review item key of a unit."""
    return f"{PREFIX}{unit_id}"


def unit_id_of(key: str) -> str:
    """Return the unit id of a key (``fiqh:x`` or ``x``)."""
    key = str(key)
    return key[len(PREFIX):] if key.startswith(PREFIX) else key


@dataclass(frozen=True, slots=True)
class FiqhPlan:
    """A learner's fiqh settings."""

    book: str
    days_per_unit: int = DEFAULT_DAYS_PER_UNIT
    max_interval: int = DEFAULT_MAX_INTERVAL
    # Kitabs studied, in the book's order; empty means the whole book
    kitabs: tuple[str, ...] = ()
    # Units with one of these tags are left out
    exclude_tags: tuple[str, ...] = ()

    @property
    def review_settings(self) -> ReviewSettings:
        """Return the settings of the review engine."""
        return ReviewSettings(max_interval=self.max_interval)

    def unit_ids(self, book: FiqhBook) -> list[str]:
        """Return the units of the plan, in the order of study."""
        excluded = set(self.exclude_tags)
        return [
            uid
            for kitab in book.kitabs
            if not self.kitabs or kitab.id in self.kitabs
            for uid in kitab.units
            if not excluded.intersection(book.units[uid].tags)
        ]


@dataclass(frozen=True, slots=True)
class DueUnit:
    """A unit to revise today."""

    unit_id: str
    item: ReviewItem
    stage: str
    overdue_days: int


@dataclass(frozen=True, slots=True)
class FiqhStatus:
    """Computed fiqh state of a learner for today."""

    new: list[str]
    learned_today: int
    due: list[DueUnit]
    reviewed_today: int
    learned: list[str]
    total: int
    next_review: date | None
    next_new: date | None
    stages: dict[str, int] = field(default_factory=dict)

    @property
    def progress(self) -> float:
        """Return the share of the plan studied, in percent."""
        return round(100 * len(self.learned) / self.total, 1) if self.total else 0.0

    @property
    def finished(self) -> bool:
        """Return True when every unit of the plan is studied."""
        return len(self.learned) >= self.total

    @property
    def done_today(self) -> bool:
        """Return True when nothing is left to study or revise today."""
        return not self.due and not self.new


def _items(learner: LearnerData, units: Iterable[str]) -> dict[str, ReviewItem]:
    """Return the learner's items of these units, by unit id."""
    return {
        uid: item
        for uid in units
        if (item := learner.review_items.get(unit_key(uid))) is not None
    }


def _learned_on(learner: LearnerData, items: dict[str, ReviewItem]) -> dict[str, date]:
    """Return the day each unit was studied (its first logged review).

    Units declared as already known are not logged on the day they were
    added, so they do not count as studied that day.
    """
    logged = {(e.get("item"), e.get("date")) for e in learner.review_log}
    return {
        uid: item.added
        for uid, item in items.items()
        if (item.key, item.added.isoformat()) in logged
    }


def compute_status(
    plan: FiqhPlan, book: FiqhBook, learner: LearnerData, today: date
) -> FiqhStatus:
    """Return what the learner has to study and revise today."""
    order = plan.unit_ids(book)
    items = _items(learner, order)
    learned = [uid for uid in order if uid in items and items[uid].last_review]
    learned_on = _learned_on(learner, items)
    learned_today = sum(1 for day in learned_on.values() if day == today)

    remaining = [uid for uid in order if uid not in items]
    next_new: date | None = None
    new: list[str] = []
    if remaining and plan.days_per_unit > 0:
        last = max(learned_on.values(), default=None)
        next_new = today if last is None else last + timedelta(days=plan.days_per_unit)
        if next_new <= today:
            next_new = today
            new = remaining[:1]

    due = [
        DueUnit(unit_id_of(item.key), item, stage(item), (today - item.due).days)
        for item in due_items(items.values(), today)
    ]
    stages: dict[str, int] = {}
    for item in items.values():
        st = stage(item)
        stages[st] = stages.get(st, 0) + 1

    keys = {unit_key(uid) for uid in book.units}
    return FiqhStatus(
        new=new,
        learned_today=learned_today,
        due=due,
        reviewed_today=sum(
            1
            for key in reviewed_on(learner.review_log, today, PREFIX)
            if key in keys
        ),
        learned=learned,
        total=len(order),
        next_review=next_due(items.values()),
        next_new=next_new,
        stages=stages,
    )


def review(
    plan: FiqhPlan,
    book: FiqhBook,
    learner: LearnerData,
    key: str,
    grade: Grade,
    today: date,
) -> ReviewItem | None:
    """Grade a unit: a review, or a new unit just studied.

    A new unit graded ``forgotten`` is not studied yet: nothing is recorded
    and None is returned.
    """
    if grade not in GRADES:
        raise ValueError(f"Unknown grade: {grade}")
    uid = unit_id_of(key)
    if uid not in book.units:
        raise ValueError(f"Not a unit of {book.id}: {key}")
    key = unit_key(uid)
    item = learner.review_items.get(key)
    if item is None:
        if grade == "forgotten":
            return None
        item = new_item(key, KIND, today)
        learner.review_items[key] = item
    grade_item(item, grade, today, plan.review_settings)
    log_review(learner.review_log, key, grade, today)
    return item


def default_key(status: FiqhStatus) -> str | None:
    """Return the unit a grade applies to when none is given.

    The most overdue review first, then the new unit.
    """
    if status.due:
        return status.due[0].item.key
    if status.new:
        return unit_key(status.new[0])
    return None


def expand(book: FiqhBook, refs: Iterable[str]) -> list[str]:
    """Return the unit ids named by unit ids, keys or kitab ids, in book order."""
    wanted: set[str] = set()
    for ref in refs:
        ref = unit_id_of(str(ref))
        if ref in book.units:
            wanted.add(ref)
        elif kitab := book.kitab(ref) or book.kitab(ref.removeprefix(f"{book.id}.")):
            wanted.update(kitab.units)
    return [uid for uid in book.unit_ids if uid in wanted]


def add_known(
    plan: FiqhPlan,
    book: FiqhBook,
    learner: LearnerData,
    refs: Iterable[str],
    today: date,
) -> int:
    """Mark units the learner already knows as studied (units or whole kitabs).

    They enter the review engine as already known, with first reviews spread
    over the next days. Returns the number of units added.
    """
    new = [
        uid for uid in expand(book, refs) if unit_key(uid) not in learner.review_items
    ]
    spread = max(1, min(KNOWN_SPREAD_DAYS, plan.max_interval, len(new)))
    for i, uid in enumerate(new):
        offset = 1 + i % spread
        key = unit_key(uid)
        learner.review_items[key] = ReviewItem(
            key=key,
            kind=KIND,
            added=today,
            due=today + timedelta(days=offset),
            interval=max(offset, 3),
            reps=2,
            box=2,
            last_review=today,
            last_grade="good",
        )
    return len(new)


def remove(learner: LearnerData, key: str) -> bool:
    """Remove a unit from the review engine (e.g. marked by mistake)."""
    return learner.review_items.pop(unit_key(unit_id_of(key)), None) is not None
