"""Reminder after a prayer of Muslim Calendar: today's work is offered."""

from __future__ import annotations

from datetime import datetime
from unittest.mock import patch

import pytest
from homeassistant import config_entries
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.halaqa.const import DOMAIN, SUBENTRY_LEARNER
from custom_components.halaqa.hadith_coordinator import HadithCoordinator

FAJR = "2026-12-01T06:00:00+00:00"
MODULES = {
    "khatm": {"unit": "page", "pace": "days", "days": 30, "tajweed_theme": "quran_com"},
    "hifz": {"segment": "verses", "verses_per_passage": 5, "direction": "reverse",
             "new_per_day": 1, "max_interval": 30, "tajweed_theme": "quran_com"},
    "hadith": {"language": "fr", "days_per_hadith": 7, "max_interval": 60},
    "fiqh": {"book": "abu_shuja", "language": "fr", "days_per_unit": 3, "max_interval": 60},
}


@pytest.fixture(autouse=True)
def no_download():
    """The hadith texts are not downloaded: the reminder does not use them."""
    with patch.object(HadithCoordinator, "async_download_texts"):
        yield


@pytest.fixture
def fajr(hass: HomeAssistant) -> er.RegistryEntry:
    """The Fajr sensor of Muslim Calendar."""
    entry = er.async_get(hass).async_get_or_create(
        "sensor", "muslim_calendar", "prayer_0", translation_key="fajr",
        suggested_object_id="home_fajr",
    )
    hass.states.async_set(entry.entity_id, FAJR)
    return entry


async def _setup(hass, user, fajr, module="khatm", **reminder) -> MockConfigEntry:
    await hass.config.async_set_time_zone("UTC")
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title=f"{module.title()} Aicha",
                unique_id=f"{module}:{user.id}",
                data={
                    "module": module, "user_id": user.id, **MODULES[module],
                    "reminder_prayer": fajr.id, "reminder_delay": 30,
                    "reminder_notify": ["notify.phone"], **reminder,
                },
            )
        ],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _at(hass, freezer, when: str) -> None:
    await hass.async_block_till_done()  # state changes set just before
    freezer.move_to(when)
    async_fire_time_changed(hass, datetime.fromisoformat(when))
    await hass.async_block_till_done(wait_background_tasks=True)


def _event(hass, entry):
    sub_id = next(iter(entry.subentries))
    entity_id = er.async_get(hass).async_get_entity_id(
        "event", DOMAIN, f"{sub_id}_prayer_reminder"
    )
    return hass.states.get(entity_id) if entity_id else None


@pytest.mark.parametrize(
    ("module", "language", "expected"),
    [
        ("khatm", "fr", "Portion du jour : pages 1 à 21"),
        ("khatm", "ar", "ورد اليوم: الصفحات 1 - 21"),
        ("hifz", "en", "To memorize: An-Naas 1-5"),
        ("hadith", "fr", "Hadith à apprendre : 1. "),
        ("fiqh", "fr", "À étudier : "),
    ],
)
async def test_reminds_after_the_prayer(
    hass, hass_admin_user, fajr, freezer, module, language, expected
) -> None:
    """The message comes after the delay, not at the prayer, once a day."""
    freezer.move_to("2026-12-01T05:00:00+00:00")
    hass.config.language = language
    calls = async_mock_service(hass, "notify", "send_message")
    entry = await _setup(hass, hass_admin_user, fajr, module)

    await _at(hass, freezer, "2026-12-01T06:29:00+00:00")
    assert not calls
    await _at(hass, freezer, "2026-12-01T06:30:01+00:00")
    assert len(calls) == 1
    assert calls[0].data["entity_id"] == ["notify.phone"]
    assert calls[0].data["title"] == f"{module.title()} Aicha"
    assert calls[0].data["message"].startswith(expected)
    state = _event(hass, entry)
    assert state.attributes["event_type"] == "portion_due"
    assert state.attributes["message"] == calls[0].data["message"]
    assert state.attributes["prayer"] == "fajr"

    # The time moves by a few minutes (a phone that travels): no second message
    hass.states.async_set(fajr.entity_id, "2026-12-01T06:05:00+00:00")
    await _at(hass, freezer, "2026-12-01T06:40:00+00:00")
    assert len(calls) == 1

    # The next day, again
    hass.states.async_set(fajr.entity_id, "2026-12-02T06:01:00+00:00")
    await _at(hass, freezer, "2026-12-02T06:31:01+00:00")
    assert len(calls) == 2


async def test_nothing_when_done(hass, hass_admin_user, fajr, freezer) -> None:
    """No reminder when the portion is read; only what is left otherwise."""
    freezer.move_to("2026-12-01T05:00:00+00:00")
    calls = async_mock_service(hass, "notify", "send_message")
    entry = await _setup(hass, hass_admin_user, fajr)
    sub_id = next(iter(entry.subentries))
    coordinator = entry.runtime_data.coordinator
    await coordinator.async_mark_read(sub_id)
    await _at(hass, freezer, "2026-12-01T06:30:01+00:00")
    assert not calls
    assert _event(hass, entry).state == "unknown"

    hass.states.async_set(fajr.entity_id, "2026-12-02T06:00:00+00:00")
    await _at(hass, freezer, "2026-12-02T00:00:06+00:00")
    await coordinator.async_mark_read(sub_id, to_page=41)
    await _at(hass, freezer, "2026-12-02T06:30:01+00:00")
    assert calls[0].data["message"] == "Today's portion: page 42"


