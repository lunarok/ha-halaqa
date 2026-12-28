"""Tests of the Assist intents, of the LLM tools and of the ready-made sentences."""

from __future__ import annotations

import shutil
from pathlib import Path
from string import Formatter
from unittest.mock import patch

import pytest
from homeassistant.components.homeassistant.exposed_entities import (
    async_expose_entity,
)
from homeassistant.components.media_player import MediaPlayerEntityFeature
from homeassistant.config_entries import ConfigSubentryData
from homeassistant.core import Context, HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import intent, llm
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    MockUser,
    async_mock_service,
)

from custom_components.halaqa import assist
from custom_components.halaqa.audio import RECITERS, async_stop, playing
from custom_components.halaqa.const import DOMAIN, MODULES
from custom_components.halaqa.hadith_coordinator import HadithCoordinator
from custom_components.halaqa.source import BundledMadaniSource

SENTENCES = Path(__file__).parent.parent / "docs" / "assist" / "custom_sentences"
FEATURES = MediaPlayerEntityFeature.PLAY_MEDIA | MediaPlayerEntityFeature.STOP


@pytest.fixture
async def chapters(hass: HomeAssistant):
    """The 114 surahs."""
    return await BundledMadaniSource().async_get_chapters()


# --- Names -----------------------------------------------------------------


async def test_every_surah_is_found_by_its_names(chapters) -> None:
    """Both names of every surah, and its number, lead to it and no other."""
    for c in chapters:
        assert assist.find_surah(c.name, chapters) == c, c.name
        assert assist.find_surah(c.name_ar, chapters) == c, c.name_ar
        assert assist.find_surah(f"sourate {c.number}", chapters) == c
    for number, names in assist.OTHER_NAMES.items():
        for name in names:
            assert assist.find_surah(name, chapters).number == number, name


@pytest.mark.parametrize(
    ("said", "number"),
    [
        ("Al Moulk", 67),
        ("la sourate al-mulk", 67),
        ("almulk", 67),
        ("Surah Al-Mulk", 67),
        ("سورة الملك", 67),
        ("67", 67),
        ("Al Fatiha", 1),
        ("Al-Fatihah", 1),
        ("la fatiha", 1),
        ("Al Baqarah", 2),
        ("Al Imran", 3),
        ("An-Nissa", 4),
        ("Youssouf", 12),
        ("Yusuf", 12),
        ("Al Kahf", 18),
        ("Mariam", 19),
        ("Taha", 20),
        ("Yassine", 36),
        ("Ya-Sin", 36),
        ("Ar-Rahman", 55),
        ("Al Waqi'a", 56),
        ("Al Waqiah", 56),
        ("Al-Qiyamah", 75),
        ("Al-A'la", 87),
        ("Al Ikhlass", 112),
        ("Al-Falaq", 113),
        ("An-Nas", 114),
    ],
)
async def test_surah_as_spoken(chapters, said: str, number: int) -> None:
    """French, English and Indonesian spellings are understood."""
    assert assist.find_surah(said, chapters).number == number


@pytest.mark.parametrize("said", ["", "115", "Bohemian Rhapsody", "la météo", "al"])
async def test_unknown_surah(chapters, said: str) -> None:
    """Halaqa asks again rather than reciting something else."""
    assert assist.find_surah(said, chapters) is None


def test_reciters() -> None:
    """A family name is enough."""
    for ident in RECITERS:
        assert assist.find_reciter(ident, RECITERS) == ident
    for said, ident in {
        "Al-Husary": "Husary_128kbps",
        "Alafasy": "Alafasy_128kbps",
        "Mishary Al Afasy": "Alafasy_128kbps",
        "Soudais": "Abdurrahmaan_As-Sudais_192kbps",
        "Minshawi": "Minshawy_Murattal_128kbps",
        "Al-Ghamidi": "Ghamadi_40kbps",
    }.items():
        assert assist.find_reciter(said, RECITERS) == ident, said
    assert assist.find_reciter("Johnny", RECITERS) is None


def test_people() -> None:
    """A first name, without its accents, finds one person only."""
    people = {"a": "Cédric Martin", "b": "Kenza", "c": "Aïcha A", "d": "Aïcha B"}
    assert assist.find_person("cedric", people) == "a"
    assert assist.find_person("Kenza", people) == "b"
    assert assist.find_person("Aicha", people) is None


