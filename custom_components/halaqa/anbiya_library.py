"""Stories of the prophets and life of the Prophet Muhammad, by Ibn Kathir.

Both come from al-Bidaya wa-n-Nihaya: the anbiya module reads the stories of
the prophets before him, the sira module his own life (peace be upon them).

One YAML file per prophet, in the ``halaqa-anbiya/1`` format, in
``data/anbiya/``::

    format: halaqa-anbiya/1
    prophet: {id: nuh, order: 3, title: {ar: ..., fr: ..., en: ..., id: ...}}
    provenance: {text_ar: {source: ..., url: ..., license: ...},
                 translations: {by: ..., date: ..., license: ...}}
    episodes:
      - id: nuh.01                 # unique, never renamed: progress is keyed by it
        title: {ar: ..., fr: ...}
        validation: {ar: draft, fr: draft, ...}   # starting state, see validation.py
        blocks:                    # the whole text, in the order of the book
          - kind: text             # what the block is, see KINDS
            folded: false          # secondary passages are folded in the card
            page: 100              # page of the printed edition
            quran_refs: ["7:59-64"]
            text_ar: ...
            text: {fr: ..., en: ..., id: ...}
        quiz:                      # optional: questions with four options
          - block: 0               # passage that holds the answer, from 0
            question: {ar: ..., fr: ..., en: ..., id: ...}
            options: {ar: [the right one, wrong, wrong, wrong], fr: ...}

The sira is in ``data/sira/``, one file per chapter: format ``halaqa-sira/1``,
and ``chapter:`` instead of ``prophet:``.

A block of kind ``more`` may have no translation yet: the card shows its Arabic.

Nothing of the book is left out: long quotations, chains, variants and
reports from the people of the Book are folded, never removed.

This module has no Home Assistant import except in
:func:`async_get_anbiya_library`, so the parsing can be tested alone.
"""

from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Final

import yaml

from .const import MODULE_ANBIYA, MODULE_SIRA
from .fiqh_library import DEFAULT_LANGUAGE, LANGUAGES, VALIDATION_DRAFT, localized

__all__ = ["DEFAULT_LANGUAGE", "LANGUAGES", "AnbiyaLibrary", "Stories"]

_LOGGER = logging.getLogger(__name__)

BUNDLED_DIR: Final = Path(__file__).parent / "data" / "anbiya"
SIRA_DIR: Final = Path(__file__).parent / "data" / "sira"
# What a file is about: a prophet, or a chapter of the life of the Prophet
HEADS: Final = {MODULE_ANBIYA: "prophet", MODULE_SIRA: "chapter"}

# A long side passage, kept in Arabic at its place in the book until it is
# translated. It does not stop the episode from being read in a language.
MORE: Final = "more"

# What a block is: the story itself, then the passages the card folds
KINDS: Final = (
    "text",
    "verses",
    "chain",
    "hadith",
    "variant",
    "discussion",
    "israiliyyat",
    MORE,
)

_Loader = getattr(yaml, "CSafeLoader", yaml.SafeLoader)


class AnbiyaFormatError(ValueError):
    """A file of stories that cannot be read."""


@dataclass(frozen=True, slots=True)
class Block:
    """A passage of an episode, in Arabic with its translations."""

    kind: str
    folded: bool
    text_ar: str
    text: dict[str, str]
    page: int | None = None
    quran_refs: tuple[str, ...] = ()

    def as_dict(self, language: str) -> dict[str, Any]:
        """Return the block as the card shows it, in one language and Arabic."""
        return {
            "kind": self.kind,
            "folded": self.folded,
            "page": self.page,
            "quran_refs": list(self.quran_refs),
            "text_ar": self.text_ar,
            "text": None if language == "ar" else self.text.get(language),
        }


@dataclass(frozen=True, slots=True)
class StoryQuestion:
    """A question on an episode. The first option is the right one."""

    block: int
    question: dict[str, str]
    options: dict[str, tuple[str, ...]]


