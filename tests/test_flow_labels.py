"""Every field and menu option shown by the flows has a label in every language.

Home Assistant shows the raw key (``play_mode``) or an empty line when a
label is missing, so the flows are walked for real and each step checked.
"""

from __future__ import annotations

import json
from pathlib import Path

import pytest
from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.const import DOMAIN, MODULES, SUBENTRY_LEARNER

TRANSLATIONS = Path(__file__).parent.parent / "custom_components/halaqa/translations"
LANGUAGES = ("en", "fr", "ar", "id")


def _strings(lang: str) -> dict:
    return json.loads((TRANSLATIONS / f"{lang}.json").read_text(encoding="utf-8"))


def _check_step(result: dict) -> list[str]:
    """Return the missing labels of a subentry flow step, in every language."""
    missing = []
    step_id = result["step_id"]
    for lang in LANGUAGES:
        step = (
            _strings(lang)["config_subentries"][SUBENTRY_LEARNER]["step"].get(step_id)
        )
        if step is None:
            missing.append(f"{lang}: step {step_id}")
            continue
        if result["type"] is FlowResultType.MENU:
            for option in result["menu_options"]:
                if not step.get("menu_options", {}).get(option):
                    missing.append(f"{lang}: {step_id}.menu_options.{option}")
            continue
        for key in result["data_schema"].schema:
            name = str(key)
            if not step.get("data", {}).get(name):
                missing.append(f"{lang}: {step_id}.data.{name}")
            selector = result["data_schema"].schema[key]
            config = getattr(selector, "config", {}) or {}
            if tkey := config.get("translation_key"):
                options = _strings(lang)["selector"].get(tkey, {}).get("options", {})
                for option in config.get("options", []):
                    value = option if isinstance(option, str) else option["value"]
                    if not options.get(value):
                        missing.append(f"{lang}: selector.{tkey}.options.{value}")
    return missing


@pytest.mark.parametrize("module", MODULES)
async def test_add_and_reconfigure_labels(
    hass: HomeAssistant, hass_admin_user, module: str
) -> None:
    """The module menu, the add form and the reconfigure form are all labelled."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    missing = _check_step(result)
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": module}
    )
    assert result["type"] is FlowResultType.FORM
    missing += _check_step(result)
    assert not missing, missing


@pytest.mark.parametrize(
    ("data", "step_id"),
    [
        ({"module": "khatm", "unit": "page", "pace": "days", "days": 30}, "reconfigure"),
        ({"module": "hifz", "segment": "verses", "direction": "reverse",
          "new_per_day": 1, "max_interval": 30}, "reconfigure_hifz"),
        ({"module": "hadith", "language": "fr", "days_per_hadith": 7,
          "max_interval": 60}, "reconfigure_hadith"),
        ({"module": "fiqh", "book": "abu_shuja", "language": "fr",
          "days_per_unit": 3, "max_interval": 60}, "reconfigure_fiqh"),
        ({"module": "anbiya", "language": "fr", "days_per_episode": 1},
         "reconfigure_anbiya"),
        ({"module": "sira", "language": "fr", "days_per_episode": 1},
         "reconfigure_sira"),
    ],
)
async def test_reconfigure_labels(
    hass: HomeAssistant, hass_admin_user, data: dict, step_id: str
) -> None:
    """The reconfigure form of each module is labelled."""
    from homeassistant.config_entries import ConfigSubentryData

    entry = MockConfigEntry(
        domain=DOMAIN,
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Cedric",
                unique_id=f"{data['module']}:{hass_admin_user.id}",
                data={"user_id": hass_admin_user.id, "tajweed_theme": "quran_com", **data},
            )
        ],
    )
    entry.add_to_hass(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={
            "source": config_entries.SOURCE_RECONFIGURE,
            "subentry_id": next(iter(entry.subentries)),
        },
    )
    assert result["step_id"] == step_id
    missing = _check_step(result)
    assert not missing, missing


async def test_fiqh_kitab_steps_labels(hass: HomeAssistant, hass_admin_user) -> None:
    """The second step of the fiqh flows (kitabs) is labelled too."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": "fiqh"}
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            "user_id": hass_admin_user.id,
            "book": "abu_shuja",
            "language": "fr",
            "days_per_unit": 3,
            "max_interval": 60,
            "exclude_tags": [],
        },
    )
    assert result["step_id"] == "fiqh_kitabs"
    missing = _check_step(result)
    assert not missing, missing
