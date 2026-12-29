"""Tests of the sira module: the Anbiya code, reading the life of the Prophet."""

from __future__ import annotations

import random
import re

import pytest
from homeassistant import config_entries
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa.anbiya_library import (
    LANGUAGES,
    SIRA_DIR,
    AnbiyaFormatError,
    Stories,
    load_stories,
)
from custom_components.halaqa.const import CONF_USER_ID, DOMAIN, SUBENTRY_LEARNER
from custom_components.halaqa.quiz import story_questions
from custom_components.halaqa.reminder import async_message

# The chapters shipped, in the order of the book, with their number of episodes
CHAPTERS = {
    "nasab": 6, "mawlid": 7, "rida": 9, "shabab": 9, "bisharat": 16,
    "wahy": 11, "awwalun": 14, "dawa": 11, "adha": 10, "mujadala": 7,
    "habasha": 10, "umar": 6, "hisar": 9, "naqd": 8, "tufayl": 10, "isra": 10, "qamar": 4,
    "wafat": 7, "taif": 8, "qabail": 7, "ansar": 8,
    "aqaba2": 9, "hijra": 7, "ghar": 6, "rihla": 7,
    "madina": 8, "annee1": 8, "masjid": 8,
    "ulfa": 8, "annee2": 9, "qibla": 8,
    "badr1": 13, "badr2": 10, "badr3": 9, "badr4": 10,
    "qalib": 9, "ghanima": 11, "fida": 8, "ahlbadr": 8,
    "zaynab": 6, "sawiq": 5, "an3": 9, "uhud": 8, "hamza": 5,
    "deroute": 7, "blessures": 8, "finuhud": 9, "martyrs": 8, "hamra": 7, "poemes": 6, "raji": 8, "maouna": 7, "nadir": 6, "riqa": 5, "annee4": 3,
    "khandaq": 7, "siege": 10, "qurayza": 5, "saad": 3, "poemesfosse": 4, "abirafi": 3,
    "najashi2": 3, "zaynabjahsh": 3, "an6": 4, "mustaliq": 4,
    "ifk": 4, "hudaybiya": 8,
    "an6fin": 7, "khaybar1": 7, "khaybar2": 8, "khaybar3": 8, "detach7": 8, "qada": 9, "khalid": 5, "mouta": 12, "umara": 10, "rois": 14, "salasil": 7, "fath1": 7, "marche": 7, "entree": 6, "kaaba": 8, "jadhima": 6, "sejour": 6, "hunayn": 5, "bataillehunayn": 9, "awtas": 5, "siegetaif": 8, "butinhawazin": 7, "jirana": 4, "umrajirana": 10, "tabuk": 13, "sejourtabuk": 9, "dirar": 8, "wafdthaqif": 8, "ibnubayy": 6, "wufud1": 8, "thumama": 9, "amir": 6, "adi": 7, "daws": 6, "jarir": 7, "laqit": 8, "asad": 11, "yaman": 8, "aliyaman": 6, "hajjadieu": 8, "ihram": 8, "talbiya": 10, "tawaf": 7, "arafa": 10, "muzdalifa": 7, "joursacrifice": 8, "minajours": 11, "ghadir": 5, "an11": 7, "maladie": 9, "imam": 6, "mort": 8, "saqifa": 9, "obseques": 5, "enterrement": 9, "condoleances": 6, "heritage": 4, "epouses": 8, "enfants": 4, "affranchis": 9, "servantes": 4, "serviteurs": 6, "scribes": 10, "objets": 7, "beaute": 9, "corps": 6, "description": 7, "caractere": 8, "generosite": 6, "ascetisme": 11, "adoration": 10, "coranpreuve": 9, "lune": 11, "pluie": 8, "eaux": 9, "lait": 11, "provisions": 9, "dattes": 10, "tronc": 11, "cailloux": 11, "loup": 7, "lezard": 5, "walis": 8, "soins": 6, "exaucees": 9, "rabbins": 11, "annonces": 9, "califes": 10, "avenir": 8, "troubles": 8, "petits": 8, "husayn": 8, "dynasties": 7, "douze": 7, "compare": 12, "khalil": 11, "kalim": 15, "idris": 11, "messie": 17}


@pytest.fixture(scope="module")
def sira() -> Stories:
    """The chapters shipped with Halaqa."""
    return load_stories(SIRA_DIR, "sira")


def test_bundled_chapters(sira: Stories) -> None:
    """Every episode is whole in every language, with three questions."""
    assert [p.id for p in sira.prophets] == list(CHAPTERS)
    assert sira.episode_ids == [
        f"{chapter}.{n:02}"
        for chapter, count in CHAPTERS.items()
        for n in range(1, count + 1)
    ]
    assert sira.key("nasab.01") == "sira:nasab.01"
    for episode in sira.episodes.values():
        assert set(episode.title) == set(LANGUAGES), episode.id
        assert not episode.blocks[0].folded, episode.id
        for language in LANGUAGES:
            assert episode.has_language(language), (episode.id, language)
            assert episode.validation[language] == "draft"
            made = story_questions("k", episode, language, "draft", random.Random(1))
            assert len(made) == 3, episode.id
            assert all(len(q.options) == 4 for q in made)
        for block in episode.blocks:
            assert block.page
            translated = {"fr", "en", "id"} <= set(block.text)
            assert translated or (block.kind == "more" and not block.text), episode.id
            assert block.folded == (block.kind != "text")
            assert block.text_ar.count("﴿") == block.text_ar.count("﴾")
            for text in block.text.values():
                assert not re.search(r"\{[^}]*\{|@\d|\{\d+:\d", text), episode.id
                assert text.count("{") == text.count("}"), episode.id


