"""Tests of the quiz engine: questions, choice of the items, results."""

from __future__ import annotations

import random
from datetime import date, timedelta
from pathlib import Path

import pytest

from custom_components.halaqa.fiqh_library import load_book
from custom_components.halaqa.models import LearnerData, ReviewItem
from custom_components.halaqa.quiz import (
    CHOICE,
    LIST,
    RECALL,
    QuranQuiz,
    bare_word,
    bring_forward,
    fiqh_questions,
    hadith_questions,
    last_quizzes,
    make_quiz,
    matn,
    options,
    record_quiz,
    skeleton,
    split_matn,
)
from custom_components.halaqa.quiz_lists import find_lists
from custom_components.halaqa.source import BundledMadaniSource
from custom_components.halaqa.websocket import split_basmala

TODAY = date(2026, 12, 24)
FIQH = Path(__file__).parent.parent / "custom_components/halaqa/data/fiqh"


def _item(key: str, grade: str = "good", lapses: int = 0, due: int = 5) -> ReviewItem:
    return ReviewItem(
        key=key,
        kind="fiqh",
        added=TODAY,
        due=TODAY + timedelta(days=due),
        interval=due,
        last_review=TODAY,
        last_grade=grade,
        lapses=lapses,
    )


@pytest.fixture(scope="module")
async def quran() -> QuranQuiz:
    """The real text of the Quran."""
    source = BundledMadaniSource()
    verses = {
        (v.surah, v.ayah): v.text_uthmani[split_basmala(v) :]
        for page in range(1, 605)
        for v in await source.async_get_page(page)
    }
    chapters = await source.async_get_chapters()
    return QuranQuiz(verses, {c.number: c.name for c in chapters})


# --- Lists of a matn ---------------------------------------------------------


@pytest.mark.parametrize(
    ("language", "text", "cue", "question", "items"),
    [
        (
            "ar",
            "فصل: فروض الوضوء ستة: الأول النية، الثاني غسل الوجه، الثالث غسل اليدين مع "
            "المرفقين، الرابع مسح شيء من الرأس، الخامس غسل الرجلين مع الكعبين، السادس الترتيب.",
            "فروض الوضوء ستة",
            "فروض الوضوء …",
            ("النية", "غسل الوجه", "غسل اليدين مع المرفقين", "مسح شيء من الرأس",
             "غسل الرجلين مع الكعبين", "الترتيب"),
        ),
        (
            "ar",
            "أعذار الصلاة اثنان: النوم والنسيان.",
            "أعذار الصلاة اثنان",
            "أعذار الصلاة …",
            ("النوم", "النسيان"),
        ),
        (
            "fr",
            "Section : les causes du tayammum sont trois : l'absence d'eau, la maladie, "
            "et le besoin de l'eau pour la soif.",
            "les causes du tayammum sont trois",
            "les causes du tayammum sont …",
            ("l'absence d'eau", "la maladie", "le besoin de l'eau pour la soif"),
        ),
        (
            "en",
            "Section: the prayer is broken by two things: speaking and eating.",
            "the prayer is broken by two things",
            "the prayer is broken by … things",
            ("speaking", "eating"),
        ),
        (
            "id",
            "Pasal: fardhu mandi ada dua: niat dan meratakan air ke seluruh badan.",
            "fardhu mandi ada dua",
            "fardhu mandi ada …",
            ("niat", "meratakan air ke seluruh badan"),
        ),
    ],
)
def test_find_lists(language, text, cue, question, items) -> None:
    """The announced list is found, its elements are excerpts of the text."""
    (found,) = find_lists(text, language)
    assert (found.cue, found.question, found.items) == (cue, question, items)


@pytest.mark.parametrize(
    "text",
    [
        "Les conditions sont trois : la première ; la seconde.",  # two, not three
        "Elle a deux piliers : l'intention, et rester dans la mosquée.",  # what has?
        "Les causes sont deux : l'eau (rare, chère), le froid (vif",  # cut in a bracket
        "Les conditions sont connues : l'eau, la terre.",
    ],
)
def test_doubtful_lists_are_left_out(text) -> None:
    """A list that does not have the announced number of elements is not asked."""
    assert find_lists(text, "fr") == []


