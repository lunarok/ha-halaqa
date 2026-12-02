"""Tests of the hadith entities, download, services and card API in Home Assistant."""

from __future__ import annotations

from unittest.mock import patch

import pytest
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.halaqa.const import CONF_USER_ID, DOMAIN, SUBENTRY_LEARNER
from custom_components.halaqa.hadith_library import API, CollectionIndex


@pytest.fixture
def hadith_entry(hass: HomeAssistant, hass_admin_user) -> MockConfigEntry:
    """A Halaqa entry with the 40 hadiths for the admin user, in French."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Cedric",
                unique_id=f"hadith:{hass_admin_user.id}",
                data={
                    "module": "hadith",
                    CONF_USER_ID: hass_admin_user.id,
                    "language": "fr",
                    "days_per_hadith": 7,
                    "max_interval": 60,
                    "known_hadiths": [1, 2],
                },
            )
        ],
    )
    entry.add_to_hass(hass)
    return entry


def _mock_hadeethenc(aioclient_mock: AiohttpClientMocker, language: str = "fr") -> None:
    for number, hadeeth_id in CollectionIndex.load().ids.items():
        aioclient_mock.get(
            f"{API}/hadeeths/one/?language={language}&id={hadeeth_id}",
            json={
                "id": str(hadeeth_id),
                "title": f"Titre {number}",
                "hadeeth": f"Texte {number}",
                "attribution": "Rapporté par Muslim",
                "grade": "Authentique",
                "explanation": f"Explication {number}",
                "hints": [f"Enseignement {number}"],
                "hadeeth_ar": f"عن عمر قال: «نص {number} الحديث»",
                "explanation_ar": "شرح",
                "hints_ar": ["فائدة"],
                "words_meanings_ar": [],
                "attribution_ar": "رواه مسلم",
                "grade_ar": "صحيح",
                "categories": ["1"],
                "translations": ["ar", "fr"],
            },
        )


def _entity_id(hass: HomeAssistant, entry: MockConfigEntry, domain: str, key: str) -> str:
    sub_id = next(iter(entry.subentries))
    entity_id = er.async_get(hass).async_get_entity_id(domain, DOMAIN, f"{sub_id}_{key}")
    assert entity_id
    return entity_id


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hadith_setup_download_and_review(
    hass: HomeAssistant,
    hadith_entry: MockConfigEntry,
    hass_admin_user,
    aioclient_mock: AiohttpClientMocker,
    hass_storage,
) -> None:
    """Known hadiths are imported, texts downloaded unchanged, grades applied."""
    _mock_hadeethenc(aioclient_mock)
    assert await hass.config_entries.async_setup(hadith_entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)

    sub = next(iter(hadith_entry.subentries.values()))
    assert "known_hadiths" not in sub.data

    # Downloaded once, in French only, and stored as sent
    assert aioclient_mock.call_count == 42
    stored = hass_storage["halaqa_hadith_nawawi40_fr"]["data"]
    assert stored["hadiths"]["3"]["hadeeth"] == "Texte 3"
    assert "categories" not in stored["hadiths"]["3"]

    new = _entity_id(hass, hadith_entry, "sensor", "hadith_new_today")
    learned = _entity_id(hass, hadith_entry, "sensor", "hadith_learned")
    done = _entity_id(hass, hadith_entry, "binary_sensor", "hadith_done_today")
    assert hass.states.get(learned).state == "2"
    assert hass.states.get(new).state == "3"
    assert hass.states.get(new).attributes["item"] == "hadith:nawawi40:3"
    assert hass.states.get(done).state == "off"

    # No hifz for this user: a review without item goes to the hadiths
    ctx = Context(user_id=hass_admin_user.id)
    await hass.services.async_call(
        DOMAIN, "review", {"grade": "good"}, blocking=True, context=ctx
    )
    assert hass.states.get(learned).state == "3"
    assert hass.states.get(done).state == "on"

    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "review", {"grade": "good"}, blocking=True, context=ctx
        )
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN,
            "review",
            {"grade": "good", "item": "hadith:nawawi40:99"},
            blocking=True,
            context=ctx,
        )

    await hass.services.async_call(
        DOMAIN, "remove_review", {"item": "hadith:nawawi40:3"}, blocking=True, context=ctx
    )
    assert hass.states.get(learned).state == "2"

    await hass.services.async_call(
        DOMAIN, "mark_memorized", {"hadiths": [3, 4]}, blocking=True, context=ctx
    )
    assert hass.states.get(learned).state == "4"
    # Hadith 3 was recited today: the next new one (5) comes in a week
    assert hass.states.get(new).state == "unknown"
    assert hass.states.get(new).attributes["next_new"] == "2026-12-08"


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hadith_websocket(
    hass: HomeAssistant,
    hadith_entry: MockConfigEntry,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """The card gets today's work, titles, a hadith's texts, and can grade it."""
    _mock_hadeethenc(aioclient_mock)
    assert await hass.config_entries.async_setup(hadith_entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)
    client = await hass_ws_client(hass)

    await client.send_json_auto_id({"type": "halaqa/hadith/status"})
    res = await client.receive_json()
    assert res["success"]
    result = res["result"]
    assert result["learner"]["new"] == [{"number": 3, "key": "hadith:nawawi40:3"}]
    assert result["learner"]["learned"] == [1, 2]
    # Bundled short titles, in the learner's language
    assert result["titles"]["3"] == "Les cinq piliers de l'islam"
    assert result["collection"]["count"] == 42

    await client.send_json_auto_id({"type": "halaqa/hadith/text", "number": 3})
    res = await client.receive_json()
    assert res["success"]
    text = res["result"]
    assert text["state"] == "ready"
    assert text["hadith"]["hadeeth_ar"] == "عن عمر قال: «نص 3 الحديث»"
    assert text["hadith"]["explanation"] == "Explication 3"
    assert text["source"] == "HadeethEnc.com"
    assert text["arabic_only"] is False

    # Arabic only: the Arabic short titles
    aioclient_mock.clear_requests()
    _mock_hadeethenc(aioclient_mock, "en")
    await client.send_json_auto_id({"type": "halaqa/hadith/status", "language": "ar"})
    res = await client.receive_json()
    await hass.async_block_till_done(wait_background_tasks=True)
    await client.send_json_auto_id({"type": "halaqa/hadith/status", "language": "ar"})
    res = await client.receive_json()
    assert res["result"]["titles"]["3"] == "بني الإسلام على خمس"
    await client.send_json_auto_id(
        {"type": "halaqa/hadith/text", "number": 3, "language": "ar"}
    )
    res = await client.receive_json()
    assert res["result"]["arabic_only"] is True
    assert res["result"]["downloaded_language"] == "en"

    await client.send_json_auto_id(
        {"type": "halaqa/hadith/review", "key": "hadith:nawawi40:3", "grade": "hesitant"}
    )
    res = await client.receive_json()
    assert res["success"]
    assert res["result"]["learner"]["done_today"] is True

    await client.send_json_auto_id(
        {"type": "halaqa/hadith/review", "key": "hadith:nawawi40:0", "grade": "good"}
    )
    res = await client.receive_json()
    assert not res["success"]


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hadith_download_error(
    hass: HomeAssistant,
    hadith_entry: MockConfigEntry,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Without HadeethEnc, the module works and the card says the texts are missing."""
    for hadeeth_id in CollectionIndex.load().ids.values():
        aioclient_mock.get(
            f"{API}/hadeeths/one/?language=fr&id={hadeeth_id}", status=429
        )
    with patch("custom_components.halaqa.hadith_library.RETRIES", 1):
        assert await hass.config_entries.async_setup(hadith_entry.entry_id)
        await hass.async_block_till_done(wait_background_tasks=True)
        learned = _entity_id(hass, hadith_entry, "sensor", "hadith_learned")
        assert hass.states.get(learned).state == "2"

        client = await hass_ws_client(hass)
        await client.send_json_auto_id({"type": "halaqa/hadith/text", "number": 1})
        res = await client.receive_json()
        assert res["result"]["hadith"] is None
        assert res["result"]["state"] == "error"


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_hadith_reconfigure_adds_known_hadiths(
    hass: HomeAssistant,
    hadith_entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Reconfiguring offers the hadiths not yet learned, with their titles."""
    from homeassistant import config_entries
    from homeassistant.data_entry_flow import FlowResultType

    from custom_components.halaqa.const import SUBENTRY_LEARNER

    _mock_hadeethenc(aioclient_mock)
    hass.config.language = "fr"
    assert await hass.config_entries.async_setup(hadith_entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)
    sub = next(iter(hadith_entry.subentries.values()))
    learned = _entity_id(hass, hadith_entry, "sensor", "hadith_learned")
    assert hass.states.get(learned).state == "2"

    result = await hass.config_entries.subentries.async_init(
        (hadith_entry.entry_id, SUBENTRY_LEARNER),
        context={"source": config_entries.SOURCE_RECONFIGURE, "subentry_id": sub.subentry_id},
    )
    assert result["step_id"] == "reconfigure_hadith"
    options = result["data_schema"].schema["known_hadiths"].config["options"]
    assert [o["value"] for o in options][:2] == ["3", "4"]
    assert len(options) == 40
    assert options[0]["label"] == "3. Les cinq piliers de l'islam"

    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"],
        {
            "language": "fr",
            "days_per_hadith": 7,
            "max_interval": 60,
            "known_hadiths": ["3", "40"],
        },
    )
    assert result["type"] is FlowResultType.ABORT
    await hass.async_block_till_done(wait_background_tasks=True)

    sub = hadith_entry.subentries[sub.subentry_id]
    assert "known_hadiths" not in sub.data
    assert hass.states.get(learned).state == "4"


def _mock_collection(
    aioclient_mock: AiohttpClientMocker,
    collection: str,
    language: str,
    missing: frozenset[int] = frozenset(),
) -> None:
    """Mock a collection's hadiths; those in ``missing`` are not translated."""
    index = CollectionIndex.load_collection(collection)
    for number, hadeeth_id in index.ids.items():
        url = f"{API}/hadeeths/one/?language={language}&id={hadeeth_id}"
        if number in missing:
            aioclient_mock.get(url, status=404)
            continue
        aioclient_mock.get(
            url,
            json={
                "id": str(hadeeth_id),
                "title": f"{language} {number}",
                "hadeeth": f"{language} text {number}",
                "hadeeth_ar": f"نص {number}",
            },
        )


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_several_collections(
    hass: HomeAssistant,
    hass_admin_user,
    hass_ws_client,
    aioclient_mock: AiohttpClientMocker,
    hass_storage,
) -> None:
    """A user follows two collections, each with its own device and numbers."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Hadith Cedric",
                unique_id=f"hadith:{hass_admin_user.id}",
                data={"module": "hadith", CONF_USER_ID: hass_admin_user.id, "language": "id"},
            ),
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title="Hadith Cedric (Ibn Rajab)",
                unique_id=f"hadith:ibn_rajab:{hass_admin_user.id}",
                data={
                    "module": "hadith",
                    CONF_USER_ID: hass_admin_user.id,
                    "collection": "ibn_rajab",
                    "language": "id",
                    "known_hadiths": [43],
                },
            ),
        ],
    )
    entry.add_to_hass(hass)
    _mock_collection(aioclient_mock, "nawawi40", "id")
    # Hadith 46 is not translated into Indonesian yet: English instead
    _mock_collection(aioclient_mock, "ibn_rajab", "id", frozenset({46}))
    _mock_collection(aioclient_mock, "ibn_rajab", "en")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done(wait_background_tasks=True)

    stored = hass_storage["halaqa_hadith_ibn_rajab_id"]["data"]
    assert stored["hadiths"]["46"]["hadeeth"] == "en text 46"
    assert stored["hadiths"]["47"]["hadeeth"] == "id text 47"
    assert stored["fallback"] == {"46": "en"}
    assert len(hass_storage["halaqa_hadith_nawawi40_id"]["data"]["hadiths"]) == 42

    nawawi, rajab = entry.subentries.values()
    ent_reg = er.async_get(hass)
    new_rajab = ent_reg.async_get_entity_id(
        "sensor", DOMAIN, f"{rajab.subentry_id}_hadith_new_today"
    )
    learned_rajab = ent_reg.async_get_entity_id(
        "sensor", DOMAIN, f"{rajab.subentry_id}_hadith_learned"
    )
    new_nawawi = ent_reg.async_get_entity_id(
        "sensor", DOMAIN, f"{nawawi.subentry_id}_hadith_new_today"
    )
    assert hass.states.get(new_nawawi).state == "1"
    assert hass.states.get(new_rajab).state == "44"
    assert hass.states.get(new_rajab).attributes["item"] == "hadith:ibn_rajab:44"
    assert hass.states.get(learned_rajab).attributes["total"] == 8

    # The item names its collection: the review goes to the right device
    ctx = Context(user_id=hass_admin_user.id)
    await hass.services.async_call(
        DOMAIN,
        "review",
        {"grade": "good", "item": "hadith:ibn_rajab:44"},
        blocking=True,
        context=ctx,
    )
    assert hass.states.get(learned_rajab).state == "2"
    assert hass.states.get(new_nawawi).state == "1"
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN,
            "review",
            {"grade": "good", "item": "hadith:ibn_rajab:3"},
            blocking=True,
            context=ctx,
        )

    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "halaqa/hadith/status", "subentry_id": rajab.subentry_id}
    )
    res = await client.receive_json()
    result = res["result"]
    assert result["collection"]["id"] == "ibn_rajab"
    assert result["collection"]["numbers"] == list(range(43, 51))
    assert result["collection"]["name"] == "Delapan hadits tambahan Ibnu Rajab"
    assert result["learner"]["learned"] == [43, 44]
    assert result["titles"]["46"] == "Setiap yang memabukkan itu haram"
    assert {item["collection"] for item in result["learners"]} == {"nawawi40", "ibn_rajab"}

    await client.send_json_auto_id(
        {
            "type": "halaqa/hadith/text",
            "number": 46,
            "collection": "ibn_rajab",
            "subentry_id": rajab.subentry_id,
        }
    )
    res = await client.receive_json()
    text = res["result"]
    assert text["key"] == "hadith:ibn_rajab:46"
    assert text["language"] == "id"
    assert text["text_language"] == "en"
    assert text["hadith"]["hadeeth"] == "en text 46"

    # A number outside the collection
    await client.send_json_auto_id(
        {"type": "halaqa/hadith/text", "number": 3, "collection": "ibn_rajab"}
    )
    res = await client.receive_json()
    assert not res["success"]


def test_bundled_collections() -> None:
    """Every collection loads, with unique ids and short titles in 4 languages."""
    from custom_components.halaqa.hadith_library import COLLECTIONS

    for collection in COLLECTIONS:
        index = CollectionIndex.load_collection(collection)
        assert index.collection == collection
        assert len(set(index.ids.values())) == len(index.ids), collection
        assert set(index.names) == {"fr", "en", "id", "ar"}
        for number in index.numbers:
            assert set(index.titles[number]) == {"fr", "en", "id", "ar"}, number
    assert CollectionIndex.load_collection("ibn_rajab").numbers == tuple(range(43, 51))
    bulugh = CollectionIndex.load_collection("bulugh_jami")
    assert bulugh.refs[1] == "Bulugh al-Maram 1437"
