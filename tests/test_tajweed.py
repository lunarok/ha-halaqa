"""Tests of tajweed themes."""

from custom_components.halaqa.tajweed import BUILTIN_THEMES, TAJWEED_RULES, get_theme


def test_themes_cover_every_rule() -> None:
    """Every theme maps every rule (to a colour or to None)."""
    for theme in BUILTIN_THEMES.values():
        assert set(theme.colors) == set(TAJWEED_RULES)


def test_rule_without_colour() -> None:
    """A theme can leave a rule uncoloured."""
    assert get_theme("indonesia").color("ghunnah") is None
    assert get_theme("indonesia").draft


def test_unknown_theme_falls_back() -> None:
    """An unknown theme id falls back to the default."""
    assert get_theme("nope").id == "quran_com"


def test_nuraniyah_legend_covers_its_colours() -> None:
    """Every colour used by the Nuraniyah theme has a legend entry."""
    theme = get_theme("nuraniyah")
    used = {c for c in theme.colors.values() if c}
    assert used == set(theme.legend)
    assert theme.draft


def test_indonesia_legend_covers_its_colours() -> None:
    """Every colour used by the Indonesian theme has a legend entry."""
    theme = get_theme("indonesia")
    used = {c for c in theme.colors.values() if c}
    assert used == set(theme.legend)
    assert theme.color("madda_obligatory") == "#FFFFFF"


def test_light_colours_need_a_theme_background() -> None:
    """A theme using white must bring its own page background and text colour."""
    for theme in BUILTIN_THEMES.values():
        if "#FFFFFF" in theme.colors.values():
            assert theme.background
            assert theme.text_color
            assert theme.as_dict()["background"] == theme.background
