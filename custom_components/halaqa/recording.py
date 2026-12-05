"""Recordings made in the cards, to listen again and share.

A recitation of a passage (hifz, khatm page), of a hadith or a fiqh unit,
or a free recording (a tafsir, a lesson) not tied to anything: recorded in
the card (the browser's MediaRecorder), uploaded here, converted to
Ogg/Opus when possible (the format of WhatsApp voice messages) and kept on
the Home Assistant host only, in ``<config>/halaqa/recordings/<user id>/``,
next to a small JSON file with its details (module, item, title, date,
duration, grade).

These are often children's voices: they are never served from a public
URL. The HTTP views below require a logged-in Home Assistant user, and only
the learner or an administrator may read or delete them.
"""

from __future__ import annotations

import asyncio
import json
import logging
import re
import secrets
import shutil
from dataclasses import dataclass
from datetime import datetime, timedelta
from http import HTTPStatus
from pathlib import Path
from typing import Any

from aiohttp import web
from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

_LOGGER = logging.getLogger(__name__)

DATA_RECORDINGS = "halaqa_recordings"
URL_BASE = "/api/halaqa/recordings"

# 15 MiB: about 40 min at the card's 48 kbit/s, under Home Assistant's
# 16 MiB request limit.
MAX_SIZE = 15 * 1024 * 1024
MAX_DURATION = 30 * 60
DEFAULT_RETENTION_DAYS = 90
FFMPEG_TIMEOUT = 120

# What the browsers record: Chrome/Android webm (Opus), Firefox ogg (Opus),
# Safari/iOS mp4 (AAC).
EXTENSIONS = {
    "audio/webm": "webm",
    "video/webm": "webm",
    "audio/ogg": "ogg",
    "audio/mp4": "m4a",
    "video/mp4": "m4a",
    "audio/x-m4a": "m4a",
    "audio/aac": "aac",
    "audio/mpeg": "mp3",
    "audio/wav": "wav",
}
CONTENT_TYPES = {
    "ogg": "audio/ogg",
    "webm": "audio/webm",
    "m4a": "audio/mp4",
    "aac": "audio/aac",
    "mp3": "audio/mpeg",
    "wav": "audio/wav",
}

RECORDING_ID = re.compile(r"^\d{8}T\d{6}-[0-9a-f]{6}$")
USER_ID = re.compile(r"^[0-9a-f]{32}$")
PASSAGE_KEY = re.compile(r"^quran:(?:surah:(\d{1,3})|range:(\d{1,3}):(\d{1,3})-(\d{1,3}):(\d{1,3}))$")
PAGE_KEY = re.compile(r"^quran:page:(\d{1,3})$")
HADITH_KEY = re.compile(r"^hadith:(?:[a-z0-9_]{1,40}:)?\d{1,4}$")
FIQH_KEY = re.compile(r"^fiqh:[A-Za-z0-9_.-]{1,120}$")
# A recording tied to no item: a tafsir, a lesson, a free recitation
FREE_KEY = "free"
KINDS = ("new", "review", "free")
MODULES = ("khatm", "hifz", "hadith", "fiqh")
# Recordings made before the other modules were all in the hifz card
DEFAULT_MODULE = "hifz"
MAX_TITLE = 120


@dataclass(frozen=True, slots=True)
class PassageInfo:
    """Surah and verses of a passage key."""

    surah: int
    from_ayah: int | None
    to_ayah: int | None


def parse_passage(key: str) -> PassageInfo | None:
    """Read ``quran:surah:112`` or ``quran:range:2:1-2:5``."""
    match = PASSAGE_KEY.match(key)
    if not match:
        return None
    if match[1]:
        return PassageInfo(int(match[1]), None, None)
    return PassageInfo(int(match[2]), int(match[3]), int(match[5]))


def key_module(key: str) -> str | None:
    """Return the module a key belongs to by default, or None if refused.

    ``free`` and Quran passages can be recorded from several cards: the card
    says which one (``module``); this is the default.
    """
    if key == FREE_KEY or parse_passage(key):
        return DEFAULT_MODULE
    if (match := PAGE_KEY.match(key)) and 1 <= int(match[1]) <= 604:
        return "khatm"
    if HADITH_KEY.match(key):
        return "hadith"
    if FIQH_KEY.match(key):
        return "fiqh"
    return None


