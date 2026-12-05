"""Recordings of the recitation: storage, conversion, access rights."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

import pytest
from aiohttp import FormData
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.halaqa import recording
from custom_components.halaqa.config_flow import normalize_phone
from custom_components.halaqa.recording import DATA_RECORDINGS, parse_passage

FFMPEG = shutil.which("ffmpeg")


def _sample(tmp_path: Path, ext: str, codec: str) -> bytes:
    """One second of sound, as a browser would record it."""
    out = tmp_path / f"sample.{ext}"
    subprocess.run(
        [FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
         "-i", "sine=frequency=440:duration=1", "-c:a", codec, str(out)],
        check=True,
    )
    return out.read_bytes()


def _form(file: tuple[bytes, str, str] | None = None, **fields: str) -> FormData:
    form = FormData()
    if file:
        form.add_field("file", file[0], filename=file[1], content_type=file[2])
    for name, value in fields.items():
        form.add_field(name, value)
    return form


def test_normalize_phone() -> None:
    """International numbers only, digits as wa.me wants them."""
    assert normalize_phone("+33 6 12 34 56 78") == "33612345678"
    assert normalize_phone("0033-6-12-34-56-78") == "33612345678"
    assert normalize_phone("  ") is None
    assert normalize_phone(None) is None
    for bad in ("06 12 34 56 78", "+33 6 12 AB", "+12"):
        with pytest.raises(ValueError):
            normalize_phone(bad)


def test_parse_passage() -> None:
    """Passage keys of the hifz."""
    assert parse_passage("quran:surah:112").surah == 112
    info = parse_passage("quran:range:2:1-2:5")
    assert (info.surah, info.from_ayah, info.to_ayah) == (2, 1, 5)
    assert parse_passage("../../etc") is None


@pytest.fixture
async def setup(hass: HomeAssistant, hifz_entry: MockConfigEntry, tmp_path: Path):
    """Halaqa with one hifz learner (the admin), recordings in tmp_path."""
    assert await hass.config_entries.async_setup(hifz_entry.entry_id)
    await hass.async_block_till_done()
    store = hass.data[DATA_RECORDINGS]
    store.base = tmp_path / "recordings"
    return store


@pytest.mark.skipif(FFMPEG is None, reason="ffmpeg is not installed")
@pytest.mark.freeze_time("2026-12-04 10:00:00+00:00")
async def test_upload_converts_webm_to_ogg(
    hass: HomeAssistant, setup, hass_client, hass_ws_client, hass_admin_user, tmp_path
) -> None:
    """Chrome's webm is remuxed to Ogg/Opus; listed, played, graded, deleted."""
    client = await hass_client()
    res = await client.post(
        "/api/halaqa/recordings",
        data=_form(
            (_sample(tmp_path, "webm", "libopus"), "rec.webm", "audio/webm;codecs=opus"),
            key="quran:surah:111",
            duration="1.2",
            kind="new",
        ),
    )
    assert res.status == 200, await res.text()
    meta = await res.json()
    assert meta["content_type"] == "audio/ogg"
    assert meta["recorded_as"] == "audio/webm"
    assert meta["surah"] == 111 and meta["kind"] == "new" and meta["duration"] == 1.2
    assert "file" not in meta
    folder = setup.base / hass_admin_user.id
    assert sorted(p.suffix for p in folder.iterdir()) == [".json", ".ogg"]
    assert (folder / f"{meta['id']}.ogg").read_bytes()[:4] == b"OggS"

    audio = await client.get(meta["url"])
    assert audio.status == 200
    assert audio.headers["Content-Type"] == "audio/ogg"
    assert "no-store" in audio.headers["Cache-Control"]
    assert (await audio.read())[:4] == b"OggS"

    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "halaqa/recordings/list", "key": "quran:surah:111"})
    msg = await ws.receive_json()
    assert msg["success"], msg
    assert [r["id"] for r in msg["result"]["recordings"]] == [meta["id"]]
    assert msg["result"]["retention"] == 90

    # Grading the passage just after links the grade to the recording
    await ws.send_json(
        {"id": 2, "type": "halaqa/hifz/review", "key": "quran:surah:111", "grade": "good"}
    )
    assert (await ws.receive_json())["success"]
    await ws.send_json({"id": 3, "type": "halaqa/recordings/list"})
    assert (await ws.receive_json())["result"]["recordings"][0]["grade"] == "good"

    await ws.send_json(
        {"id": 4, "type": "halaqa/recordings/delete", "recording_id": meta["id"]}
    )
    assert (await ws.receive_json())["success"]
    assert list(folder.iterdir()) == []
    assert (await client.get(meta["url"])).status == 404