async def test_late_isha_stays_on_its_day(hass, hass_admin_user, fajr, freezer) -> None:
    """A delay past midnight is cut, and the change of day cancels nothing."""
    freezer.move_to("2026-12-01T20:00:00+00:00")
    calls = async_mock_service(hass, "notify", "send_message")
    hass.states.async_set(fajr.entity_id, "2026-12-01T23:45:00+00:00")
    await _setup(hass, hass_admin_user, fajr)
    hass.states.async_set(fajr.entity_id, "2026-12-02T23:45:00+00:00")
    await _at(hass, freezer, "2026-12-01T23:59:01+00:00")
    assert len(calls) == 1


async def test_sensor_late_renamed_unavailable(
    hass, hass_admin_user, fajr, freezer
) -> None:
    """Muslim Calendar may load after Halaqa, and its sensor be renamed."""
    freezer.move_to("2026-12-01T05:00:00+00:00")
    calls = async_mock_service(hass, "notify", "send_message")
    hass.states.async_remove(fajr.entity_id)
    await _setup(hass, hass_admin_user, fajr)
    er.async_get(hass).async_update_entity(
        fajr.entity_id, new_entity_id="sensor.salat_fajr"
    )
    await hass.async_block_till_done()
    hass.states.async_set("sensor.salat_fajr", FAJR)
    await hass.async_block_till_done()
    hass.states.async_set("sensor.salat_fajr", "unavailable")
    await _at(hass, freezer, "2026-12-01T06:30:01+00:00")
    assert len(calls) == 1


async def test_passed_or_failed(hass, hass_admin_user, fajr, freezer, caplog) -> None:
    """Nothing is caught up after a restart, a failing notification is logged."""
    freezer.move_to("2026-12-01T09:00:00+00:00")
    entry = await _setup(hass, hass_admin_user, fajr)
    await _at(hass, freezer, "2026-12-01T10:00:00+00:00")
    assert _event(hass, entry).state == "unknown"
    # No notify action is registered in this test
    hass.states.async_set(fajr.entity_id, "2026-12-01T12:00:00+00:00")
    await _at(hass, freezer, "2026-12-01T12:30:01+00:00")
    assert _event(hass, entry).state != "unknown"
    assert "reminder not sent" in caplog.text


@pytest.mark.parametrize("module", MODULES)
async def test_flow(hass, hass_admin_user, fajr, module) -> None:
    """The reminder is set, kept, then turned off with « Reconfigure »."""
    from .test_flow_labels import _check_step

    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    flow = hass.config_entries.subentries
    result = await flow.async_init(
        (entry.entry_id, SUBENTRY_LEARNER), context={"source": config_entries.SOURCE_USER}
    )
    result = await flow.async_configure(result["flow_id"], {"next_step_id": module})
    assert "reminder_prayer" in result["data_schema"].schema
    assert not _check_step(result)
    data = {**MODULES[module], "recording_retention": 90}
    if module == "hifz":
        data |= {"reciter": "husary", "repeat": 3, "play_mode": "passage"}
        schema = {str(k): k for k in result["data_schema"].schema}
        data["reciter"] = schema["reciter"].default()
    chosen = {
        "reminder_prayer": fajr.entity_id, "reminder_delay": 20,
        "reminder_notify": ["notify.phone"],
    }
    result = await flow.async_configure(
        result["flow_id"], {"user_id": hass_admin_user.id, **data, **chosen}
    )
    if result["type"] == "form":
        extra = {"kitabs": ["siyam"]} if module == "fiqh" else {}
        assert result["step_id"] in ("hadith_known", "fiqh_kitabs")
        result = await flow.async_configure(result["flow_id"], extra)
    assert result["type"] == "create_entry"
    await hass.async_block_till_done()
    sub = next(iter(entry.subentries.values()))
    assert sub.data["reminder_prayer"] == fajr.id
    assert sub.data["reminder_delay"] == 20

    async def reconfigure(values: dict) -> dict:
        result = await flow.async_init(
            (entry.entry_id, SUBENTRY_LEARNER),
            context={
                "source": config_entries.SOURCE_RECONFIGURE,
                "subentry_id": sub.subentry_id,
            },
        )
        assert not _check_step(result)
        suggested = {
            str(k): (k.description or {}).get("suggested_value")
            for k in result["data_schema"].schema
        }
        if "reminder_prayer" in suggested:
            assert suggested["reminder_prayer"] == fajr.entity_id
        result = await flow.async_configure(result["flow_id"], {**data, **values})
        if result["type"] == "form":
            result = await flow.async_configure(result["flow_id"], {"kitabs": ["siyam"]})
        assert result["reason"] == "reconfigure_successful"
        await hass.async_block_till_done()
        return dict(entry.subentries[sub.subentry_id].data)

    # Fields not shown (Muslim Calendar disabled): the settings are kept
    registry = er.async_get(hass)
    registry.async_update_entity(
        fajr.entity_id, disabled_by=er.RegistryEntryDisabler.USER
    )
    assert (await reconfigure({}))["reminder_prayer"] == fajr.id
    registry.async_update_entity(fajr.entity_id, disabled_by=None)

    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert _event(hass, entry) is not None
    saved = await reconfigure({"reminder_delay": 30})
    assert "reminder_prayer" not in saved
    assert _event(hass, entry) is None


async def test_no_field_without_muslim_calendar(hass, hass_admin_user) -> None:
    """Without Muslim Calendar, the form is as before."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    flow = hass.config_entries.subentries
    result = await flow.async_init(
        (entry.entry_id, SUBENTRY_LEARNER), context={"source": config_entries.SOURCE_USER}
    )
    result = await flow.async_configure(result["flow_id"], {"next_step_id": "khatm"})
    assert not [k for k in result["data_schema"].schema if "reminder" in str(k)]
