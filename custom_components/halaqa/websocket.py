"""WebSocket API used by the Halaqa reading card."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .const import DOMAIN, UNIT_HIZB, UNIT_JUZ
from .coordinator import HalaqaCoordinator, LearnerStatus
from .source import Verse
from .tajweed import BUILTIN_THEMES, get_theme, segments
from .tafsir import LANGUAGES as TAFSIR_LANGUAGES
from .tafsir import TAFSIRS, async_tafsir_payload
from .translation import KEY_PATTERN, get_manager
from .validation import VALIDATION_DRAFT, async_get_validation

# Surahs whose first verse does not open with the basmala in the Tanzil text.
NO_BASMALA = (1, 9)
BASMALA_WORDS = 4


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_learners)
    websocket_api.async_register_command(hass, ws_page)
    websocket_api.async_register_command(hass, ws_index)
    websocket_api.async_register_command(hass, ws_translations)


def _coordinator(hass: HomeAssistant) -> HalaqaCoordinator | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data.coordinator
    return None


def _learner_info(
    hass: HomeAssistant, coordinator: HalaqaCoordinator, status: LearnerStatus
) -> dict[str, Any]:
    sub_id = status.subentry_id
    device = dr.async_get(hass).async_get_device(identifiers={(DOMAIN, sub_id)})
    ent_reg = er.async_get(hass)
    khatm = status.khatm
    return {
        "subentry_id": sub_id,
        "name": status.name,
        "user_id": status.user_id,
        "device_id": device.id if device else None,
        "progress_entity_id": ent_reg.async_get_entity_id(
            "sensor", DOMAIN, f"{sub_id}_progress"
        ),
        "tajweed_theme": status.tajweed_theme,
        "khatm": (
            {
                "position": khatm.position,
                "next_page": khatm.next_page,
                "portion_from_page": khatm.portion_from_page,
                "portion_to_page": khatm.portion_to_page,
                "unit": khatm.unit,
                "portion_from_unit": khatm.portion_from_unit,
                "portion_to_unit": khatm.portion_to_unit,
                "portion_from_verse": khatm.portion_from_verse,
                "portion_to_verse": khatm.portion_to_verse,
                "done_today": khatm.done_today,
                "progress": khatm.progress,
                "finished": khatm.finished.isoformat() if khatm.finished else None,
            }
            if khatm
            else None
        ),
    }


def _find_learner(
    coordinator: HalaqaCoordinator, subentry_id: str | None, user_id: str | None
) -> LearnerStatus | None:
    data = coordinator.data or {}
    if subentry_id:
        return data.get(subentry_id)
    for status in data.values():
        if status.user_id == user_id:
            return status
    return None


def split_basmala(verse: Verse) -> int:
    """Return the length of the basmala that opens a verse, 0 if none.

    Tanzil writes the basmala at the start of the first verse of every surah
    but Al-Fatiha (where it is verse 1) and At-Tawba. The card shows it as a
    heading, like the printed mushaf; the text itself is not changed.
    """
    if verse.ayah != 1 or verse.surah in NO_BASMALA:
        return 0
    words = verse.text_uthmani.split(" ")
    if len(words) <= BASMALA_WORDS:
        return 0
    return len(" ".join(words[:BASMALA_WORDS])) + 1


def _verse_payload(verse: Verse) -> dict[str, Any]:
    cut = split_basmala(verse)
    runs = segments(verse.text_uthmani, list(verse.tajweed))
    basmala: list[list[Any]] = []
    body: list[list[Any]] = []
    pos = 0
    for text, rule in runs:
        end = pos + len(text)
        if end <= cut:
            basmala.append([text, rule])
        elif pos >= cut:
            body.append([text, rule])
        else:
            basmala.append([text[: cut - pos], rule])
            body.append([text[cut - pos :], rule])
        pos = end
    if basmala and basmala[-1][0].endswith(" "):
        basmala[-1][0] = basmala[-1][0][:-1]
        if not basmala[-1][0]:
            basmala.pop()
    return {
        "surah": verse.surah,
        "ayah": verse.ayah,
        "basmala": basmala or None,
        "segments": body,
    }


@websocket_api.websocket_command({vol.Required("type"): "halaqa/learners"})
@websocket_api.async_response
async def ws_learners(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """List the learners, flagging the one of the connected user."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    learners = []
    for status in (coordinator.data or {}).values():
        info = _learner_info(hass, coordinator, status)
        info["is_current_user"] = status.user_id == connection.user.id
        learners.append(info)
    connection.send_result(msg["id"], {"learners": learners})


