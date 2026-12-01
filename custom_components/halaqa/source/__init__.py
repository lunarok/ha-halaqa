"""Data sources for Halaqa.

Everything Halaqa knows about the Quran (mushaf layout, text, tajweed markup,
translations) goes through the :class:`QuranDataSource` protocol, so that the
actual provider can be swapped without touching the khatm or review engines.
The only source today is the bundled one (Tanzil text + cpfair tajweed).
"""

from __future__ import annotations

from .base import Chapter, MushafLayout, QuranDataSource, Verse
from .bundled import BundledMadaniSource

__all__ = ["BundledMadaniSource", "Chapter", "MushafLayout", "QuranDataSource", "Verse"]
