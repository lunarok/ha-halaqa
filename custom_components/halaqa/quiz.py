"""Quiz: test what a learner has already learned, in every module.

A quiz asks questions about the learner's **own** review items (memorized
passages, learned hadiths, studied fiqh units) or readings (stories of the
prophets), the weakest ones first. The questions are made from the texts by
fixed rules, without any AI, so an answer is always the text itself. Only those
on the stories are written beforehand, in their files, where a teacher checks
them with the translation. Each module gives a *maker*: a function that
returns the questions possible on one item. This module holds what they share:
the shapes of questions, the choice of items, the results.

Three shapes:

* ``choice``: one right option among several, corrected by the card;
* ``list``: name the N elements of a list from memory, then tick the ones
  recalled. Other elements are not offered as traps: one could be right in
  another book or another chapter;
* ``recall``: recite the whole text from its title, then grade oneself.

A quiz never postpones a review: choosing among four options is easier than
reciting. The learner may bring the missed items forward to today.

This module is pure (no Home Assistant import) so it can be tested alone.
"""

from __future__ import annotations

import random
import re
import unicodedata
from collections.abc import Callable, Iterable, Sequence
from dataclasses import dataclass, field
from datetime import date
from typing import Any, Final

from .anbiya_library import Episode
from .models import LearnerData, ReviewItem
from .quiz_lists import find_lists

CHOICE: Final = "choice"
LIST: Final = "list"
RECALL: Final = "recall"

OPTIONS: Final = 4
DEFAULT_COUNT: Final = 10
MAX_COUNT: Final = 30
# Below this share of points, an item is worth revising again
PASS_SCORE: Final = 0.75
# Quizzes kept per learner, all modules together
LOG_LIMIT: Final = 200

# Words shown: enough to recognize a text without filling a phone screen
OPENING_WORDS: Final = 8
PROMPT_WORDS: Final = 25
CONTEXT_WORDS: Final = 8

VALIDATION_SOURCE: Final = "source"


@dataclass(frozen=True, slots=True)
class Question:
    """One question about a review item."""

    key: str
    shape: str
    # What is asked (the card has a sentence for each): next_verse, count...
    kind: str
    prompt: str
    prompt_lang: str
    # Where the question is from: {"name": "Al-Mulk", "ayah": 2}, {"title": ...}.
    # The card keeps it for the correction when it is the answer.
    context: dict[str, Any] = field(default_factory=dict)
    options: tuple[str, ...] = ()
    options_lang: str = ""
    answer: int | None = None
    items: tuple[str, ...] = ()
    # The whole text, shown with the correction
    text: str = ""
    text_lang: str = ""
    # Validation state of the content (see fiqh_library)
    validation: str = VALIDATION_SOURCE

    @property
    def signature(self) -> tuple[str, str]:
        """Return what makes two questions the same one.

        « How many? » and « name them » on one list count as the same: the
        first would give the second away.
        """
        return self.key, str(self.context.get("list", f"{self.kind}:{self.prompt}"))

    def as_dict(self) -> dict[str, Any]:
        """Return the question as the card receives it."""
        return {
            "key": self.key,
            "shape": self.shape,
            "kind": self.kind,
            "prompt": self.prompt,
            "prompt_lang": self.prompt_lang,
            "context": {k: v for k, v in self.context.items() if k != "list"},
            "options": list(self.options),
            "options_lang": self.options_lang,
            "answer": self.answer,
            "items": list(self.items),
            "text": self.text,
            "text_lang": self.text_lang,
            "validation": self.validation,
        }


type Maker = Callable[[ReviewItem, random.Random], Iterable[Question]]


def skeleton(text: str) -> str:
    """Return a text without vowels, marks and spelling variants, to compare it."""
    out = []
    for char in unicodedata.normalize("NFD", text):
        category = unicodedata.category(char)
        if category[0] in "MPSC" or char in "ـۥۦ":
            continue
        out.append("ا" if char == "ٱ" else char)
    return " ".join("".join(out).split()).lower()


