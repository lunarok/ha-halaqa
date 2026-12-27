"""What Assist understands and says: surah and reciter names, answers.

Pure functions, no Home Assistant code: the intents are in :mod:`.intent`.
"""

from __future__ import annotations

import re
import unicodedata
from collections.abc import Iterable, Mapping, Sequence
from difflib import SequenceMatcher
from typing import Any, Final

from .const import (
    MODULE_ANBIYA,
    MODULE_FIQH,
    MODULE_HADITH,
    MODULE_HIFZ,
    MODULE_KHATM,
    MODULE_NAMES,
)
from .source.base import Chapter

LANGUAGES: Final = ("en", "fr", "id", "ar")

# A spoken name must be this close to a surah's (1 = identical), and closer
# than to any other surah: better to ask again than to recite the wrong one.
MIN_RATIO: Final = 0.78
MIN_MARGIN: Final = 0.05

# Passages named in an answer; the others are only counted
MAX_NAMED: Final = 3

# Other well-known names of some surahs
OTHER_NAMES: Final[dict[int, tuple[str, ...]]] = {
    9: ("Baraa", "براءة"),
    17: ("Bani Israil", "بني إسرائيل"),
    36: ("Ya Sin", "ياسين"),
    38: ("Sad",),
    40: ("Al-Mumin", "المؤمن"),
    41: ("Ha Mim Sajda", "حم السجدة"),
    47: ("Al-Qital", "القتال"),
    76: ("Ad-Dahr", "الدهر"),
    94: ("Al-Inshirah", "الانشراح"),
    111: ("Al-Lahab", "اللهب", "Tabbat"),
}

_ARTICLES: Final = frozenset(
    "al el an ar as ash ach at ath az ad adh aal l".split()
)
_SURAH_WORDS: Final = frozenset(("sourate", "surah", "sura", "surat", "surate", "سورة"))

# Spellings of the same sound in French, English and Indonesian transcriptions
_FOLDS: Final = (
    ("ou", "u"),
    ("oo", "u"),
    ("ee", "i"),
    ("kh", "k"),
    ("ch", "s"),
    ("sh", "s"),
    ("sy", "s"),
    ("th", "t"),
    ("dh", "d"),
    ("dz", "d"),
    ("gh", "g"),
    ("q", "k"),
    ("c", "k"),
    ("w", "u"),
    ("y", "i"),
    ("o", "u"),
    ("e", "a"),
)


def _plain(text: str) -> str:
    """Lower case without accents, Arabic vowel marks or apostrophes."""
    text = unicodedata.normalize("NFKD", text.casefold())
    text = "".join(c for c in text if not unicodedata.combining(c) and c != "ـ")
    return re.sub(r"['’‘`ʿʾʼ]", "", text)


def _is_arabic(text: str) -> bool:
    return any("\u0600" <= c <= "\u06ff" for c in text)


def fold(name: str) -> str:
    """Reduce a name to its sounds, so that spellings of it compare equal."""
    words = [w for w in re.split(r"[^\w]+", _plain(name)) if w]
    words = [w for w in words if w not in _SURAH_WORDS]
    if _is_arabic(name):
        joined = "".join(w.removeprefix("ال") if len(w) > 3 else w for w in words)
        return joined.translate(
            str.maketrans({"ٱ": "ا", "ة": "ه", "ى": "ي", "ء": None})
        )
    if len(words) > 1:
        words = [w for w in words if w not in _ARTICLES] or words
    joined = "".join(words)
    for old, new in _FOLDS:
        joined = joined.replace(old, new)
    joined = re.sub(r"(.)\1+", r"\1", joined)
    return joined.removesuffix("h") if len(joined) > 3 else joined


def _closest(query: str, names: Iterable[tuple[Any, str]]) -> Any | None:
    """Return the id whose folded name is clearly the closest to the query."""
    if not (wanted := fold(query)):
        return None
    best: dict[Any, float] = {}
    for ident, name in names:
        ratio = SequenceMatcher(None, wanted, fold(name)).ratio()
        best[ident] = max(best.get(ident, 0), ratio)
    ranked = sorted(best.items(), key=lambda kv: -kv[1])
    if not ranked or ranked[0][1] < MIN_RATIO:
        return None
    if len(ranked) > 1 and ranked[0][1] - ranked[1][1] < MIN_MARGIN:
        return None
    return ranked[0][0]