def clean_title(title: str | None) -> str | None:
    """A title typed in the card: one line, no control characters, short."""
    if not title:
        return None
    text = " ".join("".join(c if c.isprintable() else " " for c in title).split())
    return text[:MAX_TITLE] or None


def _mime(content_type: str | None) -> str:
    return (content_type or "").split(";")[0].strip().lower()


def _ffmpeg() -> str | None:
    return shutil.which("ffmpeg")


async def _run(args: list[str]) -> bool:
    """Run ffmpeg, return True on success."""
    try:
        proc = await asyncio.create_subprocess_exec(
            *args,
            stdin=asyncio.subprocess.DEVNULL,
            stdout=asyncio.subprocess.DEVNULL,
            stderr=asyncio.subprocess.PIPE,
        )
    except OSError as err:
        _LOGGER.warning("Cannot run ffmpeg: %s", err)
        return False
    try:
        _, err = await asyncio.wait_for(proc.communicate(), FFMPEG_TIMEOUT)
    except TimeoutError:
        proc.kill()
        await proc.wait()
        _LOGGER.warning("ffmpeg took too long, recording kept as recorded")
        return False
    if proc.returncode != 0:
        _LOGGER.debug("ffmpeg failed: %s", err.decode(errors="replace")[-500:])
        return False
    return True


async def async_to_ogg(source: Path, target: Path) -> bool:
    """Convert a recording to Ogg/Opus, at ``target``.

    Opus from Chrome (webm) or Firefox (ogg) is copied as is (remux, no
    quality loss, a fraction of a second). Anything else (AAC from Safari)
    is encoded to Opus, mono. Returns False without ffmpeg or on failure.
    """
    binary = _ffmpeg()
    if binary is None:
        return False
    base = [binary, "-hide_banner", "-loglevel", "error", "-y", "-i", str(source), "-vn"]
    if await _run([*base, "-map", "0:a:0", "-c:a", "copy", "-f", "ogg", str(target)]):
        return True
    return await _run(
        [
            *base,
            "-map", "0:a:0",
            "-c:a", "libopus",
            "-b:a", "48k",
            "-ac", "1",
            "-f", "ogg",
            str(target),
        ]
    )


