"""Tajweed colour themes.

The Quranic text keeps the provider markup untouched (Quran.com
``text_uthmani_tajweed``: ``<tajweed class=RULE>...</tajweed>``). A theme only
maps each rule class to a colour, or to ``None`` to leave the letters in the
normal text colour. Schools do not only use different colours, they also
colour different sets of rules (and group several rules under one colour),
which this mapping expresses.

The card does the rendering; the integration owns the themes so that every
learner can pick one (e.g. the madrasa's scheme for a pupil, another scheme
for oneself).
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from types import MappingProxyType

# Rule classes found in Quran.com ``text_uthmani_tajweed``.
TAJWEED_RULES: tuple[str, ...] = (
    "ham_wasl",
    "slnt",
    "laam_shamsiyah",
    "madda_normal",
    "madda_permissible",
    "madda_necessary",
    "madda_obligatory",
    "qalaqah",
    "ikhafa_shafawi",
    "ikhafa",
    "iqlab",
    "idgham_shafawi",
    "idgham_ghunnah",
    "idgham_wo_ghunnah",
    "idgham_mutajanisayn",
    "idgham_mutaqaribayn",
    "ghunnah",
)


@dataclass(frozen=True, slots=True)
class TajweedTheme:
    """A mapping from tajweed rule class to a CSS colour (or None: not coloured)."""

    id: str
    colors: Mapping[str, str | None]
    # A draft theme must be checked against a printed mushaf legend before use.
    draft: bool = False
    source: str = ""
    legend: Mapping[str, str] = field(default_factory=dict)

    def color(self, rule: str) -> str | None:
        """Return the colour of a rule, None if the rule is not coloured."""
        return self.colors.get(rule)

    def as_dict(self) -> dict:
        """Serialize for the card."""
        return {
            "id": self.id,
            "colors": dict(self.colors),
            "draft": self.draft,
            "source": self.source,
            "legend": dict(self.legend),
        }


def _theme(theme_id: str, colors: dict[str, str | None], **kwargs) -> TajweedTheme:
    unknown = set(colors) - set(TAJWEED_RULES)
    if unknown:
        raise ValueError(f"Unknown tajweed rules in theme {theme_id}: {unknown}")
    full = {rule: colors.get(rule) for rule in TAJWEED_RULES}
    return TajweedTheme(id=theme_id, colors=MappingProxyType(full), **kwargs)


# Colours used by Quran.com / QUL (shared/tajweed.scss).
THEME_QURAN_COM = _theme(
    "quran_com",
    {
        "ham_wasl": "#AAAAAA",
        "slnt": "#AAAAAA",
        "laam_shamsiyah": "#AAAAAA",
        "madda_normal": "#537FFF",
        "madda_permissible": "#4050FF",
        "madda_necessary": "#000EBC",
        "madda_obligatory": "#2144C1",
        "qalaqah": "#DD0008",
        "ikhafa_shafawi": "#D500B7",
        "ikhafa": "#9400A8",
        "iqlab": "#26BFFD",
        "idgham_shafawi": "#58B800",
        "idgham_ghunnah": "#169200",
        "idgham_wo_ghunnah": "#169200",
        "idgham_mutajanisayn": "#A1A1A1",
        "idgham_mutaqaribayn": "#A1A1A1",
        "ghunnah": "#FF7E1E",
    },
    source="Quran.com / Quranic Universal Library",
)

# DRAFT: colour groups commonly found in Indonesian tajweed mushafs, as
# described by github.com/ngekoding/quran-id (generator/tajweed-note.md).
# Only the groups come from there; the exact shades and the madd colours
# must be checked against a printed mushaf legend.
THEME_INDONESIA_DRAFT = _theme(
    "indonesia",
    {
        "idgham_wo_ghunnah": "#E53935",  # red: idgham bilaghunnah
        "idgham_ghunnah": "#EC407A",  # pink: idgham bighunnah
        "idgham_shafawi": "#EC407A",  # pink: idgham mimi
        "ghunnah": "#EC407A",  # pink: ghunnah
        "ikhafa": "#43A047",  # green: ikhfa
        "ikhafa_shafawi": "#43A047",  # green: ikhfa syafawi
        "iqlab": "#1E88E5",  # blue: iqlab
        "qalaqah": "#8E24AA",  # purple: qalqalah
    },
    draft=True,
    source="Draft from github.com/ngekoding/quran-id, to check against a mushaf",
)

BUILTIN_THEMES: dict[str, TajweedTheme] = {
    THEME_QURAN_COM.id: THEME_QURAN_COM,
    THEME_INDONESIA_DRAFT.id: THEME_INDONESIA_DRAFT,
}
DEFAULT_THEME = THEME_QURAN_COM.id


def get_theme(theme_id: str | None) -> TajweedTheme:
    """Return a theme by id, falling back to the default theme."""
    return BUILTIN_THEMES.get(theme_id or DEFAULT_THEME, BUILTIN_THEMES[DEFAULT_THEME])