@pytest.mark.parametrize("language", ["ar", "fr", "en", "id"])
def test_lists_of_the_bundled_book(language) -> None:
    """Most units of the Safina give a list, made only of words of its text."""
    book = load_book(FIQH / "safina")
    with_list = 0
    for unit in book.units.values():
        text = unit.text_ar if language == "ar" else unit.text[language]
        flat = " ".join(text.split())
        lists = find_lists(text, language)
        with_list += bool(lists)
        for found in lists:
            assert found.cue in flat
            assert all(item in flat for item in found.items)
    assert with_list >= 20


# --- Questions ---------------------------------------------------------------


def test_options_never_repeat_the_right_one() -> None:
    """Two options that read the same, vowels apart, are never offered."""
    rng = random.Random(1)
    found = options("مَلِكِ", [["مَلِكَ", "مَلِكُ"], ["نَاسِ", "نَاسُ", "فَلَقِ"]], rng)
    assert found is not None
    texts, answer = found
    assert texts[answer] == "مَلِكِ"
    assert len(texts) == 3
    assert len({skeleton(t) for t in texts}) == 3
    assert options("مَلِكِ", [["مَلِكُ"]], rng) is None


def test_bare_word_drops_pause_signs() -> None:
    """The pause signs of the mushaf do not give the missing word away."""
    assert bare_word("رَيْبَ\u06db") == "رَيْبَ"
    assert bare_word("ٱلنَّاسِ") == "ٱلنَّاسِ"


def test_quran_questions(quran: QuranQuiz) -> None:
    """The right option is the text of the mushaf, over many draws."""
    for seed in range(60):
        rng = random.Random(seed)
        for surah in (2, 55, 67, 108, 109, 114):
            refs = [r for r in quran.verses if r[0] == surah][:20]
            for q in quran.questions("k", refs, rng):
                assert q.shape == CHOICE and len(q.options) == 4
                right = q.options[q.answer]
                assert len({skeleton(o) for o in q.options}) == 4
                if q.kind == "next_verse":
                    follow = quran.verses[(surah, q.context["ayah"] + 1)]
                    assert follow.startswith(right.removesuffix(" …"))
                elif q.kind == "missing_word":
                    verse = quran.verses[(surah, q.context["ayah"])]
                    assert right in verse and "﹍﹍﹍" in q.prompt
                else:
                    assert right == quran.names[surah]


def test_which_surah_only_for_a_verse_found_once(quran: QuranQuiz) -> None:
    """« Fa-bi-ayyi ālā'i... » is only in Ar-Rahman; the basmala verse is refused."""
    rng = random.Random(0)
    assert quran.which_surah("k", (55, 13), rng) is not None
    # Same verse in Yunus (10:48) and five other surahs
    assert quran.which_surah("k", (10, 48), rng) is None


TEXT_1 = "عن عمر قال: سمعت رسول الله يقول: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله»."
TEXT_2 = "عن تميم أن النبي قال: «الدين النصيحة قلنا لمن؟ قال لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم»."
SHORT = "عن أبي سعيد أن رسول الله قال: «لا ضرر ولا ضرار»."


def test_matn_and_its_halves() -> None:
    """The chain is left out, the cut falls on a pause."""
    assert matn(TEXT_1).startswith("إنما الأعمال")
    assert matn("بلا علامات") is None
    assert split_matn(matn(TEXT_1)) == (
        "إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى،",
        "فمن كانت هجرته إلى الله",
    )
    assert split_matn(matn(SHORT)) is None


def test_hadith_questions() -> None:
    """How it goes on, its title; a short one in Arabic is recalled."""
    texts = {
        n: {"hadeeth_ar": t} for n, t in {1: TEXT_1, 7: TEXT_2, 32: SHORT}.items()
    }
    titles = {1: "Les intentions", 7: "La religion est le conseil", 32: "Ne pas nuire"}
    rng = random.Random(0)
    made = {q.kind: q for q in hadith_questions("h", 1, texts, titles, "fr", "source", rng)}
    assert set(made) == {"hadith_next", "hadith_title"}
    follow = made["hadith_next"]
    assert follow.options[follow.answer] == "فمن كانت هجرته إلى الله"
    assert follow.text == TEXT_1  # the whole hadith, unchanged
    title = made["hadith_title"]
    assert title.options[title.answer] == "Les intentions"
    assert "Les intentions" not in str(title.context)

    (recall,) = hadith_questions("h", 32, texts, titles, "ar", "source", rng)
    assert (recall.shape, recall.prompt, recall.text) == (RECALL, "Ne pas nuire", SHORT)
    # The Prophet only answers « Yes »: the question is shown with it
    yes = "عن جابر أن رجلا سأل: أرأيت إذا صليت المكتوبات أأدخل الجنة؟ قال: «نعم»."
    (asked,) = hadith_questions("h", 7, texts | {7: {"hadeeth_ar": yes}}, titles, "fr", "source", rng)
    assert asked.kind == "hadith_title" and "المكتوبات" in asked.prompt

    assert hadith_questions("h", 99, texts, titles, "fr", "source", rng) == []


