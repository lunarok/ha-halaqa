"""Config flow for Halaqa.

One Halaqa entry per Home Assistant instance. Each subentry follows one
module (khatm, hifz, hadith, fiqh, anbiya, sira) for one Home Assistant user,
with its own settings. Adding one starts with a menu: which module to add.
"""

from __future__ import annotations

from collections.abc import Mapping
from datetime import date
from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    ConfigSubentryFlow,
    OptionsFlow,
    SubentryFlowResult,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.selector import (
    DateSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)
from homeassistant.util import dt as dt_util

from .anbiya import DEFAULT_DAYS_PER_EPISODE
from .audio import DEFAULT_RECITER, DEFAULT_REPEAT, MODE_PASSAGE, MODES, RECITERS
from .const import (
    CONF_BOOK,
    CONF_COLLECTION,
    CONF_DAILY_AMOUNT,
    CONF_DAYS,
    CONF_DAYS_PER_EPISODE,
    CONF_DAYS_PER_HADITH,
    CONF_DAYS_PER_UNIT,
    CONF_DIRECTION,
    CONF_END_DATE,
    CONF_EXCLUDE_TAGS,
    CONF_KITABS,
    CONF_KNOWN_HADITHS,
    CONF_KNOWN_KITABS,
    CONF_KNOWN_SURAHS,
    CONF_LANGUAGE,
    CONF_MAX_INTERVAL,
    CONF_MEDIA_PLAYER,
    CONF_MODULE,
    CONF_NEW_PER_DAY,
    CONF_PACE,
    CONF_PLAY_MODE,
    CONF_RECITER,
    CONF_RECORDING_RETENTION,
    CONF_REMINDER_DELAY,
    CONF_REMINDER_NOTIFY,
    CONF_REMINDER_PRAYER,
    CONF_REPEAT,
    CONF_SEGMENT,
    CONF_TAJWEED_THEME,
    CONF_UNIT,
    CONF_USER_ID,
    CONF_USTADH_PHONE,
    CONF_VALIDATORS,
    CONF_VERSES_PER_PASSAGE,
    DEFAULT_DAILY_AMOUNT,
    DEFAULT_DAYS,
    DEFAULT_MAX_INTERVAL,
    DEFAULT_NEW_PER_DAY,
    DEFAULT_RECORDING_RETENTION,
    DEFAULT_REMINDER_DELAY,
    DEFAULT_VERSES_PER_PASSAGE,
    DOMAIN,
    MODULE_ANBIYA,
    MODULE_FIQH,
    MODULE_HADITH,
    MODULE_HIFZ,
    MODULE_KHATM,
    MODULE_SIRA,
    MODULES,
    PACE_DAILY,
    PACE_DAYS,
    PACE_END_DATE,
    PACES,
    STORY_MODULES,
    SUBENTRY_LEARNER,
    UNIT_PAGE,
    UNITS,
    subentry_module,
    subentry_title,
)
from .fiqh import DEFAULT_DAYS_PER_UNIT, expand, unit_key
from .fiqh import DEFAULT_MAX_INTERVAL as DEFAULT_FIQH_MAX_INTERVAL
from .fiqh_library import (
    DEFAULT_BOOK,
    FiqhBook,
    async_get_fiqh_library,
    localized,
)
from .fiqh_library import LANGUAGES as FIQH_LANGUAGES
from .fiqh_library import TAGS as FIQH_TAGS
from .hadith import (
    DEFAULT_DAYS_PER_HADITH,
    hadith_key,
)
from .hadith import DEFAULT_MAX_INTERVAL as DEFAULT_HADITH_MAX_INTERVAL
from .hadith_coordinator import hadith_title
from .hadith_library import (
    COLLECTIONS,
    DEFAULT_COLLECTION,
    DEFAULT_LANGUAGE,
    CollectionIndex,
)
from .hadith_library import LANGUAGES as HADITH_LANGUAGES
from .hifz import DEFAULT_SEGMENT, DIRECTION_REVERSE, DIRECTIONS, SEGMENTS
from .reminder import prayer_sensors
from .source import BundledMadaniSource
from .tajweed import BUILTIN_THEMES, DEFAULT_THEME


class HalaqaConfigFlow(ConfigFlow, domain=DOMAIN):
    """Create the single Halaqa entry."""

    VERSION = 1

    @classmethod
    @callback
    def async_get_supported_subentry_types(
        cls, config_entry: ConfigEntry
    ) -> dict[str, type[ConfigSubentryFlow]]:
        """Return the subentry types: learners."""
        return {SUBENTRY_LEARNER: LearnerSubentryFlow}

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Confirm the creation. Learners are added afterwards."""
        if user_input is not None:
            return self.async_create_entry(title="Halaqa", data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Return the options: who may validate the contents."""
        return HalaqaOptionsFlow()


async def _user_choices(hass: HomeAssistant) -> list[SelectOptionDict]:
    """Return the people who use Home Assistant."""
    return [
        SelectOptionDict(value=user.id, label=user.name or user.id)
        for user in await hass.auth.async_get_users()
        if not user.system_generated and user.is_active
    ]


class HalaqaOptionsFlow(OptionsFlow):
    """Choose the people who may validate the contents."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for the validators, besides the administrators."""
        if user_input is not None:
            return self.async_create_entry(
                data={**self.config_entry.options, **user_input}
            )
        options = await _user_choices(self.hass)
        known = {option["value"] for option in options}
        current = [
            user_id
            for user_id in self.config_entry.options.get(CONF_VALIDATORS, [])
            if user_id in known
        ]
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema(
                {
                    vol.Optional(CONF_VALIDATORS, default=current): SelectSelector(
                        SelectSelectorConfig(options=options, multiple=True)
                    )
                }
            ),
        )


