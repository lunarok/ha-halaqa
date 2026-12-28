"""Tests of the stories of the prophets and of the reading plan."""

from __future__ import annotations

import random
import re
from datetime import date

import pytest

from custom_components.halaqa.anbiya import compute_status, mark
from custom_components.halaqa.anbiya_library import (
    LANGUAGES,
    AnbiyaFormatError,
    Stories,
    load_stories,
)
from custom_components.halaqa.models import LearnerData
from custom_components.halaqa.quiz import read_items, story_questions

DAY = date(2026, 12, 27)

# The prophets shipped, in the order of the book, with their number of episodes
PROPHETS = {"adam": 17, "idris": 1, "nuh": 12, "hud": 9, "salih": 9, "ibrahim": 29, "lut": 10, "shuayb": 8, "ismail": 3, "ishaq": 5, "yusuf": 21, "ayyub": 5, "dhulkifl": 2, "umam": 2, "yasin": 3, "yunus": 7, "musa": 52, "yusha": 5, "khidr": 4, "ilyas": 3, "hizqil": 2, "alyasa": 2, "shamwil": 5, "dawud": 11, "sulayman": 16, "shaya": 2, "irmiya": 7, "danyal": 3, "uzayr": 5, "zakariyya": 8, "isa": 42}


@pytest.fixture(scope="module")
def stories() -> Stories:
    """The stories shipped with Halaqa."""
    return load_stories()


@pytest.fixture(scope="module")
def nuh(stories: Stories) -> Stories:
    """The story of Nuh alone, so that new prophets do not change the plan."""
    ids = stories.prophet("nuh").episodes
    return Stories((stories.prophet("nuh"),), {i: stories.episodes[i] for i in ids})


def test_bundled_stories(stories: Stories) -> None:
    """Every episode is whole in every language, verses are well marked."""
    assert [p.id for p in stories.prophets] == list(PROPHETS)
    assert stories.episode_ids == [
        f"{prophet}.{n:02}"
        for prophet, count in PROPHETS.items()
        for n in range(1, count + 1)
    ]
    for episode in stories.episodes.values():
        assert set(episode.title) == set(LANGUAGES), episode.id
        assert not episode.blocks[0].folded, episode.id
        for language in LANGUAGES:
            assert episode.has_language(language), (episode.id, language)
            assert episode.validation[language] == "draft"
        for block in episode.blocks:
            assert block.page
            assert block.folded == (block.kind != "text")
            assert block.text_ar.count("﴿") == block.text_ar.count("﴾")
            for text in block.text.values():
                # Verses in {…}, never nested; no reference left to replace
                assert not re.search(r"\{[^}]*\{|@\d", text), episode.id
                assert text.count("{") == text.count("}"), episode.id


def test_quiz(stories: Stories) -> None:
    """Three questions per episode, in every language, on what was read."""
    learner = LearnerData(readings={"anbiya:nuh.01": DAY, "anbiya:nuh.12": DAY})
    learner.quiz_log = [{"missed": ["anbiya:nuh.12"]}]
    keys = [f"anbiya:{eid}" for eid in stories.episode_ids]
    items = read_items(learner, keys)
    assert [(i.key, i.lapses) for i in items] == [
        ("anbiya:nuh.01", 0),
        ("anbiya:nuh.12", 1),
    ]
    for episode in stories.episodes.values():
        for language in LANGUAGES:
            made = story_questions("k", episode, language, "draft", random.Random(1))
            assert len(made) == 3, episode.id
            for asked, question in zip(episode.quiz, made, strict=True):
                assert len(question.options) == 4
                right = asked.options[language][0]
                assert question.options[question.answer] == right
                assert question.text


def test_plan(nuh: Stories) -> None:
    """One episode every N days, in order; reading ahead is possible."""
    stories = nuh
    learner = LearnerData()
    status = compute_status(stories, learner, 2, DAY)
    assert (status.new, status.next_date, status.done_today) == ("nuh.01", DAY, False)

    assert mark(stories, learner, "anbiya:nuh.01", DAY)
    assert not mark(stories, learner, "nuh.01", date(2026, 12, 28))  # first day kept
    status = compute_status(stories, learner, 2, DAY)
    assert status.done_today and status.new is None
    assert status.next_episode == "nuh.02"
    assert status.next_date == date(2026, 12, 29)
    assert (status.read_today, status.progress) == (1, 8.3)
    assert compute_status(stories, learner, 2, date(2027, 1, 10)).new == "nuh.02"

    # An episode read out of order is skipped later
    mark(stories, learner, "nuh.02", DAY)
    mark(stories, learner, "nuh.04", DAY)
    assert compute_status(stories, learner, 1, DAY).next_episode == "nuh.03"

    assert mark(stories, learner, "nuh.04", DAY, read=False)
    assert not mark(stories, learner, "nuh.04", DAY, read=False)
    with pytest.raises(ValueError):
        mark(stories, learner, "nuh.99", DAY)

    for eid in stories.episode_ids:
        mark(stories, learner, eid, DAY)
    status = compute_status(stories, learner, 1, date(2027, 1, 10))
    assert status.finished and status.done_today and status.progress == 100


def test_readings_are_stored() -> None:
    """Readings survive a restart, and older files have none."""
    learner = LearnerData(readings={"anbiya:nuh.01": DAY})
    assert LearnerData.from_dict(learner.as_dict()).readings == learner.readings
    assert LearnerData.from_dict({}).readings == {}


@pytest.mark.parametrize(
    "text",
    [
        "format: other/1",
        "format: halaqa-anbiya/1\nprophet: {id: x}\nepisodes: [{id: y.01}]",
        "format: halaqa-anbiya/1\nprophet: {id: x}\nepisodes: [{id: x.01}]",
        (
            "format: halaqa-anbiya/1\nprophet: {id: x}\n"
            "episodes: [{id: x.01, blocks: [{kind: odd, text_ar: a}]}]"
        ),
        (
            "format: halaqa-anbiya/1\nprophet: {id: x}\n"
            "episodes: [{id: x.01, blocks: [{text_ar: a}],"
            " quiz: [{question: {fr: q}, options: {fr: [a, a]}}]}]"
        ),
    ],
)
def test_wrong_files(tmp_path, text: str) -> None:
    """A wrong file is refused with a message, not half read."""
    (tmp_path / "x.yaml").write_text(text)
    with pytest.raises(AnbiyaFormatError):
        load_stories(tmp_path)