def opening(text: str, words: int = OPENING_WORDS) -> str:
    """Return the first words of a text."""
    parts = text.split()
    return text if len(parts) <= words else " ".join(parts[:words]) + " …"


def ending(text: str, words: int = PROMPT_WORDS) -> str:
    """Return the last words of a text."""
    parts = text.split()
    return text if len(parts) <= words else "… " + " ".join(parts[-words:])


def options(
    right: str, pools: Sequence[Sequence[str]], rng: random.Random
) -> tuple[tuple[str, ...], int] | None:
    """Return shuffled options with the right one's index, or None.

    Wrong options come from the first pool, then the next ones. None reads
    like the right one or like another one, vowels apart.
    """
    seen = {skeleton(right)}
    wrong: list[str] = []
    for pool in pools:
        for text in rng.sample(list(pool), len(pool)):
            if len(wrong) == OPTIONS - 1:
                break
            if (bare := skeleton(text)) and bare not in seen:
                seen.add(bare)
                wrong.append(text)
    if not wrong:
        return None
    result = [right, *wrong]
    rng.shuffle(result)
    return tuple(result), result.index(right)


# --- Choice of the items -----------------------------------------------------


def _weight(item: ReviewItem) -> float:
    """Return how likely an item is to be asked: more when it is weak."""
    weight = 1.0 + min(item.lapses, 5)
    if item.last_grade != "good":
        weight += 2
    return weight


def learned_items(learner: LearnerData, keys: Iterable[str]) -> list[ReviewItem]:
    """Return the learner's items already learned, among these keys."""
    return [
        item
        for key in keys
        if (item := learner.review_items.get(key)) is not None and item.last_review
    ]


def make_quiz(
    items: Sequence[ReviewItem], maker: Maker, count: int, rng: random.Random
) -> list[Question]:
    """Return up to ``count`` questions, every item once before any twice."""
    # Weighted order without repetition (Efraimidis-Spirakis)
    order = sorted(items, key=lambda i: rng.random() ** (1 / _weight(i)), reverse=True)
    quiz: list[Question] = []
    asked: set[tuple[str, str]] = set()
    while order and len(quiz) < count:
        left = []
        for item in order:
            if len(quiz) == count:
                break
            possible = [q for q in maker(item, rng) if q.signature not in asked]
            if not possible:
                continue
            question = rng.choice(possible)
            asked.add(question.signature)
            quiz.append(question)
            left.append(item)
        order = left
    return quiz


# --- Quran -------------------------------------------------------------------


