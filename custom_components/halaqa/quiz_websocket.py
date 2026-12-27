"""WebSocket API of the quiz, shared by the Hifz, Hadith, Fiqh and Anbiya cards.

The card asks for the questions with their answers and corrects them itself,
then sends the points: nothing is kept in Home Assistant while a quiz is in
progress, and leaving it halfway records nothing.
"""

from __future__ import annotations

import random
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util
from homeassistant.util.hass_dict import HassKey

from .anbiya import PREFIX as ANBIYA_PREFIX
from .anbiya import episode_id_of, episode_key
from .const import DOMAIN, MODULE_ANBIYA, MODULE_FIQH, MODULE_HADITH, MODULE_HIFZ
from .fiqh import PREFIX as FIQH_PREFIX
from .fiqh import unit_id_of, unit_key
from .fiqh_library import LANGUAGES, VALIDATION_DRAFT, VALIDATION_SOURCE
from .hadith_library import STATE_MISSING, STATE_READY
from .hifz import PREFIX as QURAN_PREFIX
from .hifz_coordinator import HifzCoordinator
from .models import LearnerData, ReviewItem
from .quiz import (
    DEFAULT_COUNT,
    MAX_COUNT,
    Maker,
    QuranQuiz,
    bring_forward,
    fiqh_questions,
    hadith_questions,
    last_quizzes,
    learned_items,
    make_quiz,
    read_items,
    record_quiz,
    story_questions,
)
from .validation import async_get_validation
from .websocket import split_basmala

DATA_QURAN_QUIZ: HassKey[QuranQuiz] = HassKey(f"{DOMAIN}_quran_quiz")

STATE_EMPTY = "empty"

QUIZ_MODULES = (MODULE_HIFZ, MODULE_HADITH, MODULE_FIQH, MODULE_ANBIYA)
_TARGET = {
    vol.Required("module"): vol.In(QUIZ_MODULES),
    vol.Optional("subentry_id"): str,
}


@callback
def async_setup_quiz_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_quiz_history)
    websocket_api.async_register_command(hass, ws_quiz_start)
    websocket_api.async_register_command(hass, ws_quiz_finish)
    websocket_api.async_register_command(hass, ws_quiz_revise)


@dataclass(frozen=True, slots=True)
class _Target:
    """Whose quiz it is, and on what."""

    coordinator: Any
    learner: Any  # the learner of the module's coordinator
    data: LearnerData
    scope: str


