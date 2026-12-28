"""Persistent data model of Halaqa.

Progress is stored **per Home Assistant user** (keyed by ``user_id``), so it
survives deleting and re-adding a learner, and so the same structure can hold
the khatm (step 1) and the shared spaced-repetition engine used by hifz,
hadith and fiqh (steps 2-4).

Stored layout (``.storage/halaqa``)::

    {
      "learners": {
        "<ha user id>": {
          "khatm": {
            "current": {"started": "2026-12-01", "position": 42,
                        "finished": null, "log": {"2026-12-01": 20}},
            "completed": [{"started": "...", "finished": "...", "pages": 604}]
          },
          "review": {
            "items": {"quran:surah:67": {...ReviewItem...}},
            "log": [{"item": "quran:surah:67", "date": "...", "grade": "good"}]
          },
          "quiz": [{"date": "...", "scope": "quran:", "questions": 10,
                    "points": 8.5, "missed": ["quran:surah:67"]}],
          "readings": {"anbiya:nuh.01": "2026-12-27", "sira:mawlid.01": …}
        }
      }
    }
"""

from __future__ import annotations

from dataclasses import asdict, dataclass, field
from datetime import date
from typing import Any, Literal

# Grades given after a review (steps 2-4): "bien su", "hésitant", "oublié".
Grade = Literal["good", "hesitant", "forgotten"]
ReviewKind = Literal["quran", "hadith", "fiqh", "anbiya", "sira"]


def _date(value: str | None) -> date | None:
    return date.fromisoformat(value) if value else None


@dataclass(slots=True)
class KhatmProgress:
    """Progress of the khatm in progress. ``position`` is the last page read."""

    started: date
    position: int = 0
    finished: date | None = None
    # Pages read per day (ISO date -> pages, may be negative after a correction)
    log: dict[str, int] = field(default_factory=dict)

    def read_on(self, day: date) -> int:
        """Return the pages read on a given day."""
        return self.log.get(day.isoformat(), 0)

    def as_dict(self) -> dict[str, Any]:
        """Serialize."""
        return {
            "started": self.started.isoformat(),
            "position": self.position,
            "finished": self.finished.isoformat() if self.finished else None,
            "log": dict(self.log),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> KhatmProgress:
        """Deserialize."""
        return cls(
            started=date.fromisoformat(data["started"]),
            position=int(data.get("position", 0)),
            finished=_date(data.get("finished")),
            log={k: int(v) for k, v in data.get("log", {}).items()},
        )


@dataclass(slots=True)
class CompletedKhatm:
    """A finished khatm, kept for history and statistics."""

    started: date
    finished: date
    pages: int

    def as_dict(self) -> dict[str, Any]:
        """Serialize."""
        return {
            "started": self.started.isoformat(),
            "finished": self.finished.isoformat(),
            "pages": self.pages,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> CompletedKhatm:
        """Deserialize."""
        return cls(
            started=date.fromisoformat(data["started"]),
            finished=date.fromisoformat(data["finished"]),
            pages=int(data["pages"]),
        )


@dataclass(slots=True)
class ReviewItem:
    """One item of the shared spaced-repetition engine (steps 2-4).

    ``key`` is namespaced by kind, e.g. ``quran:surah:67``,
    ``quran:range:2:255-2:257``, ``hadith:nawawi40:1``, ``fiqh:<deck>:<card>``.
    The fields cover both SM-2 (ease, interval) and Leitner (box), so the
    algorithm can be chosen later without a storage migration.
    """

    key: str
    kind: ReviewKind
    added: date
    due: date
    interval: int = 0
    ease: float = 2.5
    box: int = 0
    reps: int = 0
    lapses: int = 0
    last_review: date | None = None
    last_grade: Grade | None = None

    def as_dict(self) -> dict[str, Any]:
        """Serialize."""
        data = asdict(self)
        for name in ("added", "due", "last_review"):
            data[name] = data[name].isoformat() if data[name] else None
        return data

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> ReviewItem:
        """Deserialize."""
        return cls(
            key=data["key"],
            kind=data["kind"],
            added=date.fromisoformat(data["added"]),
            due=date.fromisoformat(data["due"]),
            interval=int(data.get("interval", 0)),
            ease=float(data.get("ease", 2.5)),
            box=int(data.get("box", 0)),
            reps=int(data.get("reps", 0)),
            lapses=int(data.get("lapses", 0)),
            last_review=_date(data.get("last_review")),
            last_grade=data.get("last_grade"),
        )


@dataclass(slots=True)
class LearnerData:
    """Everything stored for one Home Assistant user."""

    khatm: KhatmProgress | None = None
    completed_khatms: list[CompletedKhatm] = field(default_factory=list)
    review_items: dict[str, ReviewItem] = field(default_factory=dict)
    review_log: list[dict[str, Any]] = field(default_factory=list)
    # Finished quizzes, oldest first (see quiz.py)
    quiz_log: list[dict[str, Any]] = field(default_factory=list)
    # Texts read once, without reviews: key -> day (see anbiya.py)
    readings: dict[str, date] = field(default_factory=dict)

    def as_dict(self) -> dict[str, Any]:
        """Serialize."""
        return {
            "khatm": {
                "current": self.khatm.as_dict() if self.khatm else None,
                "completed": [k.as_dict() for k in self.completed_khatms],
            },
            "review": {
                "items": {k: v.as_dict() for k, v in self.review_items.items()},
                "log": list(self.review_log),
            },
            "quiz": list(self.quiz_log),
            "readings": {k: day.isoformat() for k, day in self.readings.items()},
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> LearnerData:
        """Deserialize."""
        khatm = data.get("khatm", {})
        review = data.get("review", {})
        current = khatm.get("current")
        return cls(
            khatm=KhatmProgress.from_dict(current) if current else None,
            completed_khatms=[
                CompletedKhatm.from_dict(k) for k in khatm.get("completed", [])
            ],
            review_items={
                k: ReviewItem.from_dict(v) for k, v in review.get("items", {}).items()
            },
            review_log=list(review.get("log", [])),
            quiz_log=list(data.get("quiz", [])),
            readings={
                k: date.fromisoformat(day)
                for k, day in data.get("readings", {}).items()
            },
        )