def _plan_schema(defaults: dict[str, Any]) -> dict:
    return {
        vol.Required(
            CONF_UNIT, default=defaults.get(CONF_UNIT, UNIT_PAGE)
        ): SelectSelector(
            SelectSelectorConfig(options=UNITS, translation_key=CONF_UNIT)
        ),
        vol.Required(
            CONF_PACE, default=defaults.get(CONF_PACE, PACE_DAYS)
        ): SelectSelector(
            SelectSelectorConfig(
                options=PACES, translation_key=CONF_PACE, mode=SelectSelectorMode.LIST
            )
        ),
        vol.Optional(
            CONF_DAYS, default=defaults.get(CONF_DAYS, DEFAULT_DAYS)
        ): NumberSelector(
            NumberSelectorConfig(min=1, max=3650, mode=NumberSelectorMode.BOX)
        ),
        vol.Optional(
            CONF_END_DATE,
            description={"suggested_value": defaults.get(CONF_END_DATE)},
        ): DateSelector(),
        vol.Optional(
            CONF_DAILY_AMOUNT,
            default=defaults.get(CONF_DAILY_AMOUNT, DEFAULT_DAILY_AMOUNT),
        ): NumberSelector(
            NumberSelectorConfig(min=1, max=604, mode=NumberSelectorMode.BOX)
        ),
        vol.Required(
            CONF_TAJWEED_THEME,
            default=defaults.get(CONF_TAJWEED_THEME, DEFAULT_THEME),
        ): SelectSelector(
            SelectSelectorConfig(
                options=list(BUILTIN_THEMES), translation_key=CONF_TAJWEED_THEME
            )
        ),
    }