class RecordingStore:
    """Recordings on disk, one folder per Home Assistant user."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize."""
        self.hass = hass
        self.base = Path(hass.config.path("halaqa", "recordings"))

    def _folder(self, user_id: str) -> Path:
        if not USER_ID.match(user_id):
            raise ValueError("invalid_user")
        return self.base / user_id

    # -- blocking helpers, run in the executor --------------------------------

    def _write(self, path: Path, data: bytes) -> None:
        path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
        path.write_bytes(data)

    def _read_meta(self, path: Path) -> dict[str, Any] | None:
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return None

    def _write_meta(self, folder: Path, meta: dict[str, Any]) -> None:
        tmp = folder / f".{meta['id']}.json.tmp"
        tmp.write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")
        tmp.replace(folder / f"{meta['id']}.json")

    def _list(self, user_id: str) -> list[dict[str, Any]]:
        folder = self._folder(user_id)
        if not folder.is_dir():
            return []
        items = []
        for path in folder.glob("*.json"):
            meta = self._read_meta(path)
            if meta and (folder / meta.get("file", "")).is_file():
                items.append(meta)
        items.sort(key=lambda m: m["id"], reverse=True)
        return items

    def _delete(self, user_id: str, rec_id: str) -> bool:
        folder = self._folder(user_id)
        meta = self._read_meta(folder / f"{rec_id}.json")
        found = False
        if meta and meta.get("file"):
            audio = folder / meta["file"]
            if audio.parent == folder and audio.is_file():
                audio.unlink()
                found = True
        meta_path = folder / f"{rec_id}.json"
        if meta_path.is_file():
            meta_path.unlink()
            found = True
        return found

    # -- public API ------------------------------------------------------------

    async def async_save(
        self,
        user_id: str,
        data: bytes,
        content_type: str | None,
        key: str,
        duration: float | None,
        kind: str | None,
        module: str | None = None,
        title: str | None = None,
    ) -> dict[str, Any]:
        """Store a new recording. Raises ValueError for what is refused."""
        folder = self._folder(user_id)
        default_module = key_module(key)
        if default_module is None:
            raise ValueError("unknown_item")
        if module and module not in MODULES:
            raise ValueError("unknown_module")
        passage = parse_passage(key)
        page = PAGE_KEY.match(key)
        if not data:
            raise ValueError("empty")
        if len(data) > MAX_SIZE:
            raise ValueError("too_large")
        mime = _mime(content_type)
        ext = EXTENSIONS.get(mime)
        if ext is None:
            raise ValueError("unsupported_format")
        now = dt_util.now()
        rec_id = f"{now.strftime('%Y%m%dT%H%M%S')}-{secrets.token_hex(3)}"
        original = folder / f".{rec_id}.upload.{ext}"
        await self.hass.async_add_executor_job(self._write, original, data)
        file = f"{rec_id}.{ext}"
        converted = False
        if ext != "ogg" or mime != "audio/ogg":
            target = folder / f"{rec_id}.ogg"
            if await async_to_ogg(original, target):
                file = target.name
                converted = True
        await self.hass.async_add_executor_job(
            self._finish, original, folder / file, converted
        )
        size = await self.hass.async_add_executor_job(
            lambda: (folder / file).stat().st_size
        )
        meta = {
            "id": rec_id,
            "user_id": user_id,
            "module": module or default_module,
            "key": key,
            "title": clean_title(title),
            "surah": passage.surah if passage else None,
            "from_ayah": passage.from_ayah if passage else None,
            "to_ayah": passage.to_ayah if passage else None,
            "page": int(page[1]) if page else None,
            "created": now.isoformat(),
            "date": now.date().isoformat(),
            "duration": round(min(max(duration or 0, 0), MAX_DURATION), 1) or None,
            "kind": kind if kind in KINDS else "free",
            "grade": None,
            "file": file,
            "content_type": CONTENT_TYPES[file.rsplit(".", 1)[1]],
            "recorded_as": mime,
            "size": size,
        }
        await self.hass.async_add_executor_job(self._write_meta, folder, meta)
        return meta

    @staticmethod
    def _finish(original: Path, final: Path, converted: bool) -> None:
        if converted:
            original.unlink(missing_ok=True)
        else:
            original.replace(final)

    async def async_list(
        self, user_id: str, key: str | None = None, module: str | None = None
    ) -> list[dict[str, Any]]:
        """Recordings of a user, most recent first.

        Only those of one item (``key``) and of one card (``module``) if given.
        """
        items = await self.hass.async_add_executor_job(self._list, user_id)
        return [
            m
            for m in items
            if (key is None or m["key"] == key)
            and (module is None or m.get("module", DEFAULT_MODULE) == module)
        ]

    async def async_get(self, user_id: str, rec_id: str) -> tuple[Path, dict] | None:
        """Return (audio path, details) of a recording, or None."""
        if not RECORDING_ID.match(rec_id):
            return None
        folder = self._folder(user_id)
        meta = await self.hass.async_add_executor_job(
            self._read_meta, folder / f"{rec_id}.json"
        )
        if not meta:
            return None
        path = folder / meta.get("file", "")
        if path.parent != folder or not await self.hass.async_add_executor_job(
            path.is_file
        ):
            return None
        return path, meta

    async def async_delete(self, user_id: str, rec_id: str) -> bool:
        """Delete a recording. Return False when it did not exist."""
        if not RECORDING_ID.match(rec_id):
            return False
        return await self.hass.async_add_executor_job(self._delete, user_id, rec_id)

    async def async_set_grade(
        self, user_id: str, key: str, grade: str, day: str
    ) -> None:
        """Note a grade on the passage's recordings of the day not graded yet.

        Links the recording to the review the learner graded just after.
        """

        def _update() -> None:
            folder = self._folder(user_id)
            for meta in self._list(user_id):
                if meta["key"] == key and meta.get("date") == day and not meta.get("grade"):
                    meta["grade"] = grade
                    self._write_meta(folder, meta)

        await self.hass.async_add_executor_job(_update)

    async def async_purge(self, retention: dict[str, int]) -> int:
        """Delete recordings older than each user's retention, in days.

        ``retention`` maps user ids to days (0: keep everything); users not
        in it keep their recordings for DEFAULT_RETENTION_DAYS.
        """

        def _purge() -> int:
            if not self.base.is_dir():
                return 0
            removed = 0
            today = dt_util.now().date()
            for folder in self.base.iterdir():
                if not folder.is_dir() or not USER_ID.match(folder.name):
                    continue
                days = retention.get(folder.name, DEFAULT_RETENTION_DAYS)
                if days <= 0:
                    continue
                limit = today - timedelta(days=days)
                for meta in self._list(folder.name):
                    try:
                        day = datetime.fromisoformat(meta["date"]).date()
                    except (KeyError, ValueError):
                        continue
                    if day < limit and self._delete(folder.name, meta["id"]):
                        removed += 1
                # Uploads left over by an interrupted conversion
                for stale in folder.glob(".*.upload.*"):
                    stale.unlink(missing_ok=True)
            return removed

        removed = await self.hass.async_add_executor_job(_purge)
        if removed:
            _LOGGER.info("Deleted %s old Halaqa recording(s)", removed)
        return removed