def test_same_texts_in_every_language() -> None:
    """Every sentence exists in the 4 languages, with the same values."""

    def _fields(text: str) -> set[str | None]:
        return {f for _, f, _, _ in Formatter().parse(text) if f}

    english = assist._TEXTS["en"]
    for language in assist.LANGUAGES:
        texts = assist._TEXTS[language]
        assert texts.keys() == english.keys()
        for key, text in texts.items():
            assert _fields(text) == _fields(english[key]), (language, key)


# --- Intents ---------------------------------------------------------------


def _hifz(user_id: str, name: str, **data) -> ConfigSubentryData:
    return ConfigSubentryData(
        subentry_type="learner",
        title=f"Hifz {name}",
        unique_id=f"hifz:{user_id}",
        data={
            "module": "hifz",
            "user_id": user_id,
            "segment": "surah",
            "direction": "reverse",
            "new_per_day": 1,
            "max_interval": 30,
            "known_surahs": [114, 113, 112],
            **data,
        },
    )


def _khatm(user_id: str, name: str) -> ConfigSubentryData:
    return ConfigSubentryData(
        subentry_type="learner",
        title=f"Khatm {name}",
        unique_id=user_id,
        data={"user_id": user_id, "unit": "page", "pace": "days", "days": 30},
    )


async def _setup(hass: HomeAssistant, *subentries: ConfigSubentryData) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN, title="Halaqa", data={}, subentries_data=list(subentries)
    )
    entry.add_to_hass(hass)
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "intent", {})
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.fixture
def players(hass: HomeAssistant) -> dict[str, str]:
    """Two rooms: a lone speaker, then a television and a speaker."""
    entity_reg, area_reg = er.async_get(hass), ar.async_get(hass)
    result = {}
    for key, name, area, device_class in (
        ("bain", "Enceinte Google", "Salle de bain", "speaker"),
        ("salon", "Enceinte Google", "Salon", "speaker"),
        ("tele", "SHIELD", "Salon", "tv"),
    ):
        entry = entity_reg.async_get_or_create(
            "media_player",
            "test",
            key,
            suggested_object_id=key,
            original_name=name,
        )
        entity_reg.async_update_entity(
            entry.entity_id, area_id=area_reg.async_get_or_create(area).id
        )
        hass.states.async_set(
            entry.entity_id,
            "idle",
            {
                "friendly_name": name,
                "supported_features": FEATURES,
                "device_class": device_class,
            },
        )
        result[key] = entry.entity_id
    return result


@pytest.fixture
def played(hass: HomeAssistant):
    """Calls to the speakers. They never start: only the first verse is asked."""
    async_mock_service(hass, "media_player", "media_stop")
    yield async_mock_service(hass, "media_player", "play_media")
    async_stop(hass)


async def _ask(
    hass: HomeAssistant,
    intent_type: str,
    user_id: str | None = None,
    language: str = "fr",
    **slots,
) -> tuple[intent.IntentResponse, str]:
    response = await intent.async_handle(
        hass,
        "test",
        intent_type,
        {key: {"value": value} for key, value in slots.items()},
        context=Context(user_id=user_id),
        language=language,
    )
    await hass.async_block_till_done()
    return response, response.speech["plain"]["speech"]


def _failed(response: intent.IntentResponse) -> bool:
    return response.response_type is intent.IntentResponseType.ERROR


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_progress_of_the_asking_user(
    hass: HomeAssistant, hass_admin_user
) -> None:
    """« Où en suis-je de mon hifz ? » from one's own phone."""
    kenza = MockUser(name="Kenza").add_to_hass(hass)
    await _setup(
        hass,
        _hifz(hass_admin_user.id, "Cédric"),
        _khatm(hass_admin_user.id, "Cédric"),
        _hifz(kenza.id, "Kenza", known_surahs=[]),
    )
    response, speech = await _ask(
        hass, "HalaqaGetProgress", hass_admin_user.id, module="hifz"
    )
    assert not _failed(response)
    assert speech == (
        "Hifz Cédric : 0,24 % du Coran mémorisé. Versets : 15. Sourates entières : 3. "
        "À apprendre aujourd'hui : Al-Masad."
    )
    facts = response.speech_slots["progress"][0]
    assert facts["memorized_surahs"] == 3
    assert facts["to_learn_today"] == ["Al-Masad"]

    # Every module without one named, only this person's
    response, speech = await _ask(hass, "HalaqaGetProgress", hass_admin_user.id)
    assert [f["module"] for f in response.speech_slots["progress"]] == ["khatm", "hifz"]
    assert "Khatm Cédric : page 0 sur 604, 0 % lus." in speech
    assert "pages 1 à 21" in speech
    assert "Kenza" not in speech

    # Someone else, by name
    _, speech = await _ask(
        hass, "HalaqaGetProgress", hass_admin_user.id, module="hifz", person="kenza"
    )
    assert speech.startswith("Hifz Kenza : 0 %")
    # Kenza follows no khatm
    response, speech = await _ask(hass, "HalaqaGetProgress", kenza.id, module="khatm")
    assert _failed(response) and speech.startswith("Kenza ne suit pas")
    response, speech = await _ask(
        hass, "HalaqaGetProgress", hass_admin_user.id, person="Bob"
    )
    assert _failed(response) and "Cédric, Kenza" in speech


