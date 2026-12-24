"""Fiqh books of Halaqa: the bundled matn and the institute's own livrets.

A book is a folder of YAML files in the ``halaqa-fiqh/1`` format, one file per
kitab (book of fiqh: purification, prayer...)::

    format: halaqa-fiqh/1
    book: {id: abu_shuja, title: {ar: ..., fr: ...}, author: {...}}
    kitab: {id: siyam, order: 4, title: {ar: ..., fr: ..., en: ..., id: ...}}
    provenance: {text_ar: {source: ..., url: ..., license: ...},
                 translations: {by: ..., date: ..., license: ...}}
    units:
      - id: abu_shuja.siyam.01          # unique, never renamed: progress is keyed by it
        title: {ar: ..., fr: ...}
        text_ar: ...
        text: {fr: ..., en: ..., id: ...}
        validation: {ar: draft, fr: draft, ...}   # draft | reviewed | validated | source
                    # or, with details: fr: {status: validated, by: ..., date: ...}
                    # the starting state; what is checked later is in validation.py
        notes_ar: [...]                 # corrections made to the Arabic text
        tags: [historique, sensible]
        quran_refs: ["9:60"]
        items: {fr: [...], ...}         # optional: the elements of a list (« the six... »)

Two places are read:

- ``data/fiqh/<book>/`` in the integration: the books shipped with Halaqa
  (Arabic text in the public domain, translations as drafts);
- ``<config>/halaqa/fiqh/<book>/``: a livret of the institute, added by hand.
  A folder there with the id of a bundled book replaces it.

This module has no Home Assistant import except in :func:`async_get_fiqh_library`,
so the parsing can be tested alone.
"""

from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Final

import yaml

_LOGGER = logging.getLogger(__name__)

FORMAT: Final = "halaqa-fiqh/1"
BUNDLED_DIR: Final = Path(__file__).parent / "data" / "fiqh"
# Inside the Home Assistant configuration folder
CUSTOM_DIR: Final = ("halaqa", "fiqh")

LANGUAGES: Final = ("fr", "en", "id", "ar")
DEFAULT_LANGUAGE: Final = "fr"
DEFAULT_BOOK: Final = "safina"

# Validation states, from the least to the most trusted
VALIDATION_DRAFT: Final = "draft"
VALIDATION_REVIEWED: Final = "reviewed"
VALIDATION_VALIDATED: Final = "validated"
VALIDATION_SOURCE: Final = "source"
TRUSTED: Final = (VALIDATION_VALIDATED, VALIDATION_SOURCE)

# Tags a learner can leave out of the plan (the values used in the files)
TAG_HISTORICAL: Final = "historique"
TAG_SENSITIVE: Final = "sensible"
TAGS: Final = (TAG_HISTORICAL, TAG_SENSITIVE)

_Loader = getattr(yaml, "CSafeLoader", yaml.SafeLoader)


class FiqhFormatError(ValueError):
    """A fiqh file that cannot be read."""


def localized(value: Any, language: str, fallback: str = "ar") -> str | None:
    """Return a text in a language from a ``{lang: text}`` mapping."""
    if isinstance(value, str):
        return value
    if not isinstance(value, dict):
        return None
    for lang in (language, fallback, "fr", "en"):
        if value.get(lang):
            return str(value[lang]).strip()
    return next((str(v).strip() for v in value.values() if v), None)


