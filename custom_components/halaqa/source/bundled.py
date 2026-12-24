"""Bundled, offline Quran data: Madani layout, Tanzil text, cpfair tajweed.

``data/quran.json.gz`` is built once by ``scripts/build_quran_data.py`` from
pinned sources (Tanzil Uthmani text, CC BY 3.0; cpfair/quran-tajweed
annotations, CC BY 4.0) and shipped with the integration, so Home Assistant
never needs the network to show the Quran. It is loaded lazily, in an
executor, the first time a page is asked for.
"""

from __future__ import annotations

import asyncio
import dataclasses
import bisect
import gzip
import json
from pathlib import Path
from typing import Any

from ..const import UNIT_HIZB, UNIT_JUZ, UNIT_PAGE
from ..tajweed import add_derived_rules
from .base import Chapter, Verse

DATA_FILE = Path(__file__).parent.parent / "data" / "quran.json.gz"

MADANI_PAGE_COUNT = 604

# In the 15-line Madani mushaf every juz starts at the top of a page:
# juz 1 starts on page 1, then juz n (n >= 2) on page 20 * (n - 1) + 2.
MADANI_JUZ_START_PAGES: list[int] = [1] + [20 * (n - 1) + 2 for n in range(2, 31)]

# The 60 hizb: (first page, first verse, last page, last verse). 22 of them
# start in the middle of a page, so consecutive hizb can share a page.
# Verses: Tanzil metadata, compared with two other published lists and with
# the ۞ signs of the King Fahd Complex text. tests/test_khatm.py checks the
# pages against the bundled mushaf.
MADANI_HIZB: list[tuple[int, str, int, str]] = [
    (1, "1:1", 11, "2:74"),
    (11, "2:75", 21, "2:141"),
    (22, "2:142", 31, "2:202"),
    (32, "2:203", 41, "2:252"),
    (42, "2:253", 51, "3:14"),
    (51, "3:15", 62, "3:92"),
    (62, "3:93", 72, "3:170"),
    (72, "3:171", 81, "4:23"),
    (82, "4:24", 92, "4:87"),
    (92, "4:88", 101, "4:147"),
    (102, "4:148", 112, "5:26"),
    (112, "5:27", 121, "5:81"),
    (121, "5:82", 131, "6:35"),
    (132, "6:36", 141, "6:110"),
    (142, "6:111", 150, "6:165"),
    (151, "7:1", 161, "7:87"),
    (162, "7:88", 172, "7:170"),
    (173, "7:171", 181, "8:40"),
    (182, "8:41", 192, "9:33"),
    (192, "9:34", 201, "9:92"),
    (201, "9:93", 211, "10:25"),
    (212, "10:26", 221, "11:5"),
    (222, "11:6", 231, "11:83"),
    (231, "11:84", 241, "12:52"),
    (242, "12:53", 251, "13:18"),
    (252, "13:19", 261, "14:52"),
    (262, "15:1", 272, "16:50"),
    (272, "16:51", 281, "16:128"),
    (282, "17:1", 292, "17:98"),
    (292, "17:99", 301, "18:74"),
    (302, "18:75", 312, "19:98"),
    (312, "20:1", 321, "20:135"),
    (322, "21:1", 331, "21:112"),
    (332, "22:1", 341, "22:78"),
    (342, "23:1", 351, "24:20"),
    (352, "24:21", 361, "25:20"),
    (362, "25:21", 371, "26:110"),
    (371, "26:111", 381, "27:55"),
    (382, "27:56", 391, "28:50"),
    (392, "28:51", 401, "29:45"),
    (402, "29:46", 413, "31:21"),
    (413, "31:22", 421, "33:30"),
    (422, "33:31", 431, "34:23"),
    (431, "34:24", 441, "36:27"),
    (442, "36:28", 451, "37:144"),
    (451, "37:145", 461, "39:31"),
    (462, "39:32", 471, "40:40"),
    (472, "40:41", 481, "41:46"),
    (482, "41:47", 491, "43:23"),
    (491, "43:24", 502, "45:37"),
    (502, "46:1", 513, "48:17"),
    (513, "48:18", 521, "51:30"),
    (522, "51:31", 531, "54:55"),
    (531, "55:1", 541, "57:29"),
    (542, "58:1", 552, "61:14"),
    (553, "62:1", 561, "66:12"),
    (562, "67:1", 571, "71:28"),
    (572, "72:1", 581, "77:50"),
    (582, "78:1", 591, "86:17"),
    (591, "87:1", 604, "114:6"),
]


