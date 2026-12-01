"""Tajweed colour themes and rendering helpers.

The Quranic text is never modified: tajweed comes as annotations (rule, start,
end) over the verbatim text (cpfair/quran-tajweed over the Tanzil text, see
``scripts/build_quran_data.py``). A theme only maps each rule to a colour, or
to ``None`` to leave the letters in the normal text colour. Schools do not only use different colours, they also
colour different sets of rules (and group several rules under one colour),
which this mapping expresses.

The card does the rendering; the integration owns the themes so that every
learner can pick one (e.g. the madrasa's scheme for a pupil, another scheme
for oneself).
"""

from __future__ import annotations

import unicodedata
from collections.abc import Iterable, Mapping
from dataclasses import dataclass, field
from types import MappingProxyType

# Rules marked by the data source: the Quran.com ``text_uthmani_tajweed`` classes,
# plus ``madda_munfasil``, which Quran.com merges into ``madda_obligatory``
# while the annotations used by Halaqa keep it apart (muttasil is wajib,
# munfasil is jaiz). A theme that does not colour munfasil on its own gives it
# the colour of ``madda_obligatory``, as Quran.com does.
PROVIDER_RULES: tuple[str, ...] = (
    "ham_wasl",
    "slnt",
    "laam_shamsiyah",
    "madda_normal",
    "madda_permissible",
    "madda_necessary",
    "madda_obligatory",
    "madda_munfasil",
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

# Rules the provider does not mark, computed locally by ``add_derived_rules``.
# - tafkhim: the 7 isti'la letters (خ ص ض غ ط ق ظ), which are always read
#   heavy. Ra and the lam of the Name of Allah are heavy only in some contexts
#   and are left out until a teacher validates test cases for them.
DERIVED_RULES: tuple[str, ...] = ("tafkhim",)

# Every rule a theme can colour.
TAJWEED_RULES: tuple[str, ...] = PROVIDER_RULES + DERIVED_RULES

ISTILA_LETTERS = frozenset("خصضغطقظ")

Annotation = tuple[str, int, int]  # (rule, start, end), code point offsets


def _is_mark(char: str) -> bool:
    """Return True for a combining mark (harakat, shadda, sukun, small letters)."""
    return unicodedata.category(char) == "Mn"


def add_derived_rules(
    text: str, annotations: Iterable[Annotation]
) -> list[Annotation]:
    """Return the provider annotations plus the locally computed rules.

    Annotations are ``(rule, start, end)`` code point offsets into the
    verbatim verse text, which is never modified. A derived annotation only
    covers characters that no provider annotation covers: a letter carries one
    colour, and the provider rule (e.g. a qalqalah on qaf) is the more
    specific one. The result is sorted by start offset.
    """
    provider = list(annotations)
    covered = [False] * len(text)
    for _rule, start, end in provider:
        for k in range(max(start, 0), min(end, len(text))):
            covered[k] = True
    derived: list[Annotation] = []
    i = 0
    while i < len(text):
        if text[i] in ISTILA_LETTERS and not covered[i]:
            end = i + 1
            while end < len(text) and _is_mark(text[end]) and not covered[end]:
                end += 1
            derived.append(("tafkhim", i, end))
            i = end
        else:
            i += 1
    return sorted(provider + derived, key=lambda a: (a[1], a[2]))


@dataclass(frozen=True, slots=True)
class TajweedTheme:
    """A mapping from tajweed rule class to a CSS colour (or None: not coloured)."""

    id: str
    colors: Mapping[str, str | None]
    # A draft theme must be checked against a printed mushaf legend before use.
    draft: bool = False
    source: str = ""
    legend: Mapping[str, str] = field(default_factory=dict)
    # Page background and normal text colour the theme was designed for.
    # When set, the card uses them instead of the Home Assistant theme, so
    # light colours (e.g. white) stay readable.
    background: str | None = None
    text_color: str | None = None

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
            "background": self.background,
            "text_color": self.text_color,
        }


