"""Tests of the validation of the contents: fingerprints, records, API, action."""

from __future__ import annotations

import dataclasses

import pytest
from homeassistant import config_entries
from homeassistant.core import Context, HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import ServiceValidationError, Unauthorized
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.halaqa.const import DOMAIN
from custom_components.halaqa.fiqh_library import async_get_fiqh_library
from custom_components.halaqa.tafsir import DATA_URL
from custom_components.halaqa.validation import (
    DATA_VALIDATION,
    Content,
    Record,
    ValidationRegistry,
    async_get_validation,
    fingerprint,
    parse_records,
    resolve,
)

UNIT = "fiqh:safina.aqida.01"


def _content(text: str = "texte", **base: str) -> Content:
    return Content(
        "fiqh:x", "fr", "x", Record.from_dict({"status": "draft", **base}), lambda: [text]
    )


def test_fingerprint() -> None:
    """Layout does not count, words and their separation into parts do."""
    assert fingerprint(["a  b\n"]) == fingerprint(["a b"])
    assert fingerprint(["e\u0301"]) == fingerprint(["\u00e9"])
    assert fingerprint(["a b"]) != fingerprint(["a c"])
    assert fingerprint(["a", "b"]) != fingerprint(["ab"])


def test_resolve() -> None:
    """The latest record about the current text applies, else the starting state."""
    now = fingerprint(["texte"])
    checked = Record("validated", "Ustadh", "2026-12-20", now)
    assert resolve(_content(), []).status == "draft"
    state = resolve(_content(), [checked, None])
    assert (state.status, state.by, state.trusted) == ("validated", "Ustadh", True)

    # The text changed: a draft again, with a mention of the earlier record
    state = resolve(_content("autre texte"), [checked])
    assert (state.status, state.trusted, state.outdated) == ("draft", False, checked)

    # Of two records, the most recent; the first one given on the same day
    later = Record("draft", "Cedric", "2026-12-21", now, "mot à corriger")
    assert resolve(_content(), [checked, later]).note == "mot à corriger"
    same_day = dataclasses.replace(later, date=checked.date)
    assert resolve(_content(), [checked, same_day]).status == "validated"
    assert resolve(_content(), [same_day, checked]).status == "draft"


def test_state_written_in_a_file() -> None:
    """A state with a fingerprint only holds for that text."""
    now = fingerprint(["texte"])
    assert resolve(_content(status="validated"), []).trusted
    assert resolve(_content(status="validated", hash=now), []).trusted
    state = resolve(_content("autre", status="validated", hash=now), [])
    assert state.status == "draft"
    assert state.outdated.status == "validated"


def test_parse_records_ignores_the_unknown() -> None:
    """A damaged file does not stop Halaqa; an unknown state is a draft."""
    assert parse_records(None) == {}
    assert parse_records({"a": 1, "b": {"fr": 2, "en": {"status": "ok"}}}) == {
        "b": {"en": Record("draft")}
    }


async def _setup(hass: HomeAssistant, entry: MockConfigEntry) -> ValidationRegistry:
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return hass.data[DATA_VALIDATION]


async def test_validate_then_text_changes(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_storage
) -> None:
    """A validation is stored, read back at the next start, lost with a new text."""
    registry = await _setup(hass, learner_entry)
    assert (await async_get_validation(hass, UNIT, "fr")).status == "draft"
    assert await registry.async_set([UNIT], "fr", "validated", "Ustadh") == 1
    assert (await async_get_validation(hass, UNIT, "fr")).by == "Ustadh"
    # One language only
    assert (await async_get_validation(hass, UNIT, "en")).status == "draft"
    assert (await async_get_validation(hass, UNIT, "ar")).status == "draft"

    stored = hass_storage["halaqa_validation"]["data"]
    assert stored["format"] == "halaqa-validation/1"
    assert set(stored["records"][UNIT]["fr"]) == {"status", "by", "date", "hash"}
    again = ValidationRegistry(hass)
    await again.async_load()
    assert (await again.async_get(UNIT, "fr")).trusted

    # A correction of the Arabic also concerns its translations
    library = await async_get_fiqh_library(hass)
    book = await library.async_get("safina")
    uid = UNIT.removeprefix("fiqh:")
    book.units[uid] = dataclasses.replace(book.units[uid], text_ar="نص آخر")
    state = await async_get_validation(hass, UNIT, "fr")
    assert state.status == "draft"
    assert state.outdated.by == "Ustadh"


async def test_shipped_records(hass: HomeAssistant, learner_entry: MockConfigEntry) -> None:
    """Records exported from one installation work as shipped ones in another."""
    registry = await _setup(hass, learner_entry)
    await registry.async_set([UNIT], "ar", "validated", "Ustadh")
    exported = registry.export()["records"]
    registry.local = {}
    assert not (await registry.async_get(UNIT, "ar")).trusted
    registry.bundled = parse_records(exported)
    assert (await registry.async_get(UNIT, "ar")).trusted


