"""Tests of the bundled Quran data and the card's WebSocket API."""

from __future__ import annotations

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.source import BundledMadaniSource
from custom_components.halaqa.tajweed import TAJWEED_RULES, segments
from custom_components.halaqa.websocket import split_basmala



async def _basmala() -> str:
    return (await BundledMadaniSource().async_get_page(1))[0].text_uthmani


async def test_bundled_text_covers_the_mushaf() -> None:
    """604 pages, 6236 verses in order, every annotation on a known rule."""
    source = BundledMadaniSource()
    verses = [v for p in range(1, 605) for v in await source.async_get_page(p)]
    assert len(verses) == 6236
    assert verses[0].key == "1:1"
    assert verses[0].text_uthmani.startswith("بِسْمِ")
    assert verses[-1].key == "114:6" and verses[-1].page == 604
    assert (await source.async_get_page(2))[0].key == "2:1"
    assert {r for v in verses for r, _, _ in v.tajweed} == set(TAJWEED_RULES)
    assert len(await source.async_get_chapters()) == 114


async def test_segments_rebuild_the_exact_text() -> None:
    """Colouring never changes a single character of the Quran."""
    source = BundledMadaniSource()
    for page in (1, 2, 121, 300, 604):
        for verse in await source.async_get_page(page):
            runs = segments(verse.text_uthmani, list(verse.tajweed))
            assert "".join(text for text, _ in runs) == verse.text_uthmani
            assert all(text for text, _ in runs)


def test_overlapping_annotations() -> None:
    """The annotation that starts last wins where two overlap."""
    assert segments("abcdefgh", [("ghunnah", 2, 6), ("iqlab", 4, 8)]) == [
        ("ab", None),
        ("cd", "ghunnah"),
        ("efgh", "iqlab"),
    ]


async def test_basmala_is_split_from_first_verses() -> None:
    """Every surah but 1 and 9 opens with the basmala in the Tanzil text."""
    source = BundledMadaniSource()
    chapters = await source.async_get_chapters()
    firsts = {
        v.surah: v
        for p in range(1, 605)
        for v in await source.async_get_page(p)
        if v.ayah == 1
    }
    assert len(firsts) == len(chapters)
    assert split_basmala(firsts[1]) == 0
    assert split_basmala(firsts[9]) == 0
    last_word = firsts[1].text_uthmani.split(" ")[-1]
    for surah in set(firsts) - {1, 9}:
        cut = split_basmala(firsts[surah])
        assert firsts[surah].text_uthmani[:cut].split(" ")[3] == last_word


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_ws_page_for_current_user(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_ws_client
) -> None:
    """Without arguments, the card gets the user's next page and theme."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "halaqa/page"})
    msg = await client.receive_json()
    assert msg["success"], msg
    result = msg["result"]
    assert result["page"] == 1
    assert result["juz"] == 1
    assert result["theme"]["id"] == "quran_com"
    assert result["chapters"][0]["number"] == 1
    assert result["learner"]["khatm"]["portion_to_page"] == 21
    assert result["learner"]["device_id"]
    assert result["learner"]["progress_entity_id"].startswith("sensor.")
    assert "Tanzil" in result["attribution"]
    basmala = await _basmala()
    assert result["verses"][0]["basmala"] is None
    assert "".join(t for t, _ in result["verses"][0]["segments"]) == basmala

    # Page 2 starts Al-Baqara: the basmala is a heading, the verse starts after
    await client.send_json_auto_id({"type": "halaqa/page", "page": 2})
    result = (await client.receive_json())["result"]
    first = result["verses"][0]
    assert "".join(t for t, _ in first["basmala"]) == basmala
    full = (await BundledMadaniSource().async_get_page(2))[0].text_uthmani
    assert "".join(t for t, _ in first["segments"]) == full[len(basmala) + 1 :]

    # Hizb 2 starts on page 11, at 2:75
    assert result["hizb_starts"] == {}
    await client.send_json_auto_id({"type": "halaqa/page", "page": 11})
    result = (await client.receive_json())["result"]
    assert result["hizb_starts"] == {"2:75": 2}

    # The theme can be overridden by the card
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 3, "theme": "indonesia"}
    )
    result = (await client.receive_json())["result"]
    assert result["theme"]["background"] == "#FDEFD2"


async def test_ws_learners_and_unknown_learner(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_ws_client
) -> None:
    """Learners are listed; an unknown learner is an error."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "halaqa/learners"})
    learners = (await client.receive_json())["result"]["learners"]
    assert [lrn["is_current_user"] for lrn in learners] == [True]

    await client.send_json_auto_id({"type": "halaqa/page", "subentry_id": "nope"})
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "unknown_learner"


async def test_card_is_served(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_client
) -> None:
    """The integration serves its card and font without any manual resource."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_client()
    resp = await client.get("/halaqa_static/halaqa-card.js")
    assert resp.status == 200
    body = await resp.text()
    assert "halaqa-khatm-card" in body
    assert '"halaqa-card"' in body  # first name, kept for saved dashboards
    resp = await client.get("/halaqa_static/fonts/amiri-quran-arabic-400-normal.woff2")
    assert resp.status == 200


async def test_ws_index(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_ws_client
) -> None:
    """The card's menus get every surah and juz with its first page."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "halaqa/index"})
    result = (await client.receive_json())["result"]
    surahs = result["surahs"]
    assert len(surahs) == 114
    assert [s["start_page"] for s in surahs[:3]] == [1, 2, 50]
    assert surahs[-1]["start_page"] == 604
    # Last page: Al-Fatiha on page 1, Al-Baqara up to page 49, Al-Kawthar shares 602
    assert [s["end_page"] for s in surahs[:2]] == [1, 49]
    assert surahs[107]["end_page"] == 602
    assert surahs[-1]["end_page"] == 604
    assert result["juz_start_pages"][:3] == [1, 22, 42]
    assert result["page_count"] == 604
