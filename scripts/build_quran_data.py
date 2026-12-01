"""Build the bundled Quran data file of Halaqa (text + tajweed annotations).

Run from the repository root::

    python scripts/build_quran_data.py

Sources (pinned by SHA-256, downloaded once, never fetched by Home Assistant):

- Quran text: Tanzil.net Uthmani text (CC BY 3.0, verbatim copies only).
  tanzil.net now serves a newer revision whose character offsets no longer
  match the tajweed annotations, so the 2010-2017 revision is taken from the
  ``quran-promise`` npm package, which embeds it unchanged. The script checks
  that it lines up with every annotation anchor before writing anything.
- Tajweed: cpfair/quran-tajweed (CC BY 4.0), annotations with character
  offsets into that Tanzil text, 18 rules (madd muttasil and munfasil apart).
- Mushaf structure (pages, juz, surah names): same npm package, from the
  Tanzil metadata. Checked against the bundled Madani layout.

The text is written verbatim, one string per verse. Annotations are converted
to Halaqa's rule vocabulary (``tajweed.TAJWEED_RULES``) but their offsets are
untouched.
"""

from __future__ import annotations

import gzip
import hashlib
import io
import json
import sqlite3
import sys
import tarfile
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "custom_components/halaqa/data/quran.json.gz"

TEXT_URL = "https://registry.npmjs.org/quran-promise/-/quran-promise-0.0.12.tgz"
TEXT_SHA256 = "40686df99e32879c1444d02fcae4e453f9050be02e312a6d67ff6377fd77a1ca"
TAJWEED_COMMIT = "496f71cd191da00fa2a37ded79dbbddb033bb0ad"
TAJWEED_URL = (
    "https://raw.githubusercontent.com/cpfair/quran-tajweed/"
    f"{TAJWEED_COMMIT}/output/tajweed.hafs.uthmani-pause-sajdah.json"
)
TAJWEED_SHA256 = "151d616ad37a4cc21a80f20d5e1104c5b408375107ddd4d71247dea4c05ebf67"

# cpfair rule -> Halaqa rule (see custom_components/halaqa/tajweed.py)
RULE_MAP = {
    "hamzat_wasl": "ham_wasl",
    "silent": "slnt",
    "lam_shamsiyyah": "laam_shamsiyah",
    "madd_2": "madda_normal",
    "madd_246": "madda_permissible",
    "madd_6": "madda_necessary",
    "madd_muttasil": "madda_obligatory",
    "madd_munfasil": "madda_munfasil",
    "qalqalah": "qalaqah",
    "ikhfa_shafawi": "ikhafa_shafawi",
    "ikhfa": "ikhafa",
    "iqlab": "iqlab",
    "idghaam_shafawi": "idgham_shafawi",
    "idghaam_ghunnah": "idgham_ghunnah",
    "idghaam_no_ghunnah": "idgham_wo_ghunnah",
    "idghaam_mutajanisayn": "idgham_mutajanisayn",
    "idghaam_mutaqaribayn": "idgham_mutaqaribayn",
    "ghunnah": "ghunnah",
}

# Copyright block that Tanzil requires in every verbatim copy.
TANZIL_NOTICE = """\
PLEASE DO NOT REMOVE OR CHANGE THIS COPYRIGHT BLOCK
====================================================================

Tanzil Quran Text (Uthmani, Version 1.0.2)
Copyright (C) 2008-2010 Tanzil.net
License: Creative Commons Attribution 3.0

This copy of quran text is carefully produced, highly
verified and continuously monitored by a group of specialists
at Tanzil project.

TERMS OF USE:

- Permission is granted to copy and distribute verbatim copies
  of this text, but CHANGING IT IS NOT ALLOWED.

- This quran text can be used in any website or application,
  provided its source (Tanzil.net) is clearly indicated, and
  a link is made to http://tanzil.net to enable users to keep
  track of changes.

- This copyright notice shall be included in all verbatim copies
  of the text, and shall be reproduced appropriately in all files
  derived from or containing substantial portion of this text.

Please check updates at: http://tanzil.net/updates/

===================================================================="""

TAJWEED_NOTICE = (
    "Tajweed annotations: cpfair/quran-tajweed "
    f"(https://github.com/cpfair/quran-tajweed, commit {TAJWEED_COMMIT[:7]}), "
    "licensed under CC BY 4.0. Rule names converted to Halaqa's vocabulary."
)

# Expected first page of each juz in the 604-page Madani mushaf.
JUZ_START_PAGES = [1] + [20 * (n - 1) + 2 for n in range(2, 31)]


