"""Tests of the fiqh module: the bundled books and the study plan."""

from __future__ import annotations

from datetime import date, timedelta
from pathlib import Path

import pytest

from custom_components.halaqa.fiqh import (
    FiqhPlan,
    add_known,
    compute_status,
    default_key,
    expand,
    remove,
    review,
    unit_key,
)
from custom_components.halaqa.fiqh_library import (
    BUNDLED_DIR,
    FORMAT,
    LANGUAGES,
    TAGS,
    FiqhFormatError,
    find_books,
    load_book,
)
from custom_components.halaqa.models import LearnerData

TODAY = date(2026, 12, 2)
BOOKS = sorted(find_books(BUNDLED_DIR))


@pytest.fixture(scope="module")
def abu_shuja():
    """The bundled Matn Abi Shuja'."""
    return load_book(BUNDLED_DIR / "abu_shuja")


@pytest.mark.parametrize("book_id", BOOKS)
def test_bundled_books_are_complete(book_id: str) -> None:
    """Each unit has Arabic, a title and the three translations; tags are known."""
    book = load_book(BUNDLED_DIR / book_id)
    assert book.title.get("ar")
    assert [k.order for k in book.kitabs] == sorted(k.order for k in book.kitabs)
    for uid, unit in book.units.items():
        assert uid.startswith(f"{book_id}."), uid
        assert unit.text_ar.strip(), uid
        assert unit.title.get("ar"), uid
        for lang in LANGUAGES:
            if lang != "ar":
                assert unit.text.get(lang, "").strip(), f"{uid} {lang}"
                assert unit.title.get(lang), f"{uid} {lang}"
        assert set(unit.tags) <= set(TAGS), uid


def test_both_books_are_bundled() -> None:
    """Abu Shuja' and the Hadramiyya ship with Halaqa."""
    assert {"abu_shuja", "hadramiyya"} <= set(BOOKS)


def test_custom_book_replaces_and_bad_file_is_refused(tmp_path: Path) -> None:
    """A book of the institute is read; a file in another format is refused."""
    folder = tmp_path / "abu_shuja"
    folder.mkdir()
    (folder / "01.yaml").write_text(
        f"format: {FORMAT}\n"
        "book: {id: abu_shuja, title: {ar: كتاب, fr: Livret}}\n"
        "kitab: {id: tahara, order: 1, title: {fr: Pureté}}\n"
        "units:\n"
        "  - id: abu_shuja.tahara.01\n"
        "    title: {ar: باب, fr: Titre}\n"
        "    text_ar: نص\n"
        "    text: {fr: Texte}\n"
        "    items: {fr: [un, deux]}\n",
        encoding="utf-8",
    )
    found = find_books(BUNDLED_DIR, tmp_path)
    assert found["abu_shuja"] == (folder, True)
    book = load_book(folder, custom=True)
    assert book.custom and book.unit_ids == ["abu_shuja.tahara.01"]
    unit = book.units["abu_shuja.tahara.01"].as_dict("fr")
    assert unit["items"] == ["un", "deux"]
    assert unit["validation"] == "draft"

    (folder / "02.yaml").write_text("format: autre\n", encoding="utf-8")
    with pytest.raises(FiqhFormatError):
        load_book(folder)


def test_plan_order_kitabs_and_tags(abu_shuja) -> None:
    """The plan follows the book, keeps the chosen kitabs, leaves tags out."""
    whole = FiqhPlan(book="abu_shuja").unit_ids(abu_shuja)
    assert whole == abu_shuja.unit_ids
    assert whole[0] == "abu_shuja.muqaddima"
    siyam = FiqhPlan(book="abu_shuja", kitabs=("siyam",)).unit_ids(abu_shuja)
    assert siyam == [f"abu_shuja.siyam.0{n}" for n in range(1, 5)]
    no_hist = FiqhPlan(book="abu_shuja", exclude_tags=("historique",)).unit_ids(
        abu_shuja
    )
    assert "abu_shuja.faraid.01" not in no_hist
    assert len(no_hist) < len(whole)


def test_study_then_review(abu_shuja) -> None:
    """One unit every N days, then reviews; forgotten new units stay new."""
    plan = FiqhPlan(book="abu_shuja", days_per_unit=3, kitabs=("siyam",))
    learner = LearnerData()
    status = compute_status(plan, abu_shuja, learner, TODAY)
    assert status.new == ["abu_shuja.siyam.01"]
    assert status.total == 4 and status.progress == 0
    assert default_key(status) == "fiqh:abu_shuja.siyam.01"

    assert review(plan, abu_shuja, learner, "abu_shuja.siyam.01", "forgotten", TODAY) is None
    review(plan, abu_shuja, learner, "fiqh:abu_shuja.siyam.01", "good", TODAY)
    status = compute_status(plan, abu_shuja, learner, TODAY)
    assert status.new == [] and status.done_today
    assert status.learned_today == 1 and status.learned == ["abu_shuja.siyam.01"]
    assert status.next_new == TODAY + timedelta(days=3)

    later = compute_status(plan, abu_shuja, learner, TODAY + timedelta(days=3))
    assert later.new == ["abu_shuja.siyam.02"]
    assert [d.unit_id for d in later.due] == ["abu_shuja.siyam.01"]
    assert default_key(later) == "fiqh:abu_shuja.siyam.01"

    with pytest.raises(ValueError):
        review(plan, abu_shuja, learner, "hadramiyya.tahara.01", "good", TODAY)


def test_known_kitabs_and_remove(abu_shuja) -> None:
    """A whole kitab can be declared known, spread over the next days."""
    plan = FiqhPlan(book="abu_shuja")
    learner = LearnerData()
    assert expand(abu_shuja, ["siyam", "abu_shuja.hajj.01"])[:1] == ["abu_shuja.siyam.01"]
    assert add_known(plan, abu_shuja, learner, ["siyam"], TODAY) == 4
    assert add_known(plan, abu_shuja, learner, ["abu_shuja.siyam"], TODAY) == 0
    status = compute_status(plan, abu_shuja, learner, TODAY)
    assert len(status.learned) == 4 and status.learned_today == 0
    assert not status.due
    assert {i.due for k, i in learner.review_items.items()} == {
        TODAY + timedelta(days=n) for n in range(1, 5)
    }
    assert remove(learner, unit_key("abu_shuja.siyam.02"))
    assert not remove(learner, "abu_shuja.siyam.02")
