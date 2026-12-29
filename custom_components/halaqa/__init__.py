"""The Halaqa integration: read, memorize and review the Quran, hadith, fiqh and more."""

from __future__ import annotations

from dataclasses import dataclass

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.typing import ConfigType

from .anbiya_coordinator import AnbiyaCoordinator
from .anbiya_library import async_get_story_library
from .anbiya_websocket import async_setup_anbiya_websocket
from .const import (
    CONF_USER_ID,
    DOMAIN,
    MODULE_ANBIYA,
    MODULE_NAMES,
    MODULE_SIRA,
    SUBENTRY_LEARNER,
    subentry_module,
    subentry_title,
)
from .coordinator import HalaqaCoordinator
from .fiqh_coordinator import FiqhCoordinator
from .fiqh_library import async_get_fiqh_library
from .fiqh_websocket import async_setup_fiqh_websocket
from .frontend import async_register_frontend
from .hadith_coordinator import HadithCoordinator
from .hadith_library import async_get_libraries
from .hadith_websocket import async_setup_hadith_websocket
from .hifz_coordinator import HifzCoordinator
from .hifz_websocket import async_setup_hifz_websocket
from .quiz_websocket import async_setup_quiz_websocket
from .recording_websocket import async_setup_recordings, recordings, retention_by_user
from .reminder import PrayerReminder, async_setup_reminders
from .services import async_setup_services
from .source import BundledMadaniSource, QuranDataSource
from .store import HalaqaStore
from .validation import async_setup_validation
from .validation_websocket import async_setup_validation_websocket
from .websocket import async_setup_websocket

PLATFORMS: list[Platform] = [
    Platform.BINARY_SENSOR,
    Platform.BUTTON,
    Platform.EVENT,
    Platform.SENSOR,
]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


@dataclass(slots=True)
class HalaqaRuntimeData:
    """Runtime data of a Halaqa entry."""

    store: HalaqaStore
    source: QuranDataSource
    coordinator: HalaqaCoordinator
    # One coordinator per module: the khatm one above, then hifz, hadith, fiqh,
    # anbiya and sira (the last two share their code)
    hifz: HifzCoordinator
    hadith: HadithCoordinator
    fiqh: FiqhCoordinator
    anbiya: AnbiyaCoordinator
    sira: AnbiyaCoordinator
    # Reminders after a prayer, by subentry ID (only the devices that have one)
    reminders: dict[str, PrayerReminder]


type HalaqaConfigEntry = ConfigEntry[HalaqaRuntimeData]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the services, the card's WebSocket API and the card itself."""
    async_setup_services(hass)
    async_setup_websocket(hass)
    async_setup_hifz_websocket(hass)
    async_setup_hadith_websocket(hass)
    async_setup_fiqh_websocket(hass)
    async_setup_anbiya_websocket(hass)
    async_setup_quiz_websocket(hass)
    async_setup_recordings(hass)
    await async_setup_validation(hass)
    async_setup_validation_websocket(hass)
    await async_register_frontend(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: HalaqaConfigEntry) -> bool:
    """Set up Halaqa from a config entry."""
    await _async_title_subentries(hass, entry)
    store = HalaqaStore(hass)
    await store.async_load()
    source: QuranDataSource = BundledMadaniSource()
    coordinator = HalaqaCoordinator(hass, entry, store, source)
    await coordinator.async_ensure_khatm()
    await coordinator.async_config_entry_first_refresh()
    hifz = HifzCoordinator(hass, entry, store, source)
    await hifz.async_import_known_surahs()
    await hifz.async_config_entry_first_refresh()
    hadith = HadithCoordinator(hass, entry, store, await async_get_libraries(hass))
    hadith.import_known_hadiths()
    await hadith.async_config_entry_first_refresh()
    # Texts are downloaded in the background, only in the learners' languages
    hadith.async_download_texts()
    fiqh = FiqhCoordinator(hass, entry, store, await async_get_fiqh_library(hass))
    await fiqh.async_import_known_kitabs()
    await fiqh.async_config_entry_first_refresh()
    anbiya, sira = [
        AnbiyaCoordinator(
            hass, entry, store, await async_get_story_library(hass, module), module
        )
        for module in (MODULE_ANBIYA, MODULE_SIRA)
    ]
    await anbiya.async_config_entry_first_refresh()
    await sira.async_config_entry_first_refresh()
    entry.runtime_data = HalaqaRuntimeData(
        store,
        source,
        coordinator,
        hifz,
        hadith,
        fiqh,
        anbiya,
        sira,
        async_setup_reminders(hass, entry),
    )

    async def _midnight(_now) -> None:
        await coordinator.async_refresh()
        await hifz.async_refresh()
        await hadith.async_refresh()
        await fiqh.async_refresh()
        await anbiya.async_refresh()
        await sira.async_refresh()
        hadith.async_download_texts()  # a new download once a month
        await recordings(hass).async_purge(retention_by_user(hass))

    entry.async_on_unload(
        async_track_time_change(hass, _midnight, hour=0, minute=0, second=5)
    )
    entry.async_on_unload(entry.add_update_listener(_async_reload))

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    for reminder in entry.runtime_data.reminders.values():
        reminder.async_start()
        entry.async_on_unload(reminder.async_stop)
    # Old recordings go at startup too, not only at midnight
    entry.async_create_background_task(
        hass,
        recordings(hass).async_purge(retention_by_user(hass)),
        "halaqa_purge_recordings",
    )
    return True


async def _async_title_subentries(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Name devices made before 0.1.2 « <module> <user> » (« Hifz Cédric »).

    They were titled with the user's name only, so two modules of the same
    person looked alike. A title the person changed by hand is left alone.
    Runs before the update listener is set up, so this does not reload.
    """
    for sub in list(entry.subentries.values()):
        if sub.subentry_type != SUBENTRY_LEARNER:
            continue
        module = subentry_module(sub.data)
        if module not in MODULE_NAMES or sub.title.startswith(f"{MODULE_NAMES[module]} "):
            continue
        user = await hass.auth.async_get_user(sub.data[CONF_USER_ID])
        if user is None or sub.title not in (user.name, user.id):
            continue
        hass.config_entries.async_update_subentry(
            entry, sub, title=subentry_title(module, sub.title)
        )


async def _async_reload(hass: HomeAssistant, entry: HalaqaConfigEntry) -> None:
    """Reload when learners are added, changed or removed."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: HalaqaConfigEntry) -> bool:
    """Unload a config entry, saving pending progress first."""
    await entry.runtime_data.store.async_save()
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
