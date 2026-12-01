"""Devices are titled « <module> <user> », old ones are renamed once."""

from __future__ import annotations

from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.const import (
    DOMAIN,
    SUBENTRY_LEARNER,
    learner_name,
    subentry_title,
)


def test_title_helpers() -> None:
    """Title from module and user, and back."""
    assert subentry_title("hifz", "Cédric") == "Hifz Cédric"
    assert subentry_title("khatm", "Cédric") == "Khatm Cédric"
    assert subentry_title("hadith", "Cédric") == "Hadith Cédric"
    assert learner_name("hadith", "Hadith Cédric") == "Cédric"
    assert learner_name("hifz", "Hifz Cédric") == "Cédric"
    assert learner_name("hifz", "Mémorisation de Naël") == "Mémorisation de Naël"


async def test_old_titles_are_renamed(hass: HomeAssistant, hass_admin_user) -> None:
    """A title equal to the user's name gets the module; a hand-made one stays."""
    name = hass_admin_user.name
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title=name,
                unique_id=hass_admin_user.id,
                data={"user_id": hass_admin_user.id, "unit": "page", "pace": "days",
                      "days": 30, "tajweed_theme": "quran_com"},
            ),
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Mémorisation du soir",
                unique_id=f"hifz:{hass_admin_user.id}",
                data={"module": "hifz", "user_id": hass_admin_user.id,
                      "segment": "verses", "direction": "reverse", "new_per_day": 1,
                      "max_interval": 30, "tajweed_theme": "quran_com"},
            ),
        ],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    titles = sorted(sub.title for sub in entry.subentries.values())
    assert titles == sorted([f"Khatm {name}", "Mémorisation du soir"])
    devices = {d.name for d in dr.async_entries_for_config_entry(dr.async_get(hass), entry.entry_id)}
    assert devices == {f"Khatm {name}", "Mémorisation du soir"}
    # The learner keeps their own name in the cards
    khatm = entry.runtime_data.coordinator.data
    assert [s.name for s in khatm.values()] == [name]