@websocket_api.websocket_command({vol.Required("type"): "halaqa/index"})
@websocket_api.async_response
async def ws_index(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the surahs and juz with their first page, for the card's menus."""
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    source = coordinator.source
    chapters = await source.async_get_chapters()
    # Last page of each surah, so that the card can count the surahs read
    mushaf = await coordinator.config_entry.runtime_data.hifz.async_mushaf()
    end_pages: dict[int, int] = {}
    for ref in mushaf.verses:
        end_pages[ref.surah] = max(end_pages.get(ref.surah, 0), ref.page)
    connection.send_result(
        msg["id"],
        {
            "page_count": source.layout.page_count,
            "surahs": [
                {
                    "number": c.number,
                    "name_ar": c.name_ar,
                    "name": c.name,
                    "start_page": c.start_page,
                    "end_page": end_pages.get(c.number, c.start_page),
                }
                for c in chapters
            ],
            "juz_start_pages": source.layout.unit_start_pages(UNIT_JUZ),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "halaqa/page",
        vol.Optional("page"): vol.All(int, vol.Range(min=1, max=604)),
        vol.Optional("subentry_id"): str,
        vol.Optional("theme"): vol.In(list(BUILTIN_THEMES)),
        vol.Optional("translation"): vol.All(str, vol.Match(KEY_PATTERN)),
        vol.Optional("tafsir"): vol.In(list(TAFSIRS)),
        vol.Optional("tafsir_lang"): vol.In(list(TAFSIR_LANGUAGES)),
    }
)
@websocket_api.async_response
async def ws_page(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return a mushaf page with its tajweed runs, for a learner.

    Without ``page``, the learner's next page to read. Without
    ``subentry_id``, the learner of the connected user (if any).
    """
    coordinator = _coordinator(hass)
    if coordinator is None:
        connection.send_error(msg["id"], "not_loaded", "Halaqa is not set up")
        return
    status = _find_learner(coordinator, msg.get("subentry_id"), connection.user.id)
    if msg.get("subentry_id") and status is None:
        connection.send_error(msg["id"], "unknown_learner", "Unknown learner")
        return

    source = coordinator.source
    page_count = source.layout.page_count
    page = msg.get("page")
    if page is None:
        next_page = status.khatm.next_page if status and status.khatm else None
        page = min(next_page or 1, page_count)

    verses = await source.async_get_page(page)
    chapters = await source.async_get_chapters()
    on_page = sorted({v.surah for v in verses})
    theme = get_theme(msg.get("theme") or (status.tajweed_theme if status else None))

    translation = (
        await async_translation_payload(hass, msg["translation"], verses)
        if msg.get("translation")
        else None
    )

    tafsir = (
        await async_tafsir_payload(
            hass,
            msg["tafsir"],
            msg.get("tafsir_lang", "ar"),
            [(v.surah, v.ayah) for v in verses],
        )
        if msg.get("tafsir")
        else None
    )
    for entry in tafsir["entries"] if tafsir else []:
        state = await async_get_validation(
            hass, f"tafsir:{msg['tafsir']}:{entry['surah']}:{entry['from']}", entry["lang"]
        )
        entry["reviewed"] = state is not None and state.status != VALIDATION_DRAFT

    keys = {v.key for v in verses}
    hizb_starts = {
        first: number
        for number, (first, _) in enumerate(
            source.layout.unit_verses(UNIT_HIZB) or [], 1
        )
        if first in keys
    }

    connection.send_result(
        msg["id"],
        {
            "translation": translation,
            "tafsir": tafsir,
            "page": page,
            "page_count": page_count,
            "juz": verses[0].juz,
            # Hizb that start on this page, by first verse
            "hizb_starts": hizb_starts,
            "chapters": [
                {
                    "number": c.number,
                    "name_ar": c.name_ar,
                    "name": c.name,
                    "ayahs": c.ayahs,
                }
                for c in chapters
                if c.number in on_page
            ],
            "verses": [_verse_payload(v) for v in verses],
            "theme": theme.as_dict(),
            "learner": _learner_info(hass, coordinator, status) if status else None,
            "attribution": source.attribution,
        },
    )


async def async_translation_payload(
    hass: HomeAssistant, key: str, verses: list[Verse]
) -> dict[str, Any]:
    """Return the translation of some verses, or its download state.

    The first request for a translation starts its download in the
    background; the card asks again until the state is ``ready``.
    """
    manager = get_manager(hass)
    manager.async_ensure(key)
    translation = await manager.async_get(key)
    status = manager.status(key)
    if translation is None:
        return {"key": key, **status}
    return {
        "key": key,
        **status,
        "state": "ready",
        "info": translation.info.as_dict(),
        # One [text, footnotes] per verse of the page, verbatim
        "verses": [
            list(translation.verse(v.surah, v.ayah) or ("", "")) for v in verses
        ],
    }


@websocket_api.websocket_command({vol.Required("type"): "halaqa/translations"})
@websocket_api.async_response
async def ws_translations(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """List the translations the card can show (QuranEnc, fr/en/id)."""
    manager = get_manager(hass)
    infos = await manager.async_list()
    connection.send_result(
        msg["id"],
        {"translations": [{**i.as_dict(), **manager.status(i.key)} for i in infos]},
    )
