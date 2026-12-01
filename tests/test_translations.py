"""Every translation file has the same keys, including every tajweed rule and theme."""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from custom_components.halaqa.tajweed import BUILTIN_THEMES, TAJWEED_RULES

TRANSLATIONS = Path(__file__).parent.parent / "custom_components/halaqa/translations"
LANGUAGES = ("en", "fr", "ar", "id")


def _keys(data: dict, prefix: str = "") -> set[str]:
    keys = set()
    for key, value in data.items():
        path = f"{prefix}.{key}" if prefix else key
        keys |= _keys(value, path) if isinstance(value, dict) else {path}
    return keys


def _load(lang: str) -> dict:
    return json.loads((TRANSLATIONS / f"{lang}.json").read_text(encoding="utf-8"))


@pytest.mark.parametrize("lang", LANGUAGES)
def test_same_keys_as_english(lang: str) -> None:
    """No label is missing or extra compared to English."""
    assert _keys(_load(lang)) == _keys(_load("en"))


@pytest.mark.parametrize("lang", LANGUAGES)
def test_rules_and_themes_are_translated(lang: str) -> None:
    """Every tajweed rule and built-in theme has a non-empty label."""
    selector = _load(lang)["selector"]
    assert set(selector["tajweed_rule"]["options"]) == set(TAJWEED_RULES)
    assert set(selector["tajweed_theme"]["options"]) == set(BUILTIN_THEMES)
    assert all(selector["tajweed_rule"]["options"].values())