class MadaniLayout:
    """Pagination of the 604-page Madani mushaf (King Fahd Complex)."""

    name = "madani_604"
    page_count = MADANI_PAGE_COUNT

    def supported_units(self) -> list[str]:
        """Return the supported units."""
        return [UNIT_PAGE, UNIT_HIZB, UNIT_JUZ]

    def unit_start_pages(self, unit: str) -> list[int]:
        """Return the page each unit starts on."""
        if unit == UNIT_PAGE:
            return list(range(1, MADANI_PAGE_COUNT + 1))
        if unit == UNIT_JUZ:
            return list(MADANI_JUZ_START_PAGES)
        if unit == UNIT_HIZB:
            return [first_page for first_page, _, _, _ in MADANI_HIZB]
        raise ValueError(f"Unsupported unit for {self.name}: {unit}")

    def unit_end_pages(self, unit: str) -> list[int]:
        """Return the page each unit ends on."""
        if unit == UNIT_HIZB:
            return [last_page for _, _, last_page, _ in MADANI_HIZB]
        starts = self.unit_start_pages(unit)
        return [start - 1 for start in starts[1:]] + [self.page_count]

    def unit_verses(self, unit: str) -> list[tuple[str, str]] | None:
        """Return the first and last verse of each unit, for hizb only."""
        if unit == UNIT_HIZB:
            return [(first, last) for _, first, _, last in MADANI_HIZB]
        return None


def juz_of_page(page: int) -> int:
    """Return the juz a Madani page belongs to (the juz it starts in)."""
    return bisect.bisect_right(MADANI_JUZ_START_PAGES, page)


class _QuranData:
    """The decoded data file, indexed by page."""

    def __init__(self, raw: dict[str, Any]) -> None:
        rules: list[str] = raw["rules"]
        self.text_notice: str = raw["text_notice"]
        self.tajweed_source: str = raw["tajweed_source"]
        self.chapters = [
            Chapter(c["number"], c["ayahs"], c["name_ar"], c["name"])
            for c in raw["chapters"]
        ]
        keys = [(c.number, a) for c in self.chapters for a in range(1, c.ayahs + 1)]
        index = {key: i for i, key in enumerate(keys)}
        starts = [index[(s, a)] for s, a in raw["page_starts"]] + [len(keys)]
        self.pages: list[list[Verse]] = []
        for page in range(1, MADANI_PAGE_COUNT + 1):
            verses = []
            for i in range(starts[page - 1], starts[page]):
                text, flat = raw["verses"][i]
                surah, ayah = keys[i]
                verses.append(
                    Verse(
                        surah=surah,
                        ayah=ayah,
                        page=page,
                        juz=juz_of_page(page),
                        text_uthmani=text,
                        tajweed=tuple(
                            add_derived_rules(
                                text,
                                (
                                    (rules[flat[j]], flat[j + 1], flat[j + 2])
                                    for j in range(0, len(flat), 3)
                                ),
                            )
                        ),
                    )
                )
            self.pages.append(verses)
        first_page = {}
        for page, verses in enumerate(self.pages, 1):
            for verse in verses:
                if verse.ayah == 1:
                    first_page[verse.surah] = page
        self.chapters = [
            dataclasses.replace(c, start_page=first_page[c.number])
            for c in self.chapters
        ]


def _load(path: Path) -> _QuranData:
    with gzip.open(path, "rt", encoding="utf-8") as fh:
        return _QuranData(json.load(fh))


class BundledMadaniSource:
    """Offline source: Madani layout, Tanzil Uthmani text, cpfair tajweed."""

    id = "bundled_madani"
    attribution = (
        "Quran text: Tanzil.net (https://tanzil.net), Uthmani text, CC BY 3.0. "
        "Tajweed: cpfair/quran-tajweed (https://github.com/cpfair/quran-tajweed), "
        "CC BY 4.0. Pagination: Madani mushaf (King Fahd Glorious Quran "
        "Printing Complex)."
    )

    def __init__(self, data_file: Path = DATA_FILE) -> None:
        """Initialize the source."""
        self._layout = MadaniLayout()
        self._data_file = data_file
        self._data: _QuranData | None = None
        self._lock = asyncio.Lock()

    @property
    def layout(self) -> MadaniLayout:
        """Return the layout."""
        return self._layout

    async def _async_data(self) -> _QuranData:
        async with self._lock:
            if self._data is None:
                loop = asyncio.get_running_loop()
                self._data = await loop.run_in_executor(None, _load, self._data_file)
            return self._data

    async def async_get_page(self, page: int) -> list[Verse]:
        """Return the verses of a page."""
        if not 1 <= page <= MADANI_PAGE_COUNT:
            raise ValueError(f"No page {page} in the Madani mushaf")
        return (await self._async_data()).pages[page - 1]

    async def async_get_chapters(self) -> list[Chapter]:
        """Return the 114 surahs."""
        return (await self._async_data()).chapters

    async def async_get_text_notice(self) -> str:
        """Return the Tanzil copyright block, shown in the card's about box."""
        return (await self._async_data()).text_notice