def public_meta(meta: dict[str, Any]) -> dict[str, Any]:
    """Details sent to the card, with the authenticated download path."""
    return {
        "module": DEFAULT_MODULE,
        "title": None,
        "page": None,
        **{k: v for k, v in meta.items() if k not in ("file",)},
        "url": f"{URL_BASE}/{meta['user_id']}/{meta['id']}",
    }


class RecordingUploadView(HomeAssistantView):
    """POST /api/halaqa/recordings: upload a new recording (multipart)."""

    url = URL_BASE
    name = "api:halaqa:recordings"
    requires_auth = True

    def __init__(self, store: RecordingStore, resolve) -> None:
        """``resolve(hass, user, subentry_id)`` returns the learner's user id."""
        self.store = store
        self.resolve = resolve

    async def post(self, request: web.Request) -> web.Response:
        """Store the file sent by the card."""
        hass: HomeAssistant = request.app[KEY_HASS]
        user = request[KEY_HASS_USER]
        if request.content_length and request.content_length > MAX_SIZE + 64 * 1024:
            return self.json_message("too_large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        try:
            form = await request.post()
        except ValueError:
            return self.json_message("too_large", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        upload = form.get("file")
        if not isinstance(upload, web.FileField):
            return self.json_message("no_file", HTTPStatus.BAD_REQUEST)
        owner = self.resolve(hass, user, form.get("subentry_id") or None)
        if owner is None:
            return self.json_message("unknown_learner", HTTPStatus.FORBIDDEN)
        try:
            duration = float(form.get("duration") or 0)
        except ValueError:
            duration = 0
        data = await hass.async_add_executor_job(upload.file.read)
        try:
            meta = await self.store.async_save(
                owner,
                data,
                upload.content_type,
                str(form.get("key") or ""),
                duration,
                str(form.get("kind") or ""),
                str(form.get("module") or "") or None,
                str(form.get("title") or "") or None,
            )
        except ValueError as err:
            return self.json_message(str(err), HTTPStatus.BAD_REQUEST)
        return self.json(public_meta(meta))


class RecordingFileView(HomeAssistantView):
    """GET /api/halaqa/recordings/<user>/<id>: the audio, for its owner or an admin."""

    url = URL_BASE + "/{user_id}/{rec_id}"
    name = "api:halaqa:recording"
    requires_auth = True

    def __init__(self, store: RecordingStore) -> None:
        """Initialize."""
        self.store = store

    async def get(self, request: web.Request, user_id: str, rec_id: str) -> web.StreamResponse:
        """Send the file, never cached by shared caches."""
        user = request[KEY_HASS_USER]
        if user.id != user_id and not user.is_admin:
            return self.json_message("forbidden", HTTPStatus.FORBIDDEN)
        try:
            found = await self.store.async_get(user_id, rec_id)
        except ValueError:
            found = None
        if found is None:
            return self.json_message("not_found", HTTPStatus.NOT_FOUND)
        path, meta = found
        return web.FileResponse(
            path,
            headers={
                "Content-Type": meta["content_type"],
                "Cache-Control": "private, no-store",
                "Content-Disposition": f'attachment; filename="{path.name}"',
            },
        )

