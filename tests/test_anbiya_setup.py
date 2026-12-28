"""Tests of the anbiya entities, flow and card API in Home Assistant."""

from __future__ import annotations

import pytest
from homeassistant import config_entries
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa import anbiya_library
from custom_components.halaqa.const import CONF_USER_ID, DOMAIN, SUBENTRY_LEARNER
from custom_components.halaqa.reminder import async_message


@pytest.fixture(autouse=True)
def only_nuh(monkeypatch: pytest.MonkeyPatch, tmp_path) -> None:
    """Read the story of Nuh alone, so that new prophets change nothing here."""
    name = "03_nuh.yaml"
    (tmp_path / name).write_bytes((anbiya_library.BUNDLED_DIR / name).read_bytes())
    monkeypatch.setattr(anbiya_library, "BUNDLED_DIR", tmp_path)


@pytest.fixture
def anbiya_entry(hass: HomeAssistant, hass_admin_user) -> MockConfigEntry:
    """A Halaqa entry with one reader, an episode every two days, in French."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Anbiya Cedric",
                unique_id=f"anbiya:{hass_admin_user.id}",
                data={
                    "module": "anbiya",
                    CONF_USER_ID: hass_admin_user.id,
                    "language": "fr",
                    "days_per_episode": 2,
                },
            )
        ],
    )
    entry.add_to_hass(hass)
    return entry


def _state(hass: HomeAssistant, entry: MockConfigEntry, domain: str, key: str):
    sub_id = next(iter(entry.subentries))
    entity_id = er.async_get(hass).async_get_entity_id(domain, DOMAIN, f"{sub_id}_{key}")
    assert entity_id
    return hass.states.get(entity_id)


@pytest.mark.freeze_time("2026-12-27 10:00:00+00:00")
async def test_entities_and_button(
    hass: HomeAssistant, anbiya_entry: MockConfigEntry
) -> None:
    """Today's episode is offered, the button marks it as read."""
    assert await hass.config_entries.async_setup(anbiya_entry.entry_id)
    await hass.async_block_till_done()

    new = _state(hass, anbiya_entry, "sensor", "anbiya_new_today")
    assert new.state == "Nuh (Noé)\u00a0: Qui était Nuh ?"
    assert new.attributes["item"] == "anbiya:nuh.01"
    assert _state(hass, anbiya_entry, "binary_sensor", "anbiya_done_today").state == "off"
    sub = next(iter(anbiya_entry.subentries.values()))
    runtime = anbiya_entry.runtime_data
    assert await async_message(hass, runtime, sub) == (
        "To read: Nuh (Noé)\u00a0: Qui était Nuh ?"
    )

    button = _state(hass, anbiya_entry, "button", "anbiya_mark_read").entity_id
    await hass.services.async_call("button", "press", {"entity_id": button}, blocking=True)
    assert _state(hass, anbiya_entry, "sensor", "anbiya_read").state == "1"
    assert _state(hass, anbiya_entry, "sensor", "anbiya_progress").state == "8.3"
    new = _state(hass, anbiya_entry, "sensor", "anbiya_new_today")
    assert new.state == "unknown"
    assert new.attributes["next_new"] == "2026-12-29"
    assert _state(hass, anbiya_entry, "binary_sensor", "anbiya_done_today").state == "on"
    assert await async_message(hass, runtime, sub) is None


