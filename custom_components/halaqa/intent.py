"""Assist intents: ask for one's progress, listen to a surah, stop it.

Used by the built-in agent (with custom sentences, see ``docs/assist``) and,
through :mod:`.llm`, by an LLM agent such as Claude. Every answer is a
sentence in the language of the request; the facts behind it are in the
response's speech slots, for the LLM.

**Who is asking?** The person named, else the Home Assistant user behind the
request (phone, browser), else the only person who follows the module. A voice
satellite does not know who speaks: with several people, Halaqa asks.

**Which speaker?** The one named, else the one in the room of the voice
satellite, else the default speaker of the person's hifz.
"""

from __future__ import annotations

import logging
from collections.abc import Iterable
from typing import Any, Final

import voluptuous as vol
from homeassistant.components.media_player import MediaPlayerEntityFeature
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant, State
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import intent

from .assist import (
    find_person,
    find_reciter,
    find_surah,
    language_of,
    passage_name,
    progress_text,
    say,
)
from .audio import DEFAULT_RECITER, MODE_PASSAGE, RECITERS, async_stop, playing
from .const import (
    CONF_MEDIA_PLAYER,
    CONF_RECITER,
    DOMAIN,
    MODULE_ANBIYA,
    MODULE_FIQH,
    MODULE_HADITH,
    MODULE_HIFZ,
    MODULE_KHATM,
    MODULE_SIRA,
    MODULES,
)
from .hifz import Passage

_LOGGER = logging.getLogger(__name__)

INTENT_GET_PROGRESS: Final = "HalaqaGetProgress"
INTENT_PLAY: Final = "HalaqaPlayRecitation"
INTENT_STOP: Final = "HalaqaStopRecitation"

MEDIA_PLAYER: Final = "media_player"


async def async_setup_intents(hass: HomeAssistant) -> None:
    """Register the intents (called by Home Assistant's intent integration)."""
    intent.async_register(hass, GetProgressHandler())
    intent.async_register(hass, PlayRecitationHandler())
    intent.async_register(hass, StopRecitationHandler())


class _Answer(Exception):
    """The request cannot be done as is: say why, or ask what is missing."""

    def __init__(self, key: str, **values: Any) -> None:
        super().__init__(key)
        self.key = key
        self.values = values


def loaded_runtime(hass: HomeAssistant) -> Any | None:
    """Return the runtime data of the Halaqa entry, None if not loaded."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data
    return None


class _HalaqaHandler(intent.IntentHandler):
    """Common part: answer in the language of the request, errors included."""

    async def async_handle(self, intent_obj: intent.Intent) -> intent.IntentResponse:
        """Handle the intent."""
        language = language_of(intent_obj.language or intent_obj.hass.config.language)
        slots = {
            key: slot["value"]
            for key, slot in self.async_validate_slots(intent_obj.slots).items()
        }
        response = intent_obj.create_response()
        try:
            runtime = loaded_runtime(intent_obj.hass)
            if runtime is None:
                raise _Answer("not_loaded")
            speech, facts = await self._async_answer(
                intent_obj, runtime, slots, language
            )
        except _Answer as err:
            response.async_set_error(
                intent.IntentResponseErrorCode.FAILED_TO_HANDLE,
                say(language, err.key, **err.values),
            )
            return response
        response.async_set_speech(speech)
        response.async_set_speech_slots(facts)
        return response

    async def _async_answer(
        self, intent_obj: intent.Intent, runtime: Any, slots: dict[str, Any], language: str
    ) -> tuple[str, dict[str, Any]]:
        """Do it, and return what to say and the facts behind it."""
        raise NotImplementedError


# --- Who is asking ---------------------------------------------------------


def _learners(runtime: Any, module: str) -> dict[str, Any]:
    """Return a module's learners, by subentry id."""
    # The khatm coordinator came first and has the plain name
    name = "coordinator" if module == MODULE_KHATM else module
    return getattr(runtime, name).data or {}