def _theme(theme_id: str, colors: dict[str, str | None], **kwargs) -> TajweedTheme:
    unknown = set(colors) - set(TAJWEED_RULES)
    if unknown:
        raise ValueError(f"Unknown tajweed rules in theme {theme_id}: {unknown}")
    full = {rule: colors.get(rule) for rule in TAJWEED_RULES}
    if "madda_munfasil" not in colors:
        full["madda_munfasil"] = colors.get("madda_obligatory")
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

# DRAFT: Indonesian tajweed colours, sampled from the legend of an
# Indonesian Quran app (screenshot provided by the user). Open points:
# - "Madd 4-5 Harakat" is white: the mushaf page is cream / light brown, so the
#   theme carries its own background (estimated from the dimmed screenshot).
# - The legend has no entry for ghunnah, idgham mimi (idgham_shafawi) or
#   ikhfa syafawi: they are not coloured.
# - Madd thabi'i (madda_normal) is not in the legend: not coloured.
INDONESIA_GREEN_IKHFA = "#00BA4F"
INDONESIA_PINK_GHUNNAH = "#FE5F95"
INDONESIA_WHITE = "#FFFFFF"
INDONESIA_GREY_SILENT = (
    "#B4B4B4"  # letters not read (hamzat wasl, silent, lam syamsiyah)
)
THEME_INDONESIA_DRAFT = _theme(
    "indonesia",
    {
        "madda_permissible": "#00A64F",  # Madd 2-4-6 Harakat
        "madda_obligatory": INDONESIA_WHITE,  # Madd 4-5 Harakat
        "madda_necessary": "#FE5FBC",  # Madd 6 Harakat
        "idgham_ghunnah": INDONESIA_PINK_GHUNNAH,  # Idgam Bigunnah
        "idgham_wo_ghunnah": "#EB1C22",  # Idgam Bilagunnah
        "ikhafa": INDONESIA_GREEN_IKHFA,  # Ikhfa
        "iqlab": "#00ADFD",  # Iqlab
        "qalaqah": "#0060FC",  # Qalqalah
        # Letters not read: light grey
        "ham_wasl": INDONESIA_GREY_SILENT,
        "slnt": INDONESIA_GREY_SILENT,
        "laam_shamsiyah": INDONESIA_GREY_SILENT,
    },
    draft=True,
    source="Indonesian Quran app legend (screenshot)",
    legend={
        "#00A64F": "Madd 2-4-6 Harakat",
        "#FE5FBC": "Madd 6 Harakat",
        INDONESIA_PINK_GHUNNAH: "Idgam Bigunnah",
        "#EB1C22": "Idgam Bilagunnah",
        INDONESIA_GREEN_IKHFA: "Ikhfa",
        "#00ADFD": "Iqlab",
        "#0060FC": "Qalqalah",
        INDONESIA_GREY_SILENT: "Huruf tidak dibaca",
        INDONESIA_WHITE: "Madd 4-5 Harakat",
    },
    background="#FDEFD2",
    text_color="#1A1A1A",
)