def find_surah(query: str, chapters: Sequence[Chapter]) -> Chapter | None:
    """Return the surah a person named, by number or by name, or None."""
    by_number = {c.number: c for c in chapters}
    digits = re.findall(r"\d+", query)
    if digits:
        return by_number.get(int(digits[0])) if len(digits) == 1 else None
    if _plain(query).strip() in _ARTICLES:
        return None
    names = [(c.number, n) for c in chapters for n in (c.name, c.name_ar)]
    names += [(number, n) for number, others in OTHER_NAMES.items() for n in others]
    number = _closest(query, names)
    return by_number.get(number)


def find_reciter(query: str, reciters: Mapping[str, str]) -> str | None:
    """Return the id of the reciter a person named, or None.

    A family name is enough; when it fits several styles of the same reciter,
    the first one in the list (the ordinary recitation) is taken.
    """
    if query in reciters:
        return query
    wanted = [f for w in re.split(r"[\s-]+", query) if w.lower() not in _ARTICLES and (f := fold(w))]
    if not wanted:
        return None
    for ident, name in reciters.items():
        parts = [fold(p) for p in re.split(r"[\s(),-]+", name) if p]
        if all(
            any(SequenceMatcher(None, w, p).ratio() >= MIN_RATIO for p in parts)
            for w in wanted
        ):
            return ident
    return None


def find_person(query: str, people: Mapping[str, str]) -> str | None:
    """Return the user id of the person named, or None."""
    wanted = _plain(query).strip()
    for user_id, name in people.items():
        if wanted == _plain(name).strip():
            return user_id
    # « Cédric » for « Cédric Martin », when only one person fits
    fits = [u for u, name in people.items() if wanted in _plain(name).split()]
    return fits[0] if len(fits) == 1 else None


# --- Answers ---------------------------------------------------------------

