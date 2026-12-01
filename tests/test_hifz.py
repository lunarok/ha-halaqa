"""Tests of the hifz module (plan, today's work, known surahs)."""

from __future__ import annotations

from datetime import date, timedelta

import pytest

from custom_components.halaqa.hifz import (
    DIRECTION_FORWARD,
    DIRECTION_REVERSE,
    SEGMENT_PAGE,
    SEGMENT_SURAH,
    SEGMENT_VERSES,
    HifzPlan,
    Mushaf,
    Passage,
    add_known_surahs,
    compute_status,
    default_key,
    remove,
    review,
)
from custom_components.halaqa.hifz import VerseRef
from custom_components.halaqa.models import LearnerData
from custom_components.halaqa.source.bundled import DATA_FILE, _load

TODAY = date(2026, 12, 1)


@pytest.fixture(scope="module")
def mushaf() -> Mushaf:
    """The real Madani mushaf index (built like async_build_mushaf does)."""
    data = _load(DATA_FILE)
    return Mushaf(
        [VerseRef(v.surah, v.ayah, v.page) for page in data.pages for v in page]
    )


def test_mushaf_index(mushaf: Mushaf) -> None:
    """6236 verses, 114 surahs."""
    assert mushaf.total_verses == 6236
    assert len(mushaf.ayah_counts) == 114
    assert mushaf.ayah_counts[2] == 286


def test_keys_round_trip(mushaf: Mushaf) -> None:
    """Keys parse back; a range over a whole surah is the surah key."""
    assert mushaf.parse_key("quran:surah:67") == Passage(67, 1, 30, whole_surah=True)
    assert mushaf.parse_key("quran:range:2:255-2:257") == Passage(2, 255, 257)
    assert mushaf.parse_key("quran:range:112:1-112:4").key == "quran:surah:112"
    assert mushaf.parse_key("quran:range:2:1-3:5") is None
    assert mushaf.parse_key("quran:range:2:280-2:290") is None
    assert mushaf.parse_key("hadith:nawawi40:1") is None


def test_page_segments(mushaf: Mushaf) -> None:
    """Al-Baqara starts with verses 1-5 on page 2; short surahs stay whole."""
    passages = mushaf.surah_passages(2, SEGMENT_PAGE)
    assert passages[0] == Passage(2, 1, 5)
    assert passages[-1].end == 286
    assert sum(p.verse_count for p in passages) == 286
    assert mushaf.surah_passages(112, SEGMENT_PAGE) == [Passage(112, 1, 4, True)]


def test_verse_segments(mushaf: Mushaf) -> None:
    """Fixed-size passages, the last one shorter."""
    passages = mushaf.surah_passages(67, SEGMENT_VERSES, 7)
    assert [(p.start, p.end) for p in passages] == [
        (1, 7), (8, 14), (15, 21), (22, 28), (29, 30)
    ]


def test_plan_order(mushaf: Mushaf) -> None:
    """Reverse starts with An-Nas and ends with Al-Fatiha; forward the opposite."""
    reverse = mushaf.plan(SEGMENT_SURAH, DIRECTION_REVERSE)
    assert [p.surah for p in reverse[:3]] == [114, 113, 112]
    assert reverse[-1].surah == 1
    forward = mushaf.plan(SEGMENT_SURAH, DIRECTION_FORWARD)
    assert [p.surah for p in forward[:2]] == [1, 2]


def test_daily_flow(mushaf: Mushaf) -> None:
    """Learn a new passage, then review it the next day."""
    plan = HifzPlan(segment=SEGMENT_SURAH, new_per_day=2)
    learner = LearnerData()
    status = compute_status(mushaf, plan, learner, TODAY)
    assert [p.surah for p in status.new_passages] == [114, 113]
    assert not status.due
    assert default_key(status) == "quran:surah:114"

    review(mushaf, plan, learner, "quran:surah:114", "good", TODAY)
    status = compute_status(mushaf, plan, learner, TODAY)
    assert [p.surah for p in status.new_passages] == [113]
    assert status.learned_today == 1
    assert status.memorized_surahs == [114]
    assert status.memorized_verses == 6
    assert status.reviewed_today == 1
    assert not status.done_today

    review(mushaf, plan, learner, "quran:surah:113", "hesitant", TODAY)
    assert compute_status(mushaf, plan, learner, TODAY).done_today

    tomorrow = TODAY + timedelta(days=1)
    status = compute_status(mushaf, plan, learner, tomorrow)
    assert {d.passage.surah for d in status.due} == {113, 114}
    assert [p.surah for p in status.new_passages] == [112, 111]
    assert default_key(status) == status.due[0].item.key


def test_new_passage_forgotten_is_not_learned(mushaf: Mushaf) -> None:
    """Grading a new passage « forgotten » records nothing."""
    learner = LearnerData()
    assert review(mushaf, HifzPlan(), learner, "quran:surah:114", "forgotten", TODAY) is None
    assert not learner.review_items
    with pytest.raises(ValueError):
        review(mushaf, HifzPlan(), learner, "quran:surah:200", "good", TODAY)


def test_known_surahs(mushaf: Mushaf) -> None:
    """Known surahs are spread over the next days and skipped by the plan."""
    plan = HifzPlan(segment=SEGMENT_SURAH, new_per_day=1)
    learner = LearnerData()
    juz_amma = range(78, 115)
    assert add_known_surahs(mushaf, plan, learner, juz_amma, TODAY) == 37
    # Idempotent
    assert add_known_surahs(mushaf, plan, learner, juz_amma, TODAY) == 0
    dues = {item.due for item in learner.review_items.values()}
    assert min(dues) == TODAY + timedelta(days=1)
    assert max(dues) == TODAY + timedelta(days=14)
    status = compute_status(mushaf, plan, learner, TODAY)
    assert status.new_passages[0].surah == 77
    assert not status.due
    assert len(status.memorized_surahs) == 37
    assert remove(learner, "quran:surah:114")
    assert not remove(learner, "quran:surah:114")


def test_plan_change_keeps_progress(mushaf: Mushaf) -> None:
    """Passages memorized with one size still count with another size."""
    learner = LearnerData()
    by_surah = HifzPlan(segment=SEGMENT_SURAH)
    review(mushaf, by_surah, learner, "quran:surah:67", "good", TODAY)
    by_verses = HifzPlan(segment=SEGMENT_VERSES, verses_per_passage=5, direction=DIRECTION_FORWARD)
    status = compute_status(mushaf, by_verses, learner, TODAY + timedelta(days=1))
    assert status.memorized_surahs == [67]
    assert status.new_passages[0] == Passage(1, 1, 5)
