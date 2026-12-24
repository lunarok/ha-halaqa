"""Tests of the quiz API of the three cards in Home Assistant."""

from __future__ import annotations

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.validation import DATA_VALIDATION

from .test_fiqh_setup import fiqh_entry  # noqa: F401
from .test_hadith_setup import _mock_hadeethenc, hadith_entry  # noqa: F401


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def _setup(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)


@pytest.mark.freeze_time("2026-12-24 10:00:00+00:00")
async def test_hifz_quiz(
    hass: HomeAssistant, hifz_entry: MockConfigEntry, hass_ws_client
) -> None:
    """Questions on the memorized surahs only; the missed one can be revised today."""
    await _setup(hass, hifz_entry)
    client = await hass_ws_client(hass)

    res = await _call(client, type="halaqa/quiz/start", module="hifz", count=9)
    assert res["success"], res
    assert res["result"]["state"] == "ready"
    questions = res["result"]["questions"]
    known = {f"quran:surah:{n}" for n in (112, 113, 114)}
    assert len(questions) == 9
    assert {q["key"] for q in questions} == known
    assert {q["validation"] for q in questions} == {"source"}

    answers = [
        {"key": q["key"], "points": 0 if q["key"] == "quran:surah:112" else 1}
        for q in questions
    ]
    res = await _call(client, type="halaqa/quiz/finish", module="hifz", answers=answers)
    assert res["result"]["missed"] == ["quran:surah:112"]
    right = sum(a["points"] for a in answers)
    assert res["result"]["percent"] == round(100 * right / 9)

    res = await _call(client, type="halaqa/hifz/status")
    assert res["result"]["learner"]["due"] == []  # the quiz changes no date
    res = await _call(
        client, type="halaqa/quiz/revise", module="hifz", keys=["quran:surah:112"]
    )
    assert res["result"]["moved"] == ["quran:surah:112"]
    res = await _call(client, type="halaqa/hifz/status")
    assert [p["key"] for p in res["result"]["learner"]["due"]] == ["quran:surah:112"]

    res = await _call(client, type="halaqa/quiz/history", module="hifz")
    assert [(q["date"], q["questions"]) for q in res["result"]["history"]] == [
        ("2026-12-24", 9)
    ]
    # No fiqh for this user
    res = await _call(client, type="halaqa/quiz/start", module="fiqh")
    assert res["error"]["code"] == "unknown_learner"


@pytest.mark.freeze_time("2026-12-02 10:00:00+00:00")
async def test_fiqh_quiz(
    hass: HomeAssistant,
    fiqh_entry: MockConfigEntry,  # noqa: F811
    hass_ws_client,
) -> None:
    """Questions on the studied kitab, flagged as drafts, in the language asked."""
    await _setup(hass, fiqh_entry)
    client = await hass_ws_client(hass)
    for language in ("fr", "ar"):
        res = await _call(
            client, type="halaqa/quiz/start", module="fiqh", count=15, language=language
        )
        questions = res["result"]["questions"]
        assert len(questions) == 15
        assert not any("siyam" in q["key"] for q in questions)
        assert {q["prompt_lang"] for q in questions} == {language}
        assert {q["validation"] for q in questions} == {"draft"}
        assert {q["kind"] for q in questions} & {"list", "count"}

    # Checked by a teacher in French: no longer a draft there, still one in Arabic
    keys = {q["key"] for q in questions}
    await hass.data[DATA_VALIDATION].async_set(keys, "fr", "validated", "Ustadh")
    for language, status in (("fr", "validated"), ("ar", "draft")):
        res = await _call(
            client, type="halaqa/quiz/start", module="fiqh", count=15, language=language
        )
        found = {q["validation"] for q in res["result"]["questions"] if q["key"] in keys}
        assert found == {status}


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hadith_quiz(
    hass: HomeAssistant,
    hadith_entry: MockConfigEntry,  # noqa: F811
    hass_ws_client,
    aioclient_mock,
) -> None:
    """Questions on the learned hadiths, from the downloaded texts."""
    _mock_hadeethenc(aioclient_mock)
    await _setup(hass, hadith_entry)
    client = await hass_ws_client(hass)
    res = await _call(client, type="halaqa/quiz/start", module="hadith")
    questions = res["result"]["questions"]
    assert {q["key"] for q in questions} == {"hadith:nawawi40:1", "hadith:nawawi40:2"}
    assert {q["kind"] for q in questions} == {"hadith_title"}
    assert {q["validation"] for q in questions} == {"source"}

    # A teacher found something to correct in one of them
    await hass.data[DATA_VALIDATION].async_set(
        ["hadith:nawawi40:1"], "ar", "draft", "Ustadh", "typo"
    )
    res = await _call(client, type="halaqa/quiz/start", module="hadith")
    assert {q["key"]: q["validation"] for q in res["result"]["questions"]} == {
        "hadith:nawawi40:1": "draft",
        "hadith:nawawi40:2": "source",
    }


async def test_hadith_quiz_without_texts(
    hass: HomeAssistant,
    hadith_entry: MockConfigEntry,  # noqa: F811
    hass_ws_client,
    aioclient_mock,
) -> None:
    """HadeethEnc out of reach: the state is returned, not questions."""
    with pytest.MonkeyPatch.context() as patch:
        patch.setattr("custom_components.halaqa.hadith_library.RETRIES", 1)
        await _setup(hass, hadith_entry)
        client = await hass_ws_client(hass)
        res = await _call(client, type="halaqa/quiz/start", module="hadith")
    assert res["result"]["state"] == "error"
    assert res["result"]["questions"] == []