class QuranQuiz:
    """Questions on memorized passages.

    ``verses`` is the whole Quran in mushaf order, (surah, ayah) -> text
    without the basmala that opens a surah; ``names`` the surahs' names.
    """

    def __init__(
        self, verses: dict[tuple[int, int], str], names: dict[int, str]
    ) -> None:
        """Initialize."""
        self.verses = verses
        self.names = names
        self._surahs: dict[int, list[tuple[int, int]]] = {}
        self._found_in: dict[str, set[int]] = {}
        for ref, text in verses.items():
            self._surahs.setdefault(ref[0], []).append(ref)
            self._found_in.setdefault(skeleton(text), set()).add(ref[0])

    def _near(self, surah: int) -> list[tuple[int, int]]:
        """Return verses of the surahs around, for the short surahs."""
        return [
            ref
            for near in (surah - 1, surah + 1, surah - 2, surah + 2)
            for ref in self._surahs.get(near, [])
        ]

    def _where(self, ref: tuple[int, int]) -> dict[str, Any]:
        return {"surah": ref[0], "name": self.names[ref[0]], "ayah": ref[1]}

    def next_verse(
        self, key: str, ref: tuple[int, int], rng: random.Random
    ) -> Question | None:
        """« What comes after this verse? »"""
        follow = (ref[0], ref[1] + 1)
        if follow not in self.verses:
            return None
        pools = [
            [opening(self.verses[r]) for r in refs if r not in (ref, follow)]
            for refs in (self._surahs[ref[0]], self._near(ref[0]))
        ]
        if not (found := options(opening(self.verses[follow]), pools, rng)):
            return None
        return Question(
            key=key,
            shape=CHOICE,
            kind="next_verse",
            prompt=ending(self.verses[ref]),
            prompt_lang="ar",
            context=self._where(ref),
            options=found[0],
            options_lang="ar",
            answer=found[1],
            text=self.verses[follow],
            text_lang="ar",
        )

    def missing_word(
        self, key: str, ref: tuple[int, int], rng: random.Random
    ) -> Question | None:
        """« Which word is missing? »"""
        words = self.verses[ref].split()
        places = [i for i, word in enumerate(words) if len(skeleton(word)) >= 3]
        if len(words) < 4 or not places:
            return None
        place = rng.choice(places)
        pools = [
            [
                clean
                for r in refs
                for word in self.verses[r].split()
                if len(skeleton(clean := bare_word(word))) >= 3
            ]
            for refs in (self._surahs[ref[0]], self._near(ref[0]))
        ]
        if not (found := options(bare_word(words[place]), pools, rng)):
            return None
        start = max(0, place - CONTEXT_WORDS)
        end = min(len(words), place + CONTEXT_WORDS + 1)
        prompt = " ".join([*words[start:place], "﹍﹍﹍", *words[place + 1 : end]])
        if start:
            prompt = "… " + prompt
        if end < len(words):
            prompt += " …"
        return Question(
            key=key,
            shape=CHOICE,
            kind="missing_word",
            prompt=prompt,
            prompt_lang="ar",
            context=self._where(ref),
            options=found[0],
            options_lang="ar",
            answer=found[1],
            text=self.verses[ref],
            text_lang="ar",
        )

    def which_surah(
        self, key: str, ref: tuple[int, int], rng: random.Random
    ) -> Question | None:
        """« Which surah is this verse from? » (only when a single one has it)."""
        text = self.verses[ref]
        if len(text.split()) < 4 or len(self._found_in[skeleton(text)]) > 1:
            return None
        surah = ref[0]
        near = [
            self.names[s]
            for s in range(surah - 6, surah + 7)
            if s in self.names and s != surah
        ]
        if not (found := options(self.names[surah], [near], rng)):
            return None
        # The whole verse: an excerpt could be found in another surah
        return Question(
            key=key,
            shape=CHOICE,
            kind="which_surah",
            prompt=text,
            prompt_lang="ar",
            options=found[0],
            answer=found[1],
            context=self._where(ref),
        )

    def questions(
        self, key: str, refs: Sequence[tuple[int, int]], rng: random.Random
    ) -> list[Question]:
        """Return one question of each kind on verses of a passage."""
        made = []
        inside = [r for r in refs if (r[0], r[1] + 1) in refs]
        if inside:
            made.append(self.next_verse(key, rng.choice(inside), rng))
        made.append(self.missing_word(key, rng.choice(refs), rng))
        made.append(self.which_surah(key, rng.choice(refs), rng))
        return [q for q in made if q]


def bare_word(word: str) -> str:
    """Return a word without the pause signs around it (they would give it away)."""
    return re.sub(r"^[۞\s]+|[ۖ-ۜ۩\s]+$", "", word)


# --- Hadith ------------------------------------------------------------------

_QUOTED: Final = re.compile(r"«([^»]+)»|“([^”]+)”|\"([^\"]+)\"")
_PAUSE: Final = "،؛.:؟,;"


def matn(text: str) -> str | None:
    """Return the words of the hadith itself, without the chain: the longest quote."""
    quotes = [next(g for g in m.groups() if g) for m in _QUOTED.finditer(text)]
    longest = max(quotes, key=len, default="")
    return " ".join(longest.split()) or None


