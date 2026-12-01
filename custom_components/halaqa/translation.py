"""Quran translations from QuranEnc.com, downloaded once and kept locally.

QuranEnc (https://quranenc.com) lets anyone download and re-publish its
translations on these terms: no modification, addition or deletion; cite the
publisher and the source; mention the version; keep the translations updated
to the latest version. So Halaqa:

- downloads a translation the first time it is asked for, verse by verse,
  with its footnotes, and stores it unchanged in ``.storage``;
- shows its title, version and source next to the text;
- checks for a newer version once a week and downloads it again if needed.

Translations are not bundled with the integration: their terms ask for
updates, and only the ones a household uses are downloaded.
"""

from __future__ import annotations

import asyncio
import logging
import re
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from typing import Any

from aiohttp import ClientError
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

API = "https://quranenc.com/api/v1"
SOURCE = "QuranEnc.com"
SOURCE_URL = "https://quranenc.com"
# Languages offered in the card (the integration's own languages but Arabic).
LANGUAGES = ("fr", "en", "id")
SURAH_COUNT = 114
VERSE_COUNT = 6236
CHECK_EVERY = timedelta(days=7)
LIST_CACHE = timedelta(hours=12)
PARALLEL_DOWNLOADS = 4
RETRIES = 3
STORAGE_VERSION = 1
KEY_PATTERN = re.compile(r"^[a-z0-9_]{2,64}$")

STATE_MISSING = "missing"
STATE_DOWNLOADING = "downloading"
STATE_READY = "ready"
STATE_ERROR = "error"


def valid_key(key: str) -> bool:
    """Return True if a translation key looks like a QuranEnc key."""
    return bool(KEY_PATTERN.match(key))


@dataclass(slots=True)
class TranslationInfo:
    """Metadata of a QuranEnc translation."""

    key: str
    language: str
    title: str
    version: str | None = None
    last_update: int | None = None

    def as_dict(self) -> dict[str, Any]:
        """Serialize."""
        return {
            "key": self.key,
            "language": self.language,
            "title": self.title,
            "version": self.version,
            "last_update": self.last_update,
            "source": SOURCE,
            "source_url": SOURCE_URL,
        }


# Translations QuranEnc still serves but no longer lists. Their version is
# unknown, so they are downloaded once and not checked for updates.
EXTRA_TRANSLATIONS = (
    TranslationInfo(
        key="french_hameedullah",
        language="fr",
        title="French Translation - Muhammad Hamidullah",
    ),
)


