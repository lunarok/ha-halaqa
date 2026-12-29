"""Anbiya and sira modules: read a story, episode by episode.

Anbiya is the stories of the prophets, sira the life of the Prophet Muhammad
(peace be upon him). They are read the same way; only the book changes.

The episodes come in the order of the book. A new one is offered every
``days_per_episode`` days; the reader can also read ahead or read again.

This is reading, not memorizing: there are no grades and no spaced
repetition. Only the day each episode was read is stored, per user, keyed
``<module>:<episode id>`` (``anbiya:nuh.01``, ``sira:mawlid.01``). Changing the pace or the
language never loses it, and new stories added by an update simply follow.

This module is pure (no Home Assistant import) so it can be tested alone.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta
from typing import Final

from .anbiya_library import Stories
from .models import LearnerData

DEFAULT_DAYS_PER_EPISODE: Final = 1


def episode_id_of(key: str) -> str:
    """Return the episode id of a key (``anbiya:x``, ``sira:x`` or ``x``)."""
    return str(key).rpartition(":")[2]


@dataclass(frozen=True, slots=True)
class AnbiyaStatus:
    """What a reader has read, and what is offered today."""

    # Today's episode, None when it is read or not due yet
    new: str | None
    # The first episode not read yet, whatever the day
    next_episode: str | None
    next_date: date | None
    read: list[str]
    read_today: int
    total: int

    @property
    def progress(self) -> float:
        """Return the share of the episodes read, in percent."""
        return round(100 * len(self.read) / self.total, 1) if self.total else 0.0

    @property
    def finished(self) -> bool:
        """Return True when every episode is read."""
        return self.next_episode is None

    @property
    def done_today(self) -> bool:
        """Return True when nothing is left to read today."""
        return self.new is None


def compute_status(
    stories: Stories, learner: LearnerData, days_per_episode: int, today: date
) -> AnbiyaStatus:
    """Return the reader's status for today."""
    order = stories.episode_ids
    days = {
        eid: day
        for eid in order
        if (day := learner.readings.get(stories.key(eid))) is not None
    }
    following = next((eid for eid in order if eid not in days), None)
    next_date = None
    if following is not None:
        last = max(days.values(), default=None)
        next_date = today
        if last is not None:
            next_date = max(today, last + timedelta(days=max(1, days_per_episode)))
    return AnbiyaStatus(
        new=following if next_date == today else None,
        next_episode=following,
        next_date=next_date,
        read=[eid for eid in order if eid in days],
        read_today=sum(day == today for day in days.values()),
        total=len(order),
    )


def mark(
    stories: Stories, learner: LearnerData, key: str, today: date, read: bool = True
) -> bool:
    """Mark an episode as read, or as not read. Return True if it changed.

    Reading an episode again keeps the day of the first reading.
    """
    episode_id = episode_id_of(key)
    if episode_id not in stories.episodes:
        raise ValueError(f"Unknown episode: {key}")
    key = stories.key(episode_id)
    if not read:
        return learner.readings.pop(key, None) is not None
    if key in learner.readings:
        return False
    learner.readings[key] = today
    return True