def split_matn(text: str) -> tuple[str, str] | None:
    """Cut a matn in two, at the pause nearest to its middle."""
    words = text.split()
    if len(words) < 8:
        return None
    middle = len(words) / 2
    cuts = [i for i in range(3, len(words) - 2) if words[i - 1][-1] in _PAUSE]
    cut = min(cuts or [round(middle)], key=lambda i: abs(i - middle))
    return " ".join(words[:cut]), " ".join(words[cut:])


def hadith_questions(
    key: str,
    number: int,
    texts: dict[int, dict[str, Any]],
    titles: dict[int, str],
    language: str,
    validation: str,
    rng: random.Random,
) -> list[Question]:
    """Return the questions possible on a hadith.

    ``texts`` are HadeethEnc's fields by number. Excerpts are marked with
    « … », and the whole hadith is shown unchanged with the correction.
    """
    full = texts.get(number, {}).get("hadeeth_ar")
    if not full:
        return []
    common = {
        "key": key,
        "text": full,
        "text_lang": "ar",
        "validation": validation,
    }
    context = {"number": number, "title": titles.get(number, "")}
    made = []
    words = matn(full)
    others = {
        n: m
        for n, h in texts.items()
        if n != number and (m := matn(h.get("hadeeth_ar") or ""))
    }
    if words and (halves := split_matn(words)):
        pool = [opening(o[1]) for m in others.values() if (o := split_matn(m))]
        if found := options(opening(halves[1]), [pool], rng):
            made.append(
                Question(
                    shape=CHOICE,
                    kind="hadith_next",
                    prompt=ending(halves[0]),
                    prompt_lang="ar",
                    context={"number": number},
                    options=found[0],
                    options_lang="ar",
                    answer=found[1],
                    **common,
                )
            )
    # In Arabic the title is the opening words of the hadith: nothing to find
    if words and language != "ar" and titles.get(number):
        pool = [title for n, title in titles.items() if n != number]
        if found := options(titles[number], [pool], rng):
            made.append(
                Question(
                    shape=CHOICE,
                    kind="hadith_title",
                    # A bare « Yes » says nothing without the question before it
                    prompt=(
                        opening(words, PROMPT_WORDS)
                        if len(words.split()) > 1
                        else ending(full)
                    ),
                    prompt_lang="ar",
                    context={"number": number},
                    options=found[0],
                    options_lang=language,
                    answer=found[1],
                    **common,
                )
            )
    if not made:
        made.append(
            Question(
                shape=RECALL,
                kind="recall",
                prompt=titles.get(number, ""),
                prompt_lang=language,
                context=context,
                **common,
            )
        )
    return made


# --- Fiqh --------------------------------------------------------------------


def fiqh_questions(
    key: str,
    title: str,
    text: str,
    items: Sequence[str],
    language: str,
    validation: str,
    rng: random.Random,
) -> list[Question]:
    """Return the questions possible on a fiqh unit, in one language.

    ``items`` is the unit's list when its book marks one up. Else the counted
    lists are read from the text. Without any, the whole unit is recalled.
    """
    common = {
        "key": key,
        "prompt_lang": language,
        "text": text,
        "text_lang": language,
        "validation": validation,
    }
    made = []
    if items:
        made.append(
            Question(
                shape=LIST,
                kind="list",
                prompt=title,
                context={"title": title, "list": title},
                items=tuple(items),
                **common,
            )
        )
    else:
        for found in find_lists(text, language):
            context = {"title": title, "list": found.cue}
            made.append(
                Question(
                    shape=LIST,
                    kind="list",
                    prompt=found.cue,
                    context=context,
                    items=found.items,
                    **common,
                )
            )
            count = len(found.items)
            low = max(2, count - rng.randrange(OPTIONS))
            numbers = [str(n) for n in range(low, low + OPTIONS)]
            made.append(
                Question(
                    shape=CHOICE,
                    kind="count",
                    prompt=found.question,
                    context=context,
                    options=tuple(numbers),
                    answer=numbers.index(str(count)),
                    items=found.items,
                    **common,
                )
            )
    if not made:
        made.append(
            Question(
                shape=RECALL,
                kind="recall",
                prompt=title,
                context={"title": title},
                **common,
            )
        )
    return made


