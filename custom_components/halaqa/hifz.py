"""Hifz (memorization) module: what to learn today, what to revise.

The learner memorizes the Quran **passage by passage**, in the order of a
plan (from An-Nas backwards, the usual way, or from Al-Fatiha forwards).
Each memorized passage becomes an item of the shared spaced-repetition engine
(:mod:`.review`), keyed ``quran:surah:<n>`` (whole surah) or
``quran:range:<s>:<a>-<s>:<b>`` (verses a to b of surah s).

Nothing is stored about the plan itself: the next passages to learn are the
first ones of the plan whose verses are not all memorized yet. So changing
the plan (passage size, direction) never loses progress.

This module is pure (no Home Assistant import) so it can be tested alone.
"""

from __future__ import annotations

import re
from collections.abc import Iterable, Sequence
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

PREFIX: Final = "quran:"
KIND: Final = "quran"

SEGMENT_SURAH: Final = "surah"
SEGMENT_PAGE: Final = "page"
SEGMENT_VERSES: Final = "verses"
# Beginner mode first: 5 verses at a time, then a page, then a whole surah
SEGMENTS: Final = [SEGMENT_VERSES, SEGMENT_PAGE, SEGMENT_SURAH]
DEFAULT_SEGMENT: Final = SEGMENT_VERSES

DIRECTION_REVERSE: Final = "reverse"  # An-Nas -> Al-Baqara, juz 'Amma first
DIRECTION_FORWARD: Final = "forward"  # Al-Fatiha -> An-Nas
DIRECTIONS: Final = [DIRECTION_REVERSE, DIRECTION_FORWARD]

# Known surahs are spread over this many days at most, so that declaring
# what one already knows does not create a mountain of reviews tomorrow.
KNOWN_SPREAD_DAYS: Final = 14

_RANGE = re.compile(r"^quran:range:(\d+):(\d+)-(\d+):(\d+)$")
_SURAH = re.compile(r"^quran:surah:(\d+)$")


@dataclass(frozen=True, slots=True, order=True)
class Passage:
    """Verses ``start`` to ``end`` of a surah."""

    surah: int
    start: int
    end: int
    whole_surah: bool = False

    @property
    def key(self) -> str:
        """Return the review item key."""
        if self.whole_surah:
            return f"quran:surah:{self.surah}"
        return f"quran:range:{self.surah}:{self.start}-{self.surah}:{self.end}"

    @property
    def verse_count(self) -> int:
        """Return the number of verses."""
        return self.end - self.start + 1

    def verses(self) -> Iterable[tuple[int, int]]:
        """Return the (surah, ayah) pairs of the passage."""
        return ((self.surah, a) for a in range(self.start, self.end + 1))


@dataclass(frozen=True, slots=True)
class VerseRef:
    """Where a verse is in the mushaf."""

    surah: int
    ayah: int
    page: int


