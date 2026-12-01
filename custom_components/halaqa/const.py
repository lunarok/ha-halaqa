"""Constants for the Halaqa integration."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "halaqa"

# Config subentry type: one "learner" per Home Assistant user.
SUBENTRY_LEARNER: Final = "learner"

# Learner subentry data keys
CONF_USER_ID: Final = "user_id"
CONF_UNIT: Final = "unit"
CONF_PACE: Final = "pace"
CONF_DAYS: Final = "days"
CONF_END_DATE: Final = "end_date"
CONF_DAILY_AMOUNT: Final = "daily_amount"
CONF_TAJWEED_THEME: Final = "tajweed_theme"

# Entry options
CONF_DEFAULT_TAJWEED_THEME: Final = "default_tajweed_theme"

# Khatm units
UNIT_PAGE: Final = "page"
UNIT_JUZ: Final = "juz"
UNITS: Final = [UNIT_PAGE, UNIT_JUZ]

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
ATTR_DEVICE_ID: Final = "device_id"
ATTR_PAGES: Final = "pages"
ATTR_TO_PAGE: Final = "to_page"

# Storage
STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 1
