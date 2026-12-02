"""Texts of An-Nawawi's forty hadiths, downloaded from HadeethEnc.com and kept locally.

HadeethEnc (https://hadeethenc.com) lets anyone download, store for offline
use and re-publish its hadiths, their translations and explanations, on these
terms: no modification, addition or deletion; cite HadeethEnc.com as the
source; no inappropriate advertising; the texts stay free to read. So Halaqa:

- bundles only the HadeethEnc ids of the 42 hadiths (``data/nawawi40.json``),
  never their texts;
- downloads the 42 hadiths once per language a learner uses (each answer also
  carries the Arabic text, explanation and benefits), and stores the fields
  unchanged in ``.storage``;
- shows HadeethEnc.com as the source next to the text;
- downloads them again every month to follow corrections.
"""

from __future__ import annotations

import asyncio
import json
import logging
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Final

from aiohttp import ClientError
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

API: Final = "https://hadeethenc.com/api/v1"
SOURCE: Final = "HadeethEnc.com"
SOURCE_URL: Final = "https://hadeethenc.com"
INDEX_FILE: Final = Path(__file__).parent / "data" / "nawawi40.json"

# Translations offered with the Arabic text. "ar" alone shows only Arabic:
# the Arabic fields come with any language, English is downloaded for it.
LANGUAGES: Final = ("fr", "en", "id", "ar")
DOWNLOAD_LANGUAGE: Final = {"ar": "en"}
DEFAULT_LANGUAGE: Final = "fr"

CHECK_EVERY: Final = timedelta(days=30)
PARALLEL_DOWNLOADS: Final = 2
RETRIES: Final = 4
STORAGE_VERSION: Final = 1

# Fields kept from each HadeethEnc answer, unchanged
FIELDS: Final = (
    "id",
    "title",
    "hadeeth",
    "attribution",
    "grade",
    "explanation",
    "hints",
    "hadeeth_intro",
    "hadeeth_ar",
    "hadeeth_intro_ar",
    "explanation_ar",
    "hints_ar",
    "words_meanings_ar",
    "attribution_ar",
    "grade_ar",
)

STATE_MISSING: Final = "missing"
STATE_DOWNLOADING: Final = "downloading"
STATE_READY: Final = "ready"
STATE_ERROR: Final = "error"


@dataclass(frozen=True, slots=True)
class CollectionIndex:
    """The bundled index of the collection: hadith number -> HadeethEnc id."""

    collection: str
    title: str
    title_ar: str
    ids: dict[int, int]
    # Halaqa's own short titles: number -> language -> title
    titles: dict[int, dict[str, str]] = field(default_factory=dict)

    def short_title(self, number: int, language: str) -> str | None:
        """Return the short title of a hadith, in English when not translated."""
        titles = self.titles.get(number, {})
        return titles.get(language) or titles.get("en")

    @classmethod
    def load(cls, path: Path = INDEX_FILE) -> CollectionIndex:
        """Read the index file."""
        data = json.loads(path.read_text(encoding="utf-8"))
        return cls(
            collection=data["collection"],
            title=data["title"],
            title_ar=data["title_ar"],
            ids={int(h["number"]): int(h["id"]) for h in data["hadiths"]},
            titles={
                int(h["number"]): dict(h.get("titles", {})) for h in data["hadiths"]
            },
        )