def _people(runtime: Any, modules: Iterable[str]) -> dict[str, str]:
    """Return the names of the people who follow one of the modules, by user id."""
    people: dict[str, str] = {}
    for module in modules:
        for learner in _learners(runtime, module).values():
            people.setdefault(learner.user_id, learner.name)
    return people


async def _async_person(
    intent_obj: intent.Intent, runtime: Any, name: str | None, modules: Iterable[str]
) -> str:
    """Return the user id of the person the request is about."""
    everyone = _people(runtime, MODULES)
    followers = _people(runtime, modules)
    if not followers:
        raise _Answer("no_people")
    if name:
        user_id = find_person(name, everyone)
        if user_id is None:
            raise _Answer(
                "unknown_person", name=name, names=", ".join(everyone.values())
            )
    else:
        user_id = intent_obj.context.user_id
        if user_id not in everyone:
            user = (
                await intent_obj.hass.auth.async_get_user(user_id) if user_id else None
            )
            # A real user who follows nothing is not the one person who does
            if len(followers) == 1 and (user is None or user.system_generated):
                return next(iter(followers))
            raise _Answer("who", names=", ".join(followers.values()))
    if user_id not in followers:
        raise _Answer("not_followed", name=everyone[user_id])
    return user_id


# --- Progress --------------------------------------------------------------


class GetProgressHandler(_HalaqaHandler):
    """« Où en suis-je de mon hifz ? »"""

    intent_type = INTENT_GET_PROGRESS
    description = (
        "Gets a person's progress in Halaqa and what is left to do today: Quran "
        "reading (khatm), Quran memorization and revision (hifz), hadiths, fiqh, "
        "stories of the prophets (anbiya), life of the Prophet Muhammad (sira). "
        "Use it for questions such as 'where am I in my hifz?' or 'what do I have "
        "to revise today?'"
    )
    slot_schema = {
        vol.Optional(
            "module",
            description="The module asked about. Omit it for all of them.",
        ): vol.In(MODULES),
        vol.Optional(
            "person",
            description=(
                "First name of the person asked about. Omit it when the speaker "
                "asks about themselves and has not said their name."
            ),
        ): cv.string,
    }

    async def _async_answer(
        self, intent_obj: intent.Intent, runtime: Any, slots: dict[str, Any], language: str
    ) -> tuple[str, dict[str, Any]]:
        modules = [slots["module"]] if slots.get("module") else MODULES
        user_id = await _async_person(
            intent_obj, runtime, slots.get("person"), modules
        )
        chapters = {c.number: c for c in await runtime.source.async_get_chapters()}
        texts: list[str] = []
        progress: list[dict[str, Any]] = []
        for module in modules:
            for learner in _learners(runtime, module).values():
                if learner.user_id != user_id:
                    continue
                facts = {
                    "module": module,
                    "person": learner.name,
                    **_FACTS[module](runtime, learner, language, chapters),
                }
                texts.append(progress_text(language, module, facts))
                progress.append(facts)
        return " ".join(texts), {"progress": progress}


def _iso(day: Any) -> str | None:
    return day.isoformat() if day else None


def _khatm_facts(runtime, learner, language, chapters) -> dict[str, Any]:
    khatm = learner.khatm
    if khatm is None:
        return {"position": None}
    return {
        "position": khatm.position,
        "page_count": khatm.page_count,
        "percent": khatm.progress,
        "finished": khatm.finished is not None,
        "portion_read_today": khatm.done_today,
        "left_from_page": None if khatm.done_today else khatm.next_page,
        "left_to_page": None if khatm.done_today else khatm.portion_to_page,
        "pages_ahead": khatm.schedule_delta_pages,
        "projected_end": _iso(khatm.projected_end),
    }


def _hifz_facts(runtime, learner, language, chapters) -> dict[str, Any]:
    status = learner.status

    def _name(passage: Passage) -> str:
        return _passage_name(language, chapters, passage)

    return {
        "percent": status.progress,
        "memorized_verses": status.memorized_verses,
        "memorized_surahs": len(status.memorized_surahs),
        "to_review_today": [_name(due.passage) for due in status.due],
        "to_learn_today": [_name(passage) for passage in status.new_passages],
        "next_review": _iso(status.next_review),
    }


