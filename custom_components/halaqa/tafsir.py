"""Tafsir (Quran commentary) shown under the verses in the reading card.

Two tafsirs, in Arabic and in French, English and Indonesian:

- Tafsir al-Jalalayn (al-Mahalli and al-Suyuti, 15th century). Arabic text
  from Tanzil (https://tanzil.net/trans/, ``ar.jalalayn``), for
  non-commercial use;
- Tafsir Ibn Kathir (Tafsir al-Qur'an al-'Azim, 14th century). Arabic text
  from the Tafsir Center for Quranic Studies (https://tafsir.net),
  CC BY 4.0.

The French, English and Indonesian versions are machine translations made
for Halaqa. They arrive surah by surah; until a teacher has reviewed an entry
the card says so. Where a surah is not translated yet, the Arabic is shown.

The texts live in this repository, under ``data/tafsir/<tafsir>/<lang>/``,
one JSON file per surah (built by ``scripts/build_tafsir_data.py``). Halaqa
downloads a surah the first time it is read, keeps it in
``.storage/halaqa_tafsir/`` and checks for a newer version once a week, so
new translations reach the card without a new release.
"""

from __future__ import annotations

import asyncio
import json
import logging
import os
from dataclasses import dataclass
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

from aiohttp import ClientError
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

DATA_URL = (
    "https://raw.githubusercontent.com/lunarok/ha-halaqa/main/data/tafsir/"
    "{tafsir}/{lang}/{surah:03d}.json"
)
LANGUAGES = ("ar", "fr", "en", "id")
REFRESH_EVERY = timedelta(days=7)
# A surah that is not translated yet is asked for again after this delay.
MISSING_RETRY = timedelta(hours=12)
RETRIES = 2
STORAGE_DIR = f"{DOMAIN}_tafsir"


@dataclass(frozen=True, slots=True)
class TafsirInfo:
    """A tafsir offered in the card."""

    id: str
    title_ar: str
    title: str
    author: str
    source: str
    source_url: str
    licence: str

    def as_dict(self) -> dict[str, str]:
        """Serialize."""
        return {
            "id": self.id,
            "title_ar": self.title_ar,
            "title": self.title,
            "author": self.author,
            "source": self.source,
            "source_url": self.source_url,
            "licence": self.licence,
        }


TAFSIRS: dict[str, TafsirInfo] = {
    "jalalayn": TafsirInfo(
        id="jalalayn",
        title_ar="تفسير الجلالين",
        title="Tafsir al-Jalalayn",
        author="Jalal ad-Din al-Mahalli, Jalal ad-Din as-Suyuti",
        source="Tanzil",
        source_url="https://tanzil.net/trans/",
        licence="non-commercial use",
    ),
    "ibn_kathir": TafsirInfo(
        id="ibn_kathir",
        title_ar="تفسير القرآن العظيم",
        title="Tafsir Ibn Kathir",
        author="Isma'il ibn Kathir",
        source="Tafsir Center for Quranic Studies",
        source_url="https://tafsir.net",
        licence="CC BY 4.0",
    ),
}


@dataclass(slots=True)
class Entry:
    """Commentary on the verses ``first`` to ``last`` of a surah."""

    first: int
    last: int
    text: str
    reviewed: bool

    def as_dict(self, surah: int) -> dict[str, Any]:
        """Serialize for the card."""
        return {
            "surah": surah,
            "from": self.first,
            "to": self.last,
            "text": self.text,
            "reviewed": self.reviewed,
        }


def parse_surah(data: dict[str, Any], lang: str) -> list[Entry]:
    """Read one surah file. Arabic texts are the originals: always reviewed."""
    entries = []
    for row in data.get("entries") or []:
        first, last = int(row["from"]), int(row.get("to", row["from"]))
        text = str(row.get("text") or "").strip()
        if not text:
            continue
        entries.append(
            Entry(first, max(first, last), text, lang == "ar" or bool(row.get("reviewed")))
        )
    return entries


def entries_for(entries: list[Entry], ayahs: list[int]) -> list[Entry]:
    """Return the entries that cover at least one of the given verses."""
    wanted = set(ayahs)
    return [e for e in entries if any(a in wanted for a in range(e.first, e.last + 1))]


