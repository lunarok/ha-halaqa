"""Tests of tajweed themes."""

from custom_components.halaqa.tajweed import (
    BUILTIN_THEMES,
    TAJWEED_RULES,
    add_derived_rules,
    get_theme,
)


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


# Al-Fatiha 1:7 (excerpt): "صِرَٰطَ ٱلَّذِينَ" then "ٱلۡمَغۡضُوبِ".
SIRAT = "صِرَٰطَ ٱلَّذِينَ"
MAGHDUB = "ٱلۡمَغۡضُوبِ"


def _strip(text: str, annotations: list) -> list[str]:
    return [text[start:end] for _rule, start, end in annotations]


def test_tafkhim_covers_istila_letters_with_their_marks() -> None:
    """Each isti'la letter is annotated together with its harakat."""
    result = add_derived_rules(SIRAT, [])
    assert [a[0] for a in result] == ["tafkhim", "tafkhim"]
    assert _strip(SIRAT, result) == ["صِ", "طَ"]


def test_tafkhim_skips_letters_with_a_provider_rule() -> None:
    """A letter already covered by the provider keeps its rule only."""
    # ham_wasl on the first alif, and a made-up rule covering the ghayn.
    ghayn = MAGHDUB.index("غ")
    provider = [("ham_wasl", 0, 1), ("ikhafa", ghayn, ghayn + 2)]
    result = add_derived_rules(MAGHDUB, provider)
    tafkhim = [a for a in result if a[0] == "tafkhim"]
    assert _strip(MAGHDUB, tafkhim) == ["ضُ"]
    assert [a for a in result if a[0] != "tafkhim"] == provider


def test_tafkhim_stops_at_a_covered_mark() -> None:
    """A provider rule starting on the mark cuts the derived annotation."""
    result = add_derived_rules("قْ", [("qalaqah", 1, 2)])
    assert ("tafkhim", 0, 1) in result
    assert ("qalaqah", 1, 2) in result


def test_derived_rules_never_overlap_provider_rules() -> None:
    """No character carries two rules, and the result is sorted."""
    text = SIRAT + " " + MAGHDUB
    provider = [("laam_shamsiyah", 9, 10), ("madda_normal", 13, 15)]
    result = add_derived_rules(text, provider)
    seen: set[int] = set()
    for _rule, start, end in result:
        span = set(range(start, end))
        assert not span & seen
        seen |= span
    assert result == sorted(result, key=lambda a: (a[1], a[2]))


def test_tafkhim_only_in_nuraniyah() -> None:
    """The madrasa legend colours tafkhim, the other themes do not."""
    assert get_theme("nuraniyah").color("tafkhim") == "#3B5C6C"
    assert get_theme("quran_com").color("tafkhim") is None
    assert get_theme("indonesia").color("tafkhim") is None
