"""Abstract interfaces for Quran data sources."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True, slots=True)
class Verse:
    """One verse, as stored locally once downloaded.

    ``text_uthmani`` is the verbatim source text (Tanzil puts the basmala at
    the start of the first verse of each surah but Al-Fatiha and At-Tawba).
    ``tajweed`` holds (rule, start, end) annotations over that text: the
    Quranic text is never modified, colours are applied by the card from the
    selected tajweed theme.
    """

    surah: int
    ayah: int
    page: int
    juz: int
    text_uthmani: str
    tajweed: tuple[tuple[str, int, int], ...] = ()
    translation: str | None = None

    @property
    def key(self) -> str:
        """Return the verse key, e.g. ``2:255``."""
        return f"{self.surah}:{self.ayah}"


class MushafLayout(Protocol):
    """Pagination of a printed mushaf (pages and their grouping into units)."""

    @property
    def name(self) -> str:
        """Return the layout identifier, e.g. ``madani_604``."""

    @property
    def page_count(self) -> int:
        """Return the total number of pages."""

    def unit_start_pages(self, unit: str) -> list[int]:
        """Return the page each unit (``page``, ``juz``...) starts on, in order.

        A unit may start in the middle of a page, which is then also the last
        page of the unit before it.
        """

    def unit_end_pages(self, unit: str) -> list[int]:
        """Return the page each unit ends on, in order."""

    def unit_verses(self, unit: str) -> list[tuple[str, str]] | None:
        """Return the first and last verse of each unit (``2:75``, ``2:141``).

        None for units known by their pages only.
        """

    def supported_units(self) -> list[str]:
        """Return the units this layout can split the mushaf into."""


@dataclass(frozen=True, slots=True)
class Chapter:
    """A surah."""

    number: int
    ayahs: int
    name_ar: str
    name: str
    # Madani page where the surah starts (0 until the text is loaded)
    start_page: int = 0


class QuranDataSource(Protocol):
    """A provider of Quran data."""

    @property
    def id(self) -> str:
        """Return the source identifier, used in storage and attribution."""

    @property
    def attribution(self) -> str:
        """Return the attribution to show in the README and the card."""

    @property
    def layout(self) -> MushafLayout:
        """Return the mushaf layout used for pagination."""

    async def async_get_page(self, page: int) -> list[Verse]:
        """Return the verses of a page, in order."""

    async def async_get_chapters(self) -> list[Chapter]:
        """Return the 114 surahs."""