_TEXTS: Final[dict[str, dict[str, str]]] = {
    "en": {
        "hadith_item": "hadith {number}",
        "verses": "{surah} (verses {start} to {end})",
        "verse": "{surah} (verse {start})",
        "others": "{count} more",
        "khatm": "{title}: page {position} of {page_count}, {percent}% read.",
        "khatm_finished": "{title}: the whole Quran has been read.",
        "khatm_none": "{title}: no reading in progress.",
        "khatm_left": "Left to read today: pages {start} to {end}.",
        "khatm_left_one": "Left to read today: page {start}.",
        "khatm_done": "Today's portion is read.",
        "khatm_behind": "Pages behind: {count}.",
        "khatm_ahead": "Pages ahead: {count}.",
        "hifz": "{title}: {percent}% of the Quran memorized. Verses: {verses}. Whole surahs: {surahs}.",
        "hadith": "{title}, {collection}: {learned} of {total} hadiths learned.",
        "fiqh": "{title}, {book}: {learned} of {total} units studied.",
        "fiqh_unavailable": "{title}: the book could not be read.",
        "anbiya": "{title}: {read} of {total} episodes read.",
        "anbiya_unavailable": "{title}: the stories could not be read.",
        "read": "To read today: {items}.",
        "review": "To review today: {items}.",
        "learn": "To learn today: {items}.",
        "done": "Nothing left for today.",
        "playing": "{passage}, recited by {reciter}, on {player}.",
        "stopped": "The recitation is stopped.",
        "nothing_playing": "No recitation is playing.",
        "not_loaded": "Halaqa is not ready.",
        "no_people": "Nobody follows this module in Halaqa yet.",
        "who": "Who is it for? {names}.",
        "unknown_person": "I don't know {name} in Halaqa. I know: {names}.",
        "not_followed": "{name} does not follow this module in Halaqa.",
        "unknown_surah": "I did not recognize the surah « {name} ». Give its name again, or its number.",
        "bad_verses": "{surah} has {count} verses: I can't find the ones asked for.",
        "verses_without_surah": "Which surah are these verses from?",
        "unknown_reciter": "I don't know the reciter « {name} ». Available: {names}.",
        "no_passage": "There is no passage to learn or review today. Which surah?",
        "which_player": "On which speaker? {names}.",
        "no_player": "On which speaker? None is set in the hifz settings.",
        "unknown_player": "I can't find a speaker available for this request.",
        "player_unavailable": "The speaker {player} is not available.",
    },
    "fr": {
        "hadith_item": "hadith {number}",
        "verses": "{surah} (versets {start} à {end})",
        "verse": "{surah} (verset {start})",
        "others": "{count} de plus",
        "khatm": "{title} : page {position} sur {page_count}, {percent} % lus.",
        "khatm_finished": "{title} : le Coran a été lu en entier.",
        "khatm_none": "{title} : aucune lecture en cours.",
        "khatm_left": "Reste à lire aujourd'hui : pages {start} à {end}.",
        "khatm_left_one": "Reste à lire aujourd'hui : page {start}.",
        "khatm_done": "La portion du jour est lue.",
        "khatm_behind": "Pages de retard : {count}.",
        "khatm_ahead": "Pages d'avance : {count}.",
        "hifz": "{title} : {percent} % du Coran mémorisé. Versets : {verses}. Sourates entières : {surahs}.",
        "hadith": "{title}, {collection} : {learned} hadiths appris sur {total}.",
        "fiqh": "{title}, {book} : {learned} unités étudiées sur {total}.",
        "fiqh_unavailable": "{title} : le livre n'a pas pu être lu.",
        "anbiya": "{title} : {read} épisodes lus sur {total}.",
        "anbiya_unavailable": "{title} : les récits n'ont pas pu être lus.",
        "read": "À lire aujourd'hui : {items}.",
        "review": "À réviser aujourd'hui : {items}.",
        "learn": "À apprendre aujourd'hui : {items}.",
        "done": "Plus rien à faire aujourd'hui.",
        "playing": "{passage}, par {reciter}, sur {player}.",
        "stopped": "La récitation est arrêtée.",
        "nothing_playing": "Aucune récitation en cours.",
        "not_loaded": "Halaqa n'est pas prêt.",
        "no_people": "Personne ne suit encore ce module dans Halaqa.",
        "who": "Pour qui ? {names}.",
        "unknown_person": "Je ne connais pas {name} dans Halaqa. Je connais : {names}.",
        "not_followed": "{name} ne suit pas ce module dans Halaqa.",
        "unknown_surah": "Je n'ai pas reconnu la sourate « {name} ». Redites son nom, ou donnez son numéro.",
        "bad_verses": "{surah} a {count} versets : je ne trouve pas ceux demandés.",
        "verses_without_surah": "De quelle sourate sont ces versets ?",
        "unknown_reciter": "Je ne connais pas le récitateur « {name} ». Disponibles : {names}.",
        "no_passage": "Aucun passage à apprendre ni à réviser aujourd'hui. Quelle sourate ?",
        "which_player": "Sur quelle enceinte ? {names}.",
        "no_player": "Sur quelle enceinte ? Aucune n'est choisie dans les réglages du hifz.",
        "unknown_player": "Je ne trouve pas d'enceinte disponible pour cette demande.",
        "player_unavailable": "L'enceinte {player} n'est pas disponible.",
    },
    "id": {
        "hadith_item": "hadis {number}",
        "verses": "{surah} (ayat {start} sampai {end})",
        "verse": "{surah} (ayat {start})",
        "others": "{count} lainnya",
        "khatm": "{title}: halaman {position} dari {page_count}, {percent}% dibaca.",
        "khatm_finished": "{title}: seluruh Al-Qur'an sudah dibaca.",
        "khatm_none": "{title}: tidak ada bacaan yang sedang berjalan.",
        "khatm_left": "Sisa bacaan hari ini: halaman {start} sampai {end}.",
        "khatm_left_one": "Sisa bacaan hari ini: halaman {start}.",
        "khatm_done": "Bagian hari ini sudah dibaca.",
        "khatm_behind": "Tertinggal: {count} halaman.",
        "khatm_ahead": "Lebih cepat: {count} halaman.",
        "hifz": "{title}: {percent}% Al-Qur'an sudah dihafal. Ayat: {verses}. Surah lengkap: {surahs}.",
        "hadith": "{title}, {collection}: {learned} dari {total} hadis sudah dipelajari.",
        "fiqh": "{title}, {book}: {learned} dari {total} unit sudah dipelajari.",
        "fiqh_unavailable": "{title}: kitab tidak dapat dibaca.",
        "anbiya": "{title}: {read} dari {total} episode sudah dibaca.",
        "anbiya_unavailable": "{title}: kisah-kisahnya tidak dapat dibaca.",
        "read": "Untuk dibaca hari ini: {items}.",
        "review": "Murajaah hari ini: {items}.",
        "learn": "Dipelajari hari ini: {items}.",
        "done": "Tidak ada lagi untuk hari ini.",
        "playing": "{passage}, dibacakan oleh {reciter}, di {player}.",
        "stopped": "Bacaan dihentikan.",
        "nothing_playing": "Tidak ada bacaan yang sedang diputar.",
        "not_loaded": "Halaqa belum siap.",
        "no_people": "Belum ada yang mengikuti modul ini di Halaqa.",
        "who": "Untuk siapa? {names}.",
        "unknown_person": "Saya tidak mengenal {name} di Halaqa. Yang ada: {names}.",
        "not_followed": "{name} tidak mengikuti modul ini di Halaqa.",
        "unknown_surah": "Saya tidak mengenali surah « {name} ». Sebutkan lagi namanya, atau nomornya.",
        "bad_verses": "{surah} memiliki {count} ayat: ayat yang diminta tidak ditemukan.",
        "verses_without_surah": "Ayat-ayat ini dari surah mana?",
        "unknown_reciter": "Saya tidak mengenal qari « {name} ». Tersedia: {names}.",
        "no_passage": "Tidak ada bagian untuk dihafal atau dimurajaah hari ini. Surah mana?",
        "which_player": "Di pengeras suara mana? {names}.",
        "no_player": "Di pengeras suara mana? Belum ada yang dipilih di pengaturan hifz.",
        "unknown_player": "Saya tidak menemukan pengeras suara yang tersedia untuk permintaan ini.",
        "player_unavailable": "Pengeras suara {player} tidak tersedia.",
    },
    "ar": {
        "hadith_item": "الحديث {number}",
        "verses": "{surah} (الآيات {start} إلى {end})",
        "verse": "{surah} (الآية {start})",
        "others": "وغيرها: {count}",
        "khatm": "{title}: الصفحة {position} من {page_count}، نسبة القراءة {percent}%.",
        "khatm_finished": "{title}: تمت قراءة القرآن كاملا.",
        "khatm_none": "{title}: لا توجد ختمة جارية.",
        "khatm_left": "المتبقي لليوم: الصفحات {start} إلى {end}.",
        "khatm_left_one": "المتبقي لليوم: الصفحة {start}.",
        "khatm_done": "تمت قراءة ورد اليوم.",
        "khatm_behind": "صفحات التأخر: {count}.",
        "khatm_ahead": "صفحات التقدم: {count}.",
        "hifz": "{title}: نسبة المحفوظ من القرآن {percent}%. الآيات: {verses}. السور الكاملة: {surahs}.",
        "hadith": "{title}، {collection}: الأحاديث المحفوظة {learned} من {total}.",
        "fiqh": "{title}، {book}: الوحدات المدروسة {learned} من {total}.",
        "fiqh_unavailable": "{title}: تعذرت قراءة الكتاب.",
        "anbiya": "{title}: الحلقات المقروءة {read} من {total}.",
        "anbiya_unavailable": "{title}: تعذرت قراءة القصص.",
        "read": "للقراءة اليوم: {items}.",
        "review": "مراجعة اليوم: {items}.",
        "learn": "الجديد اليوم: {items}.",
        "done": "لم يبق شيء لهذا اليوم.",
        "playing": "{passage}، بصوت {reciter}، على {player}.",
        "stopped": "توقفت التلاوة.",
        "nothing_playing": "لا توجد تلاوة جارية.",
        "not_loaded": "حلقة غير جاهزة.",
        "no_people": "لا أحد يتابع هذه الوحدة في حلقة بعد.",
        "who": "لمن؟ {names}.",
        "unknown_person": "لا أعرف {name} في حلقة. أعرف: {names}.",
        "not_followed": "{name} لا يتابع هذه الوحدة في حلقة.",
        "unknown_surah": "لم أتعرف على السورة « {name} ». أعد اسمها أو اذكر رقمها.",
        "bad_verses": "عدد آيات {surah} هو {count}: لم أجد الآيات المطلوبة.",
        "verses_without_surah": "من أي سورة هذه الآيات؟",
        "unknown_reciter": "لا أعرف القارئ « {name} ». المتاحون: {names}.",
        "no_passage": "لا يوجد مقطع للحفظ أو المراجعة اليوم. أي سورة؟",
        "which_player": "على أي مكبر صوت؟ {names}.",
        "no_player": "على أي مكبر صوت؟ لم يحدد أي مكبر في إعدادات الحفظ.",
        "unknown_player": "لم أجد مكبر صوت متاحا لهذا الطلب.",
        "player_unavailable": "مكبر الصوت {player} غير متاح.",
    },
}