async def test_unknown_contents(hass: HomeAssistant, learner_entry: MockConfigEntry) -> None:
    """Unknown keys and languages have no state."""
    registry = await _setup(hass, learner_entry)
    for key, lang in (
        ("fiqh:nothing", "fr"),
        ("fiqh", "fr"),
        (UNIT, "de"),
        ("hadith:nawawi40:1", "fr"),  # not downloaded
        ("hadith:nothing:1", "fr"),
        ("tafsir:jalalayn:115:1", "fr"),
        ("tafsir:nothing:1:1", "fr"),
        ("tajweed:nuraniyah:605", "ar"),
        ("tajweed:nuraniyah:0", "ar"),
        ("tajweed:nuraniyah:1", "fr"),
        ("quran:surah:1", "ar"),
    ):
        assert await registry.async_get(key, lang) is None, key


async def test_expand(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Whole sets can be named."""
    aioclient_mock.get(
        DATA_URL.format(tafsir="jalalayn", lang="fr", surah=112),
        json={"entries": [{"from": 1, "to": 2, "text": "a"}, {"from": 3, "to": 4, "text": "b"}]},
    )
    registry = await _setup(hass, learner_entry)
    assert len(await registry.async_expand("fiqh:safina", "fr")) == 26
    assert len(await registry.async_expand("fiqh:safina.tahara", "fr")) == 10
    assert await registry.async_expand(UNIT, "fr") == [UNIT]
    assert len(await registry.async_expand("hadith:nawawi40", "fr")) == 42
    assert len(await registry.async_expand("hadith:nawawi40:1-10", "fr")) == 10
    assert await registry.async_expand("tajweed:nuraniyah:3-4", "ar") == [
        "tajweed:nuraniyah:3",
        "tajweed:nuraniyah:4",
    ]
    assert await registry.async_expand("tafsir:jalalayn:112", "fr") == [
        "tafsir:jalalayn:112:1",
        "tafsir:jalalayn:112:3",
    ]
    for item in (
        "fiqh:safin",
        "fiqh:",
        "hadith:nawawi40:43",
        "tajweed:nuraniyah:0-3",
        "tajweed:nothing",
        "tafsir:jalalayn",
        "tafsir:jalalayn:1-3",
        "tafsir:jalalayn:115",
        "quran:page:1",
        "",
    ):
        with pytest.raises(ValueError):
            await registry.async_expand(item, "fr")


async def test_tajweed_page(hass: HomeAssistant, learner_entry: MockConfigEntry) -> None:
    """The colours of a page are validated for one theme."""
    registry = await _setup(hass, learner_entry)
    await registry.async_set(["tajweed:nuraniyah:3"], "ar", "validated", "Ustadh")
    assert (await registry.async_get("tajweed:nuraniyah:3", "ar")).trusted
    assert not (await registry.async_get("tajweed:quran_com:3", "ar")).trusted


async def test_websocket(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    hass_ws_client,
    hass_admin_user,
) -> None:
    """The cards read and record states, and the review card walks a set."""
    await _setup(hass, learner_entry)
    client = await hass_ws_client(hass)

    async def ask(**msg):
        await client.send_json_auto_id(msg)
        answer = await client.receive_json()
        return answer.get("result") if answer["success"] else answer["error"]["code"]

    states = await ask(
        type="halaqa/validation/get", keys=[UNIT, "fiqh:nothing"], languages=["ar", "fr"]
    )
    assert states["can_validate"] is True
    assert set(states["states"]) == {UNIT}
    assert states["states"][UNIT]["fr"]["status"] == "draft"

    done = await ask(
        type="halaqa/validation/set",
        key=UNIT,
        language="fr",
        status="validated",
        by="Ustadh",
    )
    assert (done["state"]["by"], done["state"]["trusted"]) == ("Ustadh", True)
    record = hass.data[DATA_VALIDATION].local[UNIT]["fr"]
    assert record.entered_by == hass_admin_user.name

    assert (
        await ask(type="halaqa/validation/set", key="fiqh:x", language="fr", status="draft")
        == "unknown_item"
    )
    # « source » is not given by hand
    assert (
        await ask(type="halaqa/validation/set", key=UNIT, language="fr", status="source")
        == "invalid_format"
    )

    items = await ask(type="halaqa/validation/items", corpus="fiqh:safina", language="fr")
    assert len(items["items"]) == 26
    assert items["items"][0]["status"] == "validated"
    assert items["items"][1]["status"] == "draft"
    item = await ask(type="halaqa/validation/item", key=UNIT, language="fr")
    assert item["text_ar"] and item["text"].startswith("Louange")
    page = await ask(type="halaqa/validation/item", key="tajweed:nuraniyah:1", language="ar")
    assert len(page["verses"]) == 7
    assert page["theme"]["id"] == "nuraniyah"

    summary = await ask(type="halaqa/validation/summary")
    corpora = {c["id"]: c["languages"] for c in summary["corpora"]}
    assert corpora["fiqh:safina"]["fr"] == {
        "draft": 25,
        "reviewed": 0,
        "validated": 1,
        "source": 0,
        "total": 26,
    }
    assert corpora["tajweed:nuraniyah"]["ar"]["total"] == 604
    assert corpora["tafsir:jalalayn"]["fr"]["total"] is None


async def test_who_may_validate(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    hass_ws_client,
    hass_read_only_access_token,
    hass_read_only_user,
) -> None:
    """Administrators, and the people chosen in the options."""
    await _setup(hass, learner_entry)
    client = await hass_ws_client(hass, hass_read_only_access_token)
    msg = {
        "type": "halaqa/validation/set",
        "key": UNIT,
        "language": "fr",
        "status": "reviewed",
    }
    await client.send_json_auto_id(msg)
    assert (await client.receive_json())["error"]["code"] == "unauthorized"
    call = {"items": [UNIT], "languages": ["fr"], "status": "reviewed"}
    context = Context(user_id=hass_read_only_user.id)
    with pytest.raises(Unauthorized):
        await hass.services.async_call(
            DOMAIN, "validate", call, blocking=True, context=context
        )
    assert hass.data[DATA_VALIDATION].local == {}

    flow = await hass.config_entries.options.async_init(learner_entry.entry_id)
    assert flow["type"] is FlowResultType.FORM
    flow = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"validators": [hass_read_only_user.id]}
    )
    assert flow["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert learner_entry.state is config_entries.ConfigEntryState.LOADED

    await client.send_json_auto_id(msg)
    assert (await client.receive_json())["success"]
    await hass.services.async_call(DOMAIN, "validate", call, blocking=True, context=context)


async def test_actions(
    hass: HomeAssistant, learner_entry: MockConfigEntry, hass_admin_user
) -> None:
    """A whole set at once; a mistake records nothing; the report exports it all."""
    registry = await _setup(hass, learner_entry)
    context = Context(user_id=hass_admin_user.id)

    async def validate(items: list[str], languages: list[str], ctx=context, **extra):
        return await hass.services.async_call(
            DOMAIN,
            "validate",
            {"items": items, "languages": languages, "status": "validated", **extra},
            blocking=True,
            context=ctx,
            return_response=True,
        )

    result = await validate(["tajweed:nuraniyah:1-10"], ["ar"], by="Ustadh")
    assert result == {"recorded": {"ar": 10}}
    with pytest.raises(ServiceValidationError):
        await validate(["fiqh:safina", "fiqh:nothing"], ["fr"])
    assert not any(key.startswith("fiqh") for key in registry.local)
    # An automation has no user: the name is needed
    with pytest.raises(ServiceValidationError):
        await validate(["fiqh:safina"], ["fr"], ctx=Context())
    assert await validate(["fiqh:safina"], ["ar", "fr"], ctx=Context(), by="Ustadh") == {
        "recorded": {"ar": 26, "fr": 26}
    }

    report = await hass.services.async_call(
        DOMAIN, "validation_report", {}, blocking=True, return_response=True
    )
    assert len(report["records"]) == 36
    assert report["records"]["tajweed:nuraniyah:1"]["ar"]["by"] == "Ustadh"
    assert any(c["id"] == "fiqh:safina" for c in report["summary"])


async def test_tafsir_page_follows_the_records(
    hass: HomeAssistant,
    learner_entry: MockConfigEntry,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """The reading card no longer warns about an entry checked by a teacher."""
    aioclient_mock.get(
        DATA_URL.format(tafsir="jalalayn", lang="fr", surah=1),
        json={"entries": [{"from": a, "to": a, "text": f"t{a}"} for a in range(1, 8)]},
    )
    registry = await _setup(hass, learner_entry)
    await registry.async_set(["tafsir:jalalayn:1:2"], "fr", "validated", "Ustadh")
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "halaqa/page", "page": 1, "tafsir": "jalalayn", "tafsir_lang": "fr"}
    )
    entries = (await client.receive_json())["result"]["tafsir"]["entries"]
    assert [e["from"] for e in entries if e["reviewed"]] == [2]
    summary = {c["id"]: c["languages"] for c in await registry.async_summary()}
    assert summary["tafsir:jalalayn"]["fr"]["validated"] == 1