@dataclass(slots=True)
class HadithTexts:
    """The downloaded hadiths of one language: number -> HadeethEnc fields."""

    language: str
    hadiths: dict[int, dict[str, Any]]
    downloaded: datetime
    checked: datetime

    def as_dict(self) -> dict[str, Any]:
        """Serialize for storage."""
        return {
            "language": self.language,
            "downloaded": self.downloaded.isoformat(),
            "checked": self.checked.isoformat(),
            "hadiths": {str(n): h for n, h in self.hadiths.items()},
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> HadithTexts:
        """Deserialize."""
        return cls(
            language=data["language"],
            hadiths={int(n): h for n, h in data["hadiths"].items()},
            downloaded=datetime.fromisoformat(data["downloaded"]),
            checked=datetime.fromisoformat(data["checked"]),
        )


def download_language(language: str) -> str:
    """Return the HadeethEnc language downloaded for a display language."""
    return DOWNLOAD_LANGUAGE.get(language, language)


def keep_fields(raw: dict[str, Any]) -> dict[str, Any]:
    """Return the fields Halaqa shows, exactly as HadeethEnc sent them."""
    return {name: raw[name] for name in FIELDS if name in raw}


@dataclass(slots=True)
class _Job:
    progress: int = 0
    error: str | None = None
    task: asyncio.Task | None = field(default=None, repr=False)


class HadithLibrary:
    """Download, store and serve the hadiths of the collection."""

    def __init__(self, hass: HomeAssistant, index: CollectionIndex) -> None:
        """Initialize."""
        self.hass = hass
        self.index = index
        self._loaded: dict[str, HadithTexts | None] = {}
        self._jobs: dict[str, _Job] = {}
        self._lock = asyncio.Lock()

    def _store(self, language: str) -> Store[dict[str, Any]]:
        return Store(
            self.hass,
            STORAGE_VERSION,
            f"{DOMAIN}_hadith_{self.index.collection}_{language}",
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
                # HadeethEnc limits the request rate: wait longer each time
                last = err
                if attempt < RETRIES - 1:
                    await asyncio.sleep(2 ** (attempt + 1))
        raise last or RuntimeError(url)

    async def async_get(self, language: str) -> HadithTexts | None:
        """Return the hadiths downloaded in a language, loading them once."""
        language = download_language(language)
        if language not in self._loaded:
            async with self._lock:
                if language not in self._loaded:
                    raw = await self._store(language).async_load()
                    self._loaded[language] = (
                        HadithTexts.from_dict(raw) if raw else None
                    )
        return self._loaded[language]

    def status(self, language: str) -> dict[str, Any]:
        """Return the download state of a language."""
        language = download_language(language)
        job = self._jobs.get(language)
        if job and job.task and not job.task.done():
            return {
                "state": STATE_DOWNLOADING,
                "progress": job.progress,
                "total": len(self.index.ids),
            }
        if self._loaded.get(language):
            return {"state": STATE_READY}
        if job and job.error:
            return {"state": STATE_ERROR, "error": job.error}
        return {"state": STATE_MISSING}

    @callback
    def async_ensure(self, language: str) -> None:
        """Download a language if it is missing or a month old."""
        language = download_language(language)
        job = self._jobs.get(language)
        if job and job.task and not job.task.done():
            return
        job = self._jobs[language] = _Job()
        job.task = self.hass.async_create_background_task(
            self._async_ensure(language, job), f"{DOMAIN} hadith {language}"
        )

    async def _async_ensure(self, language: str, job: _Job) -> None:
        current = await self.async_get(language)
        now = dt_util.utcnow()
        if current and now - current.checked < CHECK_EVERY:
            return
        try:
            hadiths = await self._async_download(language, job)
        except Exception as err:  # noqa: BLE001
            job.error = str(err) or type(err).__name__
            # A copy already downloaded stays in use; retried at the next start
            _LOGGER.warning("Cannot download the hadiths in %s: %s", language, err)
            return
        texts = HadithTexts(language, hadiths, downloaded=now, checked=now)
        await self._store(language).async_save(texts.as_dict())
        self._loaded[language] = texts
        _LOGGER.info(
            "Downloaded %s hadiths in %s from %s", len(hadiths), language, SOURCE
        )

    async def _async_download(self, language: str, job: _Job) -> dict[int, dict[str, Any]]:
        semaphore = asyncio.Semaphore(PARALLEL_DOWNLOADS)
        hadiths: dict[int, dict[str, Any]] = {}

        async def one(number: int, hadeeth_id: int) -> None:
            async with semaphore:
                data = await self._get_json(
                    f"{API}/hadeeths/one/?language={language}&id={hadeeth_id}"
                )
            if not isinstance(data, dict) or not data.get("hadeeth_ar"):
                raise ValueError(f"No text for hadith {number} (id {hadeeth_id})")
            hadiths[number] = keep_fields(data)
            job.progress += 1

        await asyncio.gather(*(one(n, i) for n, i in self.index.ids.items()))
        return hadiths


DATA_HADITH_LIBRARY: HassKey[HadithLibrary] = HassKey(f"{DOMAIN}_hadith_library")


async def async_get_library(hass: HomeAssistant) -> HadithLibrary:
    """Return the hadith library, created on first use."""
    if DATA_HADITH_LIBRARY not in hass.data:
        index = await hass.async_add_executor_job(CollectionIndex.load)
        hass.data[DATA_HADITH_LIBRARY] = HadithLibrary(hass, index)
    return hass.data[DATA_HADITH_LIBRARY]