@pytest.mark.parametrize("language", assist.LANGUAGES)
async def test_progress_of_every_module(
    hass: HomeAssistant, hass_admin_user, language: str
) -> None:
    """Every module answers in every language."""
    uid = hass_admin_user.id
    others = [
        ConfigSubentryData(
            subentry_type="learner",
            title=f"{module.capitalize()} Cédric",
            unique_id=f"{module}:{uid}",
            data={"module": module, "user_id": uid, "language": "fr"},
        )
        for module in ("hadith", "fiqh", "anbiya", "sira")
    ]
    with patch.object(HadithCoordinator, "async_download_texts"):
        await _setup(hass, _khatm(uid, "Cédric"), _hifz(uid, "Cédric"), *others)
    response, speech = await _ask(hass, "HalaqaGetProgress", uid, language=language)
    assert not _failed(response)
    assert [f["module"] for f in response.speech_slots["progress"]] == MODULES
    assert speech.count("Cédric") == len(MODULES)
    assert "None" not in speech and "{" not in speech and "?." not in speech


async def test_unknown_speaker(hass: HomeAssistant, hass_admin_user) -> None:
    """A voice satellite has no user: one follower is enough, else ask."""
    kenza = MockUser(name="Kenza").add_to_hass(hass)
    visitor = MockUser(name="Visitor").add_to_hass(hass)
    await _setup(
        hass,
        _hifz(hass_admin_user.id, "Cédric"),
        _khatm(hass_admin_user.id, "Cédric"),
        _hifz(kenza.id, "Kenza"),
    )
    _, speech = await _ask(hass, "HalaqaGetProgress", module="khatm")
    assert speech.startswith("Khatm Cédric")
    response, speech = await _ask(hass, "HalaqaGetProgress", module="hifz")
    assert _failed(response) and speech == "Pour qui ? Cédric, Kenza."
    # A known user who follows nothing does not get someone else's progress
    response, _ = await _ask(hass, "HalaqaGetProgress", visitor.id, module="khatm")
    assert _failed(response)
    response, _ = await _ask(hass, "HalaqaGetProgress", module="fiqh")
    assert _failed(response)


async def test_not_loaded(hass: HomeAssistant, hass_admin_user) -> None:
    """The intents outlive the entry: they say so."""
    entry = await _setup(hass, _hifz(hass_admin_user.id, "Cédric"))
    assert await hass.config_entries.async_unload(entry.entry_id)
    response, speech = await _ask(hass, "HalaqaGetProgress", hass_admin_user.id)
    assert _failed(response) and speech == "Halaqa n'est pas prêt."


async def test_recite_on_the_default_speaker(
    hass: HomeAssistant, hass_admin_user, players, played
) -> None:
    """« Récite-moi Al-Mulk »: once, with the reciter and speaker of the hifz."""
    await _setup(
        hass,
        _hifz(
            hass_admin_user.id,
            "Cédric",
            media_player=players["bain"],
            reciter="Alafasy_128kbps",
            repeat=5,
            play_mode="verse",
        ),
    )
    response, speech = await _ask(
        hass, "HalaqaPlayRecitation", hass_admin_user.id, surah="Al Moulk"
    )
    assert speech == (
        "Al-Mulk, par Mishary Rashid Alafasy, sur Enceinte Google (Salle de bain)."
    )
    assert response.speech_slots["surah"] == 67
    assert played[0].data["entity_id"] == players["bain"]
    assert played[0].data["media_content_id"].endswith("Alafasy_128kbps/001001.mp3")
    assert playing(hass) == [players["bain"]]

    # Stop it
    _, speech = await _ask(hass, "HalaqaStopRecitation")
    assert speech == "La récitation est arrêtée."
    assert playing(hass) == []
    response, _ = await _ask(hass, "HalaqaStopRecitation")
    assert _failed(response)