def language_of(language: str | None) -> str:
    """Return the language to answer in: « fr-CA » -> « fr », else English."""
    code = (language or "").replace("_", "-").split("-")[0].lower()
    return code if code in LANGUAGES else "en"


def say(language: str, key: str, **values: Any) -> str:
    """Return a sentence in a language."""
    return _TEXTS[language][key].format(**values)


def number(value: float, language: str) -> str:
    """Write a number the way it is read in a language."""
    text = f"{value:g}"
    return text.replace(".", ",") if language in ("fr", "id") else text


def passage_name(
    language: str, chapter: Chapter, start: int, end: int, whole: bool
) -> str:
    """Name a passage: « Al-Mulk », « Al-Mulk (verses 1 to 5) »."""
    surah = chapter.name_ar if language == "ar" else chapter.name
    if whole:
        return surah
    if start == end:
        return say(language, "verse", surah=surah, start=start)
    return say(language, "verses", surah=surah, start=start, end=end)


def listing(language: str, items: Sequence[str]) -> str:
    """Join names, only counting those after the first ones."""
    named = list(items[:MAX_NAMED])
    if more := len(items) - len(named):
        named.append(say(language, "others", count=more))
    return ("، " if language == "ar" else ", ").join(named)


def _work(language: str, facts: Mapping[str, Any]) -> list[str]:
    """Say what is left to review, to learn and to read today."""
    parts = [
        say(language, key, items=listing(language, [str(i) for i in facts[field]]))
        for key, field in (
            ("review", "to_review_today"),
            ("learn", "to_learn_today"),
            ("read", "to_read_today"),
        )
        if facts.get(field)
    ]
    # A title may be a question: « Who was Nuh?. »
    parts = [part.replace("?.", "?") for part in parts]
    return parts or [say(language, "done")]


