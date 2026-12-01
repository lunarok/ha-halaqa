"""Tests of the shared spaced-repetition engine."""

from __future__ import annotations

from datetime import date, timedelta

import pytest

from custom_components.halaqa.review import (
    MIN_EASE,
    STAGE_LEARNING,
    STAGE_MATURE,
    STAGE_NEW,
    ReviewSettings,
    due_items,
    grade_item,
    log_review,
    new_item,
    stage,
)

TODAY = date(2026, 12, 1)


def test_good_intervals_grow() -> None:
    """Good grades give 1 day, 3 days, then interval x ease."""
    item = new_item("quran:surah:114", "quran", TODAY)
    assert stage(item) == STAGE_NEW
    day = TODAY
    intervals = []
    for _ in range(5):
        grade_item(item, "good", day, ReviewSettings(max_interval=365))
        intervals.append(item.interval)
        day = item.due
    assert intervals[:2] == [1, 3]
    assert intervals == sorted(intervals)
    assert intervals[-1] > 20
    assert stage(item) == STAGE_MATURE
    assert item.box == 5


def test_max_interval_caps() -> None:
    """Memorized Quran comes back at least every max_interval days."""
    item = new_item("quran:surah:1", "quran", TODAY)
    for _ in range(10):
        grade_item(item, "good", item.due, ReviewSettings(max_interval=30))
    assert item.interval == 30


def test_forgotten_resets() -> None:
    """Forgetting goes back to one day and counts a lapse."""
    item = new_item("quran:surah:1", "quran", TODAY)
    for _ in range(4):
        grade_item(item, "good", item.due)
    ease = item.ease
    grade_item(item, "forgotten", TODAY)
    assert item.interval == 1
    assert item.due == TODAY + timedelta(days=1)
    assert item.lapses == 1
    assert item.reps == 0
    assert item.box == 0
    assert item.ease < ease
    assert stage(item) == STAGE_LEARNING


def test_hesitant_grows_slowly_and_ease_has_a_floor() -> None:
    """Hesitant grows the interval a little; ease never drops below 1.3."""
    item = new_item("quran:surah:1", "quran", TODAY)
    grade_item(item, "good", TODAY)
    grade_item(item, "good", TODAY)
    assert item.interval == 3
    grade_item(item, "hesitant", TODAY)
    assert item.interval == 4
    for _ in range(30):
        grade_item(item, "hesitant", TODAY)
    assert item.ease == MIN_EASE


def test_unknown_grade() -> None:
    """Only the three grades are accepted."""
    with pytest.raises(ValueError):
        grade_item(new_item("x", "quran", TODAY), "perfect", TODAY)  # type: ignore[arg-type]


def test_due_items_order_and_prefix() -> None:
    """Most overdue first; new items and other modules are left out."""
    a = new_item("quran:surah:1", "quran", TODAY)
    b = new_item("quran:surah:2", "quran", TODAY)
    c = new_item("hadith:nawawi40:1", "hadith", TODAY)
    fresh = new_item("quran:surah:3", "quran", TODAY)
    for item, day in ((a, TODAY - timedelta(days=2)), (b, TODAY - timedelta(days=5)), (c, TODAY - timedelta(days=5))):
        grade_item(item, "good", day)
    due = due_items([a, b, c, fresh], TODAY, "quran:")
    assert [i.key for i in due] == ["quran:surah:2", "quran:surah:1"]


def test_log_is_bounded() -> None:
    """The review log keeps only the most recent entries."""
    log: list = []
    for i in range(5010):
        log_review(log, f"k{i}", "good", TODAY)
    assert len(log) == 5000
    assert log[-1]["item"] == "k5009"
