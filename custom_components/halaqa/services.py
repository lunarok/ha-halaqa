"""Halaqa services. They act on the calling user's progress by default."""

from __future__ import annotations

from typing import TYPE_CHECKING

import voluptuous as vol
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr

from .const import (
    ATTR_DEVICE_ID,
    ATTR_PAGES,
    ATTR_TO_PAGE,
    DOMAIN,
    SERVICE_MARK_READ,
    SERVICE_START_KHATM,
)

if TYPE_CHECKING:
    from .coordinator import HalaqaCoordinator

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

    hass.services.async_register(
        DOMAIN, SERVICE_MARK_READ, _mark_read, schema=MARK_READ_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, SERVICE_START_KHATM, _start_khatm, schema=START_KHATM_SCHEMA
    )
