"""Tests of tajweed themes."""

from custom_components.halaqa.tajweed import BUILTIN_THEMES, TAJWEED_RULES, get_theme


def test_themes_cover_every_rule() -> None:
    """Every theme maps every rule (to a colour or to None)."""
    for theme in BUILTIN_THEMES.values():
        assert set(theme.colors) == set(TAJWEED_RULES)


def test_rule_without_colour() -> None:
    """A theme can leave a rule uncoloured."""
    assert get_theme("indonesia").color("ham_wasl") is None
    assert get_theme("indonesia").draft


def test_unknown_theme_falls_back() -> None:
    """An unknown theme id falls back to the default."""
    assert get_theme("nope").id == "quran_com"
