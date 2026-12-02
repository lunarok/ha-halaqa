"""Hadith module: learn a collection of hadiths one by one, then revise them.

A learner follows one collection (An-Nawawi's forty hadiths by default) in
its order. A new hadith is offered every ``days_per_hadith`` days (a week by
default, the usual pace of a halaqa); once learned it becomes an item of the
shared spaced-repetition engine (:mod:`.review`), keyed
``hadith:<collection>:<n>`` (``hadith:nawawi40:1``). A hadith keeps its usual
number in its collection: Ibn Rajab's additions are numbered 43 to 50.

Nothing is stored about the plan itself: the next hadith is the first one of
the collection not learned yet, and the date of the next one comes from the
day the last one was learned. Changing the pace never loses progress.

This module is pure (no Home Assistant import) so it can be tested alone.
"""

from __future__ import annotations

import re
from collections.abc import Iterable
from dataclasses import dataclass, field
from datetime import date, timedelta
from typing import Final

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

PREFIX: Final = "hadith:"
KIND: Final = "hadith"
# The collection of the subentries made before there were several
COLLECTION: Final = "nawawi40"
HADITH_COUNT: Final = 42
NAWAWI_NUMBERS: Final = tuple(range(1, HADITH_COUNT + 1))

DEFAULT_DAYS_PER_HADITH: Final = 7
DEFAULT_MAX_INTERVAL: Final = 60
# Hadiths declared as known are spread over this many days at most.
KNOWN_SPREAD_DAYS: Final = 14

_KEY = re.compile(r"^hadith:([a-z0-9_]+):(\d+)$")


def hadith_key(number: int, collection: str = COLLECTION) -> str:
    """Return the review item key of a hadith of a collection."""
    return f"{PREFIX}{collection}:{number}"


def key_collection(key: str) -> str | None:
    """Return the collection named in a hadith key, or None."""
    match = _KEY.match(str(key))
    return match[1] if match else None


def parse_key(
    key: str | int,
    collection: str = COLLECTION,
    numbers: Iterable[int] = NAWAWI_NUMBERS,
) -> int | None:
    """Return the number of a hadith of a collection from its key, or None.

    A bare number (``3`` or ``"3"``) is taken as a number of the collection.
    """
    if isinstance(key, int) or (isinstance(key, str) and key.isdigit()):
        number = int(key)
    elif (match := _KEY.match(str(key))) and match[1] == collection:
        number = int(match[2])
    else:
        return None
    return number if number in numbers else None


@dataclass(frozen=True, slots=True)
class HadithPlan:
    """A learner's hadith settings."""

    days_per_hadith: int = DEFAULT_DAYS_PER_HADITH
    max_interval: int = DEFAULT_MAX_INTERVAL
    collection: str = COLLECTION
    # Numbers of the collection's hadiths, in learning order
    numbers: tuple[int, ...] = NAWAWI_NUMBERS

    @property
    def review_settings(self) -> ReviewSettings:
        """Return the settings of the review engine."""
        return ReviewSettings(max_interval=self.max_interval)

    @property
    def prefix(self) -> str:
        """Return the prefix of the collection's item keys."""
        return f"{PREFIX}{self.collection}:"

    def key(self, number: int) -> str:
        """Return the item key of a hadith of the collection."""
        return hadith_key(number, self.collection)

    def parse(self, key: str | int) -> int | None:
        """Return the number of a hadith of the collection, or None."""
        return parse_key(key, self.collection, self.numbers)


@dataclass(frozen=True, slots=True)
class DueHadith:
    """A hadith to revise today."""

    number: int
    item: ReviewItem
    stage: str
    overdue_days: int


@dataclass(frozen=True, slots=True)
class HadithStatus:
    """Computed hadith state of a learner for today."""

    new: list[int]
    learned_today: int
    due: list[DueHadith]
    reviewed_today: int
    learned: list[int]
    next_review: date | None
    next_new: date | None
    stages: dict[str, int] = field(default_factory=dict)
    total: int = HADITH_COUNT
    collection: str = COLLECTION

    @property
    def progress(self) -> float:
        """Return the share of the collection learned, in percent."""
        return round(100 * len(self.learned) / self.total, 1)

    @property
    def finished(self) -> bool:
        """Return True when every hadith of the collection is learned."""
        return len(self.learned) >= self.total

    @property
    def done_today(self) -> bool:
        """Return True when nothing is left to learn or revise today."""
        return not self.due and not self.new


