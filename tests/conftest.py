"""Fixtures for Halaqa tests."""

from __future__ import annotations

import pytest
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.const import (
    CONF_DAYS,
    CONF_PACE,
    CONF_TAJWEED_THEME,
    CONF_UNIT,
    CONF_USER_ID,
    DOMAIN,
    PACE_DAYS,
    SUBENTRY_LEARNER,
    UNIT_PAGE,
)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Enable custom integrations in all tests."""
    return


@pytest.fixture
def learner_entry(hass: HomeAssistant, hass_admin_user) -> MockConfigEntry:
    """A Halaqa entry with one learner: the admin user, 30 pages a day."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Cedric",
                unique_id=hass_admin_user.id,
                data={
                    CONF_USER_ID: hass_admin_user.id,
                    CONF_UNIT: UNIT_PAGE,
                    CONF_PACE: PACE_DAYS,
                    CONF_DAYS: 30,
                    CONF_TAJWEED_THEME: "quran_com",
                },
            )
        ],
    )
    entry.add_to_hass(hass)
    return entry


@pytest.fixture
def hifz_entry(hass: HomeAssistant, hass_admin_user) -> MockConfigEntry:
    """A Halaqa entry with one hifz: the admin user, whole surahs, juz 'Amma known."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Cedric",
                unique_id=f"hifz:{hass_admin_user.id}",
                data={
                    "module": "hifz",
                    CONF_USER_ID: hass_admin_user.id,
                    "segment": "surah",
                    "direction": "reverse",
                    "new_per_day": 1,
                    "max_interval": 30,
                    CONF_TAJWEED_THEME: "quran_com",
                    "known_surahs": [114, 113, 112],
                },
            )
        ],
    )
    entry.add_to_hass(hass)
    return entry