@pytest.mark.freeze_time("2026-12-01 10:00:00+00:00")
async def test_recite_verses_and_passage_of_the_day(
    hass: HomeAssistant, hass_admin_user, players, played
) -> None:
    """Some verses, one verse, or the passage to learn today."""
    await _setup(
        hass, _hifz(hass_admin_user.id, "Cédric", media_player=players["bain"])
    )
    uid = hass_admin_user.id
    _, speech = await _ask(
        hass, "HalaqaPlayRecitation", uid, surah="2", start_verse=255, reciter="Sudais"
    )
    assert speech.startswith("Al-Baqara (verset 255), par Abdurrahman As-Sudais")
    assert played[-1].data["media_content_id"].endswith("/002255.mp3")
    _, speech = await _ask(
        hass, "HalaqaPlayRecitation", uid, surah="67", start_verse=1, end_verse=5
    )
    assert speech.startswith("Al-Mulk (versets 1 à 5)")
    _, speech = await _ask(hass, "HalaqaPlayRecitation", uid)
    assert speech.startswith("Al-Masad, ")

    count = len(played)
    for slots in (
        {"surah": "Bohemian Rhapsody"},
        {"surah": "67", "start_verse": 31},
        {"surah": "67", "start_verse": 5, "end_verse": 2},
        {"start_verse": 2},
        {"surah": "67", "reciter": "Johnny"},
        {"surah": "67", "person": "Bob"},
        {"surah": "67", "player": "Chaîne hifi"},
    ):
        response, _ = await _ask(hass, "HalaqaPlayRecitation", uid, **slots)
        assert _failed(response), slots
    assert len(played) == count


async def test_which_speaker(
    hass: HomeAssistant, hass_admin_user, players, played
) -> None:
    """Named, else of the satellite's room, else the default, else ask."""
    await _setup(
        hass, _hifz(hass_admin_user.id, "Cédric", media_player=players["bain"])
    )
    salon = ar.async_get(hass).async_get_area_by_name("Salon").id
    uid = hass_admin_user.id

    async def _where(user_id: str | None = uid, **slots) -> str:
        response, speech = await _ask(
            hass, "HalaqaPlayRecitation", user_id, surah="112", **slots
        )
        return speech if _failed(response) else response.speech_slots["entity_id"]

    # The room of the satellite comes before the default; not the television
    assert await _where(preferred_area_id=salon) == players["salon"]
    assert await _where(area="Salon") == players["salon"]
    assert await _where(player="shield") == players["tele"]
    assert await _where(player=players["tele"]) == players["tele"]
    # Two speakers of the same name: the default one, or the room asked for
    assert await _where(player="Enceinte Google") == players["bain"]
    assert await _where(player="Enceinte Google", area="Salon") == players["salon"]

    hass.states.async_set(players["bain"], "unavailable", {"friendly_name": "Bain"})
    assert await _where() == "L'enceinte Bain n'est pas disponible."


async def test_recite_for_anyone(
    hass: HomeAssistant, hass_admin_user, players, played
) -> None:
    """A surah can be heard without a hifz, but Halaqa needs a speaker."""
    kenza = MockUser(name="Kenza").add_to_hass(hass)
    await _setup(
        hass,
        _hifz(hass_admin_user.id, "Cédric"),
        _hifz(kenza.id, "Kenza"),
    )
    _, speech = await _ask(
        hass, "HalaqaPlayRecitation", surah="112", area="Salle de bain"
    )
    assert speech.startswith("Al-Ikhlaas, par Mahmoud Khalil Al-Husary, sur ")
    response, speech = await _ask(hass, "HalaqaPlayRecitation", surah="112")
    assert _failed(response) and speech.startswith("Sur quelle enceinte ?")
    response, speech = await _ask(
        hass, "HalaqaPlayRecitation", surah="112", player="Enceinte Google"
    )
    assert _failed(response)
    assert "(Salle de bain)" in speech and "(Salon)" in speech
    # The passage of the day needs to know whose
    response, speech = await _ask(hass, "HalaqaPlayRecitation", area="Salle de bain")
    assert _failed(response) and speech.startswith("Pour qui ?")


