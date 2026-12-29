"""Every label of the cards exists in the four languages.

The cards fall back to English for a missing label, so a forgotten
translation would go unnoticed: the TypeScript label files are read here.
"""

from __future__ import annotations

import re
from pathlib import Path

import pytest

SRC = Path(__file__).parent.parent / "card/src"
LANGUAGES = {"en", "fr", "id", "ar"}
FILES = (
    "i18n.ts",
    "hifz-i18n.ts",
    "hadith-i18n.ts",
    "fiqh-i18n.ts",
    "anbiya-i18n.ts",
    "sira-i18n.ts",
    "recorder-i18n.ts",
    "validation-i18n.ts",
    "quiz-i18n.ts",
)


def _labels(path: Path) -> dict[str, set[str]]:
    """Return the keys of each language block of a label file."""
    labels: dict[str, set[str]] = {}
    lang = None
    for line in path.read_text(encoding="utf-8").splitlines():
        if match := re.match(r"^  (\w+): \{$", line):
            lang = match[1]
            labels[lang] = set()
        elif lang and (match := re.match(r"^    (\w+):", line)):
            labels[lang].add(match[1])
        elif line.startswith("}"):
            lang = None
    return labels


@pytest.mark.parametrize("name", FILES)
def test_card_labels_in_every_language(name: str) -> None:
    """Same keys in every language as in English."""
    labels = _labels(SRC / name)
    assert set(labels) == LANGUAGES
    for lang in LANGUAGES:
        assert labels[lang] == labels["en"], (lang, labels[lang] ^ labels["en"])
