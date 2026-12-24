"""Halaqa services. They act on the calling user's progress by default."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

import voluptuous as vol
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError, Unauthorized
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr

from .audio import MODES, RECITERS, async_stop
from .const import (
    ATTR_BY,
    ATTR_ITEMS,
    ATTR_LANGUAGES,
    ATTR_NOTE,
    ATTR_STATUS,
    SERVICE_VALIDATE,
    SERVICE_VALIDATION_REPORT,
    ATTR_DEVICE_ID,
    CONF_MEDIA_PLAYER,
    CONF_PLAY_MODE,
    CONF_RECITER,
    CONF_REPEAT,
    ATTR_GRADE,
    ATTR_FIQH_UNITS,
    ATTR_HADITHS,
    ATTR_ITEM,
    ATTR_SURAHS,
    ATTR_PAGES,
    ATTR_TO_PAGE,
    DOMAIN,
    MODULE_FIQH,
    MODULE_HADITH,
    MODULE_HIFZ,
    SERVICE_MARK_MEMORIZED,
    SERVICE_MARK_READ,
    SERVICE_PLAY,
    SERVICE_STOP,
    SERVICE_REMOVE_REVIEW,
    SERVICE_REVIEW,
    SERVICE_START_KHATM,
)
from .fiqh import PREFIX as FIQH_PREFIX
from .hadith import key_collection
from .hadith import PREFIX as HADITH_PREFIX
from .review import GRADES
from .validation import DATA_VALIDATION, LANGUAGES, SETTABLE

if TYPE_CHECKING:
    from .coordinator import HalaqaCoordinator
    from .hifz_coordinator import HifzCoordinator

# Modules with reviews, in the order a call without item or device picks them
REVIEW_MODULES = (MODULE_HIFZ, MODULE_HADITH, MODULE_FIQH)

LEARNER_SCHEMA = {vol.Optional(ATTR_DEVICE_ID): cv.string}

MARK_READ_SCHEMA = vol.All(
    vol.Schema(
        {
            **LEARNER_SCHEMA,
            vol.Optional(ATTR_PAGES): vol.All(
                vol.Coerce(int), vol.Range(min=-604, max=604)
            ),
            vol.Optional(ATTR_TO_PAGE): vol.All(
                vol.Coerce(int), vol.Range(min=0, max=604)
            ),
        }
    ),
    cv.has_at_most_one_key(ATTR_PAGES, ATTR_TO_PAGE),
)
START_KHATM_SCHEMA = vol.Schema(LEARNER_SCHEMA)
REVIEW_SCHEMA = vol.Schema(
    {
        **LEARNER_SCHEMA,
        vol.Required(ATTR_GRADE): vol.In(GRADES),
        vol.Optional(ATTR_ITEM): cv.string,
    }
)
MARK_MEMORIZED_SCHEMA = vol.All(
    vol.Schema(
        {
            **LEARNER_SCHEMA,
            vol.Optional(ATTR_SURAHS): vol.All(
                cv.ensure_list, [vol.All(vol.Coerce(int), vol.Range(min=1, max=114))]
            ),
            vol.Optional(ATTR_HADITHS): vol.All(
                cv.ensure_list,
                [vol.All(vol.Coerce(int), vol.Range(min=1, max=2000))],
            ),
            # Unit ids (abu_shuja.siyam.01) or kitab ids (siyam) of the fiqh book
            vol.Optional(ATTR_FIQH_UNITS): vol.All(cv.ensure_list, [cv.string]),
        }
    ),
    cv.has_at_least_one_key(ATTR_SURAHS, ATTR_HADITHS, ATTR_FIQH_UNITS),
)
PLAY_SCHEMA = vol.Schema(
    {
        **LEARNER_SCHEMA,
        vol.Optional(ATTR_ITEM): cv.string,
        vol.Optional(CONF_MEDIA_PLAYER): cv.entity_domain("media_player"),
        vol.Optional(CONF_RECITER): vol.In(list(RECITERS)),
        vol.Optional(CONF_REPEAT): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
        vol.Optional(CONF_PLAY_MODE): vol.In(MODES),
    }
)
STOP_SCHEMA = vol.Schema(
    {vol.Optional(CONF_MEDIA_PLAYER): cv.entity_domain("media_player")}
)
VALIDATE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ITEMS): vol.All(
            cv.ensure_list, vol.Length(min=1), [cv.string]
        ),
        vol.Required(ATTR_LANGUAGES): vol.All(
            cv.ensure_list, vol.Length(min=1), [vol.In(LANGUAGES)]
        ),
        vol.Required(ATTR_STATUS): vol.In(SETTABLE),
        vol.Optional(ATTR_BY): cv.string,
        vol.Optional(ATTR_NOTE): cv.string,
    }
)
REMOVE_REVIEW_SCHEMA = vol.Schema(
    {**LEARNER_SCHEMA, vol.Required(ATTR_ITEM): cv.string}
)


def _loaded_entry(hass: HomeAssistant):
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry
    raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")


def _resolve_module(
    hass: HomeAssistant, call: ServiceCall, module: str
) -> tuple[Any, str]:
    """Return a module's coordinator and the subentry targeted by a call.

    The device given in ``device_id`` (a « Hifz », « Hadith » or « Fiqh »
    device); without it, the learner of that module for the Home Assistant
    user who called the service.
    """
    coordinator = getattr(_loaded_entry(hass).runtime_data, module)
    subs = coordinator.module_subentries()
    if device_id := call.data.get(ATTR_DEVICE_ID):
        device = dr.async_get(hass).async_get(device_id)
        if device:
            for domain, identifier in device.identifiers:
                if domain == DOMAIN and identifier in subs:
                    return coordinator, identifier
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key=f"unknown_{module}_learner"
        )
    user_id = call.context.user_id
    # A hadith item names its collection: the user's subentry of that one
    collection = (
        key_collection(str(call.data.get(ATTR_ITEM, "")))
        if module == MODULE_HADITH
        else None
    )
    if user_id and (
        sub := coordinator.subentry_for_user(user_id, collection)
        if collection
        else coordinator.subentry_for_user(user_id)
    ):
        return coordinator, sub.subentry_id
    raise ServiceValidationError(
        translation_domain=DOMAIN, translation_key=f"no_{module}_for_user"
    )


def _resolve_hifz(hass: HomeAssistant, call: ServiceCall) -> tuple[HifzCoordinator, str]:
    """Return the hifz coordinator and the hifz subentry targeted by a call."""
    return _resolve_module(hass, call, MODULE_HIFZ)


def _review_module(hass: HomeAssistant, call: ServiceCall) -> str:
    """Return the module a review call is about: hifz, hadith or fiqh.

    The item's prefix (``hadith:``, ``fiqh:``) or the device says so; without
    either, the Quran (hifz) comes first, then the hadiths, then the fiqh, for
    someone who only follows some of them.
    """
    item = str(call.data.get(ATTR_ITEM, ""))
    if item.startswith(HADITH_PREFIX):
        return MODULE_HADITH
    if item.startswith(FIQH_PREFIX):
        return MODULE_FIQH
    runtime = _loaded_entry(hass).runtime_data
    if device_id := call.data.get(ATTR_DEVICE_ID):
        device = dr.async_get(hass).async_get(device_id)
        for module in REVIEW_MODULES:
            subs = getattr(runtime, module).module_subentries()
            if device and any(d == DOMAIN and i in subs for d, i in device.identifiers):
                return module
        return MODULE_HIFZ
    if item:
        return MODULE_HIFZ
    user_id = call.context.user_id
    for module in REVIEW_MODULES:
        if user_id and getattr(runtime, module).subentry_for_user(user_id):
            return module
    return MODULE_HIFZ


def _resolve(hass: HomeAssistant, call: ServiceCall) -> tuple[HalaqaCoordinator, str]:
    """Return the coordinator and the learner subentry targeted by a call.

    The learner is the device given in ``device_id``; without it, the Home
    Assistant user who called the service.
    """
    entries = [
        entry
        for entry in hass.config_entries.async_entries(DOMAIN)
        if entry.state is ConfigEntryState.LOADED
    ]
    if not entries:
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="not_loaded"
        )
    coordinator: HalaqaCoordinator = entries[0].runtime_data.coordinator

    if device_id := call.data.get(ATTR_DEVICE_ID):
        device = dr.async_get(hass).async_get(device_id)
        if device:
            for domain, identifier in device.identifiers:
                if domain == DOMAIN and identifier in coordinator.learner_subentries():
                    return coordinator, identifier
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="unknown_learner"
        )

    user_id = call.context.user_id
    if user_id and (sub := coordinator.subentry_for_user(user_id)):
        return coordinator, sub.subentry_id
    raise ServiceValidationError(
        translation_domain=DOMAIN, translation_key="no_learner_for_user"
    )


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register the services."""

    async def _mark_read(call: ServiceCall) -> None:
        coordinator, subentry_id = _resolve(hass, call)
        await coordinator.async_mark_read(
            subentry_id,
            pages=call.data.get(ATTR_PAGES),
            to_page=call.data.get(ATTR_TO_PAGE),
        )

    async def _start_khatm(call: ServiceCall) -> None:
        coordinator, subentry_id = _resolve(hass, call)
        await coordinator.async_start_khatm(subentry_id)

    async def _review(call: ServiceCall) -> None:
        coordinator, subentry_id = _resolve_module(
            hass, call, _review_module(hass, call)
        )
        try:
            key = await coordinator.async_review(
                subentry_id, call.data[ATTR_GRADE], call.data.get(ATTR_ITEM)
            )
        except ValueError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="unknown_item",
                translation_placeholders={"item": str(call.data.get(ATTR_ITEM))},
            ) from err
        if key is None:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="nothing_to_review"
            )

    async def _mark_memorized(call: ServiceCall) -> None:
        if surahs := call.data.get(ATTR_SURAHS):
            hifz, subentry_id = _resolve_hifz(hass, call)
            await hifz.async_mark_memorized(subentry_id, surahs)
        if hadiths := call.data.get(ATTR_HADITHS):
            hadith, subentry_id = _resolve_module(hass, call, MODULE_HADITH)
            await hadith.async_mark_known(subentry_id, hadiths)
        if units := call.data.get(ATTR_FIQH_UNITS):
            fiqh, subentry_id = _resolve_module(hass, call, MODULE_FIQH)
            try:
                await fiqh.async_mark_known(subentry_id, units)
            except ValueError as err:
                raise ServiceValidationError(
                    translation_domain=DOMAIN, translation_key="fiqh_book_unavailable"
                ) from err

    async def _remove_review(call: ServiceCall) -> None:
        coordinator, subentry_id = _resolve_module(
            hass, call, _review_module(hass, call)
        )
        if not await coordinator.async_remove(subentry_id, call.data[ATTR_ITEM]):
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="unknown_item",
                translation_placeholders={"item": call.data[ATTR_ITEM]},
            )

    async def _play(call: ServiceCall) -> None:
        # A learner gives the defaults; with a passage and a player given,
        # anyone can play without being a hifz learner.
        try:
            coordinator, subentry_id = _resolve_hifz(hass, call)
        except ServiceValidationError:
            if not (call.data.get(ATTR_ITEM) and call.data.get(CONF_MEDIA_PLAYER)):
                raise
            coordinator = _loaded_entry(hass).runtime_data.hifz
            subentry_id = None
        try:
            await coordinator.async_play(
                subentry_id,
                call.data.get(ATTR_ITEM),
                call.data.get(CONF_MEDIA_PLAYER),
                call.data.get(CONF_RECITER),
                call.data.get(CONF_REPEAT),
                call.data.get(CONF_PLAY_MODE),
            )
        except ValueError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key=str(err),
                translation_placeholders={"item": str(call.data.get(ATTR_ITEM))},
            ) from err

    async def _stop(call: ServiceCall) -> None:
        player = call.data.get(CONF_MEDIA_PLAYER)
        async_stop(hass, player)
        if player:
            await hass.services.async_call(
                "media_player", "media_stop", {"entity_id": player}, blocking=True
            )

    async def _validate(call: ServiceCall) -> ServiceResponse:
        registry = hass.data[DATA_VALIDATION]
        name = None
        # Without a user, an automation: only administrators write those
        if call.context.user_id:
            user = await hass.auth.async_get_user(call.context.user_id)
            if not registry.can_validate(user):
                raise Unauthorized(context=call.context)
            name = user.name or user.id
        by = call.data.get(ATTR_BY, "").strip() or name
        if not by:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="validator_name_missing"
            )
        # Every item is read before anything is recorded
        keys: dict[str, list[str]] = {}
        for language in call.data[ATTR_LANGUAGES]:
            keys[language] = []
            for item in call.data[ATTR_ITEMS]:
                try:
                    found = await registry.async_expand(item, language)
                except ValueError as err:
                    raise ServiceValidationError(
                        translation_domain=DOMAIN,
                        translation_key="unknown_item",
                        translation_placeholders={"item": item},
                    ) from err
                keys[language] += found
        return {
            "recorded": {
                language: await registry.async_set(
                    dict.fromkeys(found),
                    language,
                    call.data[ATTR_STATUS],
                    by,
                    call.data.get(ATTR_NOTE),
                    name,
                )
                for language, found in keys.items()
            }
        }

    async def _validation_report(call: ServiceCall) -> ServiceResponse:
        registry = hass.data[DATA_VALIDATION]
        return {"summary": await registry.async_summary(), **registry.export()}

    hass.services.async_register(
        DOMAIN,
        SERVICE_VALIDATE,
        _validate,
        schema=VALIDATE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_VALIDATION_REPORT,
        _validation_report,
        schema=vol.Schema({}),
        supports_response=SupportsResponse.ONLY,
    )
    hass.services.async_register(DOMAIN, SERVICE_PLAY, _play, schema=PLAY_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_STOP, _stop, schema=STOP_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_REVIEW, _review, schema=REVIEW_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_MARK_MEMORIZED, _mark_memorized, schema=MARK_MEMORIZED_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_REMOVE_REVIEW, _remove_review, schema=REMOVE_REVIEW_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_MARK_READ, _mark_read, schema=MARK_READ_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_START_KHATM, _start_khatm, schema=START_KHATM_SCHEMA
    )