async def test_card_api(
    hass: HomeAssistant, anbiya_entry: MockConfigEntry, hass_ws_client
) -> None:
    """The card gets the contents, an episode, and marks it as read."""
    assert await hass.config_entries.async_setup(anbiya_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    async def ask(**msg):
        await client.send_json_auto_id(msg)
        return await client.receive_json()

    status = (await ask(type="halaqa/anbiya/status"))["result"]
    assert status["learner"]["new"] == "nuh.01"
    assert status["learner"]["read_entity_id"]
    assert len(status["prophets"][0]["episodes"]) == 12

    result = (await ask(type="halaqa/anbiya/episode", episode="nuh.10", language="en"))[
        "result"
    ]
    assert result["key"] == "anbiya:nuh.10"
    assert result["episode"]["title"] == "The son of Nuh"
    assert {b["folded"] for b in result["episode"]["blocks"]} == {True, False}
    assert all(b["text"] for b in result["episode"]["blocks"])
    result = (await ask(type="halaqa/anbiya/episode", episode="nuh.10", language="ar"))[
        "result"
    ]
    assert not any(b["text"] for b in result["episode"]["blocks"])

    marked = await ask(type="halaqa/anbiya/mark", episode="nuh.03")
    assert marked["result"]["learner"]["read"] == ["nuh.03"]
    marked = await ask(type="halaqa/anbiya/mark", episode="nuh.03", read=False)
    assert marked["result"]["learner"]["read"] == []
    for command in ("episode", "mark"):
        answer = await ask(type=f"halaqa/anbiya/{command}", episode="nuh.99")
        assert answer["error"]["code"] == "unknown_item"

    # The episodes are in the validations, as drafts
    summary = (await ask(type="halaqa/validation/summary"))["result"]["corpora"]
    nuh = next(c for c in summary if c["id"] == "anbiya:nuh")
    assert nuh["languages"]["fr"]["draft"] == nuh["languages"]["fr"]["total"] == 12
    done = await ask(
        type="halaqa/validation/set", key="anbiya:nuh.01", language="fr", status="validated"
    )
    assert done["result"]["state"]["status"] == "validated"


async def test_quiz(
    hass: HomeAssistant, anbiya_entry: MockConfigEntry, hass_ws_client
) -> None:
    """Questions on the episodes read only; the result is kept."""
    assert await hass.config_entries.async_setup(anbiya_entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)

    async def ask(command: str, **msg):
        await client.send_json_auto_id(
            {"type": f"halaqa/quiz/{command}", "module": "anbiya", **msg}
        )
        return (await client.receive_json())["result"]

    assert (await ask("start"))["state"] == "empty"
    await anbiya_entry.runtime_data.anbiya.async_mark(next(iter(anbiya_entry.subentries)))
    result = await ask("start", count=10, language="ar")
    questions = result["questions"]
    assert result["state"] == "ready"
    assert len(questions) == 3
    assert {q["key"] for q in questions} == {"anbiya:nuh.01"}
    assert {(q["kind"], q["prompt_lang"], q["validation"]) for q in questions} == {
        ("story", "ar", "draft")
    }
    result = await ask("finish", answers=[{"key": "anbiya:nuh.01", "points": 0}])
    assert result["missed"] == ["anbiya:nuh.01"]
    assert (await ask("revise", keys=result["missed"]))["moved"] == []
    assert (await ask("history"))["history"][0]["questions"] == 1


async def test_flow(hass: HomeAssistant, hass_admin_user) -> None:
    """Add the module, change it, and add it only once per user."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    flow = hass.config_entries.subentries

    async def start():
        result = await flow.async_init(
            (entry.entry_id, SUBENTRY_LEARNER),
            context={"source": config_entries.SOURCE_USER},
        )
        return await flow.async_configure(
            result["flow_id"], {"next_step_id": "anbiya"}
        )

    result = await start()
    assert result["step_id"] == "anbiya"
    result = await flow.async_configure(
        result["flow_id"],
        {CONF_USER_ID: hass_admin_user.id, "language": "id", "days_per_episode": 3},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    sub = next(iter(entry.subentries.values()))
    assert sub.title == f"Anbiya {hass_admin_user.name}"
    assert sub.unique_id == f"anbiya:{hass_admin_user.id}"

    result = await flow.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={
            "source": config_entries.SOURCE_RECONFIGURE,
            "subentry_id": sub.subentry_id,
        },
    )
    result = await flow.async_configure(
        result["flow_id"], {"language": "fr", "days_per_episode": 1}
    )
    assert result["type"] is FlowResultType.ABORT
    sub = next(iter(entry.subentries.values()))
    assert dict(sub.data) == {
        "module": "anbiya",
        CONF_USER_ID: hass_admin_user.id,
        "language": "fr",
        "days_per_episode": 1,
    }

    for user in await hass.auth.async_get_users():
        if user.id != hass_admin_user.id and not user.system_generated:
            await hass.auth.async_remove_user(user)
    result = await start()
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "no_user_available_anbiya"