# --- Stories (anbiya, sira) ----------------------------------------------------


def read_items(learner: LearnerData, keys: Iterable[str]) -> list[ReviewItem]:
    """Return the texts already read, as items to ask about.

    They have no reviews: the last quizzes say which ones are weak.
    """
    missed: dict[str, int] = {}
    for quiz in learner.quiz_log:
        for key in quiz.get("missed", []):
            missed[key] = missed.get(key, 0) + 1
    return [
        ReviewItem(
            key=key,
            kind=key.partition(":")[0],
            added=day,
            due=day,
            last_review=day,
            last_grade="good",
            lapses=missed.get(key, 0),
        )
        for key in keys
        if (day := learner.readings.get(key)) is not None
    ]


def story_questions(
    key: str, episode: Episode, language: str, validation: str, rng: random.Random
) -> list[Question]:
    """Return the questions written for an episode, options shuffled."""
    made = []
    for asked in episode.quiz:
        if language not in asked.question:
            continue
        right, *wrong = asked.options[language]
        shuffled = [right, *wrong]
        rng.shuffle(shuffled)
        block = episode.blocks[asked.block]
        made.append(
            Question(
                key=key,
                shape=CHOICE,
                kind="story",
                prompt=asked.question[language],
                prompt_lang=language,
                context={"title": episode.title_in(language)},
                options=tuple(shuffled),
                options_lang=language,
                answer=shuffled.index(right),
                text=block.text_ar if language == "ar" else block.text[language],
                text_lang=language,
                validation=validation,
            )
        )
    return made


# --- Results -----------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class QuizResult:
    """A finished quiz: its score and the items to revise again."""

    questions: int
    points: float
    missed: tuple[str, ...]

    @property
    def percent(self) -> int:
        """Return the score, in percent."""
        return round(100 * self.points / self.questions) if self.questions else 0


def record_quiz(
    learner: LearnerData,
    scope: str,
    answers: Iterable[tuple[str, float]],
    today: date,
) -> QuizResult:
    """Record a finished quiz from its (item key, points from 0 to 1) answers.

    ``scope`` is what was tested, as an item key prefix (``quran:``,
    ``hadith:nawawi40:``). Keys the learner does not have are ignored.
    """
    by_key: dict[str, list[float]] = {}
    for key, points in answers:
        if key.startswith(scope) and (
            key in learner.review_items or key in learner.readings
        ):
            by_key.setdefault(key, []).append(min(1.0, max(0.0, points)))
    result = QuizResult(
        questions=sum(len(p) for p in by_key.values()),
        points=sum(sum(p) for p in by_key.values()),
        missed=tuple(k for k, p in by_key.items() if sum(p) / len(p) < PASS_SCORE),
    )
    if result.questions:
        learner.quiz_log.append(
            {
                "date": today.isoformat(),
                "scope": scope,
                "questions": result.questions,
                "points": round(result.points, 2),
                "missed": list(result.missed),
            }
        )
        del learner.quiz_log[:-LOG_LIMIT]
    return result


def last_quizzes(learner: LearnerData, scope: str, count: int = 5) -> list[dict[str, Any]]:
    """Return the last quizzes of a scope, the most recent first."""
    return [q for q in reversed(learner.quiz_log) if q.get("scope") == scope][:count]


def bring_forward(
    learner: LearnerData, scope: str, keys: Iterable[str], today: date
) -> list[str]:
    """Make items due today. Return those that were due later.

    Only the date changes: the interval and the lapses are left for the
    review itself to decide.
    """
    moved = []
    for key in keys:
        item = learner.review_items.get(key) if key.startswith(scope) else None
        if item is not None and item.last_review and item.due > today:
            item.due = today
            moved.append(key)
    return moved