def _hadith_facts(runtime, learner, language, chapters) -> dict[str, Any]:
    status = learner.status
    return {
        "collection": runtime.hadith.library(learner.collection).index.name(language),
        "percent": status.progress,
        "learned": len(status.learned),
        "total": status.total,
        "to_review_today": [
            say(language, "hadith_item", number=due.number) for due in status.due
        ],
        "to_learn_today": [say(language, "hadith_item", number=n) for n in status.new],
        "next_review": _iso(status.next_review),
    }


def _fiqh_facts(runtime, learner, language, chapters) -> dict[str, Any]:
    status, book = learner.status, learner.book
    if status is None or book is None:
        return {"total": None}

    def _title(unit_id: str) -> str:
        unit = book.units.get(unit_id)
        return unit.title_in(language) if unit else unit_id

    return {
        "book": book.title_in(language),
        "percent": status.progress,
        "learned": len(status.learned),
        "total": status.total,
        "to_review_today": [_title(due.unit_id) for due in status.due],
        "to_learn_today": [_title(unit_id) for unit_id in status.new],
        "next_review": _iso(status.next_review),
    }


def _anbiya_facts(runtime, learner, language, chapters) -> dict[str, Any]:
    status, stories = learner.status, learner.stories
    if status is None or stories is None:
        return {"total": None}
    return {
        "percent": status.progress,
        "read": len(status.read),
        "total": status.total,
        "to_read_today": [stories.titles(status.new, language)] if status.new else [],
        "next_episode_on": _iso(status.next_date),
    }


_FACTS: Final = {
    MODULE_KHATM: _khatm_facts,
    MODULE_HIFZ: _hifz_facts,
    MODULE_HADITH: _hadith_facts,
    MODULE_FIQH: _fiqh_facts,
    MODULE_ANBIYA: _anbiya_facts,
    MODULE_SIRA: _anbiya_facts,
}


def _passage_name(language: str, chapters: dict[int, Any], passage: Passage) -> str:
    return passage_name(
        language,
        chapters[passage.surah],
        passage.start,
        passage.end,
        passage.whole_surah,
    )


# --- Recitation ------------------------------------------------------------

PLAYER_SLOTS: Final = {
    vol.Optional(
        "player",
        description=(
            "Name or entity_id of the speaker (media player). Omit it when the "
            "user names none: the right one is chosen."
        ),
    ): cv.string,
    vol.Optional(
        "area", description="Room of the speaker, only if the user names one."
    ): cv.string,
    # Room of the voice satellite, filled in by Home Assistant
    vol.Optional("preferred_area_id"): cv.string,
}