@dataclass(frozen=True, slots=True)
class FiqhUnit:
    """One unit (fasl) of a book: the Arabic text and its translations."""

    id: str
    kitab: str
    title: dict[str, str]
    text_ar: str
    text: dict[str, str]
    validation: dict[str, str] = field(default_factory=dict)
    # Who and when, for the states written with details (by, date, hash)
    validation_details: dict[str, dict[str, Any]] = field(default_factory=dict)
    notes_ar: tuple[str, ...] = ()
    tags: tuple[str, ...] = ()
    quran_refs: tuple[str, ...] = ()
    items: dict[str, list[str]] = field(default_factory=dict)

    def title_in(self, language: str) -> str:
        """Return the title in a language, else in Arabic."""
        return localized(self.title, language) or self.id

    def as_dict(self, language: str) -> dict[str, Any]:
        """Return the unit as the card shows it, in one language and Arabic."""
        translated = None if language == "ar" else self.text.get(language)
        return {
            "id": self.id,
            "kitab": self.kitab,
            "title": self.title_in(language),
            "title_ar": self.title.get("ar"),
            "text_ar": self.text_ar.strip(),
            "text": translated.strip() if translated else None,
            "items": self.items.get(language) or self.items.get("ar") or [],
            "validation_ar": self.validation.get("ar", VALIDATION_DRAFT),
            "validation": (
                None
                if language == "ar"
                else self.validation.get(language, VALIDATION_DRAFT)
            ),
            "notes_ar": list(self.notes_ar),
            "tags": list(self.tags),
            "quran_refs": list(self.quran_refs),
        }


@dataclass(frozen=True, slots=True)
class FiqhKitab:
    """A kitab (purification, prayer...) and the ids of its units, in order."""

    id: str
    order: int
    title: dict[str, str]
    units: tuple[str, ...]
    provenance: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True, slots=True)
class FiqhBook:
    """A whole book: its kitabs and units, in the order of study."""

    id: str
    title: dict[str, str]
    author: dict[str, str]
    kitabs: tuple[FiqhKitab, ...]
    units: dict[str, FiqhUnit]
    custom: bool = False

    @property
    def unit_ids(self) -> list[str]:
        """Return every unit id, in the order of study."""
        return [uid for kitab in self.kitabs for uid in kitab.units]

    def kitab(self, kitab_id: str) -> FiqhKitab | None:
        """Return a kitab by id."""
        return next((k for k in self.kitabs if k.id == kitab_id), None)

    def title_in(self, language: str) -> str:
        """Return the title of the book in a language."""
        return localized(self.title, language) or self.id


def _strings(value: Any) -> tuple[str, ...]:
    if value is None:
        return ()
    if isinstance(value, str):
        return (value,)
    return tuple(str(v) for v in value)


def _texts(value: Any) -> dict[str, str]:
    if not isinstance(value, dict):
        return {}
    return {str(k): str(v) for k, v in value.items() if v}


def _parse_unit(raw: dict[str, Any], kitab: str, path: Path) -> FiqhUnit:
    if not isinstance(raw, dict) or not raw.get("id") or not raw.get("text_ar"):
        raise FiqhFormatError(f"{path.name}: a unit needs an id and text_ar")
    items = raw.get("items") or {}
    if isinstance(items, list):  # a list in Arabic only
        items = {"ar": items}
    validation = raw.get("validation") or {}
    return FiqhUnit(
        id=str(raw["id"]),
        kitab=kitab,
        title=_texts(raw.get("title")),
        text_ar=str(raw["text_ar"]),
        text=_texts(raw.get("text")),
        validation={
            str(k): str(v.get("status", VALIDATION_DRAFT) if isinstance(v, dict) else v)
            for k, v in validation.items()
        },
        validation_details={
            str(k): v for k, v in validation.items() if isinstance(v, dict)
        },
        notes_ar=_strings(raw.get("notes_ar")),
        tags=_strings(raw.get("tags")),
        quran_refs=_strings(raw.get("quran_refs")),
        items={str(k): [str(i) for i in v] for k, v in items.items() if v},
    )