def test_formats_are_not_mixed() -> None:
    """A chapter of the sira is not a story of a prophet."""
    with pytest.raises(AnbiyaFormatError):
        load_stories(SIRA_DIR)


@pytest.fixture
def entry(hass: HomeAssistant, hass_admin_user) -> MockConfigEntry:
    """One person who follows both the anbiya and the sira modules."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Halaqa",
        data={},
        subentries_data=[
            ConfigSubentryData(
                subentry_type=SUBENTRY_LEARNER,
                title=f"{module.capitalize()} Cedric",
                unique_id=f"{module}:{hass_admin_user.id}",
                data={
                    "module": module,
                    CONF_USER_ID: hass_admin_user.id,
                    "language": "fr",
                    "days_per_episode": 1,
                },
            )
            for module in ("anbiya", "sira")
        ],
    )
    entry.add_to_hass(hass)
    return entry


async def test_sira_beside_anbiya(
    hass: HomeAssistant, entry: MockConfigEntry, hass_ws_client
) -> None:
    """Both modules of one person keep their own progress, card and quiz."""
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    sub = next(s for s in entry.subentries.values() if s.data["module"] == "sira")

    def state(domain: str, key: str):
        entity_id = er.async_get(hass).async_get_entity_id(
            domain, DOMAIN, f"{sub.subentry_id}_{key}"
        )
        assert entity_id, key
        return hass.states.get(entity_id)

    new = state("sensor", "sira_new_today")
    assert new.attributes["item"] == "sira:nasab.01"
    assert new.attributes["chapter"] == "nasab"
    assert "Les noms du Prophète" in new.state
    assert "Les noms" in await async_message(hass, entry.runtime_data, sub)

    client = await hass_ws_client(hass)

    async def ask(**msg):
        await client.send_json_auto_id(msg)
        return (await client.receive_json())["result"]

    status = await ask(type="halaqa/anbiya/status", module="sira")
    assert status["learner"]["new"] == "nasab.01"
    assert status["learner"]["read_entity_id"] == state("sensor", "sira_read").entity_id
    episode = await ask(
        type="halaqa/anbiya/episode", module="sira", episode="nasab.02", language="id"
    )
    assert episode["key"] == "sira:nasab.02"
    assert all(b["text"] for b in episode["episode"]["blocks"])

    button = state("button", "sira_mark_read").entity_id
    await hass.services.async_call("button", "press", {"entity_id": button}, blocking=True)
    assert state("sensor", "sira_read").state == "1"
    assert state("binary_sensor", "sira_done_today").state == "on"
    # Nothing was read in the other module
    other = await ask(type="halaqa/anbiya/status")
    assert other["learner"]["read"] == []

    quiz = await ask(type="halaqa/quiz/start", module="sira", count=10)
    assert {q["key"] for q in quiz["questions"]} == {"sira:nasab.01"}
    assert (await ask(type="halaqa/quiz/start", module="anbiya"))["state"] == "empty"

    summary = (await ask(type="halaqa/validation/summary"))["corpora"]
    nasab = next(c for c in summary if c["id"] == "sira:nasab")
    assert nasab["languages"]["fr"]["draft"] == CHAPTERS["nasab"]
    done = await ask(
        type="halaqa/validation/set", key="sira:nasab.01", language="fr", status="validated"
    )
    assert done["state"]["status"] == "validated"


async def test_flow(hass: HomeAssistant, hass_admin_user) -> None:
    """Add the module, then change it."""
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    flow = hass.config_entries.subentries
    result = await flow.async_init(
        (entry.entry_id, SUBENTRY_LEARNER), context={"source": config_entries.SOURCE_USER}
    )
    result = await flow.async_configure(result["flow_id"], {"next_step_id": "sira"})
    assert result["step_id"] == "sira"
    result = await flow.async_configure(
        result["flow_id"],
        {CONF_USER_ID: hass_admin_user.id, "language": "ar", "days_per_episode": 2},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    sub = next(iter(entry.subentries.values()))
    assert (sub.title, sub.unique_id) == (
        f"Sira {hass_admin_user.name}",
        f"sira:{hass_admin_user.id}",
    )
    result = await flow.async_init(
        (entry.entry_id, SUBENTRY_LEARNER),
        context={
            "source": config_entries.SOURCE_RECONFIGURE,
            "subentry_id": sub.subentry_id,
        },
    )
    assert result["step_id"] == "reconfigure_sira"
    await flow.async_configure(
        result["flow_id"], {"language": "fr", "days_per_episode": 1}
    )
    sub = next(iter(entry.subentries.values()))
    assert (sub.data["module"], sub.data["language"]) == ("sira", "fr")