class Mushaf:
    """Verse counts and pages of the mushaf, to cut it into passages."""

    def __init__(self, verses: Sequence[VerseRef]) -> None:
        """Initialize from every verse, in mushaf order."""
        self.verses = list(verses)
        self.ayah_counts: dict[int, int] = {}
        for ref in self.verses:
            self.ayah_counts[ref.surah] = max(
                self.ayah_counts.get(ref.surah, 0), ref.ayah
            )
        self.total_verses = len(self.verses)

    def parse_key(self, key: str) -> Passage | None:
        """Return the passage of a review item key, None if not a Quran key."""
        if match := _SURAH.match(key):
            surah = int(match[1])
            if surah not in self.ayah_counts:
                return None
            return Passage(surah, 1, self.ayah_counts[surah], whole_surah=True)
        if match := _RANGE.match(key):
            s1, a1, s2, a2 = (int(g) for g in match.groups())
            count = self.ayah_counts.get(s1, 0)
            if s1 != s2 or not 1 <= a1 <= a2 <= count:
                return None
            return Passage(s1, a1, a2, whole_surah=(a1 == 1 and a2 == count))
        return None

    def surah_passages(
        self, surah: int, segment: str, verses_per_passage: int = 5
    ) -> list[Passage]:
        """Cut one surah into passages."""
        count = self.ayah_counts[surah]
        if segment == SEGMENT_SURAH or count <= 0:
            return [Passage(surah, 1, count, whole_surah=True)]
        if segment == SEGMENT_VERSES:
            size = max(1, verses_per_passage)
            passages = [
                Passage(surah, a, min(a + size - 1, count))
                for a in range(1, count + 1, size)
            ]
        else:  # page: the part of the surah on each page
            passages = []
            start = None
            page = None
            for ref in self.verses:
                if ref.surah != surah:
                    continue
                if ref.page != page:
                    if start is not None:
                        passages.append(Passage(surah, start, ref.ayah - 1))
                    start, page = ref.ayah, ref.page
            if start is not None:
                passages.append(Passage(surah, start, count))
        if len(passages) == 1:
            return [Passage(surah, 1, count, whole_surah=True)]
        return passages

    def plan(
        self, segment: str, direction: str, verses_per_passage: int = 5
    ) -> list[Passage]:
        """Return every passage of the Quran in the order of the plan.

        In the reverse order surahs go from An-Nas to Al-Baqara, then
        Al-Fatiha; verses inside a surah always go forwards.
        """
        surahs = sorted(self.ayah_counts)
        if direction == DIRECTION_REVERSE:
            surahs = sorted((s for s in surahs if s != 1), reverse=True) + [1]
        return [
            passage
            for surah in surahs
            for passage in self.surah_passages(surah, segment, verses_per_passage)
        ]


@dataclass(frozen=True, slots=True)
class HifzPlan:
    """A learner's hifz settings."""

    segment: str = DEFAULT_SEGMENT
    direction: str = DIRECTION_REVERSE
    verses_per_passage: int = 5
    new_per_day: int = 1
    max_interval: int = 30

    @property
    def review_settings(self) -> ReviewSettings:
        """Return the settings of the review engine."""
        return ReviewSettings(max_interval=self.max_interval)


@dataclass(frozen=True, slots=True)
class DueReview:
    """A passage to revise today."""

    passage: Passage
    item: ReviewItem
    stage: str
    overdue_days: int


@dataclass(frozen=True, slots=True)
class HifzStatus:
    """Computed hifz state of a learner for today."""

    new_passages: list[Passage]
    learned_today: int
    new_per_day: int
    due: list[DueReview]
    reviewed_today: int
    memorized_verses: int
    total_verses: int
    memorized_surahs: list[int]
    next_review: date | None
    stages: dict[str, int] = field(default_factory=dict)
    plan_finished: bool = False

    @property
    def progress(self) -> float:
        """Return the share of the Quran memorized, in percent."""
        if not self.total_verses:
            return 0.0
        return round(100 * self.memorized_verses / self.total_verses, 2)

    @property
    def done_today(self) -> bool:
        """Return True when nothing is left to learn or revise today."""
        return not self.due and not self.new_passages


def covered_verses(mushaf: Mushaf, items: Iterable[ReviewItem]) -> set[tuple[int, int]]:
    """Return the verses covered by memorized Quran items."""
    covered: set[tuple[int, int]] = set()
    for item in items:
        if item.last_review is None:
            continue
        if passage := mushaf.parse_key(item.key):
            covered.update(passage.verses())
    return covered


def _quran_items(learner: LearnerData) -> list[ReviewItem]:
    return [i for k, i in learner.review_items.items() if k.startswith(PREFIX)]


def next_passages(
    mushaf: Mushaf, plan: HifzPlan, covered: set[tuple[int, int]], count: int
) -> list[Passage]:
    """Return the next ``count`` passages of the plan not memorized yet."""
    if count <= 0:
        return []
    result = []
    for passage in mushaf.plan(plan.segment, plan.direction, plan.verses_per_passage):
        if all(v in covered for v in passage.verses()):
            continue
        result.append(passage)
        if len(result) == count:
            break
    return result