@dataclass(frozen=True, slots=True)
class Episode:
    """One reading of a few minutes."""

    id: str
    prophet: str
    title: dict[str, str]
    blocks: tuple[Block, ...]
    validation: dict[str, str] = field(default_factory=dict)
    quiz: tuple[StoryQuestion, ...] = ()

    def title_in(self, language: str) -> str:
        """Return the title in a language, else in Arabic."""
        return localized(self.title, language) or self.id

    def has_language(self, language: str) -> bool:
        """Return True when the whole episode can be read in this language."""
        return language == "ar" or all(
            b.text.get(language) or b.kind == MORE for b in self.blocks
        )

    def text_in(self, language: str) -> str:
        """Return the whole text in a language, folded passages included."""
        return "\n\n".join(
            text
            for b in self.blocks
            if (text := b.text_ar if language == "ar" else b.text.get(language))
        ).strip()

    def quiz_in(self, language: str) -> list[str]:
        """Return the questions and their options, for the teacher who checks them."""
        return [
            f"{q.question[language]} ✓ {q.options[language][0]} "
            f"({' / '.join(q.options[language][1:])})"
            for q in self.quiz
            if language in q.question
        ]

    def as_dict(self, language: str) -> dict[str, Any]:
        """Return the episode as the card shows it."""
        return {
            "id": self.id,
            "prophet": self.prophet,
            "title": self.title_in(language),
            "title_ar": self.title.get("ar"),
            "blocks": [block.as_dict(language) for block in self.blocks],
        }


@dataclass(frozen=True, slots=True)
class Prophet:
    """A prophet (or a chapter of the sira) and its episodes, in order."""

    id: str
    order: int
    title: dict[str, str]
    episodes: tuple[str, ...]
    provenance: dict[str, Any] = field(default_factory=dict)

    def title_in(self, language: str) -> str:
        """Return the name in a language, else in Arabic."""
        return localized(self.title, language) or self.id


@dataclass(frozen=True, slots=True)
class Stories:
    """Every story available, in the order of the book."""

    prophets: tuple[Prophet, ...]
    episodes: dict[str, Episode]
    module: str = MODULE_ANBIYA

    def key(self, episode_id: str) -> str:
        """Return the storage and validation key of an episode."""
        return f"{self.module}:{episode_id}"

    @property
    def episode_ids(self) -> list[str]:
        """Return every episode id, in the order of reading."""
        return [eid for prophet in self.prophets for eid in prophet.episodes]

    def prophet(self, prophet_id: str) -> Prophet | None:
        """Return a prophet by id."""
        return next((p for p in self.prophets if p.id == prophet_id), None)

    def titles(self, episode_id: str, language: str) -> str:
        """Return « prophet: episode », to name an episode on its own."""
        episode = self.episodes[episode_id]
        prophet = self.prophet(episode.prophet)
        name = prophet.title_in(language) if prophet else episode.prophet
        colon = "\u00a0: " if language == "fr" else ": "
        return f"{name}{colon}{episode.title_in(language)}"


def _texts(value: Any) -> dict[str, str]:
    if not isinstance(value, dict):
        return {}
    return {str(k): str(v).strip() for k, v in value.items() if v}


def _parse_block(raw: Any, where: str) -> Block:
    if not isinstance(raw, dict) or not raw.get("text_ar"):
        raise AnbiyaFormatError(f"{where}: a block needs text_ar")
    kind = str(raw.get("kind", "text"))
    if kind not in KINDS:
        raise AnbiyaFormatError(f"{where}: unknown kind {kind}")
    return Block(
        kind=kind,
        folded=bool(raw.get("folded", kind != "text")),
        text_ar=str(raw["text_ar"]).strip(),
        text=_texts(raw.get("text")),
        page=int(raw["page"]) if raw.get("page") else None,
        quran_refs=tuple(str(ref) for ref in raw.get("quran_refs") or ()),
    )


def _parse_question(raw: Any, blocks: int, where: str) -> StoryQuestion:
    question = _texts(raw.get("question"))
    options = {
        str(lang): tuple(str(o) for o in found)
        for lang, found in (raw.get("options") or {}).items()
    }
    block = int(raw.get("block", 0))
    if set(question) != set(options) or not question:
        raise AnbiyaFormatError(f"{where}: options missing in a language")
    if any(len(set(o)) != len(o) or len(o) < 2 for o in options.values()):
        raise AnbiyaFormatError(f"{where}: a question needs different options")
    if not 0 <= block < blocks:
        raise AnbiyaFormatError(f"{where}: no passage {block}")
    return StoryQuestion(block, question, options)