class PlayRecitationHandler(_HalaqaHandler):
    """« Récite-moi Al-Mulk »."""

    intent_type = INTENT_PLAY
    description = (
        "Plays the recitation of a surah, or of some of its verses, by a reciter on "
        "a speaker. Without a surah: the passage the person has to memorize or "
        "revise today. Use it whenever the user asks to hear or to be recited the "
        "Quran."
    )
    slot_schema = {
        vol.Optional(
            "surah",
            description=(
                "Number of the surah, 1 to 114 (preferred), or its Arabic name. "
                "Omit it for the person's passage of the day."
            ),
        ): cv.string,
        vol.Optional(
            "start_verse",
            description="First verse, or the only one. Omit it for the whole surah.",
        ): vol.All(vol.Coerce(int), vol.Range(min=1, max=286)),
        vol.Optional(
            "end_verse", description="Last verse. Omit it for a single verse."
        ): vol.All(vol.Coerce(int), vol.Range(min=1, max=286)),
        vol.Optional(
            "repeat", description="Number of times to play it, if the user says so."
        ): vol.All(vol.Coerce(int), vol.Range(min=1, max=50)),
        vol.Optional(
            "reciter", description="Name of the reciter, only if the user names one."
        ): cv.string,
        vol.Optional(
            "person",
            description=(
                "First name of the person it is for. Omit it when the speaker has "
                "not said their name."
            ),
        ): cv.string,
        **PLAYER_SLOTS,
    }

    async def _async_answer(
        self, intent_obj: intent.Intent, runtime: Any, slots: dict[str, Any], language: str
    ) -> tuple[str, dict[str, Any]]:
        hass, hifz = intent_obj.hass, runtime.hifz
        chapters = await runtime.source.async_get_chapters()
        passage = _asked_passage(slots, chapters, language)

        reciter = None
        if asked := slots.get("reciter"):
            if (reciter := find_reciter(asked, RECITERS)) is None:
                raise _Answer(
                    "unknown_reciter", name=asked, names=", ".join(RECITERS.values())
                )

        # The person's hifz gives the reciter, the speaker and the passage of
        # the day; a surah can be heard without any
        subentry = None
        try:
            user_id = await _async_person(
                intent_obj, runtime, slots.get("person"), [MODULE_HIFZ]
            )
            subentry = hifz.subentry_for_user(user_id)
        except _Answer:
            if passage is None or slots.get("person"):
                raise
        settings = subentry.data if subentry else {}

        player = _speaker(intent_obj, slots, settings.get(CONF_MEDIA_PLAYER))
        try:
            key, _ = await hifz.async_play(
                subentry.subentry_id if subentry else None,
                passage.key if passage else None,
                player.entity_id,
                reciter,
                # A surah asked for is heard once; the passage of the day is
                # repeated as set for the hifz
                slots.get("repeat") or (1 if passage else None),
                MODE_PASSAGE if passage else None,
            )
        except ValueError as err:
            raise _Answer("no_passage") from err

        played = (await hifz.async_mushaf()).parse_key(key)
        reciter = reciter or settings.get(CONF_RECITER, DEFAULT_RECITER)
        facts = {
            "passage": _passage_name(
                language, {c.number: c for c in chapters}, played
            ),
            "reciter": RECITERS.get(reciter, reciter),
            "player": _player_name(hass, player),
        }
        return say(language, "playing", **facts), {
            **facts,
            "surah": played.surah,
            "entity_id": player.entity_id,
        }


def _asked_passage(
    slots: dict[str, Any], chapters: Any, language: str
) -> Passage | None:
    """Return the passage asked for, None for the passage of the day."""
    start, end = slots.get("start_verse"), slots.get("end_verse")
    if not (asked := slots.get("surah", "").strip()):
        if start or end:
            raise _Answer("verses_without_surah")
        return None
    chapter = find_surah(asked, chapters)
    if chapter is None:
        raise _Answer("unknown_surah", name=asked)
    if start is None and end is None:
        return Passage(chapter.number, 1, chapter.ayahs, whole_surah=True)
    # « verse 255 » alone is one verse, « up to verse 5 » starts at the first
    first = start or 1
    last = end or first
    if not first <= last <= chapter.ayahs:
        surah = passage_name(language, chapter, 1, chapter.ayahs, whole=True)
        raise _Answer("bad_verses", surah=surah, count=chapter.ayahs)
    return Passage(
        chapter.number, first, last, whole_surah=(first, last) == (1, chapter.ayahs)
    )


class StopRecitationHandler(_HalaqaHandler):
    """« Arrête la récitation »."""

    intent_type = INTENT_STOP
    description = (
        "Stops the recitation of the Quran started by Halaqa. Use it rather than "
        "stopping or pausing the media player."
    )
    slot_schema = {**PLAYER_SLOTS}

    async def _async_answer(
        self, intent_obj: intent.Intent, runtime: Any, slots: dict[str, Any], language: str
    ) -> tuple[str, dict[str, Any]]:
        hass = intent_obj.hass
        running = playing(hass)

        def _among(name: str | None, area: str | None) -> list[str]:
            matching = {s.entity_id for s in _matching_players(intent_obj, name, area)}
            return [entity_id for entity_id in running if entity_id in matching]

        if slots.get("player") or slots.get("area"):
            running = _among(slots.get("player"), slots.get("area"))
        elif room := slots.get("preferred_area_id"):
            # The recitation of this room, else every one
            running = _among(None, room) or running
        if not running:
            raise _Answer("nothing_playing")
        for entity_id in running:
            async_stop(hass, entity_id)
            try:
                await hass.services.async_call(
                    MEDIA_PLAYER,
                    "media_stop",
                    {"entity_id": entity_id},
                    blocking=True,
                    context=intent_obj.context,
                )
            except HomeAssistantError as err:
                # No « stop » on this player: the verse under way ends, no other
                _LOGGER.debug("Could not stop %s: %s", entity_id, err)
        return say(language, "stopped"), {"entity_ids": running}


