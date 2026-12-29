# Halaqa

Home Assistant integration to **read, memorize and review** the Quran, hadith
and fiqh, and read the stories of the prophets, at home. Display name « Halaqa », domain `halaqa`.

> Status: the four steps are usable: khatm planning and reading card, hifz
> (with looped listening), hadith collections (An-Nawawi's 40, Ibn Rajab's
> additions, Bulugh al-Maram's Kitab al-Jami'), and fiqh (Shafi'i matn,
> translations still drafts to be checked by a teacher). The stories of the
> prophets are complete, from Adam to 'Isa (drafts too).

📖 **User guide**: [Français](docs/fr/README.md) · [English](docs/en/README.md) ·
[Bahasa Indonesia](docs/id/README.md) · [العربية](docs/ar/README.md)

## Installation

1. HACS → ⋮ → **Custom repositories** → add
   `https://github.com/lunarok/ha-halaqa` as **Integration**.
2. Download **Halaqa**, then restart Home Assistant (2026.11 or later).
3. Settings → Devices & services → Add integration → **Halaqa**, then
   **Add a device** for each person and module.

The rest of this page is the technical reference; the user guide above
explains everyday use step by step.

## Modules and devices

Add the integration once, then **add a device** from its page. Halaqa first
asks which module the device follows, then for which Home Assistant user:
each device is one module for one user, with its own settings and progress.
Six modules exist, **khatm** (complete reading), **hifz** (memorization),
**hadith** (a hadith collection), **fiqh** (a Shafi'i matn), **anbiya**
(stories of the prophets) and **sira** (life of the Prophet Muhammad ﷺ).

### Reminder after a prayer

With [Muslim Calendar](https://github.com/lunarok/muslim_calendar) (optional),
each device can follow a prayer time sensor: some minutes after that prayer,
if today's work is not done, its « Reminder after the prayer » event entity
fires (attributes `message`, `prayer`, `prayer_time`) and the chosen `notify`
entities get the message.

## Step 1: khatm (complete reading)

Each khatm device has its own plan, progress and tajweed colours.

Plans:

- **In N days** from the start (for example 30 days).
- **By a date** (for example the end of Ramadan).
- **Fixed amount per day**, at one's own pace.

Unit: page (Madani mushaf, 604 pages), hizb or juz. With hizb or juz, every
daily portion ends at the end of one. Hizb do not always start at the top of a
page: the card gives the exact verses and marks where each hizb starts.

Entities per khatm device: today's portion, today's portion read (binary sensor),
khatm progress, next page, target and projected end dates, ahead or behind
(pages), completed khatms, and a « mark as read » button.

Actions:

- `halaqa.mark_read`: finishes today's portion; `pages` adds pages, `to_page`
  sets the last page read. Acts on the calling user, or on the learner chosen
  with `device_id` (useful in automations).
- `halaqa.start_khatm`: starts a new khatm from page 1.

Progress is stored in `.storage/halaqa`, keyed by Home Assistant user, so it
survives removing and re-adding a learner. The same file is ready for the
spaced-repetition engine shared by hifz, hadith and fiqh (steps 2 to 4).

## Reading card

The integration serves and loads its own Lovelace card: no resource to add by
hand. Add a card of type **Halaqa Khatm** (`custom:halaqa-khatm-card`, in the
« By card » tab of the card picker) to a dashboard. Dashboards saved with the
card's first name, `custom:halaqa-card`, keep working.

```yaml
type: custom:halaqa-khatm-card
# all optional:
learner: <learner id>   # default: the logged-in user (pick it in the editor)
theme: nuraniyah        # default: the learner's tajweed theme
font_size: 28           # Arabic text size in px
height: 700             # page height in px (default: 15 lines)
show_legend: true
```

The card shows a page of the Madani mushaf (604 pages), opening on the
learner's next page, with:

- the Uthmani text coloured with the learner's tajweed theme (the theme's own
  page background when it has one), surah headings and the basmala as in the
  printed mushaf, and verse numbers;
- surah, juz and page menus that show where the page is and jump to another;
- a fixed page height, so the card keeps its size from page to page (a
  longer page scrolls inside);
- a legend of every coloured rule of the theme, grouped by colour, in the user's
  language (fr, en, ar, id);
- today's portion and progress, and a **mark as read** button that records the
  reading up to the page shown (`halaqa.mark_read` with `to_page`) and turns
  to the next page of the portion; pages already read show « already read »;
- page navigation and a « my page » shortcut, and the sources.

### Translation (optional)

Pick a translation in the card editor (`translation: french_rashid`, for
example) to show it under each verse, with its notes; the page then switches
from the mushaf layout to verse by verse. Translations come from
[QuranEnc.com](https://quranenc.com) in French, English and Indonesian (the
list is read from QuranEnc, so new translations appear by themselves). Its
terms allow re-publishing unchanged text with the publisher, the source and
the version cited, and ask to keep translations up to date. So the
integration downloads a translation the first time it is shown (114 small
requests), keeps it in `.storage/halaqa_translation_<key>`, shows its title,
version and source in the card, and checks once a week for a newer version.
Without internet the stored copy keeps working.

The French translation by Muhammad Hamidullah (`french_hameedullah`) is
offered too: QuranEnc still serves it but no longer lists it, so its version
is unknown and it is downloaded once, without update checks.

### Tafsir (optional)

`tafsir: jalalayn` or `tafsir: ibn_kathir` shows a tafsir under the verses,
folded (`tafsir_display: collapsed`, the default) or open (`expanded`), in
`tafsir_lang` ar, fr, en or id (default: Home Assistant's language). The
Arabic texts come from Tanzil (`ar.jalalayn`, non-commercial use) and the
Tafsir Center for Quranic Studies (Ibn Kathir, CC BY 4.0), extracted by
`scripts/build_tafsir_data.py` (workflow « Tafsir data ») into
`data/tafsir/<tafsir>/<lang>/<surah>.json`. The French, English and Indonesian
files are machine translations made for Halaqa, added surah by surah; each
entry carries `reviewed: false` until a teacher has checked it, and the card
says so. The integration downloads a surah from this repository the first
time it is read, keeps it in `.storage/halaqa_tafsir/` and refreshes it once
a week; a surah not translated yet is shown in Arabic.

A card pinned to a learner (for example on a shared tablet) records the
reading for that learner; otherwise for the logged-in user.

## Step 2: hifz (memorization)

Each hifz device memorizes the Quran **passage by passage** and revises what is
already known with **spaced repetition**:

| Setting | Values |
|---|---|
| Passage size | **beginner mode by default: a few verses (5)**, or a page of the Madani mushaf (the part of each surah on it), or a whole surah. A surah shorter than a passage is one passage. |
| Order | from An-Nas back to Al-Baqara (juz 'Amma first, then Al-Fatiha), or from Al-Fatiha to An-Nas |
| New passages per day | 0 to only revise |
| Longest gap between two reviews | 30 days by default: however well a passage is known, it comes back at least this often |
| Surahs already memorized | added straight to the reviews, spread over the next two weeks |
| Reciter, speaker, repetitions, repeat | for « Listen »: EveryAyah reciter (Al-Husary by default), default `media_player`, number of plays (3), whole passage or each verse |
| WhatsApp number for sharing, keep recordings | for [recordings](#recordings-every-card) (optional number, 90 days by default); every module has them |

After each recitation the learner (or the teacher) grades it: **known well**,
**hesitant** or **forgotten**. Known well: next review after 1 day, then 3,
then the interval grows (× ease, about × 2.5). Hesitant: the interval grows
only a little and the passage becomes « harder ». Forgotten: back to tomorrow.

Nothing is stored about the plan itself: the next passages to learn are the
first ones of the plan not memorized yet, so changing the passage size or
the order never loses progress.

### Review engine (« murāja'a »)

`review.py` is shared by every module that asks the learner to remember
something: hifz, hadith and fiqh. Items are stored per Home Assistant user
in `.storage/halaqa`, with namespaced keys: `quran:surah:67`,
`quran:range:2:255-2:257`, `hadith:nawawi40:1`, `fiqh:safina.tahara.01`.

### Entities (per hifz device)

| Entity | State |
|---|---|
| `sensor.hifz_<name>_new_passages_today` | new passages left today (attribute `passages`) |
| `sensor.hifz_<name>_reviews_due` | reviews due, most overdue first (attribute `passages`) |
| `sensor.hifz_<name>_memorized_surahs` | surahs fully memorized |
| `sensor.hifz_<name>_quran_memorized` | % of the verses of the Quran |
| `sensor.hifz_<name>_next_review` | date of the next review |
| `binary_sensor.hifz_<name>_today_s_hifz_done` | on when today's new passages and reviews are done |

### Services

| Service | Use |
|---|---|
| `halaqa.review` | grade a recitation: `grade` (`good`, `hesitant`, `forgotten`), optional `item` (passage, hadith or fiqh key; by default the most overdue review, then the next new passage) |
| `halaqa.mark_memorized` | add surahs, hadiths or fiqh units already known: `surahs: [112, 113, 114]`, `hadiths: [1, 2]`, `fiqh_units: [tahara]` |
| `halaqa.remove_review` | remove a passage, a hadith or a fiqh unit from the reviews (`item`) |
| `halaqa.play` | listen to a passage in a loop on a speaker: optional `item`, `media_player`, `reciter`, `repeat`, `play_mode` (`passage` or `verse`); defaults from the hifz settings |
| `halaqa.stop` | stop the loop (optional `media_player`, otherwise every Halaqa loop) |

All take an optional `device_id`; by default they act on the hifz of the user
who runs them.

### Hifz card

```yaml
type: custom:halaqa-hifz-card
# all optional:
learner: <hifz subentry id>   # default: the logged-in user
theme: nuraniyah              # default: the learner's theme
font_size: 28
hide_text: true               # reviews start hidden: recite from memory
translation: <QuranEnc key>   # translation under each verse (fr, en, id)
media_player: media_player.living_room  # default: the hifz speaker
```

### Looped listening

EveryAyah (https://everyayah.com) serves one MP3 per verse and reciter; the
speaker fetches the files itself. Halaqa plays the verses one by one: it
starts a verse, waits for the speaker to play it, waits for the end, and goes
on, adding the basmala before verse 1 of a surah (but Al-Fatiha and
At-Tawba). The loop stops when the speaker is paused, on `halaqa.stop`, or
when another loop starts on the same speaker. Works with any `media_player`
that reports `playing` then `idle` (Sonos, Google Cast, Music Assistant…).

The card lists today's reviews and new passages. A review starts with the
text hidden and only its first words as a cue; « Show the text » reveals it
to check. A new passage is shown in full, with « Memorized » and « Hesitant ».

### Quiz (hifz, hadith, fiqh)

The three cards have a « 🎯 Quiz » button: questions on what is already
learned, the weakest items first (next verse, missing word, how a hadith goes
on, « name the six obligations of wudu' »…). They are made from the texts by
fixed rules, without AI (`quiz.py`, `quiz_lists.py`). A quiz never changes the
review dates; the missed items can be added to today's reviews. Texts no
teacher has checked yet are flagged at each question (`validation.py`). `quiz: false` hides the button.

## Step 3: hadith (Nawawi, Ibn Rajab, Bulugh al-Maram)

Each hadith device learns **one collection** one hadith at a time, in order,
then revises it with the same review engine (keys `hadith:<collection>:<n>`).
A user can follow several collections, one device each.

| Collection | Id | Hadiths |
|---|---|---|
| An-Nawawi's Forty Hadiths | `nawawi40` | 1 to 42 |
| Ibn Rajab's eight additions (*Jami' al-'Ulum wa-l-Hikam*) | `ibn_rajab` | 43 to 50 |
| Bulugh al-Maram, Kitab al-Jami' (Ibn Hajar) | `bulugh_jami` | 106, numbered by their place in the book (1 to 133, sunnah.com order), with the Bulugh reference |

| Setting | Values |
|---|---|
| Collection | chosen when the device is added, then fixed |
| Translation language | `fr`, `en`, `id`, or `ar` (Arabic only) |
| Days per hadith | 7 by default: a new hadith once a week; 0 to only revise. After a break, only one new hadith is offered at a time. |
| Longest gap between two reviews | 60 days by default |
| Hadiths already learned | added straight to the reviews, spread over the next days |

### Texts: HadeethEnc, downloaded per language

Texts, translations, explanations and benefits come from
[HadeethEnc.com](https://hadeethenc.com) (Encyclopedia of Translated Prophetic
Hadiths). Their terms allow offline storage and re-publication on condition
that the texts are **not modified**, HadeethEnc.com is **named as the source**,
and they stay free to read. So the integration ships **only the HadeethEnc ids**
of each collection (`data/<collection>.json`): `hadith_library.py` downloads the
hadiths when a hadith device is set up, only in the languages the learners
use (each answer also carries the Arabic fields; `ar` alone uses the English
download), stores the fields unchanged in `.storage/halaqa_hadith_<collection>_<lang>`,
and downloads them again once a month. Without network, the stored copy is
used; a failed first download is shown in the card and retried at the next
start or at midnight.

HadeethEnc has no « Nawawi » category: the 42 ids were matched by hand
(audit of December 2026), most of them in the 66510–66541 block, which holds
Ibn Rajab's 50 hadiths. The Kitab al-Jami' ids were matched hadith by hadith
against the Bulugh text (table in `docs/hadith/bulugh-jami-hadeethenc.tsv`).
A hadith HadeethEnc has not translated into a language yet (HTTP 4xx) is
downloaded in English instead and marked in `fallback`.

### Entities (per hadith device)

| Entity | State |
|---|---|
| `sensor.hadith_<name>_hadith_to_learn` | number of today's new hadith (attributes `item`, `next_new`) |
| `sensor.hadith_<name>_hadith_reviews_due` | reviews due (attribute `hadiths`) |
| `sensor.hadith_<name>_hadiths_learned` | hadiths learned (attribute `hadiths`) |
| `sensor.hadith_<name>_collection_progress` | % of the collection |
| `sensor.hadith_<name>_next_hadith_review` | date of the next review |
| `binary_sensor.hadith_<name>_today_s_hadiths_done` | on when today's hadith and reviews are done |

`halaqa.review`, `halaqa.mark_memorized` (`hadiths`) and `halaqa.remove_review`
take hadith keys. Without `item` nor `device_id`, `halaqa.review` grades the
hifz, or the hadiths for a user who only follows them. A key names its
collection, so `item: hadith:ibn_rajab:44` reaches the right device.

### Hadith card

```yaml
type: custom:halaqa-hadith-card
# all optional:
learner: <hadith subentry id>  # default: the logged-in user
language: fr                   # default: the learner's language (fr, en, id, ar)
font_size: 24
hide_text: true                # reviews start hidden: recite from memory
```

Today's new hadith and reviews, then the Arabic text with its translation,
attribution and grade, and an « Explanation » section (explanation and
benefits). « Read a hadith » opens any of the 42.

## Step 4: fiqh (a Shafi'i matn)

Each fiqh device studies one **book of Shafi'i fiqh** unit by unit (fasl), in
the book's order, then revises it with the same review engine (keys
`fiqh:<unit id>`, e.g. `fiqh:abu_shuja.siyam.01`). No fiqh rule is generated:
the module only shows the matn and its translation.

| Setting | Values |
|---|---|
| Book | `safina` (default), `abu_shuja`, `hadramiyya`, or a book of the institute |
| Translation language | `fr`, `en`, `id`, or `ar` (Arabic only) |
| Days per fasl | 3 by default; 0 to only revise. One new unit at a time after a break. |
| Longest gap between two reviews | 60 days by default |
| Passages left aside | units tagged `historique` (slavery) or `sensible`: readable, not offered |
| Kitabs studied / already studied | second step of the flow; empty means the whole book |

### Books: `halaqa-fiqh/1` YAML files

A book is a folder of YAML files, one per kitab (`fiqh_library.py` documents
the format). The integration ships three books in `data/fiqh/`:

| Book | Units | Arabic text | Translations |
|---|---|---|---|
| `safina`: Safinat an-Naja | 26 | the institute's booklet (corrected edition) | FR, EN, ID by Claude (AI), drafts |
| `abu_shuja`: Matn Abi Shuja' ('ibadat, inheritance, marriage) | 71 | al-Maktaba al-Shamela, book 11370 | FR, EN, ID by Claude (AI), drafts |
| `hadramiyya`: al-Muqaddima al-Hadramiyya | 126 | al-Maktaba al-Shamela, book 6125 | FR, EN, ID by Claude (AI), drafts |

The matn are in the public domain. Corrections made to the Arabic text are
listed per unit (`notes_ar`); the translations are under CC BY-SA 4.0
(`data/fiqh/LICENSE.md`). The ones marked « للتحقق » are to be checked
against a printed copy. **Every translation is a draft (`validation: draft`)
until a teacher checks it**: the card shows a warning for each unit whose
Arabic text or translation is not `validated`.

A folder placed in `<config>/halaqa/fiqh/<book id>/` is read at start-up: an
institute booklet, or a checked version of a shipped book (same folder name).
Unit ids must never change, since progress is keyed by them.

### Entities (per fiqh device)

| Entity | State |
|---|---|
| `sensor.fiqh_<name>_fasl_to_study` | title of today's unit (attributes `item`, `unit`, `kitab`, `next_new`) |
| `sensor.fiqh_<name>_fiqh_reviews_due` | reviews due (attribute `units`) |
| `sensor.fiqh_<name>_fasl_studied` | units studied (attributes `book`, `total`) |
| `sensor.fiqh_<name>_fiqh_book_studied` | % of the plan |
| `sensor.fiqh_<name>_next_fiqh_review` | date of the next review |
| `binary_sensor.fiqh_<name>_today_s_fiqh_done` | on when today's unit and reviews are done |

`halaqa.review` and `halaqa.remove_review` take `fiqh:` keys;
`halaqa.mark_memorized` takes `fiqh_units` (unit ids or kitab ids). Without
`item` nor `device_id`, `halaqa.review` grades the hifz, then the hadiths,
then the fiqh, whichever the user follows first.

### Fiqh card

```yaml
type: custom:halaqa-fiqh-card
# all optional:
learner: <fiqh subentry id>  # default: the logged-in user
language: fr                 # default: the learner's language (fr, en, id, ar)
font_size: 22
hide_text: true              # reviews start hidden: recall from memory
```

Today's new unit and reviews, then the Arabic text with its translation,
warnings (draft, tags), Quran references and corrections to the Arabic text.
« Read a section » opens any unit, grouped by kitab.

## Anbiya (stories of the prophets)

Each anbiya device reads the stories of the prophets of Ibn Kathir, one episode
every N days. It is simple reading, without spaced repetition: `readings` keeps
the day each episode (`anbiya:nuh.01`) was read.

- One YAML file per prophet in `data/anbiya/` (format `halaqa-anbiya/1`,
  documented in `anbiya_library.py`). An episode is a list of passages; every
  kind other than `text` is folded in the card, none is left out.
- `quiz` holds the questions of an episode, the right option first. They are
  part of the text a teacher validates.
- Available: Adam, Idris, Nuh, Hud, Salih, Ibrahim, Lut, Shu'ayb,
  Isma'il, Ishaq, Yusuf, Ayyub, Dhu l-Kifl, The destroyed peoples, The people of
  Ya-Sin, Yunus, Musa, Yusha', al-Khadir, Ilyas, Hizqil, al-Yasa', Shamwil,
  Dawud, Sulayman, Sha'ya, Irmiya, Danyal, 'Uzayr, Zakariyya and Yahya, 'Isa.
  The life of the Prophet Muhammad ﷺ is a separate module, below.

## Sira (life of the Prophet ﷺ)

The next part of the same book, read exactly like Anbiya: the code is shared
(`STORY_MODULES` in `const.py`), only the book and a few labels change.

- One YAML file per chapter in `data/sira/` (format `halaqa-sira/1`: the format of
  Anbiya, with `chapter:` instead of `prophet:`). Keys are `sira:nasab.01`.
- The card uses the WebSocket commands of Anbiya with `module: sira`.
- Available: his noble lineage (6 episodes). The other chapters follow, in the
  order of the book.

## Recordings (every card)

Every card (khatm, hifz, hadith, fiqh) can record what it shows (the hifz
passage, the khatm page, the hadith or fiqh section) or a **free recording**
with a title (a tafsir, a lesson), listen again, download, and share it
through the phone's share menu, from the user's own WhatsApp account.
`recording: false` hides it on a card. Files stay in
`/config/halaqa/recordings/<user id>/`, converted to Ogg/Opus with `ffmpeg`,
served only to the logged-in user or an administrator (`requires_auth`, never
a public or signed URL), and deleted after the longest retention set on the
user's devices (90 days by default). A user with no device can still record
in their own folder. A recording made before grading an item gets the grade.

## Assist

Three intents, used by an LLM agent (tools of the Assist API, `llm.py`) and by
the built-in agent (with the sentences of
[docs/assist/custom_sentences](docs/assist/custom_sentences)):

| Intent | Slots (all optional) |
|---|---|
| `HalaqaGetProgress` | `module` (`khatm`, `hifz`, `hadith`, `fiqh`, `anbiya`, `sira`), `person` |
| `HalaqaPlayRecitation` | `surah` (number or name), `start_verse`, `end_verse`, `repeat`, `reciter`, `person`, `player`, `area` |
| `HalaqaStopRecitation` | `player`, `area` |

- **Person**: the one named, else the Home Assistant user, else (voice satellite)
  the only person who follows the module, else Halaqa asks.
- **Speaker**: the one named, else the one in the satellite's room, else the
  hifz speaker, else Halaqa asks.
- Answers are in the language of the request (en, fr, id, ar; else English); the
  facts behind them are in the response's `speech_slots`.
- Read-only for the progress: nothing is graded through Assist.

## Validation of the contents

`validation.py` keeps who checked each content, in each language: `draft`,
`reviewed`, `validated` (by a named teacher) or `source` (as published). It is
common to the fiqh units, tafsir entries, stories of the prophets, hadiths and tajweed colours (per page
and theme); [the guide](docs/en/README.md#13-have-the-contents-validated-by-a-teacher)
describes the card and the actions.

- A record holds a fingerprint of the text checked. When the text changes, the
  record no longer applies and the content goes back to its starting state.
- Records made in Home Assistant are in `.storage/halaqa_validation`. Those
  shipped to everybody are in `data/validation.json`, in the same format: paste
  there the `records` returned by `halaqa.validation_report`. Of two records
  about the current text, the most recent applies.
- From Python: `await async_get_validation(hass, key, language)` returns
  `.status`, `.trusted`, `.by`, `.date`, or `None` for an unknown content.

## Tajweed colours

Colours come from a **theme** (rule → colour, or no colour), chosen per
learner. Built-in themes: `quran_com`, `nuraniyah` (from the Qaida Nuraniyah
legend) and `indonesia` (from an Indonesian mushaf app legend). Their colours
were sampled from photos: check them against the printed mushaf before
teaching.

Rule and theme names are translated (fr, en, ar, id) in the integration's
translation files (`selector.tajweed_rule` and `selector.tajweed_theme`), so
the card can show a legend in the user's language.

**Tajweed colouring is generated by software.** Before any use in teaching, a
teacher should compare a few pages with the printed mushaf.

## Data sources

All Quran data goes through a `QuranDataSource` interface
(`custom_components/halaqa/source/`). It is **bundled** with the integration
(`data/quran.json.gz`, about 480 KB), so Home Assistant never needs the network
to show the Quran. `scripts/build_quran_data.py` rebuilds it from pinned
sources (checked by SHA-256):

| Data | Source | Licence |
|---|---|---|
| Quran text (Uthmani) | [Tanzil.net](https://tanzil.net) Uthmani text, 2010-2017 revision | CC BY 3.0, verbatim copies only |
| Tajweed annotations (18 rules) | [cpfair/quran-tajweed](https://github.com/cpfair/quran-tajweed), commit `496f71c` | CC BY 4.0 |
| Pages, juz, surah names | Tanzil metadata (Madani mushaf, King Fahd Complex) | CC BY 3.0 |
| Arabic font | [Amiri Quran](https://github.com/aliftype/amiri) | SIL OFL 1.1 |
| Hadiths (step 3) | [HadeethEnc.com](https://hadeethenc.com), downloaded at run time, never bundled | free use, no modification, source named |
| Fiqh matn (step 4) | [al-Maktaba al-Shamela](https://shamela.ws) books 11370 (Abu Shuja') and 6125 (Hadramiyya); the institute's booklet (Safina) | public domain (authors died centuries ago) |
| Fiqh translations (FR, EN, ID) | made by Claude (AI) in December 2026, drafts to be checked by a teacher | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (see `data/fiqh/LICENSE.md`); the code stays GPL-3.0 |
| Stories of the prophets | Ibn Kathir, al-Bidaya wa-n-Nihaya, Cairo ed. 1348-1351 H, transcribed by [Arabic Wikisource](https://ar.wikisource.org); translations and quiz questions made by Claude (AI), drafts | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (see `data/anbiya/LICENSE.md`) |
| Life of the Prophet ﷺ | Same book, vol. 2 onwards, same transcription; translations and quiz questions made by Claude (AI), drafts | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (see `data/sira/LICENSE.md`) |

The **text is never modified**: the card only wraps runs of it in coloured
spans, and the Tanzil copyright block ships in the data file. The tajweed
annotations point at character offsets of the 2010-2017 Tanzil revision;
tanzil.net now serves a newer one, so the build script takes that revision
from the `quran-promise` npm package and refuses to write anything unless all
15,985 hamzat al-wasl and lam shamsiyyah anchors land on the right letter.
This revision has **no waqf (pause) signs** yet.

Mushaf rules are named in Halaqa's own vocabulary (Quran.com classes plus
`madda_munfasil`, which the annotations keep apart from muttasil). Juz 7 and 11
start in the middle of pages 121 and 201: the khatm counts them from the next
page.

## Icon

The icon shows an open mushaf on a rehal (Quran stand) inside a progress
ring: the *halaqa* (study circle) and the khatm in progress. Colours: green
and gold, with a lighter variant for dark mode.

The PNG files are in `custom_components/halaqa/brand/` (`icon.png` 256×256,
`icon@2x.png` 512×512, and the `dark_` variants). Home Assistant 2026.3 and
later reads this folder directly, so no PR to `home-assistant/brands` is
needed. The SVG sources and the script that writes them are in
`assets/brand/`.

## Development

```bash
# Python 3.14
pip install -r requirements_test.txt
pytest

# card (TypeScript + Lit + esbuild) -> custom_components/halaqa/www/halaqa-card.js
cd card && npm ci && npm run build
```

The built card is committed, so HACS users get it without Node.

## Releasing

HACS installs Halaqa from GitHub releases. To publish one:

1. Bump `version` in `custom_components/halaqa/manifest.json` (and
   `card/package.json`) in a pull request, with the notes in
   `docs/releases/vX.Y.Z.md`.
2. Once it is merged: Actions → **Release** → **Run workflow**. The workflow
   checks that the version is new, runs the full validation, then creates the
   tag and the release (tick « draft » to review it before it goes public).

A version with a suffix such as `0.2.0-beta.1` becomes a pre-release, which
HACS only shows to users who enable beta versions.

## License

GPL-3.0. See [LICENSE](LICENSE).
