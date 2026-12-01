"""Halaqa services. They act on the calling user's progress by default."""

from __future__ import annotations

from typing import TYPE_CHECKING

import voluptuous as vol
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr

from .audio import MODES, RECITERS, async_stop
from .const import (
    ATTR_DEVICE_ID,
    CONF_MEDIA_PLAYER,
    CONF_PLAY_MODE,
    CONF_RECITER,
    CONF_REPEAT,
    ATTR_GRADE,
    ATTR_HADITHS,
    ATTR_ITEM,
    ATTR_SURAHS,
    ATTR_PAGES,
    ATTR_TO_PAGE,
    DOMAIN,
    SERVICE_MARK_MEMORIZED,
    SERVICE_MARK_READ,
    SERVICE_PLAY,
    SERVICE_STOP,
    SERVICE_REMOVE_REVIEW,
    SERVICE_REVIEW,
    SERVICE_START_KHATM,
)
from .hadith import HADITH_COUNT
from .hadith import PREFIX as HADITH_PREFIX
from .review import GRADES

if TYPE_CHECKING:
    from .coordinator import HalaqaCoordinator
    from .hadith_coordinator import HadithCoordinator
    from .hifz_coordinator import HifzCoordinator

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
                [vol.All(vol.Coerce(int), vol.Range(min=1, max=HADITH_COUNT))],
            ),
        }
    ),
    cv.has_at_least_one_key(ATTR_SURAHS, ATTR_HADITHS),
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
REMOVE_REVIEW_SCHEMA = vol.Schema(
    {**LEARNER_SCHEMA, vol.Required(ATTR_ITEM): cv.string}
)


def _loaded_entry(hass: HomeAssistant):
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry
    raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")


def _resolve_hifz(hass: HomeAssistant, call: ServiceCall) -> tuple[HifzCoordinator, str]:
    """Return the hifz coordinator and the hifz subentry targeted by a call.

    The device given in ``device_id`` (a « Hifz » device); without it, the
    hifz learner of the Home Assistant user who called the service.
    """
    coordinator: HifzCoordinator = _loaded_entry(hass).runtime_data.hifz
    subs = coordinator.module_subentries()
    if device_id := call.data.get(ATTR_DEVICE_ID):
        device = dr.async_get(hass).async_get(device_id)
        if device:
            for domain, identifier in device.identifiers:
                if domain == DOMAIN and identifier in subs:
                    return coordinator, identifier
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="unknown_hifz_learner"
        )
    user_id = call.context.user_id
    if user_id and (sub := coordinator.subentry_for_user(user_id)):
        return coordinator, sub.subentry_id
    raise ServiceValidationError(
        translation_domain=DOMAIN, translation_key="no_hifz_for_user"
    )


def _resolve_hadith(
    hass: HomeAssistant, call: ServiceCall
) -> tuple[HadithCoordinator, str]:
    """Return the hadith coordinator and the hadith subentry targeted by a call.

    The device given in ``device_id`` (a « Hadith » device); without it, the
    hadith learner of the Home Assistant user who called the service.
    """
    coordinator: HadithCoordinator = _loaded_entry(hass).runtime_data.hadith
    subs = coordinator.module_subentries()
    if device_id := call.data.get(ATTR_DEVICE_ID):
        device = dr.async_get(hass).async_get(device_id)
        if device:
            for domain, identifier in device.identifiers:
                if domain == DOMAIN and identifier in subs:
                    return coordinator, identifier
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="unknown_hadith_learner"
        )
    user_id = call.context.user_id
    if user_id and (sub := coordinator.subentry_for_user(user_id)):
        return coordinator, sub.subentry_id
    raise ServiceValidationError(
        translation_domain=DOMAIN, translation_key="no_hadith_for_user"
    )


def _is_hadith_call(hass: HomeAssistant, call: ServiceCall) -> bool:
    """Return True if a review call is about a hadith rather than the Quran.

    A hadith item (``hadith:...``) or a « Hadith » device says so; without
    either, the Quran (hifz) comes first, then the hadiths for someone who
    only follows them.
    """
    if str(call.data.get(ATTR_ITEM, "")).startswith(HADITH_PREFIX):
        return True
    hadith = _loaded_entry(hass).runtime_data.hadith
    if device_id := call.data.get(ATTR_DEVICE_ID):
        device = dr.async_get(hass).async_get(device_id)
        subs = hadith.module_subentries()
        return bool(
            device
            and any(d == DOMAIN and i in subs for d, i in device.identifiers)
        )
    if call.data.get(ATTR_ITEM):
        return False
    user_id = call.context.user_id
    hifz = _loaded_entry(hass).runtime_data.hifz
    return bool(
        user_id
        and hifz.subentry_for_user(user_id) is None
        and hadith.subentry_for_user(user_id) is not None
    )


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
        coordinator: HifzCoordinator | HadithCoordinator
        if _is_hadith_call(hass, call):
            coordinator, subentry_id = _resolve_hadith(hass, call)
        else:
            coordinator, subentry_id = _resolve_hifz(hass, call)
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
            hadith, subentry_id = _resolve_hadith(hass, call)
            await hadith.async_mark_known(subentry_id, hadiths)

    async def _remove_review(call: ServiceCall) -> None:
        coordinator: HifzCoordinator | HadithCoordinator
        if _is_hadith_call(hass, call):
            coordinator, subentry_id = _resolve_hadith(hass, call)
        else:
            coordinator, subentry_id = _resolve_hifz(hass, call)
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
