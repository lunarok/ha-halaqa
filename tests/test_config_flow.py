"""Tests of the config flow and the learner subentry flow."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.const import (
    CONF_END_DATE,
    CONF_PACE,
    CONF_TAJWEED_THEME,
    CONF_UNIT,
    CONF_USER_ID,
    DOMAIN,
    PACE_END_DATE,
    SUBENTRY_LEARNER,
    UNIT_JUZ,
)


async def test_create_entry(hass: HomeAssistant) -> None:
    """The main entry is created after a confirmation."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Halaqa"


async def test_single_instance(hass: HomeAssistant) -> None:
    """Only one Halaqa entry is allowed."""
    MockConfigEntry(domain=DOMAIN, data={}).add_to_hass(hass)
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def test_add_learner(hass: HomeAssistant, hass_admin_user) -> None:
    """A learner is a Home Assistant user with a plan."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)

    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    # First: which module (device) to add.
    assert result["type"] is FlowResultType.MENU
    assert result["menu_options"] == ["khatm", "hifz", "hadith", "fiqh"]
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": "khatm"}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "khatm"

    user_input = {
        CONF_USER_ID: hass_admin_user.id,
        CONF_UNIT: UNIT_JUZ,
        CONF_PACE: PACE_END_DATE,
        CONF_TAJWEED_THEME: "indonesia",
    }
    # End date is required for this plan
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], user_input
    )
    assert result["errors"] == {CONF_END_DATE: "end_date_required"}

    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {**user_input, CONF_END_DATE: "2099-03-20"}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    sub = next(iter(entry.subentries.values()))
    assert sub.data == {
        "module": "khatm",
        CONF_USER_ID: hass_admin_user.id,
        CONF_UNIT: UNIT_JUZ,
        CONF_PACE: PACE_END_DATE,
        CONF_TAJWEED_THEME: "indonesia",
        CONF_END_DATE: "2099-03-20",
    }


async def test_add_hifz(hass: HomeAssistant, hass_admin_user) -> None:
    """A hifz is added from the module menu, with surahs already known."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": "hifz"}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "hifz"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            CONF_USER_ID: hass_admin_user.id,
            "segment": "verses",
            "verses_per_passage": 7,
            "direction": "reverse",
            "new_per_day": 2,
            "max_interval": 30,
            CONF_TAJWEED_THEME: "nuraniyah",
            "known_surahs": ["114", "113"],
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    sub = next(iter(entry.subentries.values()))
    assert sub.unique_id == f"hifz:{hass_admin_user.id}"
    assert sub.title == f"Hifz {hass_admin_user.name}"
    assert sub.data["module"] == "hifz"
    assert sub.data["known_surahs"] == [114, 113]
    assert sub.data["verses_per_passage"] == 7


async def test_add_hadith(hass: HomeAssistant, hass_admin_user) -> None:
    """The 40 hadiths are added from the module menu, with hadiths already known."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": "hadith"}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "hadith"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            CONF_USER_ID: hass_admin_user.id,
            "language": "id",
            "days_per_hadith": 3,
            "max_interval": 45,
            "known_hadiths": ["1", "2"],
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    sub = next(iter(entry.subentries.values()))
    assert sub.unique_id == f"hadith:{hass_admin_user.id}"
    assert sub.title == f"Hadith {hass_admin_user.name}"
    assert sub.data == {
        "module": "hadith",
        CONF_USER_ID: hass_admin_user.id,
        "language": "id",
        "days_per_hadith": 3,
        "max_interval": 45,
        "known_hadiths": [1, 2],
    }

    # Only one hadith device per user
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": "hadith"}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "no_user_available_hadith"
