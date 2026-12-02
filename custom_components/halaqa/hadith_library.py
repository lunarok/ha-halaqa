"""Texts of the hadith collections, downloaded from HadeethEnc.com and kept locally.

HadeethEnc (https://hadeethenc.com) lets anyone download, store for offline
use and re-publish its hadiths, their translations and explanations, on these
terms: no modification, addition or deletion; cite HadeethEnc.com as the
source; no inappropriate advertising; the texts stay free to read. So Halaqa:

- bundles only the HadeethEnc ids of each collection's hadiths
  (``data/<collection>.json``), never their texts;
- downloads a collection once per language its learners use (each answer
  also carries the Arabic text, explanation and benefits), and stores the
  fields unchanged in ``.storage``;
- shows HadeethEnc.com as the source next to the text;
- downloads them again every month to follow corrections.

HadeethEnc has not translated every hadith into every language. A hadith
missing in a language is downloaded in English instead, and marked so.
"""

from __future__ import annotations

import asyncio
import json
import logging
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Final

from aiohttp import ClientError, ClientResponseError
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
DATA_DIR: Final = Path(__file__).parent / "data"
INDEX_FILE: Final = DATA_DIR / "nawawi40.json"

# The collections, in the order they are offered
COLLECTION_NAWAWI: Final = "nawawi40"
COLLECTION_IBN_RAJAB: Final = "ibn_rajab"
COLLECTION_BULUGH_JAMI: Final = "bulugh_jami"
COLLECTIONS: Final = (COLLECTION_NAWAWI, COLLECTION_IBN_RAJAB, COLLECTION_BULUGH_JAMI)
DEFAULT_COLLECTION: Final = COLLECTION_NAWAWI

# Translations offered with the Arabic text. "ar" alone shows only Arabic:
# the Arabic fields come with any language, English is downloaded for it.
LANGUAGES: Final = ("fr", "en", "id", "ar")
DOWNLOAD_LANGUAGE: Final = {"ar": "en"}
DEFAULT_LANGUAGE: Final = "fr"
# Language used for a hadith HadeethEnc has not translated yet
FALLBACK_LANGUAGE: Final = "en"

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
    """The bundled index of a collection: hadith number -> HadeethEnc id.

    Numbers are the collection's own (1 to 42 for An-Nawawi, 43 to 50 for
    Ibn Rajab's additions), in learning order.
    """

    collection: str
    title: str
    title_ar: str
    ids: dict[int, int]
    # Halaqa's own short titles: number -> language -> title
    titles: dict[int, dict[str, str]] = field(default_factory=dict)
    # Name of the collection: language -> name
    names: dict[str, str] = field(default_factory=dict)
    author: str = ""
    author_ar: str = ""
    # Reference of a hadith in the book it comes from (number -> text)
    refs: dict[int, str] = field(default_factory=dict)

    @property
    def numbers(self) -> tuple[int, ...]:
        """Return the hadith numbers, in learning order."""
        return tuple(self.ids)

    def name(self, language: str) -> str:
        """Return the collection's name in a language."""
        return self.names.get(language) or self.names.get("en") or self.title

    def short_title(self, number: int, language: str) -> str | None:
        """Return the short title of a hadith, in English when not translated."""
        titles = self.titles.get(number, {})
        return titles.get(language) or titles.get("en")

    @classmethod
    def load(cls, path: Path = INDEX_FILE) -> CollectionIndex:
        """Read an index file."""
        data = json.loads(path.read_text(encoding="utf-8"))
        return cls(
            collection=data["collection"],
            title=data["title"],
            title_ar=data["title_ar"],
            ids={int(h["number"]): int(h["id"]) for h in data["hadiths"]},
            titles={
                int(h["number"]): dict(h.get("titles", {})) for h in data["hadiths"]
            },
            names=dict(data.get("names", {})),
            author=data.get("author", ""),
            author_ar=data.get("author_ar", ""),
            refs={int(h["number"]): h["ref"] for h in data["hadiths"] if h.get("ref")},
        )

    @classmethod
    def load_collection(cls, collection: str) -> CollectionIndex:
        """Read the index of a bundled collection."""
        if collection not in COLLECTIONS:
            raise ValueError(f"Unknown hadith collection: {collection}")
        return cls.load(DATA_DIR / f"{collection}.json")