def compute_status(
    mushaf: Mushaf, plan: HifzPlan, learner: LearnerData, today: date
) -> HifzStatus:
    """Return what the learner has to learn and revise today."""
    items = _quran_items(learner)
    covered = covered_verses(mushaf, items)
    reviewed_today = reviewed_on(learner.review_log, today, PREFIX)
    # New passages learned today (surahs declared as known are not logged)
    learned_today = sum(
        1 for i in items if i.added == today and i.key in reviewed_today
    )
    remaining_new = max(0, plan.new_per_day - learned_today)
    new = next_passages(mushaf, plan, covered, remaining_new)
    plan_finished = not next_passages(mushaf, plan, covered, 1)

    due = []
    for item in due_items(items, today):
        passage = mushaf.parse_key(item.key)
        if passage is None:
            continue
        # A passage learned today is not revised again the same day
        due.append(DueReview(passage, item, stage(item), (today - item.due).days))

    stages: dict[str, int] = {}
    for item in items:
        st = stage(item)
        stages[st] = stages.get(st, 0) + 1

    memorized_surahs = [
        surah
        for surah, count in sorted(mushaf.ayah_counts.items())
        if all((surah, a) in covered for a in range(1, count + 1))
    ]
    return HifzStatus(
        new_passages=new,
        learned_today=learned_today,
        new_per_day=plan.new_per_day,
        due=due,
        reviewed_today=len(reviewed_today),
        memorized_verses=len(covered),
        total_verses=mushaf.total_verses,
        memorized_surahs=memorized_surahs,
        next_review=next_due(items),
        stages=stages,
        plan_finished=plan_finished,
    )


def review(
    mushaf: Mushaf,
    plan: HifzPlan,
    learner: LearnerData,
    key: str,
    grade: Grade,
    today: date,
) -> ReviewItem | None:
    """Grade a passage: a review, or a new passage just learned.

    A new passage graded ``forgotten`` is not learned yet: nothing is
    recorded and None is returned.
    """
    if grade not in GRADES:
        raise ValueError(f"Unknown grade: {grade}")
    passage = mushaf.parse_key(key)
    if passage is None:
        raise ValueError(f"Not a Quran passage: {key}")
    key = passage.key  # normalized (a range covering a whole surah)
    item = learner.review_items.get(key)
    if item is None:
        if grade == "forgotten":
            return None
        item = new_item(key, KIND, today)
        learner.review_items[key] = item
    grade_item(item, grade, today, plan.review_settings)
    log_review(learner.review_log, key, grade, today)
    return item


def default_key(status: HifzStatus) -> str | None:
    """Return the passage a grade applies to when none is given.

    The most overdue review first, then the next new passage.
    """
    if status.due:
        return status.due[0].item.key
    if status.new_passages:
        return status.new_passages[0].key
    return None


def add_known_surahs(
    mushaf: Mushaf,
    plan: HifzPlan,
    learner: LearnerData,
    surahs: Iterable[int],
    today: date,
) -> int:
    """Mark surahs the learner already knows as memorized.

    Their passages enter the review engine as already known (young stage),
    with first reviews spread over the next days. Verses already memorized
    are left as they are. Returns the number of passages added.
    """
    covered = covered_verses(mushaf, _quran_items(learner))
    new: list[Passage] = []
    for surah in sorted(set(surahs)):
        if surah not in mushaf.ayah_counts:
            continue
        for passage in mushaf.surah_passages(
            surah, plan.segment, plan.verses_per_passage
        ):
            if any(v in covered for v in passage.verses()):
                continue
            if passage.key in learner.review_items:
                continue
            new.append(passage)
    spread = max(1, min(KNOWN_SPREAD_DAYS, plan.max_interval, len(new)))
    for i, passage in enumerate(new):
        offset = 1 + i % spread
        learner.review_items[passage.key] = ReviewItem(
            key=passage.key,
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
    """Remove a passage from the review engine (e.g. marked by mistake)."""
    return learner.review_items.pop(key, None) is not None
