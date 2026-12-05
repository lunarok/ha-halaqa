"""Build data/tafsir/ from the upstream tafsir sources.

Usage: python scripts/build_tafsir_data.py <source dir> <output dir>

The source dir holds:
- quran.db: Tafsir Center for Quranic Studies (https://tafsir.net),
  https://huggingface.co/datasets/tafsircenter/tafsir-mcp-data, CC BY 4.0;
- jalalayn.txt: Tanzil ar.jalalayn, https://tanzil.net/trans/ (one line per
  verse, "surah|ayah|text"; non-commercial use).

Output, one file per tafsir, language and surah:
  <out>/<tafsir>/<lang>/<surah:03d>.json
  {"tafsir": "...", "lang": "ar", "surah": 1,
   "entries": [{"from": 1, "to": 1, "text": "..."}, ...]}

An entry covers the verses from..to: some tafsirs comment on a group of
verses at once. The texts are kept as published.

It also writes <out>/schema.txt, a description of quran.db, so that the
extraction can be checked from the repository.
"""

from __future__ import annotations

import json
import re
import sqlite3
import sys
from pathlib import Path

SURAH_COUNT = 114


def write_surahs(out: Path, tafsir: str, lang: str, entries: dict[int, list[dict]]) -> int:
    folder = out / tafsir / lang
    folder.mkdir(parents=True, exist_ok=True)
    for surah, rows in sorted(entries.items()):
        rows.sort(key=lambda r: r["from"])
        data = {"tafsir": tafsir, "lang": lang, "surah": surah, "entries": rows}
        (folder / f"{surah:03d}.json").write_text(
            json.dumps(data, ensure_ascii=False, indent=0) + "\n", encoding="utf-8"
        )
    return len(entries)


def build_jalalayn(src: Path, out: Path) -> None:
    path = src / "jalalayn.txt"
    if not path.exists():
        print("jalalayn.txt missing")
        return
    entries: dict[int, list[dict]] = {}
    count = 0
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = line.split("|", 2)
        if len(parts) != 3 or not parts[0].isdigit():
            continue
        surah, ayah, text = int(parts[0]), int(parts[1]), parts[2].strip()
        entries.setdefault(surah, []).append({"from": ayah, "to": ayah, "text": text})
        count += 1
    print(f"jalalayn: {count} verses, {write_surahs(out, 'jalalayn', 'ar', entries)} surahs")


def describe_db(db: sqlite3.Connection, out: Path) -> None:
    lines: list[str] = []
    tables = [r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")]
    for table in tables:
        cols = db.execute(f'PRAGMA table_info("{table}")').fetchall()
        total = db.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0]
        lines.append(f"## {table} ({total} rows)")
        lines.append("columns: " + ", ".join(f"{c[1]} {c[2]}" for c in cols))
        for row in db.execute(f'SELECT * FROM "{table}" LIMIT 3'):
            cells = [str(v)[:120].replace("\n", " ") for v in row]
            lines.append("  " + " | ".join(cells))
        # Distinct values of short text columns (to find tafsir names)
        for c in cols:
            if c[2].upper().startswith(("TEXT", "VARCHAR", "")) and c[1].lower() in (
                "tafsir", "tafsir_id", "book", "book_id", "source", "name", "slug",
                "author", "language", "lang", "tafsir_name", "key",
            ):
                vals = db.execute(
                    f'SELECT "{c[1]}", COUNT(*) FROM "{table}" GROUP BY 1 ORDER BY 2 DESC LIMIT 40'
                ).fetchall()
                lines.append(f"  distinct {c[1]}: {vals}")
        lines.append("")
    (out / "schema.txt").write_text("\n".join(lines), encoding="utf-8")
    print("\n".join(lines[:60]))


NOTE = re.compile(r"\u00ac(.*?)\u00a5", re.S)


def clean(text: str) -> tuple[str, list[str]]:
    """Split the editor's notes (between ¬ and ¥) from the text."""
    notes = [n.strip() for n in NOTE.findall(text)]
    text = NOTE.sub("", text).replace("\r\n", "\n").replace("<br>", "\n")
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    return text, notes


def build_ibn_kathir(db: sqlite3.Connection, out: Path) -> None:
    """Extract Ibn Kathir in Arabic (table tafsir_katheer, one row per verse).

    A verse commented together with the previous ones has an empty row (or
    the same text again): it is merged into the previous entry. The editor's
    notes on the manuscripts (between ¬ and ¥) are kept apart, in "notes".
    """
    entries: dict[int, list[dict]] = {}
    words = 0
    last_raw: dict[int, str] = {}
    for surah, ayah, raw in db.execute(
        "SELECT sura, aya, tafsir FROM tafsir_katheer ORDER BY sura, aya"
    ):
        raw = (raw or "").strip()
        rows = entries.setdefault(surah, [])
        if rows and (not raw or raw == last_raw.get(surah)):
            rows[-1]["to"] = ayah
            continue
        last_raw[surah] = raw
        text, notes = clean(raw)
        words += len(text.split())
        entry = {"from": ayah, "to": ayah, "text": text}
        if notes:
            entry["notes"] = notes
        rows.append(entry)
    groups = sum(len(r) for r in entries.values())
    print(f"ibn_kathir: {groups} entries, {words} words, "
          f"{write_surahs(out, 'ibn_kathir', 'ar', entries)} surahs")
    stats = [f"{s}\t{len(r)}\t{sum(len(e['text'].split()) for e in r)}" for s, r in sorted(entries.items())]
    (out / "ibn_kathir" / "stats.tsv").write_text("surah\tentries\twords\n" + "\n".join(stats) + "\n")


def main() -> None:
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    build_jalalayn(src, out)
    db_path = src / "quran.db"
    if db_path.exists():
        db = sqlite3.connect(db_path)
        describe_db(db, Path("/tmp"))
        build_ibn_kathir(db, out)


if __name__ == "__main__":
    main()
