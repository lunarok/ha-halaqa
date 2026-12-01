"""Tests of the hifz entities, services and card API in Home Assistant."""

from __future__ import annotations

import pytest
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.const import DOMAIN


def _entity_id(hass: HomeAssistant, entry: MockConfigEntry, domain: str, key: str) -> str:
    sub_id = next(iter(entry.subentries))
    entity_id = er.async_get(hass).async_get_entity_id(domain, DOMAIN, f"{sub_id}_{key}")
    assert entity_id
    return entity_id


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hifz_setup_and_review(
    hass: HomeAssistant, hifz_entry: MockConfigEntry, hass_admin_user
) -> None:
    """Known surahs are imported once; grading advances the plan."""
    assert await hass.config_entries.async_setup(hifz_entry.entry_id)
    await hass.async_block_till_done()

    # Imported, then removed from the subentry
    sub = next(iter(hifz_entry.subentries.values()))
    assert "known_surahs" not in sub.data

    new = _entity_id(hass, hifz_entry, "sensor", "hifz_new_today")
    memorized = _entity_id(hass, hifz_entry, "sensor", "hifz_memorized_surahs")
    done = _entity_id(hass, hifz_entry, "binary_sensor", "hifz_done_today")
    assert hass.states.get(memorized).state == "3"
    state = hass.states.get(new)
    assert state.state == "1"
    assert state.attributes["passages"][0]["key"] == "quran:surah:111"
    assert hass.states.get(done).state == "off"

    # Without item: the next new passage, for the calling user
    await hass.services.async_call(
        DOMAIN,
        "review",
        {"grade": "good"},
        blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    assert hass.states.get(memorized).state == "4"
    assert hass.states.get(new).state == "0"
    assert hass.states.get(done).state == "on"

    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "review", {"grade": "good"}, blocking=True,
            context=Context(user_id=hass_admin_user.id),
        )

    await hass.services.async_call(
        DOMAIN, "remove_review", {"item": "quran:surah:111"}, blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    assert hass.states.get(memorized).state == "3"

    await hass.services.async_call(
        DOMAIN, "mark_memorized", {"surahs": [111, 110]}, blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    assert hass.states.get(memorized).state == "5"


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hifz_websocket(
    hass: HomeAssistant, hifz_entry: MockConfigEntry, hass_ws_client
) -> None:
    """The card gets today's work, a passage's text, and can grade it."""
    assert await hass.config_entries.async_setup(hifz_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "halaqa/hifz/status"})
    res = await client.receive_json()
    assert res["success"]
    learner = res["result"]["learner"]
    assert learner["new"][0]["key"] == "quran:surah:111"
    assert learner["memorized_surahs"] == [112, 113, 114]
    assert res["result"]["surahs"]["111"]["ayahs"] == 5

    await client.send_json_auto_id({"type": "halaqa/hifz/passage", "key": "quran:range:2:255-2:257"})
    res = await client.receive_json()
    assert res["success"]
    assert [v["ayah"] for v in res["result"]["verses"]] == [255, 256, 257]
    assert res["result"]["theme"]["id"] == "quran_com"

    await client.send_json_auto_id(
        {"type": "halaqa/hifz/review", "key": "quran:surah:111", "grade": "hesitant"}
    )
    res = await client.receive_json()
    assert res["success"]
    assert res["result"]["learner"]["done_today"] is True

    await client.send_json_auto_id(
        {"type": "halaqa/hifz/review", "key": "quran:surah:999", "grade": "good"}
    )
    res = await client.receive_json()
    assert not res["success"]