# --- Which speaker ---------------------------------------------------------


def _area_of(hass: HomeAssistant, entity_id: str) -> str | None:
    """Return the area id of an entity, from itself or its device."""
    entry = er.async_get(hass).async_get(entity_id)
    if entry is None:
        return None
    if entry.area_id or not entry.device_id:
        return entry.area_id
    device = dr.async_get(hass).async_get(entry.device_id)
    return device.area_id if device else None


def _player_name(hass: HomeAssistant, state: State) -> str:
    """Name a speaker with its room: several often share the same name."""
    area_id = _area_of(hass, state.entity_id)
    area = ar.async_get(hass).async_get_area(area_id) if area_id else None
    if area is None or area.name.casefold() in state.name.casefold():
        return state.name
    return f"{state.name} ({area.name})"


def _matching_players(
    intent_obj: intent.Intent, name: str | None, area: str | None
) -> list[State]:
    """Return the players of a name or a room that the assistant may use."""
    result = intent.async_match_targets(
        intent_obj.hass,
        intent.MatchTargetsConstraints(
            name=name,
            area_name=area,
            domains={MEDIA_PLAYER},
            features=MediaPlayerEntityFeature.PLAY_MEDIA,
            assistant=intent_obj.assistant,
            allow_duplicate_names=True,
        ),
    )
    return list(result.states) if result.is_match else []


def _choose(
    intent_obj: intent.Intent, players: list[State], default: str | None
) -> State | None:
    """Pick one player among several, None when it is not obvious."""
    entity_reg = er.async_get(intent_obj.hass)
    if len(players) == 1:
        return players[0]
    for state in players:
        if state.entity_id == default:
            return state
    # The voice satellite's own speaker
    if intent_obj.device_id:
        own = [
            state
            for state in players
            if (entry := entity_reg.async_get(state.entity_id))
            and entry.device_id == intent_obj.device_id
        ]
        if len(own) == 1:
            return own[0]
    # A speaker rather than a television
    speakers = [s for s in players if s.attributes.get("device_class") == "speaker"]
    return speakers[0] if len(speakers) == 1 else None


def _speaker(
    intent_obj: intent.Intent, slots: dict[str, Any], default: str | None
) -> State:
    """Return the speaker to play on: named, else of the room, else the default."""
    hass = intent_obj.hass

    def _ready(states: list[State]) -> list[State]:
        return [s for s in states if s.state != STATE_UNAVAILABLE]

    def _which(states: list[State]) -> _Answer:
        # Same name, same room: only the entity id tells them apart
        names = [_player_name(hass, s) for s in states]
        return _Answer(
            "which_player",
            names=", ".join(
                f"{name} [{state.entity_id}]" if names.count(name) > 1 else name
                for name, state in zip(names, states, strict=True)
            ),
        )

    name, area = slots.get("player"), slots.get("area")
    if name or area:
        matching = _matching_players(intent_obj, name, area)
        if not (ready := _ready(matching)):
            if len(matching) == 1:
                raise _Answer("player_unavailable", player=matching[0].name)
            raise _Answer("unknown_player")
        if chosen := _choose(intent_obj, ready, default):
            return chosen
        raise _which(ready)

    here: list[State] = []
    if room := slots.get("preferred_area_id"):
        here = _ready(_matching_players(intent_obj, None, room))
        if chosen := _choose(intent_obj, here, default):
            return chosen
    if default:
        state = hass.states.get(default)
        if state is None or state.state == STATE_UNAVAILABLE:
            raise _Answer(
                "player_unavailable", player=state.name if state else default
            )
        return state
    if here:
        raise _which(here)
    raise _Answer("no_player")
