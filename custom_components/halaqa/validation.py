"""Validation of the contents by a teacher, common to every module.

Halaqa shows texts nobody at the institute has checked yet: machine
translations of the fiqh books and of the tafsirs, tajweed colours computed
from a data set. This module keeps, for each content and each language, who
checked it, when, and the state it is in:

- ``draft``: not checked yet, or to be corrected (see the note);
- ``reviewed``: read through by someone;
- ``validated``: approved by a named teacher;
- ``source``: published as is by a recognised publisher (HadeethEnc), or the
  original Arabic text of a tafsir. Never set by hand.

A content is named by a key, the one of the reviews where there is one:

- ``fiqh:<unit id>`` (``fiqh:safina.aqida.01``)
- ``anbiya:<episode id>`` (``anbiya:nuh.01``)
- ``sira:<episode id>`` (``sira:mawlid.01``)
- ``hadith:<collection>:<number>`` (``hadith:nawawi40:1``)
- ``tafsir:<tafsir>:<surah>:<first verse>`` (``tafsir:jalalayn:2:255``)
- ``tajweed:<theme>:<page>`` (``tajweed:nuraniyah:3``), language ``ar`` only

The text of the Quran itself is not in there: it is never modified.

Each record holds a fingerprint of the text that was checked. When the text
changes, the fingerprint no longer matches: the content goes back to its
starting state, and the earlier record is only mentioned (``outdated``).

Records come from two places, in the same format:

- ``.storage/halaqa_validation``: those made in this Home Assistant;
- ``data/validation.json``: those shipped with Halaqa for everybody. The
  ``halaqa.validation_report`` action exports the former, to add them there.
"""

from __future__ import annotations

import hashlib
import json
import logging
import re
import unicodedata
from collections.abc import Callable, Iterable
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Final

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey

from .anbiya_library import async_get_story_library, starting_state
from .const import CONF_VALIDATORS, DOMAIN, STORY_MODULES
from .fiqh_library import (
    TRUSTED,
    VALIDATION_DRAFT,
    VALIDATION_REVIEWED,
    VALIDATION_SOURCE,
    VALIDATION_VALIDATED,
    async_get_fiqh_library,
)
from .hadith_library import async_get_libraries, download_language
from .source import BundledMadaniSource, QuranDataSource
from .tafsir import TAFSIRS, get_tafsir_manager
from .tajweed import BUILTIN_THEMES, segments

_LOGGER = logging.getLogger(__name__)

FORMAT: Final = "halaqa-validation/1"
BUNDLED_FILE: Final = Path(__file__).parent / "data" / "validation.json"
STORAGE_KEY: Final = f"{DOMAIN}_validation"
STORAGE_VERSION: Final = 1

LANGUAGES: Final = ("ar", "fr", "en", "id")
STATUSES: Final = (
    VALIDATION_DRAFT,
    VALIDATION_REVIEWED,
    VALIDATION_VALIDATED,
    VALIDATION_SOURCE,
)
# The states a person can give
SETTABLE: Final = (VALIDATION_DRAFT, VALIDATION_REVIEWED, VALIDATION_VALIDATED)

MODULE_TAFSIR: Final = "tafsir"
MODULE_TAJWEED: Final = "tajweed"


@dataclass(frozen=True, slots=True)
class Record:
    """What someone decided about a content, in one language."""

    status: str
    by: str | None = None
    date: str | None = None
    hash: str | None = None
    note: str | None = None
    # The user who typed it in, when it is on behalf of someone else
    entered_by: str | None = None

    def as_dict(self) -> dict[str, str]:
        """Serialize, without the empty fields."""
        fields = ("status", "by", "date", "hash", "note", "entered_by")
        return {f: getattr(self, f) for f in fields if getattr(self, f)}

    @classmethod
    def from_dict(cls, raw: dict[str, Any]) -> Record:
        """Deserialize. An unknown state is a draft."""
        status = str(raw.get("status", VALIDATION_DRAFT))

        def text(name: str) -> str | None:
            return str(raw[name]) if raw.get(name) else None

        return cls(
            status=status if status in STATUSES else VALIDATION_DRAFT,
            by=text("by"),
            date=text("date"),
            hash=text("hash"),
            note=text("note"),
            entered_by=text("entered_by"),
        )


