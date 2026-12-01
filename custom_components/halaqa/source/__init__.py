"""Data sources for Halaqa.

Everything Halaqa knows about the Quran (mushaf layout, text, tajweed markup,
translations) goes through the :class:`QuranDataSource` protocol, so that the
actual provider (Quran.com / Quran Foundation, AlQuran.cloud, a bundled
dataset...) can be swapped once the licence audit is done, without touching
the khatm or review engines.
"""

from __future__ import annotations

from .base import MushafLayout, QuranDataSource, Verse
from .bundled import BundledMadaniSource

__all__ = ["BundledMadaniSource", "MushafLayout", "QuranDataSource", "Verse"]