def load_book(folder: Path, custom: bool = False) -> FiqhBook:
    """Read every YAML file of a book folder."""
    book_id = folder.name
    title: dict[str, str] = {}
    author: dict[str, str] = {}
    kitabs: list[FiqhKitab] = []
    units: dict[str, FiqhUnit] = {}
    files = sorted([*folder.glob("*.yaml"), *folder.glob("*.yml")])
    for path in files:
        with path.open(encoding="utf-8") as file:
            data = yaml.load(file, Loader=_Loader)  # noqa: S506 (safe loader)
        if not isinstance(data, dict) or data.get("format") != FORMAT:
            raise FiqhFormatError(f"{path.name}: format must be {FORMAT}")
        book = data.get("book") or {}
        if str(book.get("id", book_id)) != book_id:
            raise FiqhFormatError(
                f"{path.name}: book id {book.get('id')} is not the folder name {book_id}"
            )
        title = title or _texts(book.get("title"))
        author = author or _texts(book.get("author"))
        raw_kitab = data.get("kitab") or {}
        kitab_id = str(raw_kitab.get("id") or path.stem)
        ids = []
        for raw in data.get("units") or []:
            unit = _parse_unit(raw, kitab_id, path)
            if unit.id in units:
                raise FiqhFormatError(f"{path.name}: unit {unit.id} appears twice")
            units[unit.id] = unit
            ids.append(unit.id)
        kitabs.append(
            FiqhKitab(
                id=kitab_id,
                order=int(raw_kitab.get("order", len(kitabs) + 1)),
                title=_texts(raw_kitab.get("title")),
                units=tuple(ids),
                provenance=data.get("provenance") or {},
            )
        )
    if not units:
        raise FiqhFormatError(f"{folder}: no unit")
    kitabs.sort(key=lambda k: k.order)
    return FiqhBook(
        id=book_id,
        title=title or {"ar": book_id},
        author=author,
        kitabs=tuple(kitabs),
        units=units,
        custom=custom,
    )


def find_books(*folders: Path) -> dict[str, tuple[Path, bool]]:
    """Return the book folders found, by id. A later folder wins (custom books)."""
    found: dict[str, tuple[Path, bool]] = {}
    for index, base in enumerate(folders):
        if not base.is_dir():
            continue
        for folder in sorted(base.iterdir()):
            if folder.is_dir() and any(folder.glob("*.y*ml")):
                found[folder.name] = (folder, index > 0)
    return found


class FiqhLibrary:
    """The fiqh books available, each read once when first needed."""

    def __init__(self, folders: dict[str, tuple[Path, bool]], executor) -> None:
        """Initialize with the book folders and an executor function.

        ``executor(func, *args)`` runs blocking code (file reads) and returns
        an awaitable, as ``hass.async_add_executor_job`` does.
        """
        self.folders = folders
        self._executor = executor
        self._books: dict[str, FiqhBook] = {}
        self._errors: dict[str, str] = {}
        self._lock = asyncio.Lock()

    @property
    def book_ids(self) -> list[str]:
        """Return the ids of the books that can be read."""
        return [b for b in self.folders if b not in self._errors]

    def loaded(self, book_id: str) -> FiqhBook | None:
        """Return a book already read, or None."""
        return self._books.get(book_id)

    async def async_get(self, book_id: str) -> FiqhBook | None:
        """Return a book, reading its files the first time."""
        if book_id in self._books or book_id not in self.folders:
            return self._books.get(book_id)
        async with self._lock:
            if book_id not in self._books and book_id not in self._errors:
                folder, custom = self.folders[book_id]
                try:
                    self._books[book_id] = await self._executor(
                        load_book, folder, custom
                    )
                except (OSError, yaml.YAMLError, FiqhFormatError, TypeError) as err:
                    self._errors[book_id] = str(err)
                    _LOGGER.error("Cannot read the fiqh book %s: %s", book_id, err)
        return self._books.get(book_id)

    async def async_load_all(self) -> dict[str, FiqhBook]:
        """Read every book (for the lists of the config flow)."""
        for book_id in list(self.folders):
            await self.async_get(book_id)
        return dict(self._books)


async def async_get_fiqh_library(hass) -> FiqhLibrary:
    """Return the fiqh library of Home Assistant, created on first use."""
    from homeassistant.util.hass_dict import HassKey  # noqa: PLC0415

    from .const import DOMAIN  # noqa: PLC0415

    key: HassKey[FiqhLibrary] = HassKey(f"{DOMAIN}_fiqh_library")
    if key not in hass.data:
        custom = Path(hass.config.path(*CUSTOM_DIR))
        folders = await hass.async_add_executor_job(find_books, BUNDLED_DIR, custom)
        hass.data[key] = FiqhLibrary(folders, hass.async_add_executor_job)
    return hass.data[key]
