"""Bundled, offline layout of the 604-page Madani mushaf.

This only contains structural facts (page count, first page of each juz),
no Quranic text, so it has no licensing constraint. Text, tajweed markup and
translations will come from a downloadable source behind the same protocol.
"""

from __future__ import annotations

from ..const import UNIT_JUZ, UNIT_PAGE
from .base import Verse

MADANI_PAGE_COUNT = 604

# In the 15-line Madani mushaf every juz starts at the top of a page:
# juz 1 starts on page 1, then juz n (n >= 2) on page 20 * (n - 1) + 2.
MADANI_JUZ_START_PAGES: list[int] = [1] + [20 * (n - 1) + 2 for n in range(2, 31)]


class MadaniLayout:
    """Pagination of the 604-page Madani mushaf (King Fahd Complex)."""

    name = "madani_604"
    page_count = MADANI_PAGE_COUNT

    def supported_units(self) -> list[str]:
        """Return the supported units."""
        return [UNIT_PAGE, UNIT_JUZ]

    def unit_start_pages(self, unit: str) -> list[int]:
        """Return the first page of each unit."""
        if unit == UNIT_PAGE:
            return list(range(1, MADANI_PAGE_COUNT + 1))
        if unit == UNIT_JUZ:
            return list(MADANI_JUZ_START_PAGES)
        raise ValueError(f"Unsupported unit for {self.name}: {unit}")


class BundledMadaniSource:
    """Offline source: Madani layout only, no text yet."""

    id = "bundled_madani"
    attribution = "Madani mushaf pagination (King Fahd Glorious Quran Printing Complex)"

    def __init__(self) -> None:
        """Initialize the source."""
        self._layout = MadaniLayout()

    @property
    def layout(self) -> MadaniLayout:
        """Return the layout."""
        return self._layout

    async def async_get_page(self, page: int) -> list[Verse]:
        """Text is not bundled: a downloadable source will provide it."""
        raise NotImplementedError("Quran text is provided by a downloadable source")
