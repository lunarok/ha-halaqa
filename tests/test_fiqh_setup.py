"""Tests of the fiqh entities, flow, services and card API in Home Assistant."""

from __future__ import annotations

import pytest
from homeassistant import config_entries
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import Context, HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.const import CONF_USER_ID, DOMAIN, SUBENTRY_LEARNER


@pytest.fixture
def fiqh_entry(hass: HomeAssistant, hass_admin_user) -> MockConfigEntry:
    """A Halaqa entry with Abu Shuja's purification and fasting, purification known."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Fiqh Cedric",
                unique_id=f"fiqh:{hass_admin_user.id}",
                data={
                    "module": "fiqh",
                    CONF_USER_ID: hass_admin_user.id,
                    "book": "abu_shuja",
                    "language": "fr",
                    "days_per_unit": 3,
                    "max_interval": 60,
                    "kitabs": ["tahara", "siyam"],
                    "exclude_tags": [],
                    "known_kitabs": ["tahara"],
                },
            )
        ],
    )
    entry.add_to_hass(hass)
    return entry


def _entity_id(hass: HomeAssistant, entry: MockConfigEntry, domain: str, key: str) -> str:
    sub_id = next(iter(entry.subentries))
    entity_id = er.async_get(hass).async_get_entity_id(domain, DOMAIN, f"{sub_id}_{key}")
    assert entity_id
    return entity_id


@pytest.mark.freeze_time("2026-12-02 10:00:00+00:00")
async def test_fiqh_setup_and_services(
    hass: HomeAssistant, fiqh_entry: MockConfigEntry, hass_admin_user
) -> None:
    """Known kitabs are imported, today's unit offered, grades applied."""
    assert await hass.config_entries.async_setup(fiqh_entry.entry_id)
    await hass.async_block_till_done()

    sub = next(iter(fiqh_entry.subentries.values()))
    assert "known_kitabs" not in sub.data

    new = _entity_id(hass, fiqh_entry, "sensor", "fiqh_new_today")
    learned = _entity_id(hass, fiqh_entry, "sensor", "fiqh_learned")
    done = _entity_id(hass, fiqh_entry, "binary_sensor", "fiqh_done_today")
    assert hass.states.get(learned).state == "15"  # the 15 units of tahara
    assert hass.states.get(learned).attributes["total"] == 19
    state = hass.states.get(new)
    assert state.attributes["item"] == "fiqh:abu_shuja.siyam.01"
    assert state.state == "Conditions, obligations et ce qui rompt le jeûne"
    assert hass.states.get(done).state == "off"

    # Only fiqh for this user: a review without item goes to the fiqh
    ctx = Context(user_id=hass_admin_user.id)
    await hass.services.async_call(
        DOMAIN, "review", {"grade": "good"}, blocking=True, context=ctx
    )
    assert hass.states.get(learned).state == "16"
    assert hass.states.get(done).state == "on"

    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "review", {"grade": "good"}, blocking=True, context=ctx
        )
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN,
            "review",
            {"grade": "good", "item": "fiqh:abu_shuja.nope"},
            blocking=True,
            context=ctx,
        )

    await hass.services.async_call(
        DOMAIN,
        "remove_review",
        {"item": "fiqh:abu_shuja.siyam.01"},
        blocking=True,
        context=ctx,
    )
    assert hass.states.get(learned).state == "15"

    await hass.services.async_call(
        DOMAIN,
        "mark_memorized",
        {"fiqh_units": ["siyam"]},
        blocking=True,
        context=ctx,
    )
    assert hass.states.get(learned).state == "19"
    assert hass.states.get(_entity_id(hass, fiqh_entry, "sensor", "fiqh_progress")).state == "100.0"


@pytest.mark.freeze_time("2026-12-02 10:00:00+00:00")
async def test_fiqh_websocket(
    hass: HomeAssistant, fiqh_entry: MockConfigEntry, hass_ws_client
) -> None:
    """The card gets today's work, the book's contents, a unit, and can grade it."""
    assert await hass.config_entries.async_setup(fiqh_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "halaqa/fiqh/status"})
    res = await client.receive_json()
    assert res["success"]
    result = res["result"]
    assert result["learner"]["new"] == [
        {"unit": "abu_shuja.siyam.01", "key": "fiqh:abu_shuja.siyam.01"}
    ]
    assert result["book"]["title_ar"] == "متن الغاية والتقريب"
    assert [k["id"] for k in result["book"]["kitabs"]][:2] == ["tahara", "salat"]

    await client.send_json_auto_id(
        {"type": "halaqa/fiqh/unit", "unit": "fiqh:abu_shuja.zakat.10", "language": "en"}
    )
    res = await client.receive_json()
    assert res["success"]
    unit = res["result"]["unit"]
    assert unit["text_ar"] and unit["text"]
    assert unit["validation"] == "draft" and unit["validation_ar"] == "draft"
    assert unit["quran_refs"] == ["9:60"]
    assert res["result"]["provenance"]["text_ar"]["url"].startswith("https://shamela")

    await client.send_json_auto_id(
        {"type": "halaqa/fiqh/unit", "unit": "abu_shuja.siyam.01", "language": "ar"}
    )
    res = await client.receive_json()
    assert res["result"]["unit"]["text"] is None

    await client.send_json_auto_id(
        {"type": "halaqa/fiqh/review", "key": "fiqh:abu_shuja.siyam.01", "grade": "hesitant"}
    )
    res = await client.receive_json()
    assert res["success"]
    assert res["result"]["learner"]["done_today"] is True

    await client.send_json_auto_id(
        {"type": "halaqa/fiqh/review", "key": "fiqh:other.x", "grade": "good"}
    )
    res = await client.receive_json()
    assert not res["success"]


async def test_fiqh_flow(hass: HomeAssistant, hass_admin_user) -> None:
    """Add a fiqh book in two steps, then change it."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_USER},
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"next_step_id": "fiqh"}
    )
    assert result["step_id"] == "fiqh"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            CONF_USER_ID: hass_admin_user.id,
            "book": "hadramiyya",
            "language": "id",
            "days_per_unit": 2,
            "max_interval": 60,
            "exclude_tags": ["sensible"],
        },
    )
    assert result["step_id"] == "fiqh_kitabs"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"kitabs": [], "known_kitabs": []}
    )
    assert result["errors"] == {"kitabs": "kitabs_required"}
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {"kitabs": ["tahara", "salat", "zakat", "siyam", "hajj", "udhiya"]},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    sub = next(iter(entry.subentries.values()))
    assert sub.title.startswith("Fiqh ")
    assert sub.unique_id == f"fiqh:{hass_admin_user.id}"
    assert sub.data["kitabs"] == []  # the whole book
    assert sub.data["exclude_tags"] == ["sensible"]

    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={
            "source": config_entries.SOURCE_RECONFIGURE,
            "subentry_id": sub.subentry_id,
        },
    )
    assert result["step_id"] == "reconfigure_fiqh"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            "book": "abu_shuja",
            "language": "fr",
            "days_per_unit": 1,
            "max_interval": 30,
            "exclude_tags": [],
        },
    )
    assert result["step_id"] == "reconfigure_fiqh_kitabs"
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"kitabs": ["siyam"], "known_kitabs": ["tahara"]}
    )
    assert result["type"] is FlowResultType.ABORT
    sub = entry.subentries[sub.subentry_id]
    assert sub.data["book"] == "abu_shuja"
    assert sub.data["kitabs"] == ["siyam"]
    # Imported at the next load, as when the book was added
    assert sub.data["known_kitabs"] == ["tahara"]
