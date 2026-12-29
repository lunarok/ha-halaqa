"""Constants for the Halaqa integration."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any, Final

DOMAIN: Final = "halaqa"

# Config subentry type: one per (Home Assistant user, module). The type keeps
# its first name, "learner", so existing subentries need no migration.
SUBENTRY_LEARNER: Final = "learner"

# Modules a subentry can follow.
CONF_MODULE: Final = "module"
MODULE_KHATM: Final = "khatm"
MODULE_HIFZ: Final = "hifz"
MODULE_HADITH: Final = "hadith"
MODULE_FIQH: Final = "fiqh"
MODULE_ANBIYA: Final = "anbiya"
MODULE_SIRA: Final = "sira"
MODULES: Final = [
    MODULE_KHATM,
    MODULE_HIFZ,
    MODULE_HADITH,
    MODULE_FIQH,
    MODULE_ANBIYA,
    MODULE_SIRA,
]
# Modules that are read episode by episode, without reviews: same code, other book
STORY_MODULES: Final = (MODULE_ANBIYA, MODULE_SIRA)
# Name of each module in titles (« Khatm Cédric »): Arabic terms, the same
# in every language.
MODULE_NAMES: Final = {
    MODULE_KHATM: "Khatm",
    MODULE_HIFZ: "Hifz",
    MODULE_HADITH: "Hadith",
    MODULE_FIQH: "Fiqh",
    MODULE_ANBIYA: "Anbiya",
    MODULE_SIRA: "Sira",
}


def subentry_module(data: Mapping[str, Any]) -> str:
    """Return the module of a subentry (khatm for those made before modules)."""
    return data.get(CONF_MODULE, MODULE_KHATM)


def subentry_title(module: str, user_name: str) -> str:
    """Return the title of a new subentry: the module, then the user."""
    return f"{MODULE_NAMES[module]} {user_name}"


def learner_name(module: str, title: str) -> str:
    """Return the learner's name from a subentry title (« Hifz Cédric » -> « Cédric »).

    A title renamed by hand without the module prefix is returned as is.
    """
    prefix = f"{MODULE_NAMES[module]} "
    return title[len(prefix):] if title.startswith(prefix) and len(title) > len(prefix) else title

# Learner subentry data keys
CONF_USER_ID: Final = "user_id"
CONF_UNIT: Final = "unit"
CONF_PACE: Final = "pace"
CONF_DAYS: Final = "days"
CONF_END_DATE: Final = "end_date"
CONF_DAILY_AMOUNT: Final = "daily_amount"
CONF_TAJWEED_THEME: Final = "tajweed_theme"

# Hifz subentry data keys
CONF_SEGMENT: Final = "segment"
CONF_DIRECTION: Final = "direction"
CONF_VERSES_PER_PASSAGE: Final = "verses_per_passage"
CONF_NEW_PER_DAY: Final = "new_per_day"
CONF_MAX_INTERVAL: Final = "max_interval"
CONF_KNOWN_SURAHS: Final = "known_surahs"
CONF_RECITER: Final = "reciter"
CONF_MEDIA_PLAYER: Final = "media_player"
CONF_REPEAT: Final = "repeat"
CONF_PLAY_MODE: Final = "play_mode"
# Recordings of the recitation (sent to the teacher from the phone)
CONF_USTADH_PHONE: Final = "ustadh_phone"
CONF_RECORDING_RETENTION: Final = "recording_retention"
DEFAULT_RECORDING_RETENTION: Final = 90
# Reminder after a prayer, in every module (sensor of Muslim Calendar)
CONF_REMINDER_PRAYER: Final = "reminder_prayer"
CONF_REMINDER_DELAY: Final = "reminder_delay"
CONF_REMINDER_NOTIFY: Final = "reminder_notify"
DEFAULT_REMINDER_DELAY: Final = 30

# Hadith subentry data keys
CONF_LANGUAGE: Final = "language"
CONF_DAYS_PER_HADITH: Final = "days_per_hadith"
CONF_KNOWN_HADITHS: Final = "known_hadiths"
CONF_COLLECTION: Final = "collection"

# Fiqh subentry data keys (language and max_interval as above)
CONF_BOOK: Final = "book"
CONF_DAYS_PER_UNIT: Final = "days_per_unit"
CONF_KITABS: Final = "kitabs"
CONF_EXCLUDE_TAGS: Final = "exclude_tags"
CONF_KNOWN_KITABS: Final = "known_kitabs"

# Anbiya and sira subentry data key (language as above)
CONF_DAYS_PER_EPISODE: Final = "days_per_episode"

DEFAULT_VERSES_PER_PASSAGE: Final = 5
DEFAULT_NEW_PER_DAY: Final = 1
DEFAULT_MAX_INTERVAL: Final = 30

# Entry options
CONF_DEFAULT_TAJWEED_THEME: Final = "default_tajweed_theme"

# People allowed to validate the contents, besides the administrators
CONF_VALIDATORS: Final = "validators"

# Khatm units
UNIT_PAGE: Final = "page"
UNIT_HIZB: Final = "hizb"
UNIT_JUZ: Final = "juz"
UNITS: Final = [UNIT_PAGE, UNIT_HIZB, UNIT_JUZ]

# Khatm pace
PACE_DAYS: Final = "days"  # finish in N days from the start date
PACE_END_DATE: Final = "end_date"  # finish by a given date (e.g. end of Ramadan)
PACE_DAILY: Final = "daily"  # fixed amount per day, at one's own pace
PACES: Final = [PACE_DAYS, PACE_END_DATE, PACE_DAILY]

DEFAULT_DAYS: Final = 30
DEFAULT_DAILY_AMOUNT: Final = 1

# Services
SERVICE_MARK_READ: Final = "mark_read"
SERVICE_START_KHATM: Final = "start_khatm"
SERVICE_REVIEW: Final = "review"
SERVICE_MARK_MEMORIZED: Final = "mark_memorized"
SERVICE_REMOVE_REVIEW: Final = "remove_review"
SERVICE_PLAY: Final = "play"
SERVICE_STOP: Final = "stop"
SERVICE_VALIDATE: Final = "validate"
SERVICE_VALIDATION_REPORT: Final = "validation_report"
ATTR_DEVICE_ID: Final = "device_id"
ATTR_ITEM: Final = "item"
ATTR_GRADE: Final = "grade"
ATTR_SURAHS: Final = "surahs"
ATTR_HADITHS: Final = "hadiths"
ATTR_FIQH_UNITS: Final = "fiqh_units"
ATTR_PAGES: Final = "pages"
ATTR_TO_PAGE: Final = "to_page"
ATTR_ITEMS: Final = "items"
ATTR_LANGUAGES: Final = "languages"
ATTR_STATUS: Final = "status"
ATTR_BY: Final = "by"
ATTR_NOTE: Final = "note"

# Storage
STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 1