def progress_text(language: str, module: str, facts: Mapping[str, Any]) -> str:
    """Say a person's progress in one module, from the facts of the intent."""
    title = f"{MODULE_NAMES[module]} {facts['person']}"
    percent = number(facts.get("percent") or 0, language)
    if module == MODULE_KHATM:
        if facts.get("position") is None:
            return say(language, "khatm_none", title=title)
        if facts["finished"]:
            return say(language, "khatm_finished", title=title)
        parts = [
            say(
                language,
                "khatm",
                title=title,
                position=facts["position"],
                page_count=facts["page_count"],
                percent=percent,
            )
        ]
        if facts["portion_read_today"]:
            parts.append(say(language, "khatm_done"))
        else:
            start, end = facts["left_from_page"], facts["left_to_page"]
            key = "khatm_left_one" if start == end else "khatm_left"
            parts.append(say(language, key, start=start, end=end))
        if delta := facts["pages_ahead"]:
            key = "khatm_ahead" if delta > 0 else "khatm_behind"
            parts.append(say(language, key, count=abs(delta)))
        return " ".join(parts)
    if module == MODULE_HIFZ:
        head = say(
            language,
            "hifz",
            title=title,
            percent=percent,
            verses=facts["memorized_verses"],
            surahs=facts["memorized_surahs"],
        )
    elif module == MODULE_HADITH:
        head = say(
            language,
            "hadith",
            title=title,
            collection=facts["collection"],
            learned=facts["learned"],
            total=facts["total"],
        )
    elif module == MODULE_FIQH:
        if facts.get("total") is None:
            return say(language, "fiqh_unavailable", title=title)
        head = say(
            language,
            "fiqh",
            title=title,
            book=facts["book"],
            learned=facts["learned"],
            total=facts["total"],
        )
    elif module == MODULE_ANBIYA:
        if facts.get("total") is None:
            return say(language, "anbiya_unavailable", title=title)
        head = say(
            language, "anbiya", title=title, read=facts["read"], total=facts["total"]
        )
    return " ".join([head, *_work(language, facts)])
