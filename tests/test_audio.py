"""Tests of the looped recitation (EveryAyah playlist and player loop)."""

from __future__ import annotations

import asyncio

import pytest
from homeassistant.core import Context, HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.audio import (
    MODE_VERSE,
    is_playing,
    playlist,
    verse_url,
)
from custom_components.halaqa.const import DOMAIN
from custom_components.halaqa.hifz import Passage

PLAYER = "media_player.salon"


def test_urls() -> None:
    """EveryAyah names files SSSAAA.mp3."""
    assert verse_url("Husary_128kbps", 2, 255) == (
        "https://everyayah.com/data/Husary_128kbps/002255.mp3"
    )


def test_playlist_passage_mode() -> None:
    """The basmala opens each round of a passage starting a surah."""
    urls = playlist(Passage(112, 1, 4, True), "R", 2)
    names = [u.rsplit("/", 1)[1] for u in urls]
    assert names == ["001001.mp3", "112001.mp3", "112002.mp3", "112003.mp3", "112004.mp3"] * 2


def test_playlist_verse_mode_no_basmala() -> None:
    """Each verse N times; no basmala inside a surah nor for At-Tawba."""
    names = [u.rsplit("/", 1)[1] for u in playlist(Passage(2, 255, 256), "R", 3, MODE_VERSE)]
    assert names == ["002255.mp3"] * 3 + ["002256.mp3"] * 3
    assert playlist(Passage(9, 1, 2), "R", 1)[0].endswith("009001.mp3")


async def test_play_loop(
    hass: HomeAssistant, hifz_entry: MockConfigEntry, hass_admin_user
) -> None:
    """The loop plays each verse after the previous one ends, then stops."""
    played: list[str] = []
    hass.states.async_set(PLAYER, "idle")

    async def _play_media(call: ServiceCall) -> None:
        played.append(call.data["media_content_id"])
        hass.states.async_set(PLAYER, "playing")

        async def _end() -> None:
            await asyncio.sleep(0)
            hass.states.async_set(PLAYER, "idle")

        hass.async_create_task(_end())

    async def _media_stop(call: ServiceCall) -> None:
        hass.states.async_set(PLAYER, "idle")

    hass.services.async_register("media_player", "play_media", _play_media)
    hass.services.async_register("media_player", "media_stop", _media_stop)

    assert await hass.config_entries.async_setup(hifz_entry.entry_id)
    await hass.async_block_till_done()

    # No speaker configured for this hifz
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "play", {"item": "quran:surah:112"}, blocking=True,
            context=Context(user_id=hass_admin_user.id),
        )

    await hass.services.async_call(
        DOMAIN,
        "play",
        {"item": "quran:surah:112", "media_player": PLAYER, "repeat": 2,
         "reciter": "Alafasy_128kbps"},
        blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    for _ in range(50):
        await hass.async_block_till_done()
        if not is_playing(hass, PLAYER):
            break
    assert len(played) == 10
    assert played[0].endswith("/Alafasy_128kbps/001001.mp3")
    assert played[-1].endswith("/112004.mp3")
    assert not is_playing(hass, PLAYER)

    await hass.services.async_call(
        DOMAIN, "stop", {"media_player": PLAYER}, blocking=True
    )
