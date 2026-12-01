"""Tests of QuranEnc translations: listing, download, storage and the card API."""

from __future__ import annotations

import re

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.halaqa.source import BundledMadaniSource
from custom_components.halaqa.translation import API, get_manager

KEY = "french_rashid"


async def _mock_quranenc(aioclient_mock: AiohttpClientMocker, drop: int = 0) -> None:
    chapters = await BundledMadaniSource().async_get_chapters()
    for lang in ("fr", "en", "id"):
        aioclient_mock.get(
            f"{API}/translations/list/{lang}",
            json={
                "translations": [
                    {
                        "key": KEY if lang == "fr" else f"{lang}_test",
                        "title": f"Translation {lang}",
                        "version": "1.0.3",
                        "last_update": 1782043143,
                    }
                ]
            },
        )
    for c in chapters:
        rows = [
            {
                "sura": str(c.number),
                "aya": str(a),
                "arabic_text": "...",
                "translation": f"Verset {c.number}:{a}[1]",
                "footnotes": "[1] Note." if a == 1 else "",
            }
            for a in range(1, c.ayahs + 1 - (drop if c.number == 2 else 0))
        ]
        aioclient_mock.get(
            f"{API}/translation/sura/{KEY}/{c.number}", json={"result": rows}
        )


async def test_download_and_page(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
    hass_storage,
) -> None:
    """The first request downloads the translation; then pages carry it verbatim."""
    await _mock_quranenc(aioclient_mock)
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "halaqa/translations"})
    listed = (await client.receive_json())["result"]["translations"]
    assert {t["key"] for t in listed} == {KEY, "en_test", "id_test", "french_hameedullah"}
    hamidullah = next(t for t in listed if t["key"] == "french_hameedullah")
    assert hamidullah["language"] == "fr"
    assert hamidullah["version"] is None
    assert listed[0]["state"] == "missing"

    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 2, "translation": KEY}
    )
    first = (await client.receive_json())["result"]["translation"]
    assert first["state"] in ("downloading", "missing")

    await hass.async_block_till_done(wait_background_tasks=True)
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 2, "translation": KEY}
    )
    result = (await client.receive_json())["result"]
    tr = result["translation"]
    assert tr["state"] == "ready", tr
    assert tr["info"]["version"] == "1.0.3"
    assert tr["info"]["source"] == "QuranEnc.com"
    assert len(tr["verses"]) == len(result["verses"])
    assert tr["verses"][0] == ["Verset 2:1[1]", "[1] Note."]
    assert "halaqa_translation_french_rashid" in hass_storage

    # Stored: no new download for the next request
    calls = aioclient_mock.call_count
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 3, "translation": KEY}
    )
    assert (await client.receive_json())["result"]["translation"]["state"] == "ready"
    await hass.async_block_till_done(wait_background_tasks=True)
    assert aioclient_mock.call_count == calls


async def test_incomplete_download_is_rejected(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """A translation with missing verses is not stored."""
    await _mock_quranenc(aioclient_mock, drop=1)
    manager = get_manager(hass)
    manager.async_ensure(KEY)
    await hass.async_block_till_done(wait_background_tasks=True)
    status = manager.status(KEY)
    assert status["state"] == "error"
    assert "Incomplete" in status["error"]
    assert await manager.async_get(KEY) is None


async def test_invalid_key_is_refused(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_ws_client
) -> None:
    """Keys are checked before building any URL."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 1, "translation": "../etc"}
    )
    msg = await client.receive_json()
    assert not msg["success"]
    assert re.search("invalid", msg["error"]["code"])
