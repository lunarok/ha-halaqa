"""Shared spaced-repetition engine ("murāja'a") of Halaqa.

Used by every module that asks the learner to remember something: hifz
(Quran passages) now, hadith and fiqh later. It only knows about
:class:`~.models.ReviewItem` objects and their namespaced keys
(``quran:...``, ``hadith:...``, ``fiqh:...``); what an item *is* (verses, a
hadith, a fiqh card) is up to the module.

The algorithm is a simplified SM-2 with the three grades the teacher uses
after a recitation:

* ``good`` ("bien su"): the interval grows (1 day, then 3, then interval x
  ease), the Leitner box goes up.
* ``hesitant`` ("hésitant"): the interval grows only a little (x 1.2), the
  ease drops, the box stays.
* ``forgotten`` ("oublié"): back to 1 day, the ease drops more, the box goes
  back to 0 and a lapse is counted.

Intervals are capped by ``max_interval``: memorized Quran must be revised
regularly however well it is known, so the cap is lower than in usual
flashcard software.
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass
from datetime import date, timedelta
from typing import Any, Final

from .models import Grade, ReviewItem, ReviewKind

GRADES: Final[tuple[Grade, ...]] = ("good", "hesitant", "forgotten")

MIN_EASE: Final = 1.3
MAX_EASE: Final = 3.0
DEFAULT_EASE: Final = 2.5
DEFAULT_MAX_INTERVAL: Final = 60
MAX_BOX: Final = 7
# Review log entries kept per learner (older ones are dropped)
LOG_LIMIT: Final = 5000

# Stages shown to the learner, by interval in days
STAGE_NEW: Final = "new"
STAGE_LEARNING: Final = "learning"  # interval < 7 days
STAGE_YOUNG: Final = "young"  # 7 to 20 days
STAGE_MATURE: Final = "mature"  # 21 days and more
MATURE_DAYS: Final = 21
YOUNG_DAYS: Final = 7


@dataclass(frozen=True, slots=True)
class ReviewSettings:
    """Tuning of the engine, per module or per learner."""

    max_interval: int = DEFAULT_MAX_INTERVAL


def new_item(key: str, kind: ReviewKind, today: date) -> ReviewItem:
    """Return an item never reviewed, due today."""
    return ReviewItem(key=key, kind=kind, added=today, due=today)


def grade_item(
    item: ReviewItem,
    grade: Grade,
    today: date,
    settings: ReviewSettings = ReviewSettings(),
) -> ReviewItem:
    """Apply a grade to an item (in place) and return it.

    Reviewing an item before it is due is allowed (the learner revised
    early): the new interval is computed from the planned one, as in SM-2.
    """
    if grade not in GRADES:
        raise ValueError(f"Unknown grade: {grade}")

    if grade == "forgotten":
        item.lapses += 1
        item.reps = 0
        item.interval = 1
        item.ease = max(MIN_EASE, item.ease - 0.2)
        item.box = 0
    elif grade == "hesitant":
        item.interval = 1 if item.reps == 0 else max(1, round(item.interval * 1.2))
        item.reps += 1
        item.ease = max(MIN_EASE, item.ease - 0.15)
    else:
        if item.reps == 0:
            item.interval = 1
        elif item.reps == 1:
            item.interval = 3
        else:
            item.interval = max(item.interval + 1, round(item.interval * item.ease))
        item.reps += 1
        item.ease = min(MAX_EASE, item.ease + 0.05)
        item.box = min(MAX_BOX, item.box + 1)

    item.interval = min(item.interval, settings.max_interval)
    item.due = today + timedelta(days=item.interval)
    item.last_review = today
    item.last_grade = grade
    return item


def stage(item: ReviewItem) -> str:
    """Return the learning stage of an item."""
    if item.last_review is None:
        return STAGE_NEW
    if item.interval >= MATURE_DAYS:
        return STAGE_MATURE
    if item.interval >= YOUNG_DAYS:
        return STAGE_YOUNG
    return STAGE_LEARNING


def due_items(
    items: Iterable[ReviewItem], today: date, prefix: str = ""
) -> list[ReviewItem]:
    """Return the items due today or overdue, most overdue first.

    ``prefix`` keeps one module's items (e.g. ``quran:``). Items never
    reviewed are not "due": they are new content, handled by each module's
    own plan.
    """
    due = [
        item
        for item in items
        if item.key.startswith(prefix)
        and item.last_review is not None
        and item.due <= today
    ]
    # Most overdue first, then the weakest (lowest ease)
    due.sort(key=lambda item: (item.due, item.ease, item.key))
    return due


def reviewed_on(log: Iterable[dict[str, Any]], day: date, prefix: str = "") -> set[str]:
    """Return the keys of the items reviewed on a given day."""
    iso = day.isoformat()
    return {
        entry["item"]
        for entry in log
        if entry.get("date") == iso and str(entry.get("item", "")).startswith(prefix)
    }


def log_review(log: list[dict[str, Any]], key: str, grade: Grade, today: date) -> None:
    """Append a review to a learner's log, keeping the last LOG_LIMIT."""
    log.append({"item": key, "date": today.isoformat(), "grade": grade})
    if len(log) > LOG_LIMIT:
        del log[: len(log) - LOG_LIMIT]


def next_due(items: Iterable[ReviewItem], prefix: str = "") -> date | None:
    """Return the next date with a review, or None without reviewed items."""
    dates = [
        item.due
        for item in items
        if item.key.startswith(prefix) and item.last_review is not None
    ]
    return min(dates) if dates else None
