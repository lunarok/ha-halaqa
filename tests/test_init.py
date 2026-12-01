"""Tests of setup, entities, services and per-user storage."""

from __future__ import annotations

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)

from custom_components.halaqa.const import DOMAIN


def _entity_id(
    hass: HomeAssistant, entry: MockConfigEntry, domain: str, key: str
) -> str:
    sub_id = next(iter(entry.subentries))
    entity_id = er.async_get(hass).async_get_entity_id(
        domain, DOMAIN, f"{sub_id}_{key}"
    )
    assert entity_id
    return entity_id


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_setup_and_mark_read(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_admin_user
) -> None:
    """Entities are created per learner and the button advances the khatm."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    assert learner_entry.state is ConfigEntryState.LOADED

    portion = _entity_id(hass, learner_entry, "sensor", "portion_today")
    progress = _entity_id(hass, learner_entry, "sensor", "progress")
    done = _entity_id(hass, learner_entry, "binary_sensor", "portion_done")
    button = _entity_id(hass, learner_entry, "button", "mark_read")

    state = hass.states.get(portion)
    assert state.state == "21"
    assert state.attributes["from_page"] == 1
    assert state.attributes["to_page"] == 21
    assert hass.states.get(done).state == "off"

    await hass.services.async_call(
        "button", "press", {"entity_id": button}, blocking=True
    )
    assert hass.states.get(done).state == "on"
    assert float(hass.states.get(progress).state) == pytest.approx(3.5)

    # The service acts on the calling user by default
    await hass.services.async_call(
        DOMAIN,
        "mark_read",
        {"pages": 4},
        blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    assert hass.states.get(progress).attributes["position"] == 25

    # Progress is stored under the Home Assistant user id
    store = learner_entry.runtime_data.store
    assert store.learner(hass_admin_user.id).khatm.position == 25


async def test_service_needs_a_learner(
    hass: HomeAssistant, learner_entry: MockConfigEntry
) -> None:
    """Without device and without a known user, the service fails clearly."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "mark_read", {}, blocking=True)


async def test_service_with_device(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_admin_user
) -> None:
    """The learner can be chosen by device (e.g. from an automation)."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    sub_id = next(iter(learner_entry.subentries))
    device = dr.async_get(hass).async_get_device(identifiers={(DOMAIN, sub_id)})
    await hass.services.async_call(
        DOMAIN, "mark_read", {"device_id": device.id, "to_page": 100}, blocking=True
    )
    store = learner_entry.runtime_data.store
    assert store.learner(hass_admin_user.id).khatm.position == 100


async def test_progress_survives_reload(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_admin_user, hass_storage
) -> None:
    """Progress is saved to storage and read back."""
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    await hass.services.async_call(
        DOMAIN,
        "mark_read",
        {"to_page": 50},
        blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    assert await hass.config_entries.async_unload(learner_entry.entry_id)
    saved = hass_storage[DOMAIN]["data"]["learners"][hass_admin_user.id]
    assert saved["khatm"]["current"]["position"] == 50
    assert saved["review"] == {"items": {}, "log": []}

    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    progress = _entity_id(hass, learner_entry, "sensor", "progress")
    assert hass.states.get(progress).attributes["position"] == 50


async def test_new_day_resets_portion(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    freezer: FrozenDateTimeFactory,
) -> None:
    """At midnight the portion of the next day is computed."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2026-12-01 10:00:00+00:00")
    assert await hass.config_entries.async_setup(learner_entry.entry_id)
    await hass.async_block_till_done()
    button = _entity_id(hass, learner_entry, "button", "mark_read")
    done = _entity_id(hass, learner_entry, "binary_sensor", "portion_done")
    await hass.services.async_call(
        "button", "press", {"entity_id": button}, blocking=True
    )
    assert hass.states.get(done).state == "on"

    freezer.move_to("2026-12-02 00:00:06+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(done).state == "off"
    portion = _entity_id(hass, learner_entry, "sensor", "portion_today")
    assert hass.states.get(portion).attributes["from_page"] == 22
