"""Tests of the tafsir shown under the verses of the reading card."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.halaqa.source import BundledMadaniSource
from custom_components.halaqa.tafsir import DATA_URL, Entry, entries_for, parse_surah

DATA = Path(__file__).parent.parent / "data/tafsir"


def _url(tafsir: str, lang: str, surah: int) -> str:
    return DATA_URL.format(tafsir=tafsir, lang=lang, surah=surah)


def test_parse_and_select() -> None:
    """Grouped entries cover all their verses; Arabic is always 'reviewed'."""
    data = {
        "entries": [
            {"from": 1, "to": 1, "text": "a"},
            {"from": 2, "to": 4, "text": "b", "reviewed": True},
            {"from": 5, "to": 5, "text": ""},
        ]
    }
    fr = parse_surah(data, "fr")
    assert fr == [Entry(1, 1, "a", False), Entry(2, 4, "b", True)]
    assert all(e.reviewed for e in parse_surah(data, "ar"))
    assert entries_for(fr, [3]) == [Entry(2, 4, "b", True)]
    assert entries_for(fr, [1, 2]) == fr
    assert entries_for(fr, [7]) == []


async def test_repository_data() -> None:
    """The data files cover every verse of every surah, once."""
    chapters = await BundledMadaniSource().async_get_chapters()
    for folder in sorted(DATA.glob("*/*")):
        if not folder.is_dir():
            continue
        for path in sorted(folder.glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            surah = data["surah"]
            assert path.name == f"{surah:03d}.json"
            assert data["lang"] == folder.name
            covered = [
                a for e in data["entries"] for a in range(e["from"], e["to"] + 1)
            ]
            assert len(covered) == len(set(covered)), path
            if folder.name == "ar":
                assert sorted(covered) == list(
                    range(1, chapters[surah - 1].ayahs + 1)
                ), path


async def test_page_with_tafsir_and_fallback(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Page 2 (Al-Baqara 1-5): French when translated, Arabic otherwise."""
    aioclient_mock.get(
        _url("jalalayn", "fr", 2),
        json={
            "tafsir": "jalalayn",
            "lang": "fr",
            "surah": 2,
            "entries": [
                {"from": 1, "to": 1, "text": "Alif Lam Mim"},
                {"from": 2, "to": 3, "text": "Ce Livre"},
                {"from": 4, "to": 5, "text": "Ceux qui croient", "reviewed": True},
            ],
        },
    )
    aioclient_mock.get(_url("ibn_kathir", "fr", 2), status=404)
    aioclient_mock.get(
        _url("ibn_kathir", "en", 2),
        json={
            "tafsir": "ibn_kathir",
            "lang": "en",
            "surah": 2,
            "entries": [{"from": a, "to": a, "text": f"t {a}"} for a in (1, 2)],
        },
    )
    aioclient_mock.get(
        _url("ibn_kathir", "ar", 2),
        json={
            "tafsir": "ibn_kathir",
            "lang": "ar",
            "surah": 2,
            "entries": [{"from": a, "to": a, "text": f"ت {a}"} for a in range(1, 287)],
        },
    )
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 2, "tafsir": "jalalayn", "tafsir_lang": "fr"}
    )
    result = (await client.receive_json())["result"]
    tafsir = result["tafsir"]
    assert tafsir["state"] == "ready"
    assert tafsir["fallback"] == []
    assert tafsir["info"]["source"] == "Tanzil"
    assert [(e["from"], e["to"], e["reviewed"]) for e in tafsir["entries"]] == [
        (1, 1, False),
        (2, 3, False),
        (4, 5, True),
    ]

    # Stored: served again without a new download
    calls = aioclient_mock.call_count
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 2, "tafsir": "jalalayn", "tafsir_lang": "fr"}
    )
    assert (await client.receive_json())["result"]["tafsir"]["entries"]
    assert aioclient_mock.call_count == calls
    assert (Path(hass.config.path(".storage/halaqa_tafsir")) / "jalalayn_fr_002.json").exists()

    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 2, "tafsir": "ibn_kathir", "tafsir_lang": "fr"}
    )
    tafsir = (await client.receive_json())["result"]["tafsir"]
    assert tafsir["fallback"] == [2]
    assert {e["lang"] for e in tafsir["entries"]} == {"ar"}
    assert [e["from"] for e in tafsir["entries"]] == [1, 2, 3, 4, 5]
    assert all(e["reviewed"] for e in tafsir["entries"])

    # Translation in progress: verses 1-2 in English, 3-5 in Arabic
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 2, "tafsir": "ibn_kathir", "tafsir_lang": "en"}
    )
    tafsir = (await client.receive_json())["result"]["tafsir"]
    assert tafsir["fallback"] == [2]
    assert [(e["from"], e["lang"]) for e in tafsir["entries"]] == [
        (1, "en"),
        (2, "en"),
        (3, "ar"),
        (4, "ar"),
        (5, "ar"),
    ]

    # Without the option, no tafsir
    await client.send_json_auto_id({"type": "halaqa/page", "page": 2})
    assert (await client.receive_json())["result"]["tafsir"] is None