@pytest.mark.skipif(FFMPEG is None, reason="ffmpeg is not installed")
async def test_upload_encodes_aac_to_opus(
    hass: HomeAssistant, setup, hass_client, tmp_path
) -> None:
    """Safari's AAC (mp4) is encoded to Opus."""
    client = await hass_client()
    res = await client.post(
        "/api/halaqa/recordings",
        data=_form(
            (_sample(tmp_path, "m4a", "aac"), "rec.m4a", "audio/mp4"),
            key="quran:range:2:1-2:5",
        ),
    )
    assert res.status == 200, await res.text()
    meta = await res.json()
    assert meta["content_type"] == "audio/ogg" and meta["recorded_as"] == "audio/mp4"
    assert meta["kind"] == "free"


async def test_without_ffmpeg_keeps_the_original(
    hass: HomeAssistant, setup, hass_client, hass_admin_user, monkeypatch
) -> None:
    """No ffmpeg: the recording is kept as recorded."""
    monkeypatch.setattr(recording, "_ffmpeg", lambda: None)
    client = await hass_client()
    res = await client.post(
        "/api/halaqa/recordings",
        data=_form((b"\x1aE\xdf\xa3fake", "r.webm", "audio/webm"), key="quran:surah:1"),
    )
    assert res.status == 200
    meta = await res.json()
    assert meta["content_type"] == "audio/webm"
    assert (setup.base / hass_admin_user.id / f"{meta['id']}.webm").is_file()


async def test_refused_uploads(hass: HomeAssistant, setup, hass_client) -> None:
    """Unknown passage, other formats, empty file."""
    client = await hass_client()
    for args, code in (
        (((b"x", "a.webm", "audio/webm"), "../etc"), "unknown_item"),
        (((b"x", "a.exe", "application/octet-stream"), "quran:surah:1"), "unsupported_format"),
        (((b"", "a.webm", "audio/webm"), "quran:surah:1"), "empty"),
        ((None, "quran:surah:1"), "no_file"),
    ):
        res = await client.post("/api/halaqa/recordings", data=_form(args[0], key=args[1]))
        assert res.status == 400
        assert (await res.json())["message"] == code


async def test_other_users_cannot_access(
    hass: HomeAssistant,
    setup,
    hass_client,
    hass_client_no_auth,
    hass_read_only_access_token,
    hass_admin_user,
    monkeypatch,
) -> None:
    """Only the learner and administrators; never without a login."""
    monkeypatch.setattr(recording, "_ffmpeg", lambda: None)
    admin = await hass_client()
    res = await admin.post(
        "/api/halaqa/recordings",
        data=_form((b"\x1aE\xdf\xa3", "r.webm", "audio/webm"), key="quran:surah:1"),
    )
    url = (await res.json())["url"]

    anonymous = await hass_client_no_auth()
    assert (await anonymous.get(url)).status == 401
    assert (
        await anonymous.post(
            "/api/halaqa/recordings",
            data=_form((b"x", "r.webm", "audio/webm"), key="quran:surah:1"),
        )
    ).status == 401

    other = await hass_client(hass_read_only_access_token)
    assert (await other.get(url)).status == 403
    # A non-admin without hifz cannot record for someone else's device
    sub_id = next(iter(hass.config_entries.async_entries("halaqa")[0].subentries))
    res = await other.post(
        "/api/halaqa/recordings",
        data=_form((b"x", "r.webm", "audio/webm"), key="quran:surah:1", subentry_id=sub_id),
    )
    assert res.status == 403
    # Path tricks are refused
    res = await admin.get(f"/api/halaqa/recordings/{hass_admin_user.id}/..%2F..")
    assert res.status in (400, 404)


@pytest.mark.freeze_time("2026-12-04 10:00:00+00:00")
async def test_purge(hass: HomeAssistant, hass_admin_user, monkeypatch, freezer, tmp_path) -> None:
    """Older than the retention: deleted; 0 keeps everything."""
    monkeypatch.setattr(recording, "_ffmpeg", lambda: None)
    # A store of its own: the integration's nightly purge does not touch it
    store = recording.RecordingStore(hass)
    store.base = tmp_path / "recordings"
    meta = await store.async_save(
        hass_admin_user.id, b"abc", "audio/webm", "quran:surah:1", 3, "review"
    )
    (store.base / hass_admin_user.id / ".x.upload.webm").write_bytes(b"left over")
    assert await store.async_purge({hass_admin_user.id: 90}) == 0
    assert await store.async_get(hass_admin_user.id, meta["id"]) is not None
    assert not (store.base / hass_admin_user.id / ".x.upload.webm").exists()
    freezer.move_to("2027-03-10 10:00:00+00:00")
    assert await store.async_purge({hass_admin_user.id: 0}) == 0
    assert await store.async_purge({}) == 1  # default: 90 days
    assert await store.async_get(hass_admin_user.id, meta["id"]) is None


