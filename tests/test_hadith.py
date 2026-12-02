"""Tests of the hadith module's engine (pure, no Home Assistant)."""

from __future__ import annotations

from datetime import date, timedelta

import pytest

from custom_components.halaqa.hadith import (
    HADITH_COUNT,
    HadithPlan,
    add_known,
    compute_status,
    default_key,
    hadith_key,
    parse_key,
    remove,
    review,
)
from custom_components.halaqa.hadith_library import CollectionIndex
from custom_components.halaqa.models import LearnerData

TODAY = date(2026, 12, 1)


def test_keys() -> None:
    """Keys are namespaced; numbers and keys both parse, out of range is None."""
    assert hadith_key(7) == "hadith:nawawi40:7"
    assert parse_key("hadith:nawawi40:42") == 42
    assert parse_key(3) == 3
    assert parse_key("5") == 5
    assert parse_key("hadith:nawawi40:43") is None
    assert parse_key("quran:surah:1") is None
    assert parse_key("hadith:other:1") is None


def test_index_has_the_42_hadiths() -> None:
    """The bundled index maps every number to a HadeethEnc id, and no text."""
    index = CollectionIndex.load()
    assert sorted(index.ids) == list(range(1, HADITH_COUNT + 1))
    assert len(set(index.ids.values())) == HADITH_COUNT
    assert index.ids[1] == 66511
    assert index.ids[14] == 4714


def test_one_new_hadith_then_wait() -> None:
    """A new hadith is offered, then the next one only after days_per_hadith days."""
    plan = HadithPlan(days_per_hadith=7)
    learner = LearnerData()
    status = compute_status(plan, learner, TODAY)
    assert status.new == [1]
    assert default_key(status) == "hadith:nawawi40:1"
    assert not status.done_today

    review(plan, learner, "hadith:nawawi40:1", "good", TODAY)
    status = compute_status(plan, learner, TODAY)
    assert status.new == []
    assert status.learned == [1]
    assert status.learned_today == 1
    assert status.next_new == TODAY + timedelta(days=7)
    assert status.done_today
    assert status.progress == round(100 / 42, 1)

    # The day after: the review of hadith 1, no new hadith yet
    status = compute_status(plan, learner, TODAY + timedelta(days=1))
    assert [d.number for d in status.due] == [1]
    assert status.new == []

    # A week later: hadith 2
    status = compute_status(plan, learner, TODAY + timedelta(days=7))
    assert status.new == [2]


def test_late_learner_gets_one_hadith_at_a_time() -> None:
    """Coming back after a month gives one new hadith, not four."""
    plan = HadithPlan(days_per_hadith=7)
    learner = LearnerData()
    review(plan, learner, 1, "good", TODAY)
    status = compute_status(plan, learner, TODAY + timedelta(days=30))
    assert status.new == [2]
    assert status.next_new == TODAY + timedelta(days=30)


def test_forgotten_new_hadith_is_not_learned() -> None:
    """A new hadith graded forgotten stays to learn."""
    plan = HadithPlan()
    learner = LearnerData()
    assert review(plan, learner, 1, "forgotten", TODAY) is None
    assert compute_status(plan, learner, TODAY).new == [1]


def test_review_only() -> None:
    """days_per_hadith 0: no new hadith, only reviews."""
    plan = HadithPlan(days_per_hadith=0)
    status = compute_status(plan, LearnerData(), TODAY)
    assert status.new == []
    assert status.next_new is None
    assert status.done_today


def test_known_hadiths_are_spread_and_do_not_block_new() -> None:
    """Known hadiths go to the reviews over the next days; hadith 3 is offered today."""
    plan = HadithPlan(days_per_hadith=7, max_interval=60)
    learner = LearnerData()
    assert add_known(plan, learner, [2, 1, 1, 99], TODAY) == 2
    status = compute_status(plan, learner, TODAY)
    assert status.learned == [1, 2]
    assert status.learned_today == 0
    assert status.new == [3]
    assert status.due == []
    dues = sorted(i.due for i in learner.review_items.values())
    assert dues == [TODAY + timedelta(days=1), TODAY + timedelta(days=2)]


def test_review_cap_and_remove() -> None:
    """Intervals are capped by max_interval; a hadith can be removed."""
    plan = HadithPlan(max_interval=10)
    learner = LearnerData()
    day = TODAY
    for _ in range(8):
        item = review(plan, learner, 1, "good", day)
        day = item.due
    assert item.interval == 10
    with pytest.raises(ValueError):
        review(plan, learner, "quran:surah:1", "good", TODAY)
    with pytest.raises(ValueError):
        review(plan, learner, 1, "excellent", TODAY)
    assert remove(learner, "hadith:nawawi40:1")
    assert not remove(learner, 1)


def test_finished() -> None:
    """All 42 learned: finished, no new hadith."""
    plan = HadithPlan(days_per_hadith=1)
    learner = LearnerData()
    add_known(plan, learner, range(1, HADITH_COUNT + 1), TODAY)
    status = compute_status(plan, learner, TODAY)
    assert status.finished
    assert status.new == []
    assert status.progress == 100.0


def test_short_titles_in_every_language() -> None:
    """Each of the 42 hadiths has a short title in the four languages."""
    from custom_components.halaqa.hadith_library import LANGUAGES, CollectionIndex

    index = CollectionIndex.load()
    assert sorted(index.titles) == list(range(1, HADITH_COUNT + 1))
    for number, titles in index.titles.items():
        for language in LANGUAGES:
            assert titles.get(language, "").strip(), (number, language)
            assert len(titles[language]) <= 60, (number, language)
    assert index.short_title(1, "fr") == "Les actes ne valent que par les intentions"
    assert index.short_title(1, "de") == "Actions are judged by intentions"


def test_collection_numbers_and_keys() -> None:
    """Another collection keeps its own numbers and keys, apart from An-Nawawi's."""
    from custom_components.halaqa.hadith import key_collection

    plan = HadithPlan(collection="ibn_rajab", numbers=tuple(range(43, 51)))
    learner = LearnerData()
    today = date(2026, 12, 1)
    status = compute_status(plan, learner, today)
    assert status.new == [43]
    assert status.total == 8
    assert default_key(status) == "hadith:ibn_rajab:43"
    assert plan.parse("hadith:ibn_rajab:44") == 44
    assert plan.parse("hadith:nawawi40:44") is None
    assert plan.parse(3) is None
    assert key_collection("hadith:ibn_rajab:44") == "ibn_rajab"

    review(plan, learner, 43, "good", today)
    assert "hadith:ibn_rajab:43" in learner.review_items
    # An-Nawawi's progress is not touched
    assert compute_status(HadithPlan(), learner, today).learned == []
    assert add_known(plan, learner, [45, 3, 50], today) == 2
    assert compute_status(plan, learner, today).learned == [43, 45, 50]
    assert remove(learner, "hadith:ibn_rajab:45", plan)
    assert not remove(learner, "hadith:ibn_rajab:45")