def _items(plan: HadithPlan, learner: LearnerData) -> dict[int, ReviewItem]:
    """Return the learner's items of the plan's collection, by number."""
    items = {}
    for key, item in learner.review_items.items():
        if key.startswith(plan.prefix) and (number := plan.parse(key)) is not None:
            items[number] = item
    return items


def _learned_on(learner: LearnerData, items: dict[int, ReviewItem]) -> dict[int, date]:
    """Return the day each hadith was learned (its first logged review).

    Hadiths declared as already known are not logged on the day they were
    added, so they do not count as learned that day.
    """
    logged = {(e.get("item"), e.get("date")) for e in learner.review_log}
    return {
        number: item.added
        for number, item in items.items()
        if (item.key, item.added.isoformat()) in logged
    }


def compute_status(plan: HadithPlan, learner: LearnerData, today: date) -> HadithStatus:
    """Return what the learner has to learn and revise today."""
    items = _items(plan, learner)
    order = {n: i for i, n in enumerate(plan.numbers)}
    learned = sorted(
        (n for n, i in items.items() if i.last_review is not None), key=order.get
    )
    learned_on = _learned_on(learner, items)
    learned_today = sum(1 for day in learned_on.values() if day == today)

    learned_set = set(learned)
    remaining = [n for n in plan.numbers if n not in learned_set]
    next_new: date | None = None
    new: list[int] = []
    if remaining and plan.days_per_hadith > 0:
        last = max(learned_on.values(), default=None)
        next_new = (
            today if last is None else last + timedelta(days=plan.days_per_hadith)
        )
        if next_new <= today:
            next_new = today
            new = remaining[:1]

    due = []
    for item in due_items(items.values(), today):
        number = plan.parse(item.key)
        if number is None:
            continue
        due.append(DueHadith(number, item, stage(item), (today - item.due).days))

    stages: dict[str, int] = {}
    for item in items.values():
        st = stage(item)
        stages[st] = stages.get(st, 0) + 1

    return HadithStatus(
        new=new,
        learned_today=learned_today,
        due=due,
        reviewed_today=len(reviewed_on(learner.review_log, today, plan.prefix)),
        learned=learned,
        next_review=next_due(items.values()),
        next_new=next_new,
        stages=stages,
        total=len(plan.numbers),
        collection=plan.collection,
    )


def review(
    plan: HadithPlan,
    learner: LearnerData,
    key: str | int,
    grade: Grade,
    today: date,
) -> ReviewItem | None:
    """Grade a hadith: a review, or a new hadith just learned.

    A new hadith graded ``forgotten`` is not learned yet: nothing is recorded
    and None is returned.
    """
    if grade not in GRADES:
        raise ValueError(f"Unknown grade: {grade}")
    number = plan.parse(key)
    if number is None:
        raise ValueError(f"Not a hadith of the collection: {key}")
    key = plan.key(number)
    item = learner.review_items.get(key)
    if item is None:
        if grade == "forgotten":
            return None
        item = new_item(key, KIND, today)
        learner.review_items[key] = item
    grade_item(item, grade, today, plan.review_settings)
    log_review(learner.review_log, key, grade, today)
    return item


def default_key(status: HadithStatus) -> str | None:
    """Return the hadith a grade applies to when none is given.

    The most overdue review first, then the new hadith.
    """
    if status.due:
        return status.due[0].item.key
    if status.new:
        return hadith_key(status.new[0], status.collection)
    return None


def add_known(
    plan: HadithPlan, learner: LearnerData, numbers: Iterable[int], today: date
) -> int:
    """Mark hadiths the learner already knows as learned.

    They enter the review engine as already known, with first reviews spread
    over the next days. Returns the number of hadiths added.
    """
    wanted = set(numbers)
    new = [
        n
        for n in plan.numbers
        if n in wanted and plan.key(n) not in learner.review_items
    ]
    spread = max(1, min(KNOWN_SPREAD_DAYS, plan.max_interval, len(new)))
    for i, number in enumerate(new):
        offset = 1 + i % spread
        key = plan.key(number)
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


def remove(
    learner: LearnerData, key: str | int, plan: HadithPlan | None = None
) -> bool:
    """Remove a hadith from the review engine (e.g. marked by mistake)."""
    plan = plan or HadithPlan()
    number = plan.parse(key)
    if number is None:
        return False
    return learner.review_items.pop(plan.key(number), None) is not None