@dataclass(slots=True)
class Translation:
    """A downloaded translation: verse key -> (text, footnotes), verbatim."""

    info: TranslationInfo
    verses: dict[str, tuple[str, str]]
    downloaded: datetime
    checked: datetime

    def verse(self, surah: int, ayah: int) -> tuple[str, str] | None:
        """Return the translation and footnotes of a verse."""
        return self.verses.get(f"{surah}:{ayah}")

    def as_dict(self) -> dict[str, Any]:
        """Serialize for storage."""
        return {
            "info": {
                "key": self.info.key,
                "language": self.info.language,
                "title": self.info.title,
                "version": self.info.version,
                "last_update": self.info.last_update,
            },
            "downloaded": self.downloaded.isoformat(),
            "checked": self.checked.isoformat(),
            "verses": {k: list(v) for k, v in self.verses.items()},
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Translation:
        """Deserialize."""
        return cls(
            info=TranslationInfo(**data["info"]),
            verses={k: (v[0], v[1]) for k, v in data["verses"].items()},
            downloaded=datetime.fromisoformat(data["downloaded"]),
            checked=datetime.fromisoformat(data["checked"]),
        )


@dataclass(slots=True)
class _Job:
    progress: int = 0
    error: str | None = None
    task: asyncio.Task | None = field(default=None, repr=False)


class TranslationManager:
    """Download, store and serve translations."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize."""
        self.hass = hass
        self._loaded: dict[str, Translation | None] = {}
        self._jobs: dict[str, _Job] = {}
        self._list: list[TranslationInfo] = []
        self._list_time: datetime | None = None
        self._lock = asyncio.Lock()

    def _store(self, key: str) -> Store[dict[str, Any]]:
        return Store(
            self.hass,
            STORAGE_VERSION,
            f"{DOMAIN}_translation_{key}",
            private=True,
            atomic_writes=True,
        )

    async def _get_json(self, url: str) -> Any:
        session = async_get_clientsession(self.hass)
        last: Exception | None = None
        for attempt in range(RETRIES):
            try:
                async with asyncio.timeout(30):
                    resp = await session.get(url)
                    resp.raise_for_status()
                    return await resp.json(content_type=None)
            except (ClientError, TimeoutError, ValueError) as err:
                last = err
                await asyncio.sleep(2**attempt)
        raise last or RuntimeError(url)

    async def async_list(self) -> list[TranslationInfo]:
        """Return the translations offered by QuranEnc in fr, en and id."""
        now = dt_util.utcnow()
        if self._list and self._list_time and now - self._list_time < LIST_CACHE:
            return self._list
        found: list[TranslationInfo] = []
        for lang in LANGUAGES:
            try:
                data = await self._get_json(f"{API}/translations/list/{lang}")
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Cannot list %s translations: %s", lang, err)
                continue
            for item in data.get("translations", []):
                key = str(item.get("key", ""))
                if not valid_key(key):
                    continue
                last_update = item.get("last_update")
                found.append(
                    TranslationInfo(
                        key=key,
                        language=lang,
                        title=str(item.get("title") or key),
                        version=str(item["version"]) if item.get("version") else None,
                        last_update=int(last_update) if last_update else None,
                    )
                )
        # Translations QuranEnc still serves but no longer lists: offered too,
        # at the user's request (Hamidullah, the most widespread in French).
        listed = {info.key for info in found}
        found += [info for info in EXTRA_TRANSLATIONS if info.key not in listed]
        if len(found) > len(EXTRA_TRANSLATIONS):
            self._list, self._list_time = found, now
        return self._list if self._list_time else found

    async def _async_info(self, key: str) -> TranslationInfo:
        for info in await self.async_list():
            if info.key == key:
                return info
        # Keys that the API serves without listing them (e.g. older ones)
        language = key.split("_", 1)[0][:2] if "_" in key else ""
        return TranslationInfo(key=key, language=language, title=key)

    async def async_get(self, key: str) -> Translation | None:
        """Return a downloaded translation, loading it from storage once."""
        if key not in self._loaded:
            async with self._lock:
                if key not in self._loaded:
                    raw = await self._store(key).async_load()
                    self._loaded[key] = Translation.from_dict(raw) if raw else None
        return self._loaded[key]

    def status(self, key: str) -> dict[str, Any]:
        """Return the download state of a translation."""
        job = self._jobs.get(key)
        if job and job.task and not job.task.done():
            return {"state": STATE_DOWNLOADING, "progress": job.progress, "total": SURAH_COUNT}
        if self._loaded.get(key):
            return {"state": STATE_READY}
        if job and job.error:
            return {"state": STATE_ERROR, "error": job.error}
        return {"state": STATE_MISSING}

    @callback
    def async_ensure(self, key: str) -> None:
        """Download a translation if it is missing or a newer version exists."""
        job = self._jobs.get(key)
        if job and job.task and not job.task.done():
            return
        job = self._jobs[key] = _Job()
        job.task = self.hass.async_create_background_task(
            self._async_ensure(key, job), f"{DOMAIN} translation {key}"
        )

    async def _async_ensure(self, key: str, job: _Job) -> None:
        current = await self.async_get(key)
        now = dt_util.utcnow()
        if current and now - current.checked < CHECK_EVERY:
            return
        info = await self._async_info(key)
        if current and (
            info.version is None
            or (info.version, info.last_update)
            == (current.info.version, current.info.last_update)
        ):
            current.checked = now
            await self._store(key).async_save(current.as_dict())
            return
        try:
            verses = await self._async_download(key, job)
        except Exception as err:  # noqa: BLE001
            job.error = str(err) or type(err).__name__
            _LOGGER.warning("Cannot download translation %s: %s", key, err)
            return
        translation = Translation(info, verses, downloaded=now, checked=now)
        await self._store(key).async_save(translation.as_dict())
        self._loaded[key] = translation
        _LOGGER.info("Downloaded translation %s, version %s", key, info.version)

    async def _async_download(self, key: str, job: _Job) -> dict[str, tuple[str, str]]:
        semaphore = asyncio.Semaphore(PARALLEL_DOWNLOADS)
        verses: dict[str, tuple[str, str]] = {}

        async def surah(number: int) -> None:
            async with semaphore:
                data = await self._get_json(f"{API}/translation/sura/{key}/{number}")
            rows = data.get("result") or []
            if not rows:
                raise ValueError(f"No verses for surah {number}")
            for row in rows:
                verses[f"{int(row['sura'])}:{int(row['aya'])}"] = (
                    str(row.get("translation") or ""),
                    str(row.get("footnotes") or ""),
                )
            job.progress += 1

        await asyncio.gather(*(surah(n) for n in range(1, SURAH_COUNT + 1)))
        if len(verses) != VERSE_COUNT:
            raise ValueError(f"Incomplete translation: {len(verses)} verses")
        return verses


DATA_TRANSLATIONS: HassKey[TranslationManager] = HassKey(f"{DOMAIN}_translations")


@callback
def get_manager(hass: HomeAssistant) -> TranslationManager:
    """Return the translation manager, created on first use."""
    if DATA_TRANSLATIONS not in hass.data:
        hass.data[DATA_TRANSLATIONS] = TranslationManager(hass)
    return hass.data[DATA_TRANSLATIONS]