class TafsirManager:
    """Download, cache and serve tafsir surahs."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize."""
        self.hass = hass
        self._dir = Path(hass.config.path(".storage", STORAGE_DIR))
        self._cache: dict[tuple[str, str, int], list[Entry]] = {}
        self._missing: dict[tuple[str, str, int], datetime] = {}
        self._tasks: dict[tuple[str, str, int], asyncio.Task] = {}

    def _path(self, tafsir: str, lang: str, surah: int) -> Path:
        return self._dir / f"{tafsir}_{lang}_{surah:03d}.json"

    def _read(self, path: Path) -> tuple[dict[str, Any], float] | None:
        try:
            return json.loads(path.read_text(encoding="utf-8")), path.stat().st_mtime
        except (OSError, ValueError):
            return None

    def _write(self, path: Path, data: dict[str, Any]) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix(".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, path)

    async def _download(self, tafsir: str, lang: str, surah: int) -> dict[str, Any] | None:
        """Return the surah file, or None when it does not exist (yet)."""
        session = async_get_clientsession(self.hass)
        url = DATA_URL.format(tafsir=tafsir, lang=lang, surah=surah)
        last: Exception | None = None
        for attempt in range(RETRIES):
            try:
                async with asyncio.timeout(30):
                    resp = await session.get(url)
                    if resp.status == 404:
                        return None
                    resp.raise_for_status()
                    return json.loads(await resp.text())
            except (ClientError, TimeoutError, ValueError) as err:
                last = err
                await asyncio.sleep(2**attempt)
        raise last or RuntimeError(url)

    async def _fetch(self, key: tuple[str, str, int]) -> list[Entry] | None:
        tafsir, lang, surah = key
        try:
            data = await self._download(tafsir, lang, surah)
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Cannot download tafsir %s/%s/%s: %s", tafsir, lang, surah, err)
            return None
        if data is None:
            self._missing[key] = dt_util.utcnow()
            return None
        await self.hass.async_add_executor_job(self._write, self._path(*key), data)
        self._missing.pop(key, None)
        entries = self._cache[key] = parse_surah(data, lang)
        return entries

    @callback
    def _refresh(self, key: tuple[str, str, int]) -> None:
        task = self._tasks.get(key)
        if task and not task.done():
            return
        self._tasks[key] = self.hass.async_create_background_task(
            self._fetch(key), f"{DOMAIN} tafsir {key}"
        )

    async def async_surah(self, tafsir: str, lang: str, surah: int) -> list[Entry] | None:
        """Return a surah's entries, or None if not available in this language."""
        key = (tafsir, lang, surah)
        if key in self._cache:
            return self._cache[key]
        stored = await self.hass.async_add_executor_job(self._read, self._path(*key))
        if stored:
            data, mtime = stored
            self._cache[key] = parse_surah(data, lang)
            if dt_util.utcnow().timestamp() - mtime > REFRESH_EVERY.total_seconds():
                self._refresh(key)
            return self._cache[key]
        missing = self._missing.get(key)
        if missing and dt_util.utcnow() - missing < MISSING_RETRY:
            return None
        task = self._tasks.get(key)
        if task is None or task.done():
            task = self._tasks[key] = self.hass.async_create_task(self._fetch(key))
        return await task


DATA_TAFSIR: HassKey[TafsirManager] = HassKey(f"{DOMAIN}_tafsir")


@callback
def get_tafsir_manager(hass: HomeAssistant) -> TafsirManager:
    """Return the tafsir manager, created on first use."""
    if DATA_TAFSIR not in hass.data:
        hass.data[DATA_TAFSIR] = TafsirManager(hass)
    return hass.data[DATA_TAFSIR]


async def async_tafsir_payload(
    hass: HomeAssistant, tafsir: str, lang: str, verses: list[tuple[int, int]]
) -> dict[str, Any]:
    """Return the tafsir of the verses of a page.

    Surah by surah, in ``lang`` where the translation covers the verses,
    otherwise in Arabic (``fallback`` lists the surahs concerned). A surah
    may be translated in part: its remaining verses fall back to Arabic.
    """
    manager = get_tafsir_manager(hass)
    by_surah: dict[int, list[int]] = {}
    for surah, ayah in verses:
        by_surah.setdefault(surah, []).append(ayah)
    entries: list[dict[str, Any]] = []
    fallback: list[int] = []
    error = False
    for surah, ayahs in by_surah.items():
        found = await manager.async_surah(tafsir, lang, surah) if lang != "ar" else None
        rows: list[tuple[Entry, str]] = []
        missing = ayahs
        if found is not None:
            rows = [(e, lang) for e in entries_for(found, ayahs)]
            covered = {a for e, _ in rows for a in range(e.first, e.last + 1)}
            missing = [a for a in ayahs if a not in covered]
        if missing:
            # Untranslated surah, or a surah whose translation is still in
            # progress: the verses not covered yet are shown in Arabic.
            if lang != "ar":
                fallback.append(surah)
            arabic = await manager.async_surah(tafsir, "ar", surah)
            if arabic is None:
                error = True
            else:
                rows += [(e, "ar") for e in entries_for(arabic, missing)]
        rows.sort(key=lambda row: row[0].first)
        entries += [{**e.as_dict(surah), "lang": shown} for e, shown in rows]
    return {
        "info": TAFSIRS[tafsir].as_dict(),
        "lang": lang,
        "state": "error" if error and not entries else "ready",
        "fallback": fallback,
        "entries": entries,
    }