def load_stories(folder: Path = BUNDLED_DIR, module: str = MODULE_ANBIYA) -> Stories:
    """Read every file of the folder."""
    expected = f"halaqa-{module}/1"
    head = HEADS[module]
    prophets: list[Prophet] = []
    episodes: dict[str, Episode] = {}
    for path in sorted(folder.glob("*.yaml")):
        with path.open(encoding="utf-8") as file:
            data = yaml.load(file, Loader=_Loader)  # a safe loader
        if not isinstance(data, dict) or data.get("format") != expected:
            raise AnbiyaFormatError(f"{path.name}: format must be {expected}")
        raw_prophet = data.get(head) or {}
        prophet_id = str(raw_prophet.get("id") or "")
        if not prophet_id:
            raise AnbiyaFormatError(f"{path.name}: the {head} needs an id")
        ids: list[str] = []
        for raw in data.get("episodes") or []:
            episode_id = str(raw.get("id") or "")
            if not episode_id.startswith(f"{prophet_id}."):
                raise AnbiyaFormatError(f"{path.name}: wrong episode id {episode_id}")
            if episode_id in episodes:
                raise AnbiyaFormatError(f"{path.name}: {episode_id} appears twice")
            blocks = tuple(_parse_block(b, episode_id) for b in raw.get("blocks") or [])
            if not blocks:
                raise AnbiyaFormatError(f"{path.name}: {episode_id} is empty")
            episodes[episode_id] = Episode(
                id=episode_id,
                prophet=prophet_id,
                title=_texts(raw.get("title")),
                blocks=blocks,
                validation=_texts(raw.get("validation")),
                quiz=tuple(
                    _parse_question(q, len(blocks), episode_id)
                    for q in raw.get("quiz") or []
                ),
            )
            ids.append(episode_id)
        prophets.append(
            Prophet(
                id=prophet_id,
                order=int(raw_prophet.get("order", len(prophets) + 1)),
                title=_texts(raw_prophet.get("title")),
                episodes=tuple(ids),
                provenance=data.get("provenance") or {},
            )
        )
    if not episodes:
        raise AnbiyaFormatError(f"{folder}: no episode")
    prophets.sort(key=lambda p: p.order)
    return Stories(tuple(prophets), episodes, module)


def starting_state(episode: Episode, language: str) -> str:
    """Return the validation state written in the file."""
    return episode.validation.get(language, VALIDATION_DRAFT)


class AnbiyaLibrary:
    """The stories, read once when first needed."""

    def __init__(self, folder: Path, executor, module: str = MODULE_ANBIYA) -> None:
        """Initialize with the folder and an executor function (file reads)."""
        self._folder = folder
        self._module = module
        self._executor = executor
        self._stories: Stories | None = None
        self._failed = False
        self._lock = asyncio.Lock()

    @property
    def loaded(self) -> Stories | None:
        """Return the stories if they were already read."""
        return self._stories

    async def async_get(self) -> Stories | None:
        """Return the stories, None when the files cannot be read."""
        async with self._lock:
            if self._stories is None and not self._failed:
                try:
                    self._stories = await self._executor(
                        load_stories, self._folder, self._module
                    )
                except (
                    OSError,
                    yaml.YAMLError,
                    ValueError,
                    TypeError,
                    AttributeError,
                ) as err:
                    self._failed = True
                    _LOGGER.error("Cannot read the %s stories: %s", self._module, err)
        return self._stories


async def async_get_story_library(hass, module: str) -> AnbiyaLibrary:
    """Return the library of a module in Home Assistant, created on first use."""
    from homeassistant.util.hass_dict import HassKey

    from .const import DOMAIN

    key: HassKey[AnbiyaLibrary] = HassKey(f"{DOMAIN}_{module}_library")
    if key not in hass.data:
        folder = SIRA_DIR if module == MODULE_SIRA else BUNDLED_DIR
        hass.data[key] = AnbiyaLibrary(folder, hass.async_add_executor_job, module)
    return hass.data[key]