@dataclass(slots=True)
class HadithTexts:
    """The downloaded hadiths of one language: number -> HadeethEnc fields."""

    language: str
    hadiths: dict[int, dict[str, Any]]
    downloaded: datetime
    checked: datetime
    # Hadiths not translated in this language: number -> language shown instead
    fallback: dict[int, str] = field(default_factory=dict)

    def as_dict(self) -> dict[str, Any]:
        """Serialize for storage."""
        return {
            "language": self.language,
            "downloaded": self.downloaded.isoformat(),
            "checked": self.checked.isoformat(),
            "hadiths": {str(n): h for n, h in self.hadiths.items()},
            "fallback": {str(n): lang for n, lang in self.fallback.items()},
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> HadithTexts:
        """Deserialize."""
        return cls(
            language=data["language"],
            hadiths={int(n): h for n, h in data["hadiths"].items()},
            downloaded=datetime.fromisoformat(data["downloaded"]),
            checked=datetime.fromisoformat(data["checked"]),
            fallback={int(n): lang for n, lang in data.get("fallback", {}).items()},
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


class NotTranslated(Exception):
    """HadeethEnc has no text of a hadith in a language."""


class HadithLibrary:
    """Download, store and serve the hadiths of one collection."""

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
            except ClientResponseError as err:
                # 4xx: HadeethEnc has no such text, asking again will not help
                if 400 <= err.status < 500 and err.status != 429:
                    raise NotTranslated(url) from err
                last = err
                if attempt < RETRIES - 1:
                    await asyncio.sleep(2 ** (attempt + 1))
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
            self._async_ensure(language, job),
            f"{DOMAIN} hadith {self.index.collection} {language}",
        )

    async def _async_ensure(self, language: str, job: _Job) -> None:
        current = await self.async_get(language)
        now = dt_util.utcnow()
        if current and now - current.checked < CHECK_EVERY:
            return
        try:
            result = await self._async_download(language, job)
        except Exception as err:  # noqa: BLE001
            job.error = str(err) or type(err).__name__
            # A copy already downloaded stays in use; retried at the next start
            _LOGGER.warning(
                "Cannot download the hadiths of %s in %s: %s",
                self.index.collection,
                language,
                err,
            )
            return
        hadiths, fallback = result
        texts = HadithTexts(
            language, hadiths, downloaded=now, checked=now, fallback=fallback
        )
        await self._store(language).async_save(texts.as_dict())
        self._loaded[language] = texts
        _LOGGER.info(
            "Downloaded %s hadiths of %s in %s from %s (%s in %s)",
            len(hadiths),
            self.index.collection,
            language,
            SOURCE,
            len(fallback),
            FALLBACK_LANGUAGE,
        )

    async def _async_download(
        self, language: str, job: _Job
    ) -> tuple[dict[int, dict[str, Any]], dict[int, str]]:
        semaphore = asyncio.Semaphore(PARALLEL_DOWNLOADS)
        hadiths: dict[int, dict[str, Any]] = {}
        fallback: dict[int, str] = {}

        async def get(hadeeth_id: int, lang: str) -> dict[str, Any]:
            async with semaphore:
                data = await self._get_json(
                    f"{API}/hadeeths/one/?language={lang}&id={hadeeth_id}"
                )
            if not isinstance(data, dict) or not data.get("hadeeth_ar"):
                raise NotTranslated(f"{hadeeth_id} {lang}")
            return data

        async def one(number: int, hadeeth_id: int) -> None:
            try:
                data = await get(hadeeth_id, language)
            except NotTranslated:
                if language == FALLBACK_LANGUAGE:
                    raise
                # Not translated yet: the English text, until it is
                data = await get(hadeeth_id, FALLBACK_LANGUAGE)
                fallback[number] = FALLBACK_LANGUAGE
            hadiths[number] = keep_fields(data)
            job.progress += 1

        await asyncio.gather(*(one(n, i) for n, i in self.index.ids.items()))
        return hadiths, fallback


DATA_HADITH_LIBRARIES: HassKey[dict[str, HadithLibrary]] = HassKey(
    f"{DOMAIN}_hadith_libraries"
)


async def async_get_library(
    hass: HomeAssistant, collection: str = DEFAULT_COLLECTION
) -> HadithLibrary:
    """Return the library of a collection, created on first use."""
    libraries = hass.data.setdefault(DATA_HADITH_LIBRARIES, {})
    if collection not in libraries:
        index = await hass.async_add_executor_job(
            CollectionIndex.load_collection, collection
        )
        libraries.setdefault(collection, HadithLibrary(hass, index))
    return libraries[collection]


async def async_get_libraries(hass: HomeAssistant) -> dict[str, HadithLibrary]:
    """Return the libraries of every bundled collection."""
    return {
        c: await async_get_library(hass, c)
        for c in COLLECTIONS
        if (DATA_DIR / f"{c}.json").exists()
    }