def _target(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> _Target | None:
    """Return the learner asked for (by default the connected user), or send an error."""
    runtime = next(
        (
            entry.runtime_data
            for entry in hass.config_entries.async_entries(DOMAIN)
            if entry.state is ConfigEntryState.LOADED
        ),
        None,
    )
    if runtime is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return None
    module = msg["module"]
    coordinator = getattr(runtime, module)
    learners = coordinator.data or {}
    if subentry_id := msg.get("subentry_id"):
        learner = learners.get(subentry_id)
    else:
        user_id = connection.user.id
        learner = next((x for x in learners.values() if x.user_id == user_id), None)
    if (
        learner is None
        or (module == MODULE_FIQH and learner.book is None)
        or (module == MODULE_ANBIYA and learner.stories is None)
    ):
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return None
    # A learner can follow several collections of hadiths, but one fiqh book
    scope = (
        learner.plan.prefix
        if module == MODULE_HADITH
        else {
            MODULE_HIFZ: QURAN_PREFIX,
            MODULE_FIQH: FIQH_PREFIX,
            MODULE_ANBIYA: ANBIYA_PREFIX,
        }[module]
    )
    return _Target(coordinator, learner, runtime.store.learner(learner.user_id), scope)


async def _async_quran_quiz(
    hass: HomeAssistant, coordinator: HifzCoordinator
) -> QuranQuiz:
    """Return the texts the questions on the Quran are made from (built once)."""
    if DATA_QURAN_QUIZ not in hass.data:
        source = coordinator.source
        verses = {
            (v.surah, v.ayah): v.text_uthmani[split_basmala(v) :]
            for page in range(1, source.layout.page_count + 1)
            for v in await source.async_get_page(page)
        }
        names = {
            c.number: f"{c.name} · {c.name_ar}"
            for c in await source.async_get_chapters()
        }
        hass.data[DATA_QURAN_QUIZ] = await hass.async_add_executor_job(
            QuranQuiz, verses, names
        )
    return hass.data[DATA_QURAN_QUIZ]


async def _async_hifz(
    hass: HomeAssistant, target: _Target
) -> tuple[Sequence[ReviewItem], Maker]:
    quran = await _async_quran_quiz(hass, target.coordinator)
    mushaf = await target.coordinator.async_mushaf()
    passages = {
        key: list(passage.verses())
        for key in target.data.review_items
        if key.startswith(QURAN_PREFIX) and (passage := mushaf.parse_key(key))
    }
    return (
        learned_items(target.data, passages),
        lambda item, rng: quran.questions(item.key, passages[item.key], rng),
    )


async def _async_hadith(
    target: _Target, language: str
) -> tuple[Sequence[ReviewItem], Maker] | dict[str, Any]:
    """Return the learned hadiths, or the state of the texts' download."""
    plan = target.learner.plan
    library = target.coordinator.library(plan.collection)
    items = learned_items(target.data, (plan.key(n) for n in plan.numbers))
    texts = await library.async_get(language)
    if texts is None and items:
        status = library.status(language)
        if status["state"] == STATE_MISSING:
            library.async_ensure(language)
            status = library.status(language)
        return status
    titles = {
        n: title
        for n in plan.numbers
        if (title := library.index.short_title(n, language))
    }
    # The hadith itself is always asked in Arabic
    states = {
        i.key: await _async_status(target, i.key, "ar", VALIDATION_SOURCE)
        for i in items
    }
    return items, lambda item, rng: hadith_questions(
        item.key,
        plan.parse(item.key) or 0,
        texts.hadiths,
        titles,
        language,
        states[item.key],
        rng,
    )


async def _async_status(
    target: _Target, key: str, language: str, default: str
) -> str:
    """Return whether a teacher checked a content in this language."""
    state = await async_get_validation(target.coordinator.hass, key, language)
    return state.status if state else default


async def _async_fiqh(
    target: _Target, language: str
) -> tuple[Sequence[ReviewItem], Maker]:
    book = target.learner.book
    plan = target.learner.plan
    # The plan's units only: not the kitabs and tags the learner left out
    items = learned_items(target.data, map(unit_key, plan.unit_ids(book)))
    # A unit without this translation is asked in Arabic
    langs = {
        i.key: language if book.units[unit_id_of(i.key)].text.get(language) else "ar"
        for i in items
    }
    states = {
        key: await _async_status(target, key, lang, VALIDATION_DRAFT)
        for key, lang in langs.items()
    }

    def maker(item: ReviewItem, rng: random.Random):
        unit = book.units[unit_id_of(item.key)]
        lang = langs[item.key]
        return fiqh_questions(
            item.key,
            unit.title_in(lang),
            unit.text_ar if lang == "ar" else unit.text[lang],
            unit.items.get(lang) or (),
            lang,
            states[item.key],
            rng,
        )

    return items, maker


async def _async_anbiya(
    target: _Target, language: str
) -> tuple[Sequence[ReviewItem], Maker]:
    stories = target.learner.stories
    items = read_items(target.data, map(episode_key, stories.episode_ids))
    langs = {
        i.key: language
        if stories.episodes[episode_id_of(i.key)].has_language(language)
        else "ar"
        for i in items
    }
    states = {
        key: await _async_status(target, key, lang, VALIDATION_DRAFT)
        for key, lang in langs.items()
    }
    return items, lambda item, rng: story_questions(
        item.key,
        stories.episodes[episode_id_of(item.key)],
        langs[item.key],
        states[item.key],
        rng,
    )


@websocket_api.websocket_command(
    {vol.Required("type"): "halaqa/quiz/history", **_TARGET}
)
@callback
def ws_quiz_history(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return a learner's last quizzes in a module."""
    if target := _target(hass, connection, msg):
        connection.send_result(
            msg["id"], {"history": last_quizzes(target.data, target.scope)}
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/quiz/start",
        **_TARGET,
        vol.Optional("language"): vol.In(LANGUAGES),
        vol.Optional("count", default=DEFAULT_COUNT): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=MAX_COUNT)
        ),
    }
)
@websocket_api.async_response
async def ws_quiz_start(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return questions on what the learner already learned, with their answers.

    ``state`` is ``empty`` when nothing is learned yet, and the download state
    of the hadiths when they are not there yet.
    """
    if (target := _target(hass, connection, msg)) is None:
        return
    module = msg["module"]
    if module == MODULE_HIFZ:
        found = await _async_hifz(hass, target)
    else:
        language = msg.get("language") or target.learner.language
        if module == MODULE_HADITH:
            found = await _async_hadith(target, language)
        elif module == MODULE_ANBIYA:
            found = await _async_anbiya(target, language)
        else:
            found = await _async_fiqh(target, language)
    if isinstance(found, dict):
        connection.send_result(msg["id"], {**found, "questions": []})
        return
    questions = make_quiz(*found, msg["count"], random.Random())
    connection.send_result(
        msg["id"],
        {
            "state": STATE_READY if questions else STATE_EMPTY,
            "questions": [q.as_dict() for q in questions],
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/quiz/finish",
        **_TARGET,
        vol.Required("answers"): vol.All(
            [
                {
                    vol.Required("key"): str,
                    vol.Required("points"): vol.All(
                        vol.Coerce(float), vol.Range(min=0, max=1)
                    ),
                }
            ],
            vol.Length(min=1, max=MAX_COUNT),
        ),
    }
)
@callback
def ws_quiz_finish(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Record a finished quiz. Return its score and the items to revise again."""
    if (target := _target(hass, connection, msg)) is None:
        return
    result = record_quiz(
        target.data,
        target.scope,
        ((a["key"], a["points"]) for a in msg["answers"]),
        dt_util.now().date(),
    )
    target.coordinator.store.async_schedule_save()
    connection.send_result(
        msg["id"],
        {
            "questions": result.questions,
            "points": round(result.points, 2),
            "percent": result.percent,
            "missed": list(result.missed),
            "history": last_quizzes(target.data, target.scope),
        },
    )


@websocket_api.websocket_command(
    {vol.Required("type"): "halaqa/quiz/revise", **_TARGET, vol.Required("keys"): [str]}
)
@websocket_api.async_response
async def ws_quiz_revise(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Bring missed items forward into today's reviews."""
    if (target := _target(hass, connection, msg)) is None:
        return
    moved = bring_forward(
        target.data, target.scope, msg["keys"], dt_util.now().date()
    )
    if moved:
        target.coordinator.store.async_schedule_save()
        await target.coordinator.async_refresh()
    connection.send_result(msg["id"], {"moved": moved})
