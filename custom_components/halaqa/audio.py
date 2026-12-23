"""Looped recitation of a passage on a media player (EveryAyah audio).

EveryAyah (https://everyayah.com) serves one MP3 per verse and reciter, at
``https://everyayah.com/data/<reciter>/<SSS><AAA>.mp3``. The media player
fetches the files itself: nothing is downloaded by Home Assistant.

Players have no common « playlist with repeat » feature, so Halaqa plays the
verses one by one: it starts a verse, waits for the player to start, then
waits for it to stop playing, and goes on. The loop stops when the player is
paused or plays something else, when ``halaqa.stop`` is called, or when a new
loop starts on the same player.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable
from typing import Final

from homeassistant.const import STATE_BUFFERING, STATE_PAUSED, STATE_PLAYING
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, State, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util.hass_dict import HassKey

from .hifz import Passage

_LOGGER = logging.getLogger(__name__)

BASE_URL: Final = "https://everyayah.com/data"

# EveryAyah folder -> display name. Every folder checked on 2026-12-01.
RECITERS: Final[dict[str, str]] = {
    "Husary_128kbps": "Mahmoud Khalil Al-Husary",
    "Husary_Muallim_128kbps": "Mahmoud Khalil Al-Husary (muʿallim, teaching)",
    "Minshawy_Murattal_128kbps": "Mohamed Siddiq Al-Minshawi",
    "Minshawy_Teacher_128kbps": "Mohamed Siddiq Al-Minshawi (teaching)",
    "Alafasy_128kbps": "Mishary Rashid Alafasy",
    "Abdul_Basit_Murattal_192kbps": "Abdul Basit Abdus Samad (murattal)",
    "Abdurrahmaan_As-Sudais_192kbps": "Abdurrahman As-Sudais",
    "Saood_ash-Shuraym_128kbps": "Saud Ash-Shuraim",
    "Maher_AlMuaiqly_64kbps": "Maher Al-Muaiqly",
    "Hudhaify_128kbps": "Ali Al-Hudhaifi",
    "Muhammad_Ayyoub_128kbps": "Muhammad Ayyub",
    "Abu_Bakr_Ash-Shaatree_128kbps": "Abu Bakr Ash-Shatri",
    "Ghamadi_40kbps": "Saad Al-Ghamdi",
}
DEFAULT_RECITER: Final = "Husary_128kbps"

MODE_PASSAGE: Final = "passage"  # the whole passage, N times
MODE_VERSE: Final = "verse"  # each verse N times, then the next one
MODES: Final = [MODE_PASSAGE, MODE_VERSE]

DEFAULT_REPEAT: Final = 3
# Surahs whose verse 1 is not preceded by the basmala
NO_BASMALA: Final = (1, 9)

START_TIMEOUT: Final = 20  # seconds for the player to start a verse
VERSE_TIMEOUT: Final = 600  # longest verse, with margin

DATA_PLAYERS: HassKey[dict[str, asyncio.Task]] = HassKey("halaqa_audio")


def verse_url(reciter: str, surah: int, ayah: int) -> str:
    """Return the EveryAyah URL of a verse."""
    return f"{BASE_URL}/{reciter}/{surah:03d}{ayah:03d}.mp3"


def playlist(
    passage: Passage, reciter: str, repeat: int, mode: str = MODE_PASSAGE
) -> list[str]:
    """Return the URLs to play, in order.

    The basmala (EveryAyah 1:1) opens a passage that starts a surah, but
    Al-Fatiha (where it is verse 1) and At-Tawba; it is said once per round.
    """
    repeat = max(1, repeat)
    verses = [verse_url(reciter, s, a) for s, a in passage.verses()]
    basmala = (
        [verse_url(reciter, 1, 1)]
        if passage.start == 1 and passage.surah not in NO_BASMALA
        else []
    )
    if mode == MODE_VERSE:
        return basmala + [url for url in verses for _ in range(repeat)]
    return [url for _ in range(repeat) for url in basmala + verses]


async def _wait(
    hass: HomeAssistant,
    entity_id: str,
    predicate: Callable[[State | None], bool],
    timeout: float,
) -> bool:
    """Wait until the player's state matches, return False on timeout."""
    if predicate(hass.states.get(entity_id)):
        return True
    done = asyncio.Event()

    @callback
    def _changed(event: Event[EventStateChangedData]) -> None:
        if predicate(event.data["new_state"]):
            done.set()

    unsub = async_track_state_change_event(hass, entity_id, _changed)
    try:
        async with asyncio.timeout(timeout):
            await done.wait()
        return True
    except TimeoutError:
        return False
    finally:
        unsub()


def _started(state: State | None) -> bool:
    return state is not None and state.state in (STATE_PLAYING, STATE_BUFFERING)


def _ended(state: State | None) -> bool:
    return not _started(state)


async def _run(hass: HomeAssistant, entity_id: str, urls: list[str]) -> None:
    for url in urls:
        await hass.services.async_call(
            "media_player",
            "play_media",
            {
                "entity_id": entity_id,
                "media_content_id": url,
                "media_content_type": "music",
            },
            blocking=True,
        )
        if not await _wait(hass, entity_id, _started, START_TIMEOUT):
            _LOGGER.warning("%s did not start playing %s, stopping", entity_id, url)
            return
        await _wait(hass, entity_id, _ended, VERSE_TIMEOUT)
        state = hass.states.get(entity_id)
        if state is None or state.state == STATE_PAUSED:
            # Paused by someone: the loop stops here
            return


def _players(hass: HomeAssistant) -> dict[str, asyncio.Task]:
    return hass.data.setdefault(DATA_PLAYERS, {})


async def async_play(hass: HomeAssistant, entity_id: str, urls: list[str]) -> None:
    """Start a loop on a player (stopping the one already running there)."""
    async_stop(hass, entity_id)
    players = _players(hass)
    task = hass.async_create_background_task(
        _run(hass, entity_id, urls), f"halaqa_play_{entity_id}"
    )
    players[entity_id] = task

    @callback
    def _forget(_task: asyncio.Task) -> None:
        if players.get(entity_id) is task:
            players.pop(entity_id)

    task.add_done_callback(_forget)


@callback
def async_stop(hass: HomeAssistant, entity_id: str | None = None) -> bool:
    """Stop the loop of a player (every loop without a player)."""
    players = _players(hass)
    ids = [entity_id] if entity_id else list(players)
    stopped = False
    for eid in ids:
        if task := players.pop(eid, None):
            task.cancel()
            stopped = True
    return stopped


@callback
def playing(hass: HomeAssistant) -> list[str]:
    """Return the players a Halaqa loop runs on."""
    return list(_players(hass))


@callback
def is_playing(hass: HomeAssistant, entity_id: str) -> bool:
    """Return True if a Halaqa loop runs on this player."""
    return entity_id in _players(hass)