def test_fiqh_questions() -> None:
    """A counted list is asked two ways, and says whether it is a draft."""
    text = "Les obligations sont deux : l'intention, et l'eau."
    for seed in range(20):
        rng = random.Random(seed)
        name, count = fiqh_questions("f", "Le bain", text, (), "fr", "draft", rng)
        assert name.shape == LIST and name.items == ("l'intention", "l'eau")
        assert count.shape == CHOICE and count.options[count.answer] == "2"
        assert "deux" not in count.prompt
        assert name.validation == count.validation == "draft"
        assert name.signature == count.signature
        assert "list" not in name.as_dict()["context"]

    (marked,) = fiqh_questions("f", "Le bain", text, ["a", "b", "c"], "fr", "source", rng)
    assert marked.items == ("a", "b", "c")
    (recall,) = fiqh_questions("f", "L'eau", "Sans liste.", (), "fr", "draft", rng)
    assert recall.shape == RECALL


# --- Choice of the items -----------------------------------------------------


def test_every_item_once_before_any_twice() -> None:
    """The quiz goes round the items, and stops when nothing new is left."""
    two = "Les obligations sont deux : a, et b. Les sunnas sont deux : c, et d."

    def maker(item, rng):
        return fiqh_questions(item.key, item.key, two, (), "fr", "draft", rng)

    items = [_item(f"fiqh:{n}") for n in range(3)]
    quiz = make_quiz(items, maker, 4, random.Random(3))
    assert len({q.key for q in quiz[:3]}) == 3
    quiz = make_quiz(items, maker, 30, random.Random(3))
    assert len(quiz) == 6  # two lists each, never the same list twice
    assert make_quiz([], maker, 10, random.Random(3)) == []


def test_weak_items_come_first() -> None:
    """A forgotten item is asked much more often than a known one."""

    def maker(item, rng):
        return fiqh_questions(item.key, item.key, "x", (), "fr", "draft", rng)

    items = [_item(f"fiqh:{n}") for n in range(9)] + [_item("fiqh:weak", "forgotten", 3)]
    rng = random.Random(5)
    first = [make_quiz(items, maker, 1, rng)[0].key for _ in range(400)]
    assert first.count("fiqh:weak") > 100  # about 1 in 2.5, instead of 1 in 10


# --- Results -----------------------------------------------------------------


def test_record_and_bring_forward() -> None:
    """The score is kept, the schedule is not touched until asked."""
    learner = LearnerData()
    for key in ("fiqh:a", "fiqh:b", "quran:surah:1"):
        learner.review_items[key] = _item(key)
    result = record_quiz(
        learner,
        "fiqh:",
        [("fiqh:a", 1), ("fiqh:b", 0.5), ("fiqh:gone", 1), ("quran:surah:1", 0)],
        TODAY,
    )
    assert (result.questions, result.points, result.percent) == (2, 1.5, 75)
    assert result.missed == ("fiqh:b",)
    assert learner.review_items["fiqh:b"].due == TODAY + timedelta(days=5)
    assert learner.review_log == []

    assert bring_forward(learner, "fiqh:", ["fiqh:b", "quran:surah:1"], TODAY) == ["fiqh:b"]
    moved = learner.review_items["fiqh:b"]
    assert (moved.due, moved.interval, moved.lapses) == (TODAY, 5, 0)
    assert bring_forward(learner, "fiqh:", ["fiqh:b"], TODAY) == []

    again = LearnerData.from_dict(learner.as_dict())
    assert last_quizzes(again, "fiqh:")[0]["missed"] == ["fiqh:b"]
    assert last_quizzes(again, "quran:") == []
    # Data saved before the quiz existed
    old = learner.as_dict()
    del old["quiz"]
    assert LearnerData.from_dict(old).quiz_log == []


def test_nothing_recorded_without_a_known_item() -> None:
    """An empty result leaves no line in the history."""
    learner = LearnerData()
    assert record_quiz(learner, "fiqh:", [("fiqh:x", 1)], TODAY).percent == 0
    assert learner.quiz_log == []