@dataclass(frozen=True, slots=True)
class Validation:
    """The state of a content in one language, as the modules read it."""

    status: str
    by: str | None = None
    date: str | None = None
    note: str | None = None
    # The record that no longer applies, because the text changed since
    outdated: Record | None = None

    @property
    def trusted(self) -> bool:
        """Return True if a teacher or the publisher approved the text."""
        return self.status in TRUSTED

    def as_dict(self) -> dict[str, Any]:
        """Serialize for the cards."""
        old = self.outdated
        return {
            "status": self.status,
            "trusted": self.trusted,
            "by": self.by,
            "date": self.date,
            "note": self.note,
            "outdated": (
                {"status": old.status, "by": old.by, "date": old.date} if old else None
            ),
        }


@dataclass(slots=True)
class Content:
    """A content to check, in one language."""

    key: str
    language: str
    title: str
    # State when nobody checked it in Halaqa
    base: Record
    # The texts the fingerprint covers, computed only when needed
    parts: Callable[[], Iterable[str]]
    # What the review card shows
    text_ar: str | None = None
    text: str | None = None
    details: dict[str, Any] = field(default_factory=dict)

    @property
    def hash(self) -> str:
        """Return the fingerprint of the text."""
        return fingerprint(self.parts())


def fingerprint(parts: Iterable[str]) -> str:
    """Return a short fingerprint of texts; spaces and line breaks do not count."""
    digest = hashlib.sha256()
    for part in parts:
        text = " ".join(unicodedata.normalize("NFC", part).split())
        digest.update(text.encode())
        digest.update(b"\0")
    return digest.hexdigest()[:16]


def resolve(content: Content, records: Iterable[Record | None]) -> Validation:
    """Return the state of a content from its records.

    The most recent record about the current text applies (the first one given,
    for the same day). Without any, the starting state.
    """
    found = [r for r in records if r]
    if found:
        current = content.hash
        matching = [r for r in found if r.hash == current]
        if matching:
            best = max(matching, key=lambda r: r.date or "")
            return Validation(best.status, best.by, best.date, best.note)
    old = next((r for r in found if r.status != VALIDATION_DRAFT), None)
    base = content.base
    if base.hash and base.hash != content.hash:
        # A state written in a fiqh file, about an earlier text
        return Validation(VALIDATION_DRAFT, outdated=old or base)
    return Validation(base.status, base.by, base.date, base.note, outdated=old)


Records = dict[str, dict[str, Record]]


def parse_records(raw: Any) -> Records:
    """Read ``{key: {language: record}}``."""
    if not isinstance(raw, dict):
        return {}
    return {
        str(key): {
            str(lang): Record.from_dict(rec)
            for lang, rec in langs.items()
            if isinstance(rec, dict)
        }
        for key, langs in raw.items()
        if isinstance(langs, dict)
    }


def dump_records(records: Records) -> dict[str, Any]:
    """Serialize records, in the format of ``data/validation.json``."""
    return {
        key: {lang: rec.as_dict() for lang, rec in sorted(langs.items())}
        for key, langs in sorted(records.items())
        if langs
    }


def _load_bundled(path: Path = BUNDLED_FILE) -> Records:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as err:
        _LOGGER.error("Cannot read %s: %s", path, err)
        return {}
    return parse_records(data.get("records"))


def _range(text: str, last: int) -> range:
    """Return the numbers of ``3`` or ``1-10``, within 1 and ``last``."""
    match = re.fullmatch(r"(\d+)(?:-(\d+))?", text)
    if not match:
        raise ValueError(text)
    first, end = int(match[1]), int(match[2] or match[1])
    if not 1 <= first <= end <= last:
        raise ValueError(text)
    return range(first, end + 1)