def _download(url: str, sha256: str) -> bytes:
    with urllib.request.urlopen(url, timeout=60) as resp:  # noqa: S310
        data = resp.read()
    digest = hashlib.sha256(data).hexdigest()
    if digest != sha256:
        sys.exit(f"Checksum mismatch for {url}: {digest}")
    return data


def _read_db(tgz: bytes) -> sqlite3.Connection:
    with tarfile.open(fileobj=io.BytesIO(tgz)) as tar:
        member = tar.extractfile("package/db.sqlite")
        assert member is not None
        raw = member.read()
    tmp = Path(tempfile.mkdtemp()) / "db.sqlite"
    tmp.write_bytes(raw)
    return sqlite3.connect(tmp)


def build() -> dict:
    """Download, check and convert the sources."""
    db = _read_db(_download(TEXT_URL, TEXT_SHA256))
    annotations = json.loads(_download(TAJWEED_URL, TAJWEED_SHA256))

    chapters = [
        {"number": n, "ayahs": ayahs, "name_ar": ar, "name": tr}
        for n, ayahs, ar, tr in db.execute(
            "SELECT id, ayas, arname, tname FROM chapters ORDER BY id"
        )
    ]
    assert len(chapters) == 114
    texts = {
        (s, a): t
        for s, a, t in db.execute(
            "SELECT chapter, verse, ar FROM ar ORDER BY chapter, verse"
        )
    }
    assert len(texts) == 6236
    assert sum(c["ayahs"] for c in chapters) == 6236

    # Table "page" holds (surah, ayah) of each page start, plus a sentinel.
    page_starts = [
        [s, a] for s, a in db.execute("SELECT page, ayah FROM page ORDER BY rowid")
    ][:604]
    juz_starts = [
        (s, a) for s, a in db.execute("SELECT surah, ayah FROM juz ORDER BY id")
    ][:30]

    order = sorted(texts)
    index = {key: i for i, key in enumerate(order)}
    starts = [index[tuple(p)] for p in page_starts]
    assert starts == sorted(starts) and starts[0] == 0

    def page_of(key: tuple[int, int]) -> int:
        i = index[key]
        return max(p for p, s in enumerate(starts, 1) if s <= i)

    # Juz 7 (5:82) and juz 11 (9:93) start in the middle of pages 121 and 201;
    # the bundled layout counts them from the next page, the first one fully
    # in the juz. Any other difference means the page data is wrong.
    juz_pages = [page_of(j) for j in juz_starts]
    mid_page = [
        n for n, (got, exp) in enumerate(zip(juz_pages, JUZ_START_PAGES), 1)
        if got != exp
    ]
    if mid_page != [7, 11] or any(
        JUZ_START_PAGES[n - 1] - juz_pages[n - 1] != 1 for n in mid_page
    ):
        sys.exit(f"Juz start pages do not match the Madani layout: {juz_pages}")

    # Every anchor must land on the expected letter, or the offsets are wrong.
    rules = list(dict.fromkeys(RULE_MAP.values()))
    by_verse: dict[tuple[int, int], list[int]] = {}
    checked = 0
    for verse in annotations:
        key = (verse["surah"], verse["ayah"])
        text = texts[key]
        flat: list[int] = []
        for ann in sorted(verse["annotations"], key=lambda a: (a["start"], a["end"])):
            start, end = ann["start"], ann["end"]
            if not 0 <= start < end <= len(text):
                sys.exit(f"Annotation out of range in {key}: {ann}")
            expected = {"hamzat_wasl": "ٱ", "lam_shamsiyyah": "ل"}.get(
                ann["rule"]
            )
            if expected:
                checked += 1
                if text[start] != expected:
                    sys.exit(f"Text does not match annotations at {key}: {ann}")
            flat += [rules.index(RULE_MAP[ann["rule"]]), start, end]
        by_verse[key] = flat
    assert len(by_verse) == 6236

    print(f"{checked} anchors checked, all aligned.")
    return {
        "format": 1,
        "text_source": "Tanzil.net Uthmani (https://tanzil.net)",
        "text_notice": TANZIL_NOTICE,
        "tajweed_source": TAJWEED_NOTICE,
        "rules": rules,
        "chapters": chapters,
        "page_starts": page_starts,
        # One entry per verse, in mushaf order: [text, [rule, start, end, ...]]
        "verses": [[texts[k], by_verse[k]] for k in order],
    }


def main() -> None:
    """Write the data file."""
    data = build()
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
    # mtime=0 keeps the output byte-for-byte reproducible.
    with OUTPUT.open("wb") as fh, gzip.GzipFile(
        fileobj=fh, mode="wb", mtime=0, compresslevel=9
    ) as gz:
        gz.write(raw)
    print(f"Wrote {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