# --- LLM agent -------------------------------------------------------------


async def test_llm_tools(
    hass: HomeAssistant, hass_admin_user, players, played
) -> None:
    """An agent such as Claude gets the three tools with the Assist API."""
    pytest.importorskip("homeassistant.components.llm")
    entry = await _setup(
        hass, _hifz(hass_admin_user.id, "Cédric", media_player=players["bain"])
    )
    assert await async_setup_component(hass, "llm", {})
    context = llm.LLMContext(
        platform="test",
        context=Context(user_id=hass_admin_user.id),
        language="fr",
        assistant="conversation",
        device_id=None,
    )
    api = await llm.async_get_api(hass, llm.LLM_API_ASSIST, context)
    tools = {t.name: t for t in api.tools if t.name.startswith("halaqa__")}
    assert set(tools) == {
        "halaqa__HalaqaGetProgress",
        "halaqa__HalaqaPlayRecitation",
        "halaqa__HalaqaStopRecitation",
    }
    assert "halaqa__HalaqaPlayRecitation" in api.api_prompt
    # The satellite's room is not for the LLM to fill in
    schema = tools["halaqa__HalaqaPlayRecitation"].parameters.schema
    assert "surah" in schema and "preferred_area_id" not in schema

    result = await api.async_call_tool(
        llm.ToolInput("halaqa__HalaqaGetProgress", {"module": "hifz"})
    )
    assert "Hifz Cédric" in result.data["speech"]["plain"]["speech"]
    assert result.data["speech_slots"]["progress"][0]["module"] == "hifz"
    # An LLM may send a number, and blanks for what it leaves out
    result = await api.async_call_tool(
        llm.ToolInput(
            "halaqa__HalaqaPlayRecitation", {"surah": 67, "reciter": "", "area": None}
        )
    )
    assert result.data["speech_slots"]["passage"] == "Al-Mulk"
    # Only speakers exposed to the assistant can be named
    async_expose_entity(hass, "conversation", players["tele"], False)
    result = await api.async_call_tool(
        llm.ToolInput("halaqa__HalaqaPlayRecitation", {"surah": 67, "player": "SHIELD"})
    )
    assert result.data["response_type"] == "error"

    assert await hass.config_entries.async_unload(entry.entry_id)
    api = await llm.async_get_api(hass, llm.LLM_API_ASSIST, context)
    assert not [t for t in api.tools if t.name.startswith("halaqa__")]


# --- Built-in agent --------------------------------------------------------


@pytest.mark.parametrize(
    ("language", "progress", "recite", "stop"),
    [
        ("fr", "Où en suis-je de mon hifz ?", "Récite-moi Al-Mulk", "Arrête la récitation"),
        ("en", "Where am I in my hifz?", "Recite Al-Mulk", "Stop the recitation"),
        ("id", "Sampai mana hafalan saya?", "Bacakan surah Al-Mulk", "Hentikan bacaan"),
        ("ar", "أين وصلت في الحفظ؟", "اتل سورة الملك", "أوقف التلاوة"),
    ],
)
async def test_ready_made_sentences(
    hass: HomeAssistant, hass_admin_user, players, played, tmp_path,
    language: str, progress: str, recite: str, stop: str,
) -> None:
    """The files of docs/assist work with the built-in agent."""
    pytest.importorskip("hassil")
    pytest.importorskip("home_assistant_intents")
    hass.config.config_dir = str(tmp_path)
    shutil.copytree(SENTENCES, tmp_path / "custom_sentences")
    await _setup(
        hass, _hifz(hass_admin_user.id, "Cédric", media_player=players["bain"])
    )
    assert await async_setup_component(hass, "conversation", {})
    from homeassistant.components import conversation

    async def _say(text: str) -> intent.IntentResponse:
        result = await conversation.async_converse(
            hass, text, None, Context(user_id=hass_admin_user.id), language=language
        )
        await hass.async_block_till_done()
        assert not _failed(result.response), result.response.speech
        return result.response

    response = await _say(progress)
    assert response.speech_slots["progress"][0]["module"] == "hifz"
    assert "Hifz Cédric" in response.speech["plain"]["speech"]
    response = await _say(recite)
    assert response.speech_slots["surah"] == 67
    await _say(stop)
    assert playing(hass) == []