class ValidationRegistry:
    """Read and record the state of every content."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize."""
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY, private=True, atomic_writes=True
        )
        self.local: Records = {}
        self.bundled: Records = {}
        self._own_source: QuranDataSource | None = None

    async def async_load(self) -> None:
        """Load both sets of records."""
        self.bundled = await self.hass.async_add_executor_job(_load_bundled)
        raw = await self._store.async_load() or {}
        self.local = parse_records(raw.get("records"))

    @property
    def _source(self) -> QuranDataSource:
        for entry in self.hass.config_entries.async_entries(DOMAIN):
            if entry.state is ConfigEntryState.LOADED:
                return entry.runtime_data.source
        if self._own_source is None:
            self._own_source = BundledMadaniSource()
        return self._own_source

    # Contents

    async def async_content(self, key: str, language: str) -> Content | None:
        """Return a content in a language, None if unknown or not available."""
        module, _, rest = key.partition(":")
        if language not in LANGUAGES or not rest:
            return None
        if module == "fiqh":
            return await self._fiqh(key, rest, language)
        if module in STORY_MODULES:
            return await self._story(module, key, rest, language)
        if module == "hadith":
            return await self._hadith(key, rest, language)
        if module == MODULE_TAFSIR:
            return await self._tafsir(key, rest, language)
        if module == MODULE_TAJWEED and language == "ar":
            return await self._tajweed(key, rest)
        return None

    async def _fiqh(self, key: str, unit_id: str, language: str) -> Content | None:
        library = await async_get_fiqh_library(self.hass)
        books = await library.async_load_all()
        unit = next((b.units[unit_id] for b in books.values() if unit_id in b.units), None)
        if unit is None or (language != "ar" and not unit.text.get(language)):
            return None
        text = None if language == "ar" else unit.text[language]

        def parts() -> list[str]:
            return [
                unit.text_ar,
                text or "",
                unit.title.get(language, ""),
                *unit.items.get(language, []),
            ]

        return Content(
            key,
            language,
            unit.title_in(language),
            Record.from_dict(
                {
                    **unit.validation_details.get(language, {}),
                    "status": unit.validation.get(language, VALIDATION_DRAFT),
                }
            ),
            parts,
            text_ar=unit.text_ar.strip(),
            text=text.strip() if text else None,
            details={
                "items": unit.items.get(language, []),
                "notes_ar": list(unit.notes_ar),
            },
        )

    async def _story(
        self, module: str, key: str, episode_id: str, language: str
    ) -> Content | None:
        stories = await (await async_get_story_library(self.hass, module)).async_get()
        episode = stories.episodes.get(episode_id) if stories else None
        if episode is None or not episode.has_language(language):
            return None
        arabic = episode.text_in("ar")
        text = None if language == "ar" else episode.text_in(language)
        quiz = episode.quiz_in(language)
        return Content(
            key,
            language,
            stories.titles(episode_id, language),
            Record(starting_state(episode, language)),
            lambda: [arabic, text or "", episode.title.get(language, ""), *quiz],
            text_ar=arabic,
            text=text,
            details={"items": quiz},
        )

    async def _hadith(self, key: str, rest: str, language: str) -> Content | None:
        collection, _, number = rest.partition(":")
        library = (await async_get_libraries(self.hass)).get(collection)
        if library is None or not number.isdecimal():
            return None
        n = int(number)
        if language == "ar":
            # The Arabic comes with any language: the one already downloaded
            texts = None
            for lang in ("en", "fr", "id"):
                if texts := await library.async_get(lang):
                    break
        else:
            texts = await library.async_get(download_language(language))
        hadith = texts.hadiths.get(n) if texts else None
        # Not translated yet: the text shown is the English one
        if hadith is None or (language != "ar" and n in texts.fallback):
            return None

        def parts() -> list[str]:
            arabic = [
                str(v) for f, v in sorted(hadith.items()) if f.endswith("_ar")
            ]
            if language == "ar":
                return arabic
            return arabic + [
                str(v)
                for f, v in sorted(hadith.items())
                if not f.endswith("_ar") and f != "id"
            ]

        suffix = "_ar" if language == "ar" else ""
        return Content(
            key,
            language,
            library.index.short_title(n, language) or str(n),
            Record(VALIDATION_SOURCE, by="HadeethEnc.com"),
            parts,
            text_ar=hadith.get("hadeeth_ar"),
            text=None if language == "ar" else hadith.get("hadeeth"),
            details={"explanation": hadith.get(f"explanation{suffix}")},
        )

    async def _tafsir(self, key: str, rest: str, language: str) -> Content | None:
        parts_of_key = rest.split(":")
        if len(parts_of_key) != 3 or parts_of_key[0] not in TAFSIRS:
            return None
        tafsir, surah, first = parts_of_key
        if not (surah.isdecimal() and first.isdecimal() and 1 <= int(surah) <= 114):
            return None
        manager = get_tafsir_manager(self.hass)
        entries = await manager.async_surah(tafsir, language, int(surah))
        entry = next((e for e in entries or [] if e.first == int(first)), None)
        if entry is None:
            return None
        verses = str(entry.first)
        if entry.last > entry.first:
            verses += f"-{entry.last}"
        if language == "ar":
            base = VALIDATION_SOURCE
        else:
            base = VALIDATION_REVIEWED if entry.reviewed else VALIDATION_DRAFT
        return Content(
            key,
            language,
            f"{surah}:{verses}",
            Record(base),
            lambda: [verses, entry.text],
            text_ar=entry.text if language == "ar" else None,
            text=None if language == "ar" else entry.text,
        )

    async def _tajweed(self, key: str, rest: str) -> Content | None:
        theme_id, _, number = rest.partition(":")
        theme = BUILTIN_THEMES.get(theme_id)
        if (
            theme is None
            or not number.isdecimal()
            or not 1 <= int(number) <= self._source.layout.page_count
        ):
            return None
        verses = await self._source.async_get_page(int(number))

        def parts() -> list[str]:
            # The colours seen on the page, whatever the rules are called
            return [
                f"{v.key}:{start}-{end}:{color}"
                for v in verses
                for rule, start, end in v.tajweed
                if (color := theme.color(rule))
            ]

        return Content(
            key, "ar", number, Record(VALIDATION_DRAFT), parts
        )

    async def async_details(self, content: Content) -> dict[str, Any]:
        """Return what the review card shows of a content."""
        module, _, rest = content.key.partition(":")
        text_ar = content.text_ar
        payload: dict[str, Any] = {
            "key": content.key,
            "language": content.language,
            "title": content.title,
            "text": content.text,
            **content.details,
        }
        if module == MODULE_TAFSIR and text_ar is None:
            arabic = await self.async_content(content.key, "ar")
            text_ar = arabic.text_ar if arabic else None
        if module == MODULE_TAJWEED:
            theme_id, _, number = rest.partition(":")
            theme = BUILTIN_THEMES[theme_id]
            payload["theme"] = theme.as_dict()
            payload["verses"] = [
                {
                    "surah": v.surah,
                    "ayah": v.ayah,
                    "segments": segments(v.text_uthmani, list(v.tajweed)),
                }
                for v in await self._source.async_get_page(int(number))
            ]
        return payload | {"text_ar": text_ar}

    async def async_expand(self, item: str, language: str) -> list[str]:
        """Return the keys an item covers: one content or a whole set.

        ``fiqh:safina``, ``fiqh:safina.tahara``, ``anbiya:nuh``, ``sira:mawlid``,
        ``hadith:nawawi40``, ``hadith:nawawi40:1-10``, ``tafsir:jalalayn:112``,
        ``tajweed:nuraniyah:1-10``... Raises ValueError if there is none.
        """
        module, _, rest = item.partition(":")
        name, _, numbers = rest.partition(":")
        keys: list[str] = []
        if module == "fiqh":
            library = await async_get_fiqh_library(self.hass)
            for book_id, book in (await library.async_load_all()).items():
                keys += [
                    f"fiqh:{uid}"
                    for uid in book.unit_ids
                    if rest == book_id or uid == rest or uid.startswith(f"{rest}.")
                ]
        elif module in STORY_MODULES:
            stories = await (await async_get_story_library(self.hass, module)).async_get()
            keys = [
                f"{module}:{eid}"
                for eid in (stories.episode_ids if stories else [])
                if eid == rest or eid.startswith(f"{rest}.")
            ]
        elif module == "hadith":
            library = (await async_get_libraries(self.hass)).get(name)
            if library:
                known = library.index.numbers
                wanted = _range(numbers, max(known)) if numbers else known
                keys = [f"hadith:{name}:{n}" for n in known if n in wanted]
        elif module == MODULE_TAJWEED and name in BUILTIN_THEMES:
            count = self._source.layout.page_count
            pages = _range(numbers or f"1-{count}", count)
            keys = [f"tajweed:{name}:{p}" for p in pages]
        elif module == MODULE_TAFSIR and name in TAFSIRS:
            surah, _, verses = numbers.partition(":")
            chapters = await self._source.async_get_chapters()
            number = _range(surah, len(chapters))
            if len(number) != 1:  # surah by surah: each one is a download
                raise ValueError(item)
            ayahs = chapters[number[0] - 1].ayahs
            wanted = _range(verses or f"1-{ayahs}", ayahs)
            entries = await get_tafsir_manager(self.hass).async_surah(
                name, language, number[0]
            )
            keys = [
                f"tafsir:{name}:{number[0]}:{e.first}"
                for e in entries or []
                if e.first in wanted
            ]
        if not keys:
            raise ValueError(item)
        return keys

    # States

    async def async_get(self, key: str, language: str) -> Validation | None:
        """Return the state of a content, None if unknown or not available."""
        content = await self.async_content(key, language)
        return self.state(content) if content else None

    def state(self, content: Content) -> Validation:
        """Return the state of a content already read."""
        return resolve(
            content,
            (
                self.local.get(content.key, {}).get(content.language),
                self.bundled.get(content.key, {}).get(content.language),
            ),
        )

    async def async_set(
        self,
        keys: Iterable[str],
        language: str,
        status: str,
        by: str,
        note: str | None = None,
        entered_by: str | None = None,
    ) -> int:
        """Record a decision about contents. Return how many were recorded.

        Contents not available in this language are left out.
        """
        if status not in SETTABLE:
            raise ValueError(status)
        today = dt_util.now().date().isoformat()
        count = 0
        for key in keys:
            content = await self.async_content(key, language)
            if content is None:
                continue
            self.local.setdefault(key, {})[language] = Record(
                status=status,
                by=by,
                date=today,
                hash=content.hash,
                note=note or None,
                entered_by=entered_by if entered_by != by else None,
            )
            count += 1
        if count:
            await self._store.async_save(self.export())
        return count

    def export(self) -> dict[str, Any]:
        """Return the records made here, as ``data/validation.json`` holds them."""
        return {"format": FORMAT, "records": dump_records(self.local)}

    async def async_summary(self) -> list[dict[str, Any]]:
        """Return the number of contents in each state, by set and language.

        The tafsirs are downloaded surah by surah, so their total is unknown
        (``total: None``): only the entries someone checked are counted.
        """
        # Module, name of the set, and its title by language
        sets: list[tuple[str, str, dict[str, str]]] = []
        library = await async_get_fiqh_library(self.hass)
        for book_id, book in (await library.async_load_all()).items():
            sets.append(("fiqh", book_id, book.title))
        for module in STORY_MODULES:
            library = await async_get_story_library(self.hass, module)
            if stories := await library.async_get():
                sets += [(module, p.id, p.title) for p in stories.prophets]
        for collection, hadiths in (await async_get_libraries(self.hass)).items():
            sets.append(("hadith", collection, hadiths.index.names))
        sets += [(MODULE_TAJWEED, theme, {}) for theme in BUILTIN_THEMES]
        summary = []
        for module, name, titles in sets:
            corpus = f"{module}:{name}"
            keys = await self.async_expand(corpus, "ar")
            counts = {}
            for language in LANGUAGES:
                found = [await self.async_get(key, language) for key in keys]
                if states := [v for v in found if v]:
                    counts[language] = _count(states) | {"total": len(states)}
            summary.append(
                {
                    "id": corpus,
                    "module": module,
                    "titles": titles,
                    "languages": counts,
                }
            )
        for name, info in TAFSIRS.items():
            corpus = f"{MODULE_TAFSIR}:{name}"
            prefix = f"{corpus}:"
            checked = {
                (key, lang)
                for records in (self.local, self.bundled)
                for key, langs in records.items()
                if key.startswith(prefix)
                for lang in langs
            }
            counts = {}
            for language in LANGUAGES:
                found = [
                    await self.async_get(key, lang)
                    for key, lang in checked
                    if lang == language
                ]
                counts[language] = _count([v for v in found if v]) | {"total": None}
            summary.append(
                {
                    "id": corpus,
                    "module": MODULE_TAFSIR,
                    "titles": {"ar": info.title_ar, "en": info.title},
                    "languages": counts,
                }
            )
        return summary

    def can_validate(self, user: Any) -> bool:
        """Return True if a user may record validations.

        Administrators, and the people chosen in Halaqa's options.
        """
        if user is None:
            return False
        if user.is_admin:
            return True
        return any(
            user.id in entry.options.get(CONF_VALIDATORS, [])
            for entry in self.hass.config_entries.async_entries(DOMAIN)
        )


def _count(states: Iterable[Validation]) -> dict[str, int]:
    counts = dict.fromkeys(STATUSES, 0)
    for state in states:
        counts[state.status] += 1
    return counts


DATA_VALIDATION: HassKey[ValidationRegistry] = HassKey(f"{DOMAIN}_validation")


async def async_setup_validation(hass: HomeAssistant) -> None:
    """Load the registry, once, when Halaqa starts."""
    registry = ValidationRegistry(hass)
    await registry.async_load()
    hass.data[DATA_VALIDATION] = registry


async def async_get_validation(
    hass: HomeAssistant, key: str, language: str
) -> Validation | None:
    """Return the state of a content: what the other modules call."""
    return await hass.data[DATA_VALIDATION].async_get(key, language)