# DRAFT: Qaida Nuraniyah / madrasa mushaf legend (8 colours, Dar al-Maarifa
# style). Shades were sampled from a photo of the printed legend, so they are
# approximate. Mapping choices to check with a teacher:
# - "تفخيم" (dark blue #3B5C6C) has no class in text_uthmani_tajweed: the
#   derived "tafkhim" rule covers the 7 isti'la letters only (no ra, no lam of
#   Allah yet), and only outside provider rules.
# - "مد واجب ٤ أو ٥" is mapped to madda_obligatory (muttasil); munfasil gets
#   the same colour for now, but the legend may put it under "جوازا"
#   (madda_munfasil can be given its own colour).
# - iqlab, idgham with ghunnah and idgham shafawi are shown as ghunnah sites
#   (green); the printed mushaf may grey the merged letter and green the next.
NURANIYAH_GREEN = "#417F71"  # إخفاء، ومواقع الغنة (حركتان)
NURANIYAH_GREY = "#7B7E6F"  # إدغام، وما لا يلفظ
NURANIYAH_TAFKHIM = "#3B5C6C"  # تفخيم (derived rule, isti'la letters only)
THEME_NURANIYAH_DRAFT = _theme(
    "nuraniyah",
    {
        "madda_necessary": "#99554B",  # مد ٦ حركات لزوما
        "madda_permissible": "#E95C5B",  # مد ٢ أو ٤ أو ٦ جوازا
        "madda_obligatory": "#DD4756",  # مد واجب ٤ أو ٥ حركات
        "madda_normal": "#EF886B",  # مد حركتان
        "ikhafa": NURANIYAH_GREEN,
        "ikhafa_shafawi": NURANIYAH_GREEN,
        "ghunnah": NURANIYAH_GREEN,
        "idgham_ghunnah": NURANIYAH_GREEN,
        "idgham_shafawi": NURANIYAH_GREEN,
        "iqlab": NURANIYAH_GREEN,
        "ham_wasl": NURANIYAH_GREY,
        "slnt": NURANIYAH_GREY,
        "laam_shamsiyah": NURANIYAH_GREY,
        "idgham_wo_ghunnah": NURANIYAH_GREY,
        "idgham_mutajanisayn": NURANIYAH_GREY,
        "idgham_mutaqaribayn": NURANIYAH_GREY,
        "qalaqah": "#2684BD",  # قلقلة
        "tafkhim": NURANIYAH_TAFKHIM,
    },
    draft=True,
    source="Qaida Nuraniyah legend (madrasa mushaf), colours sampled from a photo",
    legend={
        "#99554B": "مدّ ٦ حركات لزوماً",
        "#E95C5B": "مدّ ٢ أو ٤ أو ٦ جوازاً",
        "#DD4756": "مدّ واجب ٤ أو ٥ حركات",
        "#EF886B": "مدّ حركتان",
        NURANIYAH_GREEN: "إخفاء، ومواقع الغنّة (حركتان)",
        NURANIYAH_GREY: "إدغام، وما لا يُلفظ",
        "#2684BD": "قلقلة",
        NURANIYAH_TAFKHIM: "تفخيم",
    },
)

BUILTIN_THEMES: dict[str, TajweedTheme] = {
    THEME_QURAN_COM.id: THEME_QURAN_COM,
    THEME_NURANIYAH_DRAFT.id: THEME_NURANIYAH_DRAFT,
    THEME_INDONESIA_DRAFT.id: THEME_INDONESIA_DRAFT,
}
DEFAULT_THEME = THEME_QURAN_COM.id


def get_theme(theme_id: str | None) -> TajweedTheme:
    """Return a theme by id, falling back to the default theme."""
    return BUILTIN_THEMES.get(theme_id or DEFAULT_THEME, BUILTIN_THEMES[DEFAULT_THEME])


def segments(
    text: str, annotations: list[tuple[str, int, int]]
) -> list[tuple[str, str | None]]:
    """Split a verse into consecutive (text, rule) runs.

    Joining the runs gives back the exact verse text. Where annotations
    overlap (a few ghunnah inside an idgham or an iqlab), the one that starts
    last wins, as it is the more specific rule.
    """
    owner: list[str | None] = [None] * len(text)
    for rule, start, end in sorted(annotations, key=lambda a: (a[1], a[2])):
        for i in range(max(0, start), min(end, len(text))):
            owner[i] = rule
    runs: list[tuple[str, str | None]] = []
    start = 0
    for i in range(1, len(text) + 1):
        if i == len(text) or owner[i] != owner[start]:
            runs.append((text[start:i], owner[start]))
            start = i
    return runs
