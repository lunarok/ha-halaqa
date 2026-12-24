"""Find the counted lists of a fiqh matn (« the obligations of wudu' are six: ... »).

Classical matns teach by counted lists, which make good quiz questions
(« name the six »). The books do not mark them up, so they are read from the
text itself: a sentence that announces a number, a colon, then the elements.

A list is kept **only when the number of elements found is the number the
text announces**. A sentence cut wrongly almost never gives the right count,
and is then left out: fewer questions, but no invented one. The elements are
excerpts of the text, never reworded.

This module is pure (no Home Assistant import) so it can be tested alone.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Final


@dataclass(frozen=True, slots=True)
class CountedList:
    """A list of a text: the words that announce it, and its elements.

    ``cue`` is « The obligations of wudu' are six », ``question`` the same
    with the number hidden, both as written in the text.
    """

    cue: str
    question: str
    items: tuple[str, ...]


_AR_UNITS: Final = {
    3: "ثلاثة?", 4: "أربعة?", 5: "خمسة?", 6: "ستة?", 7: "سبعة?",
    8: "ثمان(?:ية|ي)?", 9: "تسعة?",
}
_NUMBERS: Final[dict[str, dict[int, str]]] = {
    "ar": {
        2: "(?:اثنان|اثنتان|شيئان|قسمان)",
        **_AR_UNITS,
        10: "عشرة?",
        11: "(?:أحد عشر|إحدى عشرة)",
        12: "(?:اثنا عشر|اثنتا عشرة)",
        **{10 + n: f"{word} عشرة?" for n, word in _AR_UNITS.items()},
    },
    "fr": dict(
        enumerate(
            "deux trois quatre cinq six sept huit neuf dix onze douze treize "
            "quatorze quinze seize dix-sept dix-huit dix-neuf".split(),
            start=2,
        )
    ),
    "en": dict(
        enumerate(
            "two three four five six seven eight nine ten eleven twelve thirteen "
            "fourteen fifteen sixteen seventeen eighteen nineteen".split(),
            start=2,
        )
    ),
    "id": {
        **dict(
            enumerate(
                "dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas".split(),
                start=2,
            )
        ),
        **{
            10 + n: f"{word} belas"
            for n, word in enumerate(
                "dua tiga empat lima enam tujuh delapan sembilan".split(), start=2
            )
        },
    },
}

# What may stand between the number and the colon (« four things: »)
_COUNTED: Final = {
    "ar": r"(?: (?:أشياء|خصال|شروط|أقسام|أنواع|مواضع|أحوال|أمور|درجات|أوجه))?",
    "fr": r"(?: (?:choses|sortes|cas|conditions|degrés|manières|endroits|moments|types|catégories|parties))?",
    "en": r"(?: (?:things|kinds|cases|conditions|degrees|ways|places|times|types|categories|parts))?",
    "id": r"(?: (?:hal|perkara|macam|syarat|tingkatan|cara|tempat|keadaan|jenis|bagian))?",
}

_SECTION: Final = {
    "ar": r"^(?:و?فصل(?: في [^:]*)?\s*:?\s*)",
    "fr": r"^(?:Section|Chapitre)\s*:\s*",
    "en": r"^(?:Section|Chapter)\s*:\s*",
    "id": r"^(?:Pasal|Bab)\s*:\s*",
}

_ORDINAL: Final = {
    "ar": re.compile(
        r"^و?(?:الأول|الأولى|الثانية?|الثالثة?|الرابعة?|الخامسة?|السادسة?|السابعة?"
        r"|الثامنة?|التاسعة?|العاشرة?|الحادية? عشرة?)(?: عشرة?)?:?\s+"
    ),
    "fr": re.compile(
        r"^(?:et )?(?:le |la |l')(?:premier|première|second|seconde|[\w-]+ième)\s*[,:]\s+", re.I
    ),
    "en": re.compile(
        r"^(?:and )?(?:the )?(?:first|second|third|[a-z-]+th)\s*[,:]\s+", re.I
    ),
    "id": re.compile(r"^(?:dan )?(?:pertama|ke[a-z]+(?: belas)?)\s*[,:]?\s+", re.I),
}
_AND: Final = {"fr": "et", "en": "and", "id": "dan"}
# A longer cue is a whole sentence, not the name of what is counted
MAX_CUE: Final = 130
# « It has two pillars »: without the sentence before, nobody knows what « it » is
_PRONOUNS: Final = frozenset({"elle", "il", "elles", "ils", "it", "they", "ia", "هي", "هو"})
BLANK: Final = "…"


def _balanced(text: str) -> bool:
    """Return False for an element cut inside brackets or quotes."""
    return all(text.count(a) == text.count(b) for a, b in ("()", "[]", "«»", "“”"))


def _sentences(text: str) -> list[str]:
    flat = re.sub(r"\s+", " ", text).strip()
    return [s.strip() for s in re.split(r"\.(?:\s|$)", flat) if s.strip()]


def _parts_ar(body: str, count: int) -> list[str] | None:
    for separator in ("؛", "،"):
        parts = [p.strip() for p in body.split(separator)]
        if len(parts) == count:
            break
    else:
        # « النوم والنسيان »: two elements joined by « and »
        words = body.split(" و")
        if count != 2 or len(words) != 2 or "،" in body:
            return None
        parts = [w.strip() for w in words]
        return parts
    if all(_ORDINAL["ar"].match(p) for p in parts):
        return [_ORDINAL["ar"].sub("", p) for p in parts]
    # Each element but the first opens with « and »: not part of the element.
    # Without it everywhere, the letter could belong to a word: left as is.
    if all(p.startswith("و") for p in parts[1:]):
        parts[1:] = [p[1:] for p in parts[1:]]
    return parts


def _parts_latin(body: str, count: int, language: str) -> list[str] | None:
    word = _AND[language]
    if ";" in body:
        parts = [p.strip() for p in body.split(";")]
        if len(parts) != count:
            return None
    else:
        parts = [p.strip() for p in body.split(",")]
        last = re.split(rf"\s+{word}\s+", parts[-1])
        if len(parts) == count - 1 and len(last) == 2:
            parts[-1:] = last  # « a, b and c »
        elif len(parts) != count:
            return None
    ordinal = _ORDINAL[language]
    if all(ordinal.match(p) for p in parts):
        return [ordinal.sub("", p) for p in parts]
    parts[-1] = re.sub(rf"^{word}\s+", "", parts[-1])
    return parts


def find_lists(text: str, language: str) -> list[CountedList]:
    """Return the counted lists of a text in a language, in order."""
    if language not in _NUMBERS:
        return []
    numbers = _NUMBERS[language]
    found = []
    for sentence in _sentences(text):
        sentence = re.sub(_SECTION[language], "", sentence)
        head, colon, body = sentence.partition(":")
        if not colon or ":" in body:
            continue
        head, body = head.strip(), body.strip()
        # The longest number first: « ستة عشر » before « ستة »
        for count in sorted(numbers, reverse=True):
            match = re.search(
                rf"(?:^|\s)({numbers[count]}){_COUNTED[language]}$", head
            )
            if match:
                break
        else:
            continue
        before = head[: match.start(1)].strip()
        if (
            not before
            or before.split(" ")[0].lower() in _PRONOUNS
            or len(head) > MAX_CUE
            or re.search("[;؛]", head)
        ):
            continue
        parts = (
            _parts_ar(body, count)
            if language == "ar"
            else _parts_latin(body, count, language)
        )
        if not parts or not all(parts) or len(set(parts)) != count:
            continue
        if not all(_balanced(p) for p in parts):
            continue
        question = head[: match.start(1)] + BLANK + head[match.end(1) :]
        found.append(CountedList(head, question, tuple(parts)))
    return found