def _validate_plan(user_input: dict[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
    """Normalize the plan fields and return (data, errors)."""
    errors: dict[str, str] = {}
    data = {
        CONF_UNIT: user_input[CONF_UNIT],
        CONF_PACE: user_input[CONF_PACE],
        CONF_TAJWEED_THEME: user_input[CONF_TAJWEED_THEME],
    }
    pace = user_input[CONF_PACE]
    if pace == PACE_DAYS:
        data[CONF_DAYS] = int(user_input.get(CONF_DAYS) or DEFAULT_DAYS)
    elif pace == PACE_END_DATE:
        end = user_input.get(CONF_END_DATE)
        if not end:
            errors[CONF_END_DATE] = "end_date_required"
        elif date.fromisoformat(end) < dt_util.now().date():
            errors[CONF_END_DATE] = "end_date_past"
        else:
            data[CONF_END_DATE] = end
    elif pace == PACE_DAILY:
        data[CONF_DAILY_AMOUNT] = int(
            user_input.get(CONF_DAILY_AMOUNT) or DEFAULT_DAILY_AMOUNT
        )
    return data, errors


def _theme_field(defaults: dict[str, Any]) -> dict:
    return {
        vol.Required(
            CONF_TAJWEED_THEME,
            default=defaults.get(CONF_TAJWEED_THEME, DEFAULT_THEME),
        ): SelectSelector(
            SelectSelectorConfig(
                options=list(BUILTIN_THEMES), translation_key=CONF_TAJWEED_THEME
            )
        ),
    }


def _hifz_schema(defaults: dict[str, Any]) -> dict:
    return {
        vol.Required(
            CONF_SEGMENT, default=defaults.get(CONF_SEGMENT, DEFAULT_SEGMENT)
        ): SelectSelector(
            SelectSelectorConfig(
                options=SEGMENTS,
                translation_key=CONF_SEGMENT,
                mode=SelectSelectorMode.LIST,
            )
        ),
        vol.Optional(
            CONF_VERSES_PER_PASSAGE,
            default=defaults.get(CONF_VERSES_PER_PASSAGE, DEFAULT_VERSES_PER_PASSAGE),
        ): NumberSelector(
            NumberSelectorConfig(min=1, max=50, mode=NumberSelectorMode.BOX)
        ),
        vol.Required(
            CONF_DIRECTION, default=defaults.get(CONF_DIRECTION, DIRECTION_REVERSE)
        ): SelectSelector(
            SelectSelectorConfig(
                options=DIRECTIONS,
                translation_key=CONF_DIRECTION,
                mode=SelectSelectorMode.LIST,
            )
        ),
        vol.Required(
            CONF_NEW_PER_DAY,
            default=defaults.get(CONF_NEW_PER_DAY, DEFAULT_NEW_PER_DAY),
        ): NumberSelector(
            NumberSelectorConfig(min=0, max=20, mode=NumberSelectorMode.BOX)
        ),
        vol.Required(
            CONF_MAX_INTERVAL,
            default=defaults.get(CONF_MAX_INTERVAL, DEFAULT_MAX_INTERVAL),
        ): NumberSelector(
            NumberSelectorConfig(min=3, max=365, mode=NumberSelectorMode.BOX)
        ),
        **_theme_field(defaults),
        vol.Required(
            CONF_RECITER, default=defaults.get(CONF_RECITER, DEFAULT_RECITER)
        ): SelectSelector(
            SelectSelectorConfig(
                options=[
                    SelectOptionDict(value=key, label=name)
                    for key, name in RECITERS.items()
                ]
            )
        ),
        vol.Optional(
            CONF_MEDIA_PLAYER,
            description={"suggested_value": defaults.get(CONF_MEDIA_PLAYER)},
        ): EntitySelector(EntitySelectorConfig(domain="media_player")),
        vol.Required(
            CONF_REPEAT, default=defaults.get(CONF_REPEAT, DEFAULT_REPEAT)
        ): NumberSelector(
            NumberSelectorConfig(min=1, max=50, mode=NumberSelectorMode.BOX)
        ),
        vol.Required(
            CONF_PLAY_MODE, default=defaults.get(CONF_PLAY_MODE, MODE_PASSAGE)
        ): SelectSelector(
            SelectSelectorConfig(
                options=MODES,
                translation_key=CONF_PLAY_MODE,
                mode=SelectSelectorMode.LIST,
            )
        ),
        **_recording_fields(defaults),
    }


def _recording_fields(defaults: dict[str, Any]) -> dict:
    """Recordings, in every module: WhatsApp number and retention."""
    return {
        vol.Optional(
            CONF_USTADH_PHONE,
            description={"suggested_value": defaults.get(CONF_USTADH_PHONE)},
        ): TextSelector(TextSelectorConfig(type=TextSelectorType.TEL)),
        vol.Required(
            CONF_RECORDING_RETENTION,
            default=defaults.get(CONF_RECORDING_RETENTION, DEFAULT_RECORDING_RETENTION),
        ): NumberSelector(
            NumberSelectorConfig(
                min=0, max=3650, mode=NumberSelectorMode.BOX, unit_of_measurement="d"
            )
        ),
    }


def _recording_data(user_input: dict[str, Any]) -> dict[str, Any]:
    return {
        CONF_RECORDING_RETENTION: int(
            user_input.get(CONF_RECORDING_RETENTION, DEFAULT_RECORDING_RETENTION)
        ),
    } | (
        {CONF_USTADH_PHONE: phone}
        if (phone := normalize_phone(user_input.get(CONF_USTADH_PHONE)))
        else {}
    )


def _reminder_fields(hass: HomeAssistant, defaults: dict[str, Any]) -> dict:
    """Reminder after a prayer, in every module.

    Shown only when Muslim Calendar gives prayer times. The sensor is stored
    by its registry ID and shown by its entity ID.
    """
    sensors = prayer_sensors(hass)
    if not sensors:
        return {}
    prayer = er.async_resolve_entity_id(
        er.async_get(hass), defaults.get(CONF_REMINDER_PRAYER) or ""
    )
    return {
        vol.Optional(
            CONF_REMINDER_PRAYER,
            description={"suggested_value": prayer if prayer in sensors else None},
        ): EntitySelector(EntitySelectorConfig(include_entities=sensors)),
        vol.Required(
            CONF_REMINDER_DELAY,
            default=defaults.get(CONF_REMINDER_DELAY, DEFAULT_REMINDER_DELAY),
        ): NumberSelector(
            NumberSelectorConfig(
                min=0, max=180, mode=NumberSelectorMode.BOX, unit_of_measurement="min"
            )
        ),
        vol.Optional(
            CONF_REMINDER_NOTIFY,
            description={"suggested_value": defaults.get(CONF_REMINDER_NOTIFY)},
        ): EntitySelector(EntitySelectorConfig(domain="notify", multiple=True)),
    }


def _reminder_data(
    hass: HomeAssistant,
    user_input: dict[str, Any],
    current: Mapping[str, Any] | None = None,
) -> dict[str, Any]:
    """Return the reminder settings to store, nothing when no prayer is chosen.

    ``current`` settings are kept when the fields were not shown (Muslim
    Calendar removed for a while).
    """
    if CONF_REMINDER_DELAY not in user_input:
        return {
            key: current[key]
            for key in (CONF_REMINDER_PRAYER, CONF_REMINDER_DELAY, CONF_REMINDER_NOTIFY)
            if current and key in current
        }
    if not (prayer := user_input.get(CONF_REMINDER_PRAYER)):
        return {}
    entry = er.async_get(hass).async_get(prayer)
    return {
        CONF_REMINDER_PRAYER: entry.id if entry else prayer,
        CONF_REMINDER_DELAY: int(user_input[CONF_REMINDER_DELAY]),
        CONF_REMINDER_NOTIFY: list(user_input.get(CONF_REMINDER_NOTIFY) or []),
    }


def normalize_phone(value: str | None) -> str | None:
    """International number in digits only, as wa.me wants it, or None.

    « +33 6 12 34 56 78 » and « 0033612345678 » give « 33612345678 ». A
    national number (starting with a single 0) is refused: wa.me needs the
    country code. Raises ValueError for anything that is not a number.
    """
    if not value or not value.strip():
        return None
    text = value.strip()
    if text.startswith("+"):
        text = text[1:]
    elif text.startswith("00"):
        text = text[2:]
    elif text.startswith("0"):
        raise ValueError("national")
    digits = "".join(c for c in text if c.isdigit())
    if "".join(c for c in text if c not in " .-()/") != digits or not 8 <= len(digits) <= 15:
        raise ValueError("invalid")
    return digits


def _phone_errors(user_input: dict[str, Any]) -> dict[str, str]:
    try:
        normalize_phone(user_input.get(CONF_USTADH_PHONE))
    except ValueError:
        return {CONF_USTADH_PHONE: "invalid_phone"}
    return {}


def _hifz_data(user_input: dict[str, Any]) -> dict[str, Any]:
    return {
        CONF_SEGMENT: user_input[CONF_SEGMENT],
        CONF_VERSES_PER_PASSAGE: int(
            user_input.get(CONF_VERSES_PER_PASSAGE) or DEFAULT_VERSES_PER_PASSAGE
        ),
        CONF_DIRECTION: user_input[CONF_DIRECTION],
        CONF_NEW_PER_DAY: int(user_input[CONF_NEW_PER_DAY]),
        CONF_MAX_INTERVAL: int(user_input[CONF_MAX_INTERVAL]),
        CONF_TAJWEED_THEME: user_input[CONF_TAJWEED_THEME],
        CONF_RECITER: user_input[CONF_RECITER],
        CONF_REPEAT: int(user_input[CONF_REPEAT]),
        CONF_PLAY_MODE: user_input[CONF_PLAY_MODE],
    } | (
        {CONF_MEDIA_PLAYER: user_input[CONF_MEDIA_PLAYER]}
        if user_input.get(CONF_MEDIA_PLAYER)
        else {}
    ) | _recording_data(user_input)


def _collection_options(language: str) -> list[SelectOptionDict]:
    """Return the hadith collections, « Ibn Rajab's eight additions (8) »."""
    options = []
    for collection in COLLECTIONS:
        try:
            index = CollectionIndex.load_collection(collection)
        except FileNotFoundError:
            continue
        options.append(
            SelectOptionDict(
                value=collection,
                label=f"{index.name(language)} ({len(index.numbers)})",
            )
        )
    return options


def _hadith_schema(defaults: dict[str, Any]) -> dict:
    return {
        vol.Required(
            CONF_LANGUAGE, default=defaults.get(CONF_LANGUAGE, DEFAULT_LANGUAGE)
        ): SelectSelector(
            SelectSelectorConfig(
                options=list(HADITH_LANGUAGES),
                translation_key=CONF_LANGUAGE,
                mode=SelectSelectorMode.LIST,
            )
        ),
        vol.Required(
            CONF_DAYS_PER_HADITH,
            default=defaults.get(CONF_DAYS_PER_HADITH, DEFAULT_DAYS_PER_HADITH),
        ): NumberSelector(
            NumberSelectorConfig(min=0, max=60, mode=NumberSelectorMode.BOX)
        ),
        vol.Required(
            CONF_MAX_INTERVAL,
            default=defaults.get(CONF_MAX_INTERVAL, DEFAULT_HADITH_MAX_INTERVAL),
        ): NumberSelector(
            NumberSelectorConfig(min=7, max=365, mode=NumberSelectorMode.BOX)
        ),
        **_recording_fields(defaults),
    }


def _hadith_data(user_input: dict[str, Any]) -> dict[str, Any]:
    return {
        CONF_LANGUAGE: user_input[CONF_LANGUAGE],
        CONF_DAYS_PER_HADITH: int(user_input[CONF_DAYS_PER_HADITH]),
        CONF_MAX_INTERVAL: int(user_input[CONF_MAX_INTERVAL]),
    } | _recording_data(user_input)


def _hadith_collection(data: dict[str, Any]) -> str:
    """Return the collection of a hadith subentry (An-Nawawi's for older ones)."""
    return data.get(CONF_COLLECTION, DEFAULT_COLLECTION)


def _anbiya_schema(defaults: Mapping[str, Any]) -> dict:
    return {
        vol.Required(
            CONF_LANGUAGE, default=defaults.get(CONF_LANGUAGE, DEFAULT_LANGUAGE)
        ): SelectSelector(
            SelectSelectorConfig(
                options=list(FIQH_LANGUAGES),
                translation_key=CONF_LANGUAGE,
                mode=SelectSelectorMode.LIST,
            )
        ),
        vol.Required(
            CONF_DAYS_PER_EPISODE,
            default=defaults.get(CONF_DAYS_PER_EPISODE, DEFAULT_DAYS_PER_EPISODE),
        ): NumberSelector(
            NumberSelectorConfig(min=1, max=30, mode=NumberSelectorMode.BOX)
        ),
    }


def _anbiya_data(user_input: Mapping[str, Any]) -> dict[str, Any]:
    return {
        CONF_LANGUAGE: user_input[CONF_LANGUAGE],
        CONF_DAYS_PER_EPISODE: int(user_input[CONF_DAYS_PER_EPISODE]),
    }


def _fiqh_schema(defaults: dict[str, Any], books: list[SelectOptionDict]) -> dict:
    book = defaults.get(CONF_BOOK, DEFAULT_BOOK)
    if book not in [b["value"] for b in books] and books:
        book = books[0]["value"]
    return {
        vol.Required(CONF_BOOK, default=book): SelectSelector(
            SelectSelectorConfig(options=books, mode=SelectSelectorMode.LIST)
        ),
        vol.Required(
            CONF_LANGUAGE, default=defaults.get(CONF_LANGUAGE, DEFAULT_LANGUAGE)
        ): SelectSelector(
            SelectSelectorConfig(
                options=list(FIQH_LANGUAGES),
                translation_key=CONF_LANGUAGE,
                mode=SelectSelectorMode.LIST,
            )
        ),
        vol.Required(
            CONF_DAYS_PER_UNIT,
            default=defaults.get(CONF_DAYS_PER_UNIT, DEFAULT_DAYS_PER_UNIT),
        ): NumberSelector(
            NumberSelectorConfig(min=0, max=60, mode=NumberSelectorMode.BOX)
        ),
        vol.Required(
            CONF_MAX_INTERVAL,
            default=defaults.get(CONF_MAX_INTERVAL, DEFAULT_FIQH_MAX_INTERVAL),
        ): NumberSelector(
            NumberSelectorConfig(min=7, max=365, mode=NumberSelectorMode.BOX)
        ),
        vol.Optional(
            CONF_EXCLUDE_TAGS, default=list(defaults.get(CONF_EXCLUDE_TAGS, []))
        ): SelectSelector(
            SelectSelectorConfig(
                options=list(FIQH_TAGS),
                translation_key="fiqh_tag",
                multiple=True,
                mode=SelectSelectorMode.LIST,
            )
        ),
        **_recording_fields(defaults),
    }


def _fiqh_data(user_input: dict[str, Any]) -> dict[str, Any]:
    return {
        CONF_BOOK: user_input[CONF_BOOK],
        CONF_LANGUAGE: user_input[CONF_LANGUAGE],
        CONF_DAYS_PER_UNIT: int(user_input[CONF_DAYS_PER_UNIT]),
        CONF_MAX_INTERVAL: int(user_input[CONF_MAX_INTERVAL]),
        CONF_EXCLUDE_TAGS: list(user_input.get(CONF_EXCLUDE_TAGS, [])),
    } | _recording_data(user_input)


def _kitab_options(book: FiqhBook, language: str) -> list[SelectOptionDict]:
    """Return the kitabs of a book, « 1. Purification (كتاب الطهارة) »."""
    options = []
    for index, kitab in enumerate(book.kitabs, start=1):
        label = localized(kitab.title, language) or kitab.id
        if language != "ar" and kitab.title.get("ar"):
            label = f"{label} ({kitab.title['ar']})"
        options.append(SelectOptionDict(value=kitab.id, label=f"{index}. {label}"))
    return options


def _selected_kitabs(book: FiqhBook, selected: list[str]) -> list[str]:
    """Return the kitabs to store: none means the whole book."""
    selected = [k.id for k in book.kitabs if k.id in selected]
    return [] if len(selected) == len(book.kitabs) else selected


def _ui_language(hass) -> str:
    """Return the language of the labels built here (one of the 4 translated)."""
    language = (hass.config.language or "en").split("-")[0]
    return language if language in HADITH_LANGUAGES else "en"


def _hadith_options(
    language: str,
    exclude: set[int] | frozenset[int] = frozenset(),
    collection: str = DEFAULT_COLLECTION,
) -> list[SelectOptionDict]:
    """Return a collection's hadiths, « 1. Actions are judged by intentions »."""
    index = CollectionIndex.load_collection(collection)
    return [
        SelectOptionDict(
            value=str(n),
            label=f"{n}. {title}" if (title := index.short_title(n, language)) else str(n),
        )
        for n in index.numbers
        if n not in exclude
    ]


def _known_field(key: str, options: list[SelectOptionDict]) -> dict:
    """Return the optional « already known » multiple choice."""
    return {
        vol.Optional(key, default=[]): SelectSelector(
            SelectSelectorConfig(
                options=options, multiple=True, mode=SelectSelectorMode.DROPDOWN
            )
        )
    }


class LearnerSubentryFlow(ConfigSubentryFlow):
    """Add or change a module (khatm...) for a Home Assistant user."""

    _fiqh: dict[str, Any]
    _hadith: dict[str, Any]

    async def _all_user_options(self) -> list[SelectOptionDict]:
        """Return every user that can follow a module."""
        return await _user_choices(self.hass)

    async def _user_options(self, module: str) -> list[SelectOptionDict]:
        """Return the users that do not follow this module yet."""
        taken = {
            sub.data[CONF_USER_ID]
            for sub in self._get_entry().subentries.values()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == module
        }
        users = await self.hass.auth.async_get_users()
        return [
            SelectOptionDict(value=user.id, label=user.name or user.id)
            for user in users
            if not user.system_generated and user.is_active and user.id not in taken
        ]

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Ask which module to add."""
        return self.async_show_menu(step_id="user", menu_options=MODULES)

    async def async_step_khatm(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add a khatm (complete reading plan) for a user."""
        options = await self._user_options(MODULE_KHATM)
        if not options:
            return self.async_abort(reason="no_user_available")

        errors: dict[str, str] = {}
        if user_input is not None:
            data, errors = _validate_plan(user_input)
            errors |= _phone_errors(user_input)
            if not errors:
                data |= _recording_data(user_input)
                data |= _reminder_data(self.hass, user_input)
                user_id = user_input[CONF_USER_ID]
                label = next(o["label"] for o in options if o["value"] == user_id)
                # unique_id stays the user id for the khatm, as before modules
                return self.async_create_entry(
                    title=subentry_title(MODULE_KHATM, label),
                    data={CONF_MODULE: MODULE_KHATM, CONF_USER_ID: user_id, **data},
                    unique_id=user_id
                )

        schema = vol.Schema(
            {
                vol.Required(CONF_USER_ID): SelectSelector(
                    SelectSelectorConfig(options=options)
                ),
                **_plan_schema(user_input or {}),
                **_recording_fields(user_input or {}),
                **_reminder_fields(self.hass, user_input or {}),
            }
        )
        return self.async_show_form(step_id="khatm", data_schema=schema, errors=errors)

    def _runtime(self):
        """Return the runtime data of the entry, None when not loaded."""
        return getattr(self._get_entry(), "runtime_data", None)

    def _learner_items(self, user_id: str) -> set[str]:
        """Return the keys already in a user's reviews (empty when not loaded)."""
        runtime = self._runtime()
        if runtime is None or not runtime.store.has_learner(user_id):
            return set()
        return set(runtime.store.learner(user_id).review_items)

    async def _surah_options(
        self, exclude: set[int] | frozenset[int] = frozenset()
    ) -> list[SelectOptionDict]:
        """Return the surahs, for the « already memorized » field."""
        entry = self._get_entry()
        runtime = getattr(entry, "runtime_data", None)
        source = runtime.source if runtime else BundledMadaniSource()
        chapters = await source.async_get_chapters()
        return [
            SelectOptionDict(
                value=str(c.number), label=f"{c.number}. {c.name} ({c.name_ar})"
            )
            for c in chapters
            if c.number not in exclude
        ]

    async def async_step_hifz(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add a hifz (memorization) plan for a user."""
        options = await self._user_options(MODULE_HIFZ)
        if not options:
            return self.async_abort(reason="no_user_available_hifz")

        errors = _phone_errors(user_input) if user_input is not None else {}
        if user_input is not None and not errors:
            user_id = user_input[CONF_USER_ID]
            label = next(o["label"] for o in options if o["value"] == user_id)
            return self.async_create_entry(
                title=subentry_title(MODULE_HIFZ, label),
                data={
                    CONF_MODULE: MODULE_HIFZ,
                    CONF_USER_ID: user_id,
                    **_hifz_data(user_input),
                    **_reminder_data(self.hass, user_input),
                    CONF_KNOWN_SURAHS: [
                        int(s) for s in user_input.get(CONF_KNOWN_SURAHS, [])
                    ],
                },
                unique_id=f"{MODULE_HIFZ}:{user_id}",
            )

        schema = vol.Schema(
            {
                vol.Required(CONF_USER_ID): SelectSelector(
                    SelectSelectorConfig(options=options)
                ),
                **_hifz_schema({}),
                **_reminder_fields(self.hass, user_input or {}),
                **_known_field(CONF_KNOWN_SURAHS, await self._surah_options()),
            }
        )
        if user_input is not None:
            schema = self.add_suggested_values_to_schema(schema, user_input)
        return self.async_show_form(step_id="hifz", data_schema=schema, errors=errors)

    async def async_step_hadith(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add a hadith collection for a user: the collection, language and pace.

        A user can follow several collections, each with its own device.
        """
        language = _ui_language(self.hass)
        collections = await self.hass.async_add_executor_job(
            _collection_options, language
        )
        taken = self._hadith_taken()
        options = await self._all_user_options()
        options = [
            o
            for o in options
            if any((o["value"], c["value"]) not in taken for c in collections)
        ]
        if not options:
            return self.async_abort(reason="no_user_available_hadith")

        errors: dict[str, str] = {}
        if user_input is not None:
            user_id = user_input[CONF_USER_ID]
            collection = user_input[CONF_COLLECTION]
            errors = _phone_errors(user_input)
            if (user_id, collection) in taken:
                errors[CONF_COLLECTION] = "collection_taken"
            elif not errors:
                label = next(o["label"] for o in options if o["value"] == user_id)
                self._hadith = {
                    "title": hadith_title(label, collection),
                    CONF_USER_ID: user_id,
                    CONF_COLLECTION: collection,
                    **_hadith_data(user_input),
                    **_reminder_data(self.hass, user_input),
                }
                return await self.async_step_hadith_known()

        schema = vol.Schema(
            {
                vol.Required(CONF_USER_ID): SelectSelector(
                    SelectSelectorConfig(options=options)
                ),
                vol.Required(
                    CONF_COLLECTION, default=DEFAULT_COLLECTION
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=collections, mode=SelectSelectorMode.LIST
                    )
                ),
                **_hadith_schema({}),
                **_reminder_fields(self.hass, user_input or {}),
            }
        )
        return self.async_show_form(
            step_id="hadith",
            data_schema=self.add_suggested_values_to_schema(schema, user_input or {}),
            errors=errors,
        )

    async def async_step_hadith_known(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the hadiths of the collection the user already knows."""
        data = dict(self._hadith)
        collection = data[CONF_COLLECTION]
        if user_input is not None:
            title = data.pop("title")
            user_id = data[CONF_USER_ID]
            return self.async_create_entry(
                title=title,
                data={
                    CONF_MODULE: MODULE_HADITH,
                    **data,
                    CONF_KNOWN_HADITHS: [
                        int(n) for n in user_input.get(CONF_KNOWN_HADITHS, [])
                    ],
                },
                # An-Nawawi's keeps the unique id it had before collections
                unique_id=f"{MODULE_HADITH}:{user_id}"
                if collection == DEFAULT_COLLECTION
                else f"{MODULE_HADITH}:{collection}:{user_id}",
            )
        options = await self.hass.async_add_executor_job(
            _hadith_options, _ui_language(self.hass), frozenset(), collection
        )
        return self.async_show_form(
            step_id="hadith_known",
            data_schema=vol.Schema(_known_field(CONF_KNOWN_HADITHS, options)),
            description_placeholders={
                "collection": next(
                    (
                        o["label"]
                        for o in await self.hass.async_add_executor_job(
                            _collection_options, _ui_language(self.hass)
                        )
                        if o["value"] == collection
                    ),
                    collection,
                )
            },
        )

    def _hadith_taken(self) -> set[tuple[str, str]]:
        """Return the (user, collection) pairs that already have a subentry."""
        return {
            (sub.data[CONF_USER_ID], _hadith_collection(sub.data))
            for sub in self._get_entry().subentries.values()
            if sub.subentry_type == SUBENTRY_LEARNER
            and subentry_module(sub.data) == MODULE_HADITH
        }

    async def _book_options(self) -> list[SelectOptionDict]:
        """Return the fiqh books that can be read, bundled then the institute's."""
        library = await async_get_fiqh_library(self.hass)
        books = await library.async_load_all()
        language = self.hass.config.language or "en"
        return [
            SelectOptionDict(
                value=book.id,
                label=book.title_in(language)
                + (
                    f" ({book.title['ar']})"
                    if language != "ar" and book.title.get("ar")
                    else ""
                ),
            )
            for book in books.values()
        ]

    async def _book(self, book_id: str) -> FiqhBook | None:
        return await (await async_get_fiqh_library(self.hass)).async_get(book_id)

    async def async_step_fiqh(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add a fiqh book for a user: the book, language and pace."""
        options = await self._user_options(MODULE_FIQH)
        if not options:
            return self.async_abort(reason="no_user_available_fiqh")
        books = await self._book_options()
        if not books:
            return self.async_abort(reason="no_fiqh_book")

        errors = _phone_errors(user_input) if user_input is not None else {}
        if user_input is not None and not errors:
            user_id = user_input[CONF_USER_ID]
            self._fiqh = {
                CONF_USER_ID: user_id,
                "label": next(o["label"] for o in options if o["value"] == user_id),
                **_fiqh_data(user_input),
                **_reminder_data(self.hass, user_input),
            }
            return await self.async_step_fiqh_kitabs()

        schema = vol.Schema(
            {
                vol.Required(CONF_USER_ID): SelectSelector(
                    SelectSelectorConfig(options=options)
                ),
                **_fiqh_schema({}, books),
                **_reminder_fields(self.hass, user_input or {}),
            }
        )
        if user_input is not None:
            schema = self.add_suggested_values_to_schema(schema, user_input)
        return self.async_show_form(step_id="fiqh", data_schema=schema, errors=errors)

    async def async_step_fiqh_kitabs(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the kitabs to study, and those already studied."""
        book = await self._book(self._fiqh[CONF_BOOK])
        if book is None:
            return self.async_abort(reason="no_fiqh_book")
        errors: dict[str, str] = {}
        if user_input is not None and not user_input.get(CONF_KITABS):
            errors[CONF_KITABS] = "kitabs_required"
        elif user_input is not None:
            data = {k: v for k, v in self._fiqh.items() if k != "label"}
            user_id = data.pop(CONF_USER_ID)
            return self.async_create_entry(
                title=subentry_title(MODULE_FIQH, self._fiqh["label"]),
                data={
                    CONF_MODULE: MODULE_FIQH,
                    CONF_USER_ID: user_id,
                    **data,
                    CONF_KITABS: _selected_kitabs(
                        book, user_input.get(CONF_KITABS) or []
                    ),
                    CONF_KNOWN_KITABS: list(user_input.get(CONF_KNOWN_KITABS, [])),
                },
                unique_id=f"{MODULE_FIQH}:{user_id}",
            )
        kitabs = _kitab_options(book, self._fiqh[CONF_LANGUAGE])
        schema = vol.Schema(
            {
                vol.Required(
                    CONF_KITABS, default=[k["value"] for k in kitabs]
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=kitabs, multiple=True, mode=SelectSelectorMode.LIST
                    )
                ),
                vol.Optional(CONF_KNOWN_KITABS, default=[]): SelectSelector(
                    SelectSelectorConfig(
                        options=kitabs, multiple=True, mode=SelectSelectorMode.LIST
                    )
                ),
            }
        )
        return self.async_show_form(
            step_id="fiqh_kitabs",
            data_schema=schema,
            errors=errors,
            description_placeholders={"book": book.title_in(self._fiqh[CONF_LANGUAGE])},
        )

    async def async_step_reconfigure_fiqh(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change a fiqh plan. Studied units are kept, book by book."""
        subentry = self._get_reconfigure_subentry()
        books = await self._book_options()
        errors = _phone_errors(user_input) if user_input is not None else {}
        if user_input is not None and not errors:
            self._fiqh = _fiqh_data(user_input) | _reminder_data(
                self.hass, user_input, subentry.data
            )
            return await self.async_step_reconfigure_fiqh_kitabs()
        return self.async_show_form(
            step_id="reconfigure_fiqh",
            data_schema=vol.Schema(
                {
                    **_fiqh_schema(dict(subentry.data) | (user_input or {}), books),
                    **_reminder_fields(
                        self.hass, dict(subentry.data) | (user_input or {})
                    ),
                }
            ),
            errors=errors,
        )

    async def async_step_reconfigure_fiqh_kitabs(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change the kitabs studied."""
        subentry = self._get_reconfigure_subentry()
        book = await self._book(self._fiqh[CONF_BOOK])
        if book is None:
            return self.async_abort(reason="no_fiqh_book")
        errors: dict[str, str] = {}
        if user_input is not None and not user_input.get(CONF_KITABS):
            errors[CONF_KITABS] = "kitabs_required"
        elif user_input is not None:
            known = list(user_input.get(CONF_KNOWN_KITABS, []))
            return self.async_update_and_abort(
                self._get_entry(),
                subentry,
                data={
                    CONF_MODULE: MODULE_FIQH,
                    CONF_USER_ID: subentry.data[CONF_USER_ID],
                    **self._fiqh,
                    CONF_KITABS: _selected_kitabs(
                        book, user_input.get(CONF_KITABS) or []
                    ),
                    **({CONF_KNOWN_KITABS: known} if known else {}),
                },
            )
        kitabs = _kitab_options(book, self._fiqh[CONF_LANGUAGE])
        # Kitabs whose units are all in the reviews already are not offered
        items = self._learner_items(subentry.data[CONF_USER_ID])
        unknown = [
            k
            for k in kitabs
            if any(unit_key(u) not in items for u in expand(book, [k["value"]]))
        ]
        current = [
            k
            for k in subentry.data.get(CONF_KITABS) or []
            if subentry.data.get(CONF_BOOK) == book.id
        ]
        schema = vol.Schema(
            {
                vol.Required(
                    CONF_KITABS, default=current or [k["value"] for k in kitabs]
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=kitabs, multiple=True, mode=SelectSelectorMode.LIST
                    )
                ),
                vol.Optional(CONF_KNOWN_KITABS, default=[]): SelectSelector(
                    SelectSelectorConfig(
                        options=unknown, multiple=True, mode=SelectSelectorMode.LIST
                    )
                ),
            }
        )
        return self.async_show_form(
            step_id="reconfigure_fiqh_kitabs",
            data_schema=schema,
            errors=errors,
            description_placeholders={"book": book.title_in(self._fiqh[CONF_LANGUAGE])},
        )

    async def async_step_anbiya(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add the stories of the prophets for a user: language and pace."""
        return await self._add_stories(MODULE_ANBIYA, user_input)

    async def async_step_sira(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add the life of the Prophet for a user: language and pace."""
        return await self._add_stories(MODULE_SIRA, user_input)

    async def _add_stories(
        self, module: str, user_input: dict[str, Any] | None
    ) -> SubentryFlowResult:
        options = await self._user_options(module)
        if not options:
            return self.async_abort(reason=f"no_user_available_{module}")
        if user_input is not None:
            user_id = user_input[CONF_USER_ID]
            label = next(o["label"] for o in options if o["value"] == user_id)
            return self.async_create_entry(
                title=subentry_title(module, label),
                data={
                    CONF_MODULE: module,
                    CONF_USER_ID: user_id,
                    **_anbiya_data(user_input),
                    **_reminder_data(self.hass, user_input),
                },
                unique_id=f"{module}:{user_id}",
            )
        return self.async_show_form(
            step_id=module,
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_USER_ID): SelectSelector(
                        SelectSelectorConfig(options=options)
                    ),
                    **_anbiya_schema({}),
                    **_reminder_fields(self.hass, {}),
                }
            ),
        )

    async def async_step_reconfigure_anbiya(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change the language or the pace. Episodes read are kept."""
        return await self._reconfigure_stories(user_input)

    async def async_step_reconfigure_sira(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change the language or the pace. Episodes read are kept."""
        return await self._reconfigure_stories(user_input)

    async def _reconfigure_stories(
        self, user_input: dict[str, Any] | None
    ) -> SubentryFlowResult:
        subentry = self._get_reconfigure_subentry()
        module = subentry_module(subentry.data)
        if user_input is not None:
            return self.async_update_and_abort(
                self._get_entry(),
                subentry,
                data={
                    CONF_MODULE: module,
                    CONF_USER_ID: subentry.data[CONF_USER_ID],
                    **_anbiya_data(user_input),
                    **_reminder_data(self.hass, user_input, subentry.data),
                },
            )
        return self.async_show_form(
            step_id=f"reconfigure_{module}",
            data_schema=vol.Schema(
                {
                    **_anbiya_schema(subentry.data),
                    **_reminder_fields(self.hass, dict(subentry.data)),
                }
            ),
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change a learner's settings."""
        subentry = self._get_reconfigure_subentry()
        if subentry_module(subentry.data) == MODULE_FIQH:
            return await self.async_step_reconfigure_fiqh(user_input)
        if subentry_module(subentry.data) in STORY_MODULES:
            return await self._reconfigure_stories(user_input)
        if subentry_module(subentry.data) == MODULE_HIFZ:
            return await self.async_step_reconfigure_hifz(user_input)
        if subentry_module(subentry.data) == MODULE_HADITH:
            return await self.async_step_reconfigure_hadith(user_input)
        errors: dict[str, str] = {}
        if user_input is not None:
            data, errors = _validate_plan(user_input)
            errors |= _phone_errors(user_input)
            if not errors:
                data |= _recording_data(user_input)
                data |= _reminder_data(self.hass, user_input, subentry.data)
                return self.async_update_and_abort(
                    self._get_entry(),
                    subentry,
                    data={
                        CONF_MODULE: subentry_module(subentry.data),
                        CONF_USER_ID: subentry.data[CONF_USER_ID],
                        **data,
                    },
                )
        defaults = user_input or dict(subentry.data)
        schema = vol.Schema(
            {
                **_plan_schema(defaults),
                **_recording_fields(defaults),
                **_reminder_fields(self.hass, defaults),
            }
        )
        return self.async_show_form(
            step_id="reconfigure", data_schema=schema, errors=errors
        )

    async def async_step_reconfigure_hifz(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change a hifz plan. Memorized passages are kept as they are.

        Surahs can be added as already known, as when the hifz was added: they
        are imported when the entry reloads. Fully memorized surahs are not
        offered again; nothing is ever removed from here.
        """
        subentry = self._get_reconfigure_subentry()
        errors = _phone_errors(user_input) if user_input is not None else {}
        if user_input is not None and not errors:
            known = [int(s) for s in user_input.get(CONF_KNOWN_SURAHS, [])]
            return self.async_update_and_abort(
                self._get_entry(),
                subentry,
                data={
                    CONF_MODULE: MODULE_HIFZ,
                    CONF_USER_ID: subentry.data[CONF_USER_ID],
                    **_hifz_data(user_input),
                    **_reminder_data(self.hass, user_input, subentry.data),
                    **({CONF_KNOWN_SURAHS: known} if known else {}),
                },
            )
        runtime = self._runtime()
        learner = runtime.hifz.data.get(subentry.subentry_id) if runtime else None
        memorized = set(learner.status.memorized_surahs) if learner else set()
        return self.async_show_form(
            step_id="reconfigure_hifz",
            data_schema=vol.Schema(
                {
                    **_hifz_schema(dict(subentry.data) | (user_input or {})),
                    **_reminder_fields(
                        self.hass, dict(subentry.data) | (user_input or {})
                    ),
                    **_known_field(
                        CONF_KNOWN_SURAHS, await self._surah_options(memorized)
                    ),
                }
            ),
            errors=errors,
        )

    async def async_step_reconfigure_hadith(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Change a hadith plan. Learned hadiths are kept as they are.

        Hadiths can be added as already known, as when the module was added.
        Those already in the reviews are not offered again.
        """
        subentry = self._get_reconfigure_subentry()
        collection = _hadith_collection(subentry.data)
        errors = _phone_errors(user_input) if user_input is not None else {}
        if user_input is not None and not errors:
            known = [int(n) for n in user_input.get(CONF_KNOWN_HADITHS, [])]
            return self.async_update_and_abort(
                self._get_entry(),
                subentry,
                data={
                    CONF_MODULE: MODULE_HADITH,
                    CONF_USER_ID: subentry.data[CONF_USER_ID],
                    CONF_COLLECTION: collection,
                    **_hadith_data(user_input),
                    **_reminder_data(self.hass, user_input, subentry.data),
                    **({CONF_KNOWN_HADITHS: known} if known else {}),
                },
            )
        items = self._learner_items(subentry.data[CONF_USER_ID])
        options = await self.hass.async_add_executor_job(
            _hadith_options, _ui_language(self.hass), frozenset(), collection
        )
        known = {
            int(o["value"])
            for o in options
            if hadith_key(int(o["value"]), collection) in items
        }
        return self.async_show_form(
            step_id="reconfigure_hadith",
            data_schema=vol.Schema(
                {
                    **_hadith_schema(dict(subentry.data) | (user_input or {})),
                    **_reminder_fields(
                        self.hass, dict(subentry.data) | (user_input or {})
                    ),
                    **_known_field(
                        CONF_KNOWN_HADITHS,
                        [o for o in options if int(o["value"]) not in known],
                    ),
                }
            ),
            errors=errors,
        )