def test_key_module_and_title() -> None:
    """Keys of every card, and the free recording's title."""
    assert recording.key_module("quran:range:2:1-2:5") == "hifz"
    assert recording.key_module("quran:page:604") == "khatm"
    assert recording.key_module("quran:page:605") is None
    assert recording.key_module("hadith:nawawi40:12") == "hadith"
    assert recording.key_module("hadith:12") == "hadith"
    assert recording.key_module("fiqh:safina.tahara.01") == "fiqh"
    assert recording.key_module("fiqh:../x") is None
    assert recording.key_module("free") == "hifz"
    assert recording.clean_title("  Tafsir \n Al-Mulk\t") == "Tafsir Al-Mulk"
    assert recording.clean_title("   ") is None
    assert len(recording.clean_title("x" * 500)) == recording.MAX_TITLE


async def test_every_card_and_free_recordings(
    hass: HomeAssistant, setup, hass_client, hass_ws_client, monkeypatch
) -> None:
    """Hadith, fiqh, khatm and free recordings, each listed in its own card."""
    monkeypatch.setattr(recording, "_ffmpeg", lambda: None)
    client = await hass_client()
    audio = (b"\x1aE\xdf\xa3", "r.webm", "audio/webm")
    made = {}
    for name, fields in {
        "free": {"key": "free", "module": "hadith", "title": " Tafsir\nAl-Mulk "},
        "hadith": {"key": "hadith:nawawi40:12", "module": "hadith", "kind": "review"},
        "fiqh": {"key": "fiqh:safina.tahara.01"},
        "page": {"key": "quran:page:3", "module": "khatm"},
    }.items():
        res = await client.post("/api/halaqa/recordings", data=_form(audio, **fields))
        assert res.status == 200, await res.text()
        made[name] = await res.json()
    assert made["free"]["title"] == "Tafsir Al-Mulk"
    assert made["free"]["kind"] == "free" and made["free"]["surah"] is None
    assert made["fiqh"]["module"] == "fiqh"
    assert made["page"]["page"] == 3

    for fields, code in (
        ({"key": "free", "module": "other"}, "unknown_module"),
        ({"key": "quran:page:999"}, "unknown_item"),
    ):
        res = await client.post("/api/halaqa/recordings", data=_form(audio, **fields))
        assert (await res.json())["message"] == code

    ws = await hass_ws_client(hass)

    async def listed(n: int, **filters) -> list[str]:
        await ws.send_json({"id": n, "type": "halaqa/recordings/list", **filters})
        msg = await ws.receive_json()
        assert msg["success"], msg
        return sorted(r["id"] for r in msg["result"]["recordings"])

    assert await listed(1, module="hadith") == sorted([made["free"]["id"], made["hadith"]["id"]])
    assert await listed(2, module="hadith", key="free") == [made["free"]["id"]]
    assert await listed(3, module="khatm") == [made["page"]["id"]]
    assert await listed(4, module="hifz") == []
    assert len(await listed(5)) == 4


async def test_user_without_device_keeps_own_recordings(
    hass: HomeAssistant,
    setup,
    hass_client,
    hass_read_only_access_token,
    hass_read_only_user,
    hass_ws_client,
    monkeypatch,
) -> None:
    """A teacher with no module records a lesson in their own folder."""
    monkeypatch.setattr(recording, "_ffmpeg", lambda: None)
    other = await hass_client(hass_read_only_access_token)
    res = await other.post(
        "/api/halaqa/recordings",
        data=_form((b"x", "r.webm", "audio/webm"), key="free", module="fiqh", title="Cours"),
    )
    assert res.status == 200, await res.text()
    meta = await res.json()
    assert meta["user_id"] == hass_read_only_user.id
    assert (await other.get(meta["url"])).status == 200
    # The admin's own list does not show it
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "halaqa/recordings/list"})
    assert (await ws.receive_json())["result"]["recordings"] == []


def test_retention_and_phone_by_user(hass: HomeAssistant, monkeypatch) -> None:
    """Kept by user whatever the module: the longest retention, 0 first."""
    from types import SimpleNamespace

    from custom_components.halaqa import recording_websocket as rws

    def sub(user: str, **data):
        return SimpleNamespace(data={"user_id": user, **data})

    subs = {
        "a1": sub("a", recording_retention=30),
        "a2": sub("a", recording_retention=0, ustadh_phone="33612345678"),
        "b1": sub("b", recording_retention=120),
        "b2": sub("b", recording_retention=60, ustadh_phone="6281234567"),
        "c1": sub("c"),
    }
    monkeypatch.setattr(rws, "_subentries", lambda hass: subs)
    assert rws.retention_by_user(hass) == {"a": 0, "b": 120}
    assert rws.share_phone(hass, "a", "a1") == "33612345678"
    assert rws.share_phone(hass, "b", "b2") == "6281234567"
    assert rws.share_phone(hass, "c", None) is None
