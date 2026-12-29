# Halaqa: user guide

🌐 [Français](../fr/README.md) · **English** · [Bahasa Indonesia](../id/README.md) · [العربية](../ar/README.md)

Halaqa (حلقة, « study circle ») is a Home Assistant integration to **read,
memorize and review the Quran** at home, everyone at their own pace.

- [1. Installation](#1-installation)
- [2. Add one device per person and per module](#2-add-one-device-per-person-and-per-module)
- [3. Khatm: reading the whole Quran](#3-khatm-reading-the-whole-quran)
- [4. Hifz: memorizing and reviewing](#4-hifz-memorizing-and-reviewing)
- [5. Looped listening](#5-looped-listening)
- [6. Tajweed colours](#6-tajweed-colours)
- [7. Translation of the meanings](#7-translation-of-the-meanings)
- [8. Hadith: Nawawi, Ibn Rajab, Bulugh al-Maram](#8-hadith-nawawi-ibn-rajab-bulugh-al-maram)
- [9. Fiqh: studying a Shafi'i matn](#9-fiqh-studying-a-shafii-matn)
- [10. Record, download, share (every card)](#10-record-download-share-every-card)
- [11. Automation examples](#11-automation-examples)
- [12. Ask Assist](#12-ask-assist)
- [13. Have the contents validated by a teacher](#13-have-the-contents-validated-by-a-teacher)
- [14. Quiz: test what you know](#14-quiz-test-what-you-know)
- [15. Anbiya: the stories of the prophets](#15-anbiya-the-stories-of-the-prophets)
- [16. Sira: the life of the Prophet ﷺ](#16-sira-the-life-of-the-prophet-)
- [17. FAQ](#17-faq)

---

## 1. Installation

Halaqa needs **Home Assistant 2026.11** or later.

1. Open **HACS** → ⋮ menu → **Custom repositories**.
2. Add `https://github.com/lunarok/ha-halaqa` with the type **Integration**.
3. Search for **Halaqa**, click **Download**, then **restart Home Assistant**.
4. **Settings → Devices & services → Add integration → Halaqa**.

Halaqa is installed once. The Quran text ships with the integration, so it
shows without internet. The Lovelace cards load by themselves: **no resource
to add by hand**.

## 2. Add one device per person and per module

All progress is **personal**: each Home Assistant user has their own. On the
integration page, click **Add a device**, then choose:

1. the **module**:
   - **Khatm**: complete reading of the Quran;
   - **Hifz**: memorizing the Quran;
   - **Hadith**: a hadith collection (Nawawi, Ibn Rajab, Bulugh al-Maram);
   - **Fiqh**: a Shafi'i fiqh matn (Safina, Abu Shuja', Hadramiyya);
   - **Anbiya**: the stories of the prophets by Ibn Kathir;
   - **Sira**: the life of the Prophet Muhammad ﷺ by Ibn Kathir;
2. the Home Assistant **user**;
3. the module's settings (see below).

Each device groups the entities of one module for one person, for example
« Khatm Aisha » or « Hifz Yusuf ». Change the settings later with **⋮ →
Reconfigure** on the device. Progress is kept, even if the device is removed
and added again.

> 💡 Entity IDs depend on the device name and on the Home Assistant language
> when they were created (for example `sensor.khatm_aisha_today_s_portion`).
> Look them up on the device page before using them in an automation.

### Offer the portion after a prayer

With the [Muslim Calendar](https://github.com/lunarok/muslim_calendar)
integration, each device (khatm, hifz, hadith, fiqh, anbiya, sira) can offer today's work
after a prayer. The settings are in **⋮ → Reconfigure**:

| Setting | What it does |
|---|---|
| Reminder after the prayer | The prayer time to follow, for example Fajr. Empty: no reminder |
| Delay after the prayer | Minutes after the adhan, 30 by default |
| Notify | Phones or chats (`notify` entities) that get the message |

The message says what is left to do, for example « Today's portion: pages 22
to 42 ». Nothing is sent when everything is done.

- The device's « Reminder after the prayer » entity changes at the same time:
  it can trigger an automation (light, speaker…). Its `message` attribute
  holds the text.
- A delay that goes past midnight is cut to 23:59, to stay on today's portion.
- If Home Assistant is stopped at that moment, the reminder is not sent later.
- Without Muslim Calendar, these settings are not shown and the rest of
  Halaqa works as usual.

## 3. Khatm: reading the whole Quran

### Settings

| Setting | Choices |
|---|---|
| Unit | **Page** (Madani mushaf, 604 pages), **Hizb** (60 in the Quran) or **Juz** (30); by hizb or juz, each portion ends at the end of a hizb or a juz |
| Plan | **In N days** (e.g. 30 days), **By a date** (e.g. the end of Ramadan) or **Fixed amount per day** |
| Tajweed colours | colour theme of the card, see [§ 6](#6-tajweed-colours) |
| WhatsApp number, keep recordings | see [§ 10](#10-record-download-share-every-card) |

**Reading by hizb.** A hizb does not always start at the top of a page, so the
card gives the exact verses (« hizb 2, from 2:75 (page 11) to 2:141 (page
21) ») and marks on the page where the hizb starts. When two hizb share a page,
it is offered twice: at the end of the first and at the start of the next.
Progress, ahead and behind are still counted in pages. For two hizb a day, a
khatm in 30 days, choose **Fixed amount per day** and 2; changing the unit does
not reset your reading.

### Entities

| Entity | Purpose |
|---|---|
| Today's portion | pages to read today (attributes `from_page`, `to_page`, and by hizb `from_verse`, `to_verse`) |
| Today's portion read | `on` once today's portion is read |
| Khatm progress | in % |
| Next page | where to resume |
| Target / projected end date | from the plan / from the actual pace |
| Ahead or behind | in pages (negative = behind) |
| Completed khatms | counter |
| **Mark as read** button | finishes today's portion |

### « Halaqa Khatm » card

Edit a dashboard → **Add card** → **By card** tab → **Halaqa Khatm**. The
card shows a page of the mushaf, opened on your next page, with:

- the text coloured with your tajweed theme, and its legend;
- surah, juz and page menus to move around;
- today's portion and the **Mark as read** button, which records the reading
  up to the page shown and turns the page;
- « My page » to go back to where you are.
- at the top, the name and the progress: surahs read and % of the Quran, as
  on the other cards.

In YAML (everything is optional):

```yaml
type: custom:halaqa-khatm-card
learner: <learner id>      # default: the logged-in user
theme: nuraniyah           # default: the learner's theme
font_size: 28              # Arabic text size (px)
height: 700                # page height (px)
show_legend: true
translation: english_saheeh # translation under each verse, see § 7
tafsir: jalalayn            # tafsir under the verses: jalalayn or ibn_kathir, see § 7
tafsir_lang: en             # ar, fr, en or id (default: Home Assistant's language)
tafsir_display: collapsed   # collapsed (default) or expanded
header: full               # full, title (without the name), progress or none
recording: true                  # record, download, share (default: yes)
```

The **header** (`header`) of each card can be set: **title, name and progress**
(default), **title and progress** without the name, **progress only** or
**none**. The earlier option `show_name: false` means « title and progress ».

On a shared tablet, pick the **learner** in the card editor: the reading is
recorded for them whoever is logged in.

### Actions

| Action | Effect |
|---|---|
| `halaqa.mark_read` | no option: finishes today's portion; `pages: 2` adds 2 pages (negative to correct); `to_page: 250` sets the last page read |
| `halaqa.start_khatm` | starts again from page 1 (the current khatm is dropped) |

Both accept `device_id` (the khatm device). Without it they act on the user
who runs them: in an automation, **always set `device_id`**.

## 4. Hifz: memorizing and reviewing

Hifz teaches the Quran **passage by passage** and reviews what is already
known with **spaced repetition**: a passage known well comes back later and
later, a forgotten one comes back the next day.

### Settings

| Setting | Choices |
|---|---|
| Passage size | **Beginner: a few verses** (5 by default), **a page** or **a whole surah** |
| Order | from An-Nas back to Al-Baqara (juz 'Amma first) or from Al-Fatiha to An-Nas |
| New passages per day | `0` to only review |
| Longest gap between two reviews | 30 days by default |
| Surahs already memorized | added to the reviews, spread over two weeks; also in **⋮ → Reconfigure** (only surahs not yet fully memorized are listed, nothing is removed) |
| Reciter, speaker, repetitions, repeat | for [looped listening](#5-looped-listening) |
| WhatsApp number for sharing | optional, international format (`+44 7…`): only used by the « Open WhatsApp » link when the phone cannot share the file |
| Keep recordings | 90 days by default, `0` to keep everything; deleted every night |

Changing the passage size or the order **loses nothing**: what is memorized
stays in the reviews.

### Grading a recitation

After each recitation the learner (or the teacher) grades it:

- **Known well**: next review in 1 day, then 3, then the gap grows (about
  × 2.5);
- **Hesitant**: the gap grows only a little;
- **Forgotten**: back tomorrow.

### Entities

| Entity | Purpose |
|---|---|
| New passages today | how many are left (attribute `passages`) |
| Reviews due | how many, most overdue first (attribute `passages`) |
| Memorized surahs | count |
| Quran memorized | % of the verses |
| Next review | date |
| Today's hifz done | `on` once everything is done for today |

### « Halaqa Hifz » card

It lists today's reviews and new passages:

- a **review** starts with the text hidden and only its first words as a cue:
  recite from memory, then **Show the text** to check, and grade **Known
  well**, **Hesitant** or **Forgotten**;
- a **new passage** is shown in full, with **Memorized** and **Hesitant**;
- **▶ Listen** plays the passage in a loop on the speaker (see § 5).
- **🎧 Listen here** plays the passage in the browser (phone, tablet,
  computer), with the same reciter and repetitions as on the speaker;
  **■ Stop** shows the verse being played (3/12…).
- **Read a surah**: the same surah, juz and page menus as the Khatm card open
  any page to read it (✓ before memorized surahs); « Back to today's work »
  returns to the reviews. **▶ Listen** and **🎧 Listen here** play the verses of
  the chosen surah on that page.

```yaml
type: custom:halaqa-hifz-card
learner: <hifz id>                     # default: the logged-in user
theme: nuraniyah
font_size: 28
hide_text: true                        # review from memory
translation: english_saheeh            # translation under the passage
media_player: media_player.living_room # speaker for « Listen »
header: full               # full, title (without the name), progress or none
recording: true                  # « Record » button (default: yes)
quiz: true                       # « Quiz » button (default: yes)
```

### Recording a recitation

Under each passage, **🎙️ Record** records the recitation to listen again
or share it (for instance to have it corrected). Everything is explained in
[§ 10](#10-record-download-share-every-card), shared by the four cards. A
recording made before grading the passage gets the grade; once today's hifz
is done, the card offers free recording and lists all the recordings.

### Actions

| Action | Effect |
|---|---|
| `halaqa.review` | grades a recitation: `grade` = `good`, `hesitant` or `forgotten`; optional `item` (default: the most overdue review, then the next new passage) |
| `halaqa.mark_memorized` | adds surahs already known: `surahs: [112, 113, 114]` |
| `halaqa.remove_review` | removes a passage from the reviews (`item`) |
| `halaqa.play` / `halaqa.stop` | looped listening, see § 5 |

A passage is named by a key, for example `quran:surah:67` (whole surah) or
`quran:range:67:1-67:5` (verses 1 to 5 of surah 67). The keys are in the
`passages` attribute of the sensors.

## 5. Looped listening

Listening again and again is the best help to memorize. Halaqa recites a
passage **in a loop on a speaker** of the house (Sonos, Google Cast, Music
Assistant… any Home Assistant speaker), with the verse by verse audio of
[EveryAyah.com](https://everyayah.com).

### Setting it up

1. On the **Hifz** device: **⋮ → Reconfigure**, then set:
   - **Reciter**: Al-Husary by default; Al-Husary *muʿallim* and Al-Minshawi
     *teaching* recite slowly, for learning;
   - **Speaker**: the default speaker;
   - **Repetitions**: how many times (3 by default);
   - **Repeat**: **the whole passage** (1-2-3-4-5, 1-2-3-4-5…) or **each
     verse** (1-1-1, 2-2-2…), better for a start.
2. In the **Halaqa Hifz** card, press **▶ Listen** under a passage.
   **■ Stop** ends it.

Or with an action, for example from a script or a button:

```yaml
action: halaqa.play
data:
  device_id: <hifz device>                # optional outside automations
  item: quran:range:67:1-67:5             # optional: most overdue review, then next new passage
  media_player: media_player.living_room  # optional: the hifz speaker
  reciter: Husary_Muallim_128kbps         # optional
  repeat: 5                               # optional
  play_mode: verse                        # passage or verse
```

```yaml
action: halaqa.stop
data:
  media_player: media_player.living_room  # empty: every Halaqa loop
```

### Good to know

- The basmala comes before verse 1 of each surah (but Al-Fatiha and
  At-Tawba).
- The loop stops when the speaker is paused, on `halaqa.stop`, or when
  another loop starts on the same speaker.
- The speaker fetches the files itself: it needs internet access.
- The speaker must go through `playing` then `idle` between two verses; most
  do. If the loop stops after the first verse, try another speaker and
  [report it](https://github.com/lunarok/ha-halaqa/issues).

To start listening every morning, see
[§ 9](#listen-to-todays-passage-after-fajr).

## 6. Tajweed colours

Each learner picks a colour **theme** (a card can override it):

| Theme | Origin |
|---|---|
| `quran_com` | the colours of Quran.com |
| `nuraniyah` | the Qaida Nuraniyah legend, with the tafkhim of the emphatic letters |
| `indonesia` | the legend of an Indonesian mushaf (cream page, madd 4-5 in white) |

The card's legend lists the coloured rules in the language of Home Assistant.

> ⚠️ **The colouring is generated by software.** Before any use in teaching,
> a teacher should compare a few pages with the printed mushaf.

## 7. Translation of the meanings

In the editor of the Khatm and Hifz cards, pick a **translation** to show it
under each verse, with its notes. Translations come from
[QuranEnc.com](https://quranenc.com) (French, English, Indonesian…). It is
downloaded the first time (a few seconds), kept in Home Assistant, then
checked every week. Without internet the stored copy keeps working.

### Tafsir under the verses

The Khatm card can show a **tafsir** under the verses, with or without a
translation. In the card editor:

- **Tafsir shown under the verses**: *Tafsir al-Jalalayn* (al-Mahalli and
  as-Suyuti, short and verse by verse, the reference of the Shafi'i tradition)
  or *Tafsir Ibn Kathir* (detailed, with hadiths and the views of the salaf);
- **Tafsir language**: Arabic, French, English or Indonesian (default: Home
  Assistant's language);
- **Tafsir display**: **folded** under each verse (tap to open, the default)
  or **open**.

When Ibn Kathir comments on several verses together, the commentary is shown
once, after the last of them.

> ⚠️ The Arabic text is the original. The **French, English and Indonesian
> versions are machine translations made for Halaqa**: the card marks them
> « Machine translation » until a teacher has reviewed them. They arrive
> **surah by surah**, starting with Al-Fatiha and Juz 'Amma; what is not
> translated yet (a surah, or the rest of a long surah in progress) is shown in
> Arabic, with a notice. New surahs arrive without
> updating the integration (checked every week).

Sources: Jalalayn from [Tanzil](https://tanzil.net/trans/) (non-commercial
use); Ibn Kathir from the [Tafsir Center for Quranic
Studies](https://tafsir.net) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)),
without the editor's notes on the manuscripts. Each surah is downloaded the
first time it is read, then kept in Home Assistant.

## 8. Hadith: Nawawi, Ibn Rajab, Bulugh al-Maram

The Hadith module teaches a **hadith collection**, one hadith at a time and in
order, then revises it like the hifz.
Each hadith is shown **in Arabic with its translation** (French, English or
Indonesian), its explanation and its benefits.

### The collections

| Collection | Compiler | Hadiths |
|---|---|---|
| **An-Nawawi's Forty Hadiths** (al-Arba'un an-Nawawiyya) | Imam An-Nawawi (Shafi'i, d. 676 AH) | 42 (the title rounds the number) |
| **Ibn Rajab's eight additions** | Ibn Rajab al-Hanbali (d. 795 AH), in *Jami' al-'Ulum wa-l-Hikam* | 43 to 50, numbered after An-Nawawi's |
| **Bulugh al-Maram: the Comprehensive Book** (Kitab al-Jami') | Ibn Hajar al-'Asqalani (Shafi'i, d. 852 AH) | 106: manners, family ties, detachment and scrupulousness, bad character to avoid, good character, remembrance and supplication |

Each collection is a **separate device** ("Hadith Cédric", "Hadith Cédric
(Ibn Rajab)"…), with its own progress, pace and language. A user can follow
several: add one Hadith device per collection. Ibn Rajab's eight hadiths do
not change An-Nawawi's 42: they are a separate collection, for instance to
follow once An-Nawawi's are learned.

For the **Kitab al-Jami'**, numbers are the hadith's place in the book (1 to
133, in sunnah.com's order), followed by its Bulugh reference ("Bulugh
al-Maram 1437"). Some numbers are missing: variants and cross-references
("in another version…"), two hadiths repeated in the book, and 16 hadiths
HadeethEnc does not have, most of them graded weak in the book's notes. A few
of the book's hadiths are also among An-Nawawi's 40 (for example "Do not
become angry"): they are revised in each collection followed.

The match with HadeethEnc was made hadith by hadith; for eight hadiths of the
Kitab al-Jami', HadeethEnc gives the same hadith in another narration (another
Companion or a close wording). The text shown is then HadeethEnc's, with its
own reference.

### Settings

| Setting | Values |
|---|---|
| Collection | Nawawi, Ibn Rajab or Bulugh al-Maram (chosen when added, then fixed) |
| Translation language | French, English, Indonesian, or **Arabic only** |
| Days per hadith | 7 by default (one hadith a week); `0` to only revise |
| Longest gap between two reviews | 60 days by default |
| Hadiths already learned | chosen by number and title; they go straight into the reviews; also in **⋮ → Reconfigure** (only those not yet in the reviews are listed) |
| WhatsApp number, keep recordings | see [§ 10](#10-record-download-share-every-card) |

Each hadith has a **short title**, for example « 1. Actions are judged by
intentions », in the settings and in the card, even before the texts are
downloaded. These titles are Halaqa's own (in English, French and Indonesian;
in Arabic, the well-known opening words of the hadith).

After a break, Halaqa offers **only one new hadith at a time**: missed ones
do not pile up.

### Where the texts come from

Texts, translations and explanations come from
[HadeethEnc.com](https://hadeethenc.com) (Encyclopedia of Translated Prophetic
Hadiths). Halaqa does not ship them: it **downloads them when the device is
added**, only in the chosen languages (one request per hadith, a few seconds), and keeps
them in Home Assistant. Then everything works **offline**; an update is
downloaded once a month. Texts are shown **without any change** and the
source is named in the card, as HadeethEnc's terms ask.

### Entities

| Entity | State |
|---|---|
| Hadith to learn | number of today's hadith (empty when there is none) |
| Hadith reviews due | count (attribute `hadiths`) |
| Hadiths learned | count (attribute `hadiths`: the list) |
| Collection progress | % of the collection |
| Next hadith review | date |
| Today's hadiths done | `on` when everything is done for today |

### « Halaqa Hadith » card

- at the top, **today's work**: the new hadith and the reviews;
- a **review** starts with the text hidden and only the hadith's title:
  recite from memory, then **Show the text** and grade **Known well**,
  **Hesitant** or **Forgotten**;
- **Explanation** opens the commentary and benefits of the hadith;
- **Read a hadith** opens any hadith of the collection, to read it again.

HadeethEnc has not translated every hadith into every language yet (mostly
Indonesian). A hadith not translated yet is shown **in English**, with a note
in the card, until the monthly update after its translation.

The card shows the collection of the device chosen (`learner`); without
`learner`, the first collection of the connected user. For several
collections, add one card per device.

```yaml
type: custom:halaqa-hadith-card
learner: <device subentry id>  # default: the logged-in user
language: en                   # fr, en, id or ar (Arabic only)
font_size: 24
hide_text: true                # revise from memory
display: both                 # both (Arabic + translation), arabic or translation
header: full               # full, title (without the name), progress or none
recording: true                  # record, download, share (default: yes)
quiz: true                       # « Quiz » button (default: yes)
```

« Text shown » (`display`) chooses **Arabic and translation**, **Arabic only**
or **translation only**; the card's title follows this choice (Arabic title in
Arabic only, translated title in translation only).

### Actions

The hifz actions work for hadiths too: `halaqa.review` with
`item: hadith:nawawi40:3` (or without `item` for someone who only follows
the hadiths), `halaqa.mark_memorized` with `hadiths: [1, 2, 3]`,
`halaqa.remove_review` with `item: hadith:nawawi40:3`.

The item names the collection: `hadith:ibn_rajab:44`, `hadith:bulugh_jami:12`.
With such an `item`, the action reaches the right device without
`device_id`. For `mark_memorized`, give the `device_id` of the collection's
device (without it, An-Nawawi's collection).

## 9. Fiqh: studying a Shafi'i matn

The Fiqh module has you study a **Shafi'i fiqh matn** section by section (a
fasl is a short section of the book), in the book's order, then revise it
with the same engine as the hifz and the hadiths. Each section is shown **in
Arabic with its translation** (French, English or Indonesian).

Books shipped:

| Book | Contents | Sections |
|---|---|---|
| **Safinat an-Naja** (default) | after the institute's booklet: faith, purification, prayer, funerals, zakat, fasting | 26 |
| **Matn Abi Shuja'** | 'ibadat, inheritance, marriage | 71 |
| **Al-Muqaddima al-Hadramiyya** | 'ibadat, whole book | 126 |

> ⚠️ **Drafts to be checked.** The Arabic text comes from public-domain
> sources, and a few typos remain to be checked against the institute's
> copy. The translations were made by an AI: **none has been checked by a
> teacher yet**. The card says so under each section, until it is
> validated (see [§ 13](#13-have-the-contents-validated-by-a-teacher)).

The Arabic text is in the public domain; the translations are under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

### Settings

| Setting | Choices |
|---|---|
| Book | one of the books above, or an institute booklet (see below) |
| Collection | Nawawi, Ibn Rajab or Bulugh al-Maram (chosen when added, then fixed) |
| Translation language | French, English, Indonesian, or **Arabic only** |
| Days per fasl | 3 by default; `0` to only revise |
| Maximum gap between two reviews | 60 days by default |
| Passages to leave aside | « historical » (slavery) and/or « sensitive »: still readable, but neither offered nor revised |
| Kitabs to study | 2nd screen: the parts of the book (purification, prayer…); all by default |
| Kitabs already studied | their sections go straight into the reviews; also in **⋮ → Reconfigure** |
| WhatsApp number, keep recordings | see [§ 10](#10-record-download-share-every-card) |

Changing book loses nothing: each book keeps its own progress.

### Adding the institute's booklet

A book is a folder of YAML files (format `halaqa-fiqh/1`, one file per
kitab, as in `custom_components/halaqa/data/fiqh/`). Put it in
`/config/halaqa/fiqh/<id>/` and restart Home Assistant: it shows up in the
list of books. A folder named like a shipped book (`safina`…) replaces it,
for example with a checked version. The `validation` field of each section
(`draft`, `reviewed`, `validated`) removes the card's warning once the
section is validated.

### Entities

| Entity | Role |
|---|---|
| Fasl to study | title of today's section (attributes `item`, `unit`, `kitab`) |
| Fiqh reviews due | count (attribute `units`) |
| Fasl studied | count (attributes `book`, `total`) |
| Fiqh book studied | % of the chosen plan |
| Next fiqh review | date |
| Today's fiqh done | `on` when everything is done for today |

### « Halaqa Fiqh » card

- at the top, **today's work**: the new section and the reviews;
- a **review** starts with the text hidden, showing only the section's
  title: recall its contents, then **Show the text** and grade **Known
  well**, **Hesitant** or **Forgotten**;
- warnings (« Arabic text to check », « draft translation ») and the
  section's tags are shown above the text;
- **Read a section** opens any section of the book, grouped by kitab;
- **Sources** gives where the Arabic text and the translation come from.

```yaml
type: custom:halaqa-fiqh-card
learner: <device id>  # default: the logged-in user
language: en          # fr, en, id or ar (Arabic only)
font_size: 22
hide_text: true       # revise from memory
display: both                 # both (Arabic + translation), arabic or translation
header: full               # full, title (without the name), progress or none
recording: true                  # record, download, share (default: yes)
quiz: true                       # « Quiz » button (default: yes)
```

« Text shown » (`display`) chooses **Arabic and translation**, **Arabic only**
or **translation only**; the card's title follows this choice (Arabic title in
Arabic only, translated title in translation only).

### Actions

`halaqa.review` with `item: fiqh:safina.tahara.01` (or without `item` for
someone who only follows fiqh), `halaqa.mark_memorized` with
`fiqh_units: [tahara, safina.salat.01]` (a whole kitab or sections),
`halaqa.remove_review` with `item: fiqh:safina.tahara.01`.

## 10. Record, download, share (every card)

The four cards (Khatm, Hifz, Hadith, Fiqh) have the same recording area,
under the text shown. It serves the student who recites to be corrected, as
well as the teacher who records a model recitation, a tafsir or a lesson for
the students.

- **🎙️ Record** records what the card shows: the hifz passage, the khatm
  page, the hadith or the fiqh section open. **⏹ Stop**, then listen again:
  **↺ Start again** discards it, **✓ Keep** stores it in Home Assistant.
- **Free recording (lesson, tafsir…)** records with no link to the text,
  with an optional title (« Tafsir of Al-Mulk », « Thursday lesson »).
  **Back to the text** returns to recording the text shown.
- **📤 Share** opens the phone's share menu: pick WhatsApp (or another app),
  then who receives it. The message leaves **from your own WhatsApp
  account**: Home Assistant sends nothing and has no access to WhatsApp. The
  text gives the name, what was recorded (surah and verses, page, hadith,
  section or title) and the date.
- Where files cannot be shared (often the case in the **Home Assistant
  app**), the card offers **⬇ Download** (then share from the Files app) and,
  if a WhatsApp number is set, **Open WhatsApp** with the text only. The
  easiest on Android: open the dashboard in **Chrome** (or add it to the
  home screen from Chrome), where sharing works.
- **Recordings of this text** lists what was recorded on the text shown, to
  listen again and hear your progress. A recording made before grading a
  passage, a hadith or a section gets the grade (Known well, Hesitant,
  Forgotten). In free recording, or when nothing is open, the card lists
  **all** the recordings made from this card. 🗑 deletes (two taps).

**Hiding it**: in each card's options, untick **Recording (record, listen,
download, share)**, or in YAML `recording: false`. Each card is set on its
own: for instance keep recording on the Hifz card and hide it on the Khatm
card.

**Settings** (⋮ → Reconfigure on each module's device):

| Setting | Effect |
|---|---|
| WhatsApp number for sharing | optional, international format (`+44 7…`): only used by the « Open WhatsApp » link when the phone cannot share the file. The card uses the number of the device shown, else the one of another module of the same person |
| Keep recordings | 90 days by default, `0` to keep everything; deleted every night. Recordings are kept **per person**: if their modules give different values, the longest one applies |

**Who can listen**: these are often children's voices. The files stay on
Home Assistant, in `/config/halaqa/recordings/<user>/`, and are never served
from a public address: only someone logged in to Home Assistant can read
them, and only the person themselves or an administrator. A card set to
someone else's device (« Learner » option) records for them only when the
logged-in user is an administrator. A teacher with no module in Halaqa can
still record: their recordings go to their own folder. Leave this folder out
of shared backups if needed.

**Format**: Chrome records WebM/Opus; the integration converts it without loss
to **Ogg/Opus** (the format of WhatsApp voice messages) with `ffmpeg`, which
Home Assistant includes. Safari (iPhone) records AAC, encoded to Opus. Without
`ffmpeg`, the file is kept as recorded. WhatsApp normally shows a shared audio
file as **audio playable in the chat**, not necessarily as a « voice message »
(green microphone).

Recording needs an **HTTPS** connection and microphone permission (in the
Android app: Android settings → Apps → Home Assistant → Permissions →
Microphone). Longest recording: 15 minutes.

## 11. Automation examples

Replace the IDs with yours (device page). The Fajr examples use the
[Muslim Calendar](https://github.com/lunarok/muslim_calendar) integration.

### Evening reminder if the portion is not read

```yaml
alias: "Halaqa: reading reminder"
triggers:
  - trigger: time
    at: "20:30:00"
conditions:
  - condition: state
    entity_id: binary_sensor.khatm_aisha_today_s_portion_read
    state: "off"
actions:
  - action: notify.mobile_app_aisha_phone
    data:
      message: >-
        Today's portion: {{ states('sensor.khatm_aisha_today_s_portion') }}
```

### Listen to today's passage after Fajr

```yaml
alias: "Halaqa: listening after Fajr"
triggers:
  - trigger: time
    at: sensor.muslim_calendar_fajr
    offset: "00:20:00"
actions:
  - action: halaqa.play
    data:
      device_id: <hifz device>
      media_player: media_player.bedroom
      repeat: 5
      play_mode: verse
```

Without `item`, Halaqa takes the most overdue review, then the next new
passage.

### One khatm after another

A finished khatm stays finished until a new one starts. To start again
automatically:

```yaml
alias: "Halaqa: new khatm"
triggers:
  - trigger: state
    entity_id: sensor.khatm_aisha_completed_khatms
conditions:
  - "{{ trigger.to_state.state | int(0) > trigger.from_state.state | int(0) }}"
actions:
  - action: halaqa.start_khatm
    data:
      device_id: <khatm device>
```

### Mark the portion read with a physical button

```yaml
alias: "Halaqa: living room button"
triggers:
  - trigger: state
    entity_id: event.living_room_button
actions:
  - action: halaqa.mark_read
    data:
      device_id: <khatm device>
```

## 12. Ask Assist

Talk to Halaqa from Assist, on the phone, the computer or a voice satellite:

- "Where am I in my hifz?", "What do I have to revise today?"
- "Recite Al-Mulk", "Recite Ayat al-Kursi by Al-Husary in the living room"
- "Recite my passage of the day"
- "Stop the recitation"

### With an AI agent (Claude, ChatGPT, Gemini…)

Nothing to install: the agent gets Halaqa's tools when **Assist** is ticked in
its settings (**Settings → Devices & services →** your agent, option "Control
Home Assistant"). Speak freely, in your language. Every agent with this option
gets the tools, the children's one included.

### With Home Assistant's built-in agent

This agent only understands planned sentences. Copy
[halaqa.yaml](../assist/custom_sentences/en/halaqa.yaml) to
`/config/custom_sentences/en/`, then restart Home Assistant. You can add your
own sentences to it.

### Who is speaking?

- From the app or the browser, Halaqa answers for **the logged-in user**.
- A **voice satellite** does not know who speaks. If only one person follows the
  module, it is them; otherwise Halaqa asks "Who is it for?". The simplest is to
  say it: "How is Aisha doing in her hifz?".
- So everyone at home can ask for anyone's progress, which the sensors already
  show. Nothing can be graded or changed through Assist.

### Which speaker?

In this order: the speaker or room you name, the one in the voice satellite's
room, then the **Speaker** set on the Hifz device (**⋮ → Reconfigure**). When in
doubt, Halaqa asks. To be named, a speaker must be **exposed to Assist**; if
several share a name, say the room, or give them an alias.

### Good to know

- A surah you ask for is recited **once**; add "three times" to repeat it. The
  passage of the day follows the repeats set for the hifz.
- The reciter is the one of the hifz, unless you name another.
- A surah name that is not understood never starts another one at random: Halaqa
  asks again. Its number works too ("surah 67").
- To stop, say "stop the recitation" or pause the speaker.

## 13. Have the contents validated by a teacher

The translations of the fiqh books, tafsirs and stories of the prophets were made by an AI, and the
tajweed colours are computed. So Halaqa keeps, for each text and each language,
**who checked it and when**.

| Status | Meaning |
|---|---|
| **Draft** | not checked yet, or « to be corrected » with a remark |
| **Reviewed** | read through by someone |
| **Validated** | approved by a teacher, whose name is shown |
| **From the publisher** | published as is by HadeethEnc, or the original Arabic of a tafsir |

**If the text changes, its validation no longer holds**: it is a draft again,
and the person validating sees that the text has changed. Correcting the Arabic
of a fasl or a hadith also concerns its translations.

The text of the Quran is not concerned: it is never modified.

### Who can validate?

The Home Assistant **administrators**, and the people chosen in **Settings →
Devices & services → Halaqa → Configure**. The others only see the names and
dates.

### « Halaqa Validation » card

This is the teacher's card. It shows the progress of each book, collection,
tafsir and set of colours. Tap one: the texts left to check come one by one,
the Arabic with the translation. Type the name of the person who checked (it is
remembered on the device), then tap **Validated**, **Reviewed** or **To be
corrected**.

- For the tajweed colours, a **page** is validated, for one set of colours.
- A tafsir is checked **surah by surah**; the card counts the passages checked,
  without a total.
- The hadiths appear once downloaded in the chosen language.

```yaml
type: custom:halaqa-validation-card
language: en # optional: language checked first
```

In the other cards, « Validated by … » is shown under the text, and the people
allowed to validate also get a **Validate this content** panel.

### Actions

- `halaqa.validate` validates a whole set at once, for example the pages already
  compared with the institute's mushaf:

```yaml
action: halaqa.validate
data:
  items: ["tajweed:nuraniyah:1-10"]
  languages: [ar]
  status: validated
  by: Ustadh Karim
```

  Other items: `fiqh:safina`, `fiqh:safina.tahara`, `fiqh:safina.aqida.01`,
  `hadith:nawawi40:1-10`, `tafsir:jalalayn:112`,
  `anbiya:nuh`, `anbiya:nuh.01`.
- `halaqa.validation_report` returns the progress, the remarks and every
  validation recorded at your place. This data can be added to Halaqa, for
  everyone to benefit.

## 14. Quiz: test what you know

The **Hifz**, **Hadith**, **Fiqh**, **Anbiya** and **Sira** cards have a **🎯 Quiz** button. It asks
5, 10 or 20 questions on what you have **already learned**, more often on your
weak points (forgotten, hesitant).

| Module | Questions |
|---|---|
| Hifz | the next verse, the missing word, the surah of a verse |
| Hadith | how the hadith goes on, the title of a hadith read in Arabic |
| Fiqh | name from memory the elements of a list (« the obligations of wudu' are six »), say how many there are, or recite the section when it has no list |
| Anbiya, Sira | what the story says, on the episodes read |

- Multiple-choice questions are corrected by the card. For a list or a text to
  recite, you say yourself what you had found, once the answer is shown.
- In hifz, hadith and fiqh, the questions come from the texts themselves,
  without AI. For **Anbiya** and **Sira**, they were written beforehand by an AI, like the
  translations: they are to be checked too, and the validation card shows them
  with the episode. A fiqh list is
  only asked when the number of elements found is the one the text announces.
- **The quiz does not change the dates of your reviews**: recognizing an
  answer is easier than reciting. At the end, **Revise them today** adds what
  you missed to today's work.
- A **draft** fiqh text or story is flagged at each question and with the result: if in
  doubt, ask your teacher before learning the answer.
- A quiz left before the end is not recorded. The card recalls the result of
  the last finished quiz.

To hide the button, untick **Quiz** in the card's options, or set `quiz: false`
in YAML.

## 15. Anbiya: the stories of the prophets

The Anbiya module (أنبياء, « prophets ») has you read, episode by episode, the
stories of the prophets by **Ibn Kathir**, from *al-Bidaya wa-n-Nihaya*, in
Arabic with a translation. **The text is complete**: the story is visible, and
the secondary passages (series of verses, chains of transmission, variants,
discussions, reports of the people of the Book) are folded. Tap them to open
them.

The module holds the stories of these prophets: **Adam** (17 episodes),
**Idris** (1 episode), **Nuh** (12 episodes), **Hud** (9 episodes), **Salih** (9
episodes), **Ibrahim** (29 episodes), **Lut** (10 episodes), **Shu'ayb** (8
episodes), **Isma'il** (3 episodes), **Ishaq** (5 episodes), **Yusuf** (21
episodes), **Ayyub** (5 episodes), **Dhu l-Kifl** (2 episodes), **The destroyed
peoples** (2 episodes), **The people of Ya-Sin** (3 episodes), **Yunus** (7
episodes), **Musa** (52 episodes), **Yusha'** (5 episodes), **al-Khadir** (4
episodes), **Ilyas** (3 episodes), **Hizqil** (2 episodes), **al-Yasa'** (2
episodes), **Shamwil** (5 episodes), **Dawud** (11 episodes), **Sulayman** (16
episodes), **Sha'ya** (2 episodes), **Irmiya** (7 episodes), **Danyal** (3
episodes), **'Uzayr** (5 episodes), **Zakariyya and Yahya** (8 episodes) and
**'Isa** (42 episodes). The series is complete, from Adam to 'Isa. The life of
the Prophet Muhammad ﷺ has its own module, [Sira](#16-sira-the-life-of-the-prophet-).

> ⚠️ The translations are **drafts** made by an AI, to be checked by a teacher.
> The card says so under each episode, and
> [validation](#13-have-the-contents-validated-by-a-teacher) works as for the
> other texts.

| Setting | What it does |
|---|---|
| Translation language | French, English, Indonesian or Arabic only |
| Days per episode | A new episode every N days, 1 by default |

This is **simple reading**: an episode read does not come back for review. Read
ahead or read again whenever you like. After a break, only one episode is
offered, with nothing to catch up.

| Entity | Content |
|---|---|
| Episode to read | today's episode |
| Episodes read | count |
| Stories of the prophets read | % |
| Today's Anbiya reading done | `on` when nothing is left to read today |
| Mark the episode as read | button |

### « Halaqa Anbiya » card

```yaml
type: custom:halaqa-anbiya-card
language: en # optional: fr, en, id or ar
display: both # both, arabic or translation
font_size: 28
expand: false # true also opens the secondary passages
quiz: true
```

The **🎯 Quiz** asks multiple-choice questions on the episodes marked as read.
The text is hidden during the quiz. The answer comes with the passage that holds
it, and the episodes missed are listed at the end, to be read again.

## 16. Sira: the life of the Prophet ﷺ

The Sira module (سيرة) has you read the life of the Prophet Muhammad ﷺ by **Ibn
Kathir**. It is the next part of the same book, *al-Bidaya wa-n-Nihaya*, and it
reads **like [Anbiya](#15-anbiya-the-stories-of-the-prophets)**: an episode every
N days, in Arabic with a translation, secondary passages folded, a quiz on the
episodes read. The settings and entities are the same, and progress is separate.

The sira is long: it arrives **chapter by chapter**, with the updates. New
episodes are added at the end and change nothing in what you have read. Chapters
available:

1. **His noble lineage ﷺ** (6 episodes): his names, his forefathers, his lineage
   up to 'Adnan.
2. **His birth ﷺ** (7 episodes): the day, the Year of the Elephant, his parents, the
   light, his name, the signs of that night.
3. **His nursing and childhood ﷺ** (9 episodes): Halima, the opening of the chest, the
   death of his mother, his grandfather, his uncle, the monk Bahira.
4. **His youth ﷺ** (9 episodes): the war of al-Fijar, the pact of al-Fudul, his marriage
   to Khadija, the rebuilding of the Ka'ba.
5. **The announcements of his coming ﷺ** (16 episodes): the prophets, the monks and rabbis,
   Salman al-Farisi, Sayf ibn Dhi Yazan, the voices of the jinn.
6. **The beginning of revelation** (11 episodes): the cave of Hira', Khadija and Waraqa,
   the pause, how revelation came, the first prayer.
7. **The first Muslims** (14 episodes): 'Ali, Abu Bakr, Bilal, Ibn Mas'ud, Hamza,
   Abu Dharr and the others.
8. **The open call** (11 episodes): the hill of as-Safa, Abu Lahab and Abu Jahl, the protection
   of Abu Talib.
9. **The trials of the weak** (10 episodes): the offers of Quraysh, the three questions, Bilal,
   the family of Yasir, Khabbab.
10. **Debating the idolaters** (7 episodes): al-Walid and 'Utba before the Qur'an, the three
    nights of listening, the admission of Abu Jahl.
11. **The emigration to Abyssinia** (10 episodes): the departure, Ja'far before the Negus, the
    story of the Negus and his death.
12. **'Umar embraces Islam** (6 episodes): at his sister's house, at the Ka'ba, the news told to
    Quraysh.
13. **The pact and the ravine** (9 episodes): the letter to the Negus, the boycott, the termites,
    the mockers.
14. **The pact annulled** (8 episodes): the return from Abyssinia, Abu Bakr and Ibn ad-Dughunna,
    the sheet torn up.
15. **At-Tufayl, the mockers and the year of famine** (10 episodes): at-Tufayl and Daws, Rukana,
    the end of the mockers, the wager on the Byzantines.
16. **The night journey and the ascension** (10 episodes): al-Buraq, Jerusalem, the heavens,
    the five prayers, the news told to Quraysh.
17. **The splitting of the moon** (4 episodes): the accounts of the Companions, the travellers
    questioned.
18. **The death of Abu Talib and of Khadija** (7 episodes): the last words of Abu Talib, his
    burial, the memory of Khadija.
19. **'A'isha, Sawda and the journey to at-Ta'if** (8 episodes): the two marriages, the refusal of
    Thaqif, 'Addas, the angel of the mountains, the protection of al-Mut'im.
20. **The call to the tribes** (7 episodes): the pilgrimage fairs, the refusals, Abu Bakr and the
    young genealogist, the Banu Shayban, the regret of Maysara.
21. **The first Ansar** (8 episodes): Suwayd and Iyas, the six men of the Khazraj, the first
    'Aqaba, Mus'ab in Medina, the Islam of Usayd and Sa'd ibn Mu'adh, the hesitation of Abu Qays.
22. **The second pledge of al-'Aqaba** (9 episodes): the qibla of al-Bara', the night of the ravine,
    the twelve naqibs, the capture of Sa'd ibn 'Ubada, the idol of 'Amr ibn al-Jamuh.
23. **The beginning of the emigration** (7 episodes): Umm Salama, the house of the Banu Jahsh, 'Umar and
    'Ayyash, Suhayb, the assembly at Dar an-Nadwa, the night of the plot.
24. **The cave of Thawr** (6 episodes): the companionship of Abu Bakr, Asma', the spider's web,
    "two of whom Allah is the third".
25. **The road to Medina** (7 episodes): Suraqa, the wait at the lava tract, the shade of the rock, Umm
    Ma'bad and her description of the Prophet ﷺ, the shepherds.
26. **The entry into Medina** (8 episodes): the waiting of the Ansar, "The full moon has risen upon us",
    Quba', the she-camel, the house of Abu Ayyub, the merit of the Ansar and of Medina.
27. **The opening of the first year** (8 episodes): the hijra calendar, the mosque of Quba',
    the Islam of 'Abd Allah ibn Salam, Huyayy ibn Akhtab, the first sermons.
28. **The mosque of the Prophet ﷺ** (8 episodes): the land, the bricks of 'Ammar, the trunk that moaned,
    the dwellings, the coming of the family, the fever of Medina.
29. **The covenant, the brotherhood and the adhan** (8 episodes): the covenant of Medina, brothers two by two,
    the generosity of the Ansar, the birth of Ibn az-Zubayr, the call to prayer, the first expeditions.
30. **The second year, the first campaigns** (9 episodes): Mukhayriq, the hypocrites of Medina,
    al-Abwa', Hamza at the seashore, Buwat, al-'Ushayra, the first Badr.
31. **The sacred month, the qibla and the fast** (8 episodes): the letter of 'Abd Allah ibn Jahsh, the change of the qibla,
    the fast of Ramadan, the first 'Id.
32. **The road to Badr** (13 episodes): the caravan of Abu Sufyan, the dream of 'Atika, the counsel of the Ansar,
    the rain, the advice of al-Hubab.
33. **Badr, the ranks and the prayer** (10 episodes): the shelter, 'Utba and Abu Jahl, Sawad, the single combat,
    the angels, 'Umayr ibn al-Humam.
34. **Badr, the battle and the angels** (9 episodes): 'Ali's account, "Forward, Hayzum!", Iblis and Suraqa,
    the handful of pebbles, those who were not to be killed.
35. **Badr, the death of Abu Jahl and the chiefs** (10 episodes): Abu al-Bakhtari, Umayya and Bilal, the two young Ansar,
    Ibn Mas'ud, the stick of 'Ukkasha, the eye of Qatada.
36. **The well of Badr and the prisoners** (9 episodes): "O people of the well", the grief of Abu Hudhayfa,
    the counsel on the prisoners, the ransom of al-'Abbas, the story of Qubath.
37. **The spoils and the return to Medina** (11 episodes): the sharing of the spoils, Zayd with the good news,
    an-Nadr and 'Uqba, "Treat them well", the joy of the Negus, the end of Abu Lahab.
38. **The ransom of the prisoners** (8 episodes): Suhayl the orator, Abu al-'As and the necklace of Khadija,
    the poet shown grace, the plot and the Islam of 'Umayr ibn Wahb.
39. **The people of Badr and their merit** (8 episodes): their names and number, the fourteen martyrs,
    the prisoners who teach writing, Haritha in al-Firdaws.
40. **The emigration of Zaynab and the poems of Badr** (6 episodes): the leaving of Mecca, the ring given to the shepherd,
    the Islam of Abu al-'As.
41. **The end of year 2** (5 episodes): the expedition of the sawiq, the two she-camels of 'Ali, the marriage of 'Ali and Fatima.
42. **The start of year 3** (9 episodes): Dhu Amarr, the Banu Qaynuqa', the detachment of Zayd, Ka'b ibn al-Ashraf.
43. **The march to Uhud** (8 episodes): the dream of the Prophet ﷺ, the consultation, the archers, the sword of Abu Dujana.
44. **Hamza, Mus'ab and Hanzala** (5 episodes): the killing of Hamza, the Islam of Wahshi, the banner, the one washed by the angels.
45. **The reverse at Uhud** (7 episodes): the archers leave their post, the wounds, Abu Sufyan and 'Umar, Talha, Sa'd.
46. **The trials of Uhud** (8 episodes): Abu 'Ubayda, Anas ibn an-Nadr, the end of Ubayy ibn Khalaf, Umm 'Umara.
47. **The end of the day of Uhud** (9 episodes): Quzman, al-Usayrim, 'Amr ibn al-Jamuh, the supplication, Sa'd ibn ar-Rabi'.
48. **The martyrs of Uhud** (8 episodes): the prayer, Safiyya, the burial, Jabir's father, the green birds.
49. **The return to Medina and Hamra' al-Asad** (7 episodes): Hamna, the weeping for Hamza, the wounded setting out again, Ma'bad.
50. **The poems of Uhud and the end of year 3** (6 episodes): Hassan, Ka'b ibn Malik, 'Abd Allah ibn Rawaha, Safiyya.
51. **Year 4: Abu Salama and ar-Raji'** (8 episodes): 'Asim protected by the wasps, Zayd ibn ad-Dathina, the two rak'as of Khubayb.
52. **'Amr ibn Umayya and Bi'r Ma'una** (7 episodes): the Bedouin with the dagger, the seventy reciters, 'Amir ibn Fuhayra.
53. **The Banu an-Nadir** (6 episodes): the rock, the siege, the sura al-Hashr, 'Amr ibn Su'da.
54. **The Banu Lihyan and Dhat ar-Riqa'** (5 episodes): the prayer of fear, Ghawrath, the two watchmen, Jabir's camel.
55. **Badr of the appointment and the end of year 4** (3 episodes): Abu Sufyan does not come, the birth of al-Husayn, Umm Salama.
56. **The Trench, the digging** (7 episodes): Dumat al-Jandal, the coalition, the songs, Jabir's meal, the rock and the three flashes.
57. **The siege of the Trench and the defeat of the Confederates** (10 episodes): the Banu Qurayza break the pact, 'Ali and 'Amr, Nu'aym, Hudhayfa.
58. **The Banu Qurayza** (5 episodes): Gabriel's order, the siege, Abu Lubaba's repentance, Sa'd's judgement.
59. **The death of Sa'd ibn Mu'adh** (3 episodes): the martyrdom, the Throne that shook, the elegies.
60. **The poems of the Trench and Qurayza** (4 episodes): Dirar, Ka'b ibn Malik, Hassan ibn Thabit.
61. **Abu Rafi' and Khalid ibn Sufyan** (3 episodes): the two missions, the staff of 'Abd Allah ibn Unays.
62. **'Amr with the Negus, the marriage of Umm Habiba** (3 episodes): the Islam of 'Amr ibn al-'As, the Negus holds the marriage.
63. **The marriage of Zaynab bint Jahsh and the veil** (3 episodes): Zayd and Zaynab, the coming down of the veil, the merit of Zaynab.
64. **The beginning of the year 6 and Dhu Qarad** (4 episodes): the Banu Lihyan, Salama ibn al-Akwa', the verses.
65. **The expedition of the Banu al-Mustaliq** (4 episodes): al-Muraysi', the saying of Ibn Ubayy and his son, Juwayriya.
66. **The slander against 'A'isha** (4 episodes): the necklace, the rumor, her innocence, Hassan and Safwan.
67. **Al-Hudaybiya** (8 episodes): setting out, the she-camel, the envoys, the pledge under the tree, the treaty, Abu Jandal, the victory, the people of the tree.
68. **Al-Hudaybiya in al-Bukhari and the end of the year 6** (7 episodes): 'Urwa, the document, Umm Salama, Abu Basir, Surat al-Fath, the detachments, the letters to the kings.
69. **Khaybar: the conquest** (7 episodes): setting out, 'Amir's song, the arrival at dawn, the banner, 'Ali and Marhab, the fighters.
70. **Khaybar: Safiyya, the strongholds and the division** (8 episodes): the prohibitions, hunger, the marriage to Safiyya, the agreement, Ibn Rawaha, the shares, Fadak and the inheritance.
71. **Khaybar: Ja'far, the poisoned sheep and the return** (8 episodes): the women, the people of the ship, Aban, Bishr, Abu Ayyub, the sleep before dawn, the martyrs.
72. **Al-Hajjaj ibn 'Ilat, Wadi al-Qura and the detachments** (8 episodes): the ruse in Mecca, Tayma', the people of Khaybar after the conquest, Usama, the scout of al-Kadid, Abu Hadrad, Muhallim, the fire.
73. **The 'umra of fulfillment** (9 episodes): the names, the brisk walk, Ibn Rawaha's verses, three nights in Mecca, the weapons left at Ya'jaj, Maymuna, Hamza's daughter, the end of the year seven.
74. **The Islam of 'Amr ibn al-'As and Khalid ibn al-Walid** (5 episodes): 'Amr with the Negus, the road to Medina, Khalid's letter and dream, his pledge, Shuja' and Ka'b.
75. **The expedition of Mu'ta** (12 episodes): the three commanders, Ma'an, the battle, Khalid, the Prophet's ﷺ account on the pulpit, the return, Ja'far's orphans.
76. **The commanders and martyrs of Mu'ta** (10 episodes): Zayd, Ja'far, 'Abd Allah ibn Rawaha, the martyrs, the poems of Hassan and Ka'b.
77. **The letters of the Messenger of Allah ﷺ to the kings** (14 episodes): Heraclius and Abu Sufyan, Chosroes, Badham, al-Muqawqis.
78. **Dhat as-Salasil and the seashore** (7 episodes): 'Amr and Abu 'Ubayda, the cold night, the army of the khabat, the death of the Negus.
79. **The Conquest: the broken pact** (7 episodes): the night of al-Watir, Abu Sufyan in Medina, Hatib's letter.
80. **The march to Mecca** (7 episodes): the fast on the way, the cousin forgiven, Abu Sufyan's Islam, the tribes march past.
81. **The entry into Mecca** (6 episodes): the bowed head, Abu Bakr's father, Sa'd's banner, al-Khandama, those who were spared, Umm Hani'.
82. **The Kaaba and the pardon** (8 episodes): "Go, you are free", the idols, Bilal's call, the sacred city, the Ansar, Fadala and Safwan, Ibn az-Ziba'ra.
83. **Khalid and the Banu Jadhima** (6 episodes): Hassan's poem, the idol of 'Abbas ibn Mirdas, the Prophet's ﷺ disavowal, Ibn 'Umar and his captive, Hubaysh, al-'Uzza.
84. **The stay in Mecca and the pledge** (6 episodes): the length of the stay, the judgments, the pledge and Hind, no emigration after the Conquest, the sura of help, the little imam.
85. **The march to Hunayn** (5 episodes): Hawazin gathers, old Durayd's advice, Safwan's coats of mail, the tree of hung weapons, the guard of the night.
86. **The battle of Hunayn** (9 episodes): the ambush, Umm Sulaym, "I am the Prophet, no lie", Abu Qatada, the call of al-'Abbas, the handful of earth, Shayba, Thaqif, after the rout.
87. **The expedition of Awtas** (5 episodes): the death of Durayd, Abu 'Amir and the ten brothers, the prayer of the Prophet ﷺ, the martyrs, the poems of 'Abbas ibn Mirdas.
88. **The siege of at-Ta'if** (8 episodes): the shut gates, the grave of Abu Righal, the siege, the freed slaves, the mangonel, the departure, the martyrs, Sakhr al-Ahmasi.
89. **The sharing of the spoils of Hawazin** (7 episodes): the delegation, the cloak, eighty ewes for one blow, the reproach and the tears of the Ansar, 'Abbas ibn Mirdas, the gifts.
90. **At al-Ji'rana** (4 episodes): Malik ibn 'Awf, the one who disputed the sharing, ash-Shayma', an-Nudayr.
91. **The umra of al-Ji'rana and Ka'b ibn Zuhayr** (10 episodes): the umra by night, the man with the perfume, 'Attab in Mecca, Bujayr's letter, Ka'b in Medina, "Su'ad has departed", the cloak, the praise of the Ansar, the year eight, Dhu al-Khalasa.
92. **The expedition of Tabuk: from Medina to Tabuk** (13 episodes): the order to march, the preparations, 'Uthman, those who wept, Abu Musa, the departure, Abu Khaythama, Abu Dharr, the thirst, the provisions, al-Hijr, the wind, the spring.
93. **The stay at Tabuk and the return** (9 episodes): the sermon by the palm tree, the prayer over an absent man, the envoy of Heraclius, Ayla, Ukaydir, the water of Wadi al-Mushaqqaq, Dhu al-Bijadayn, Abu Ruhm, the plot at the pass.
94. **The Mosque of Harm and Ka'b ibn Malik** (8 episodes): the mosque burned, the arrival in Medina, Ka'b's fifty nights and his repentance, Abu Lubaba and the pillars, the poem of al-'Abbas.
95. **The delegation of Thaqif and the demolition of al-Lat** (8 episodes): the martyrdom of 'Urwa ibn Mas'ud, "no good in a religion without prayer", 'Uthman ibn Abi al-'As, al-Mughira and the pickaxe, the document for Thaqif.
96. **The death of Ibn Ubayy and the hajj of Abu Bakr** (6 episodes): the prayer over Ibn Ubayy, the days of the Ansar by Hassan, the surah Bara'a, the heralds of Mina, the events of the year nine.
97. **The delegations: Muzayna, Tamim and 'Abd al-Qays** (8 episodes): the year of the delegations, the orator and the poet of Tamim, "in eloquence there is magic", al-Ashajj, al-Jarud.
98. **Thumama, Musaylima and the delegation of Najran** (9 episodes): Thumama tied in the mosque, the dream of the two bracelets, Musaylima's letter, the bishop of Najran, the exchange of curses avoided.
99. **'Amir ibn at-Tufayl, Arbad and Dimam** (6 episodes): the plot of 'Amir and Arbad, the hand withered on the sword, the thunderbolt, the questions of Dimam ibn Tha'laba.
100. **Zayd al-Khayl and 'Adi ibn Hatim** (7 episodes): 'Adi's flight to Syria, the daughter of Hatim, the leather cushion, half a date, the traveller from al-Hira.
101. **Daws, the Ash'aris, Murad, Zubayd and Kinda** (6 episodes): "O Allah, guide Daws", "faith is Yemeni", the promise kept by Abu Bakr, Farwa ibn Musayk, 'Amr ibn Ma'dikarib, al-Ash'ath.
102. **The letters to Yemen, Jarir and Wa'il ibn Hujr** (7 episodes): al-A'sha of the Banu Mazin, the people of Jurash, the letter to the kings of Himyar, the letter of 'Amr ibn Hazm, Jarir ibn 'Abd Allah.
103. **Laqit, Ziyad as-Suda'i and Tamim ad-Dari** (8 episodes): the five keys of the unseen, the well of Suda', the old woman of Tamim, Tariq and the red camel, Farwa al-Judhami, the Jassasa.
104. **The last delegations, from Asad to the wolf** (11 episodes): Asad, 'Abs, Fazara and the rain, Muharib, Kilab, 'Uqayl, Sulaym, Hilal, Taghlib, Khawlan, the twenty qualities of al-Azd, the envoy of the wild beasts, the jinn.
105. **The year 10: Khalid, Abu Musa and Mu'adh to Yemen** (8 episodes): the Banu al-Harith ibn Ka'b, "make things easy", the farewell to Mu'adh and the counsels to him, the zakat on cows, his debt, the judge.
106. **'Ali in Yemen** (6 episodes): Burayda, the Islam of Hamdan, the camels of the alms, the gold divided, the young judge, the lion pit.
107. **The farewell hajj: the departure** (8 episodes): the names of this hajj, the four 'umras, the departure from Medina, the worn-out saddle, the lost camel, the valley of al-'Aqiq, the perfume, the offerings.
108. **The farewell hajj: entering the sacred state** (8 episodes): the place of the talbiya, the mount standing up, the separate hajj, the interval or the joined hajj, the testimony of Anas, Hafsa and 'A'isha, the reconciling of the reports.
109. **The farewell hajj: the talbiya and the account of Jabir** (10 episodes): the words of the talbiya, the long account of Jabir, as-Safa and al-Marwa, Fatima and the offerings, the sermon at 'Arafa, from 'Arafa to Zamzam, the entry into Mecca.
110. **The farewell hajj: going round the House and the running** (7 episodes): 'Umar and the Black Stone, the Yemeni corners, the trotting, on foot or riding, as-Safa and al-Marwa, the crowd, the tears of 'A'isha.
111. **The farewell hajj: from al-Abtah to 'Arafa** (10 episodes): leaving the sacred state, 'Ali arrives from Yemen, the red tent, to Mina, the sermon, the standing, the cup of milk, the best supplication, the pardon and the verse.
112. **The farewell hajj: the night of al-Muzdalifa** (7 episodes): "Calmly, calmly!", "The prayer is ahead of you", piety is not in haste, the prayers of Jam', the weak leave by night, before the sun rose, the valley of Muhassir.
113. **The farewell hajj: the day of sacrifice** (8 episodes): seven small pebbles, "Take your rites", the offerings, the shaved head, the perfume, a long day, the water of Zamzam, the return to Mina.
114. **The farewell hajj: the days of Mina and the farewell to the House** (11 episodes): "What day is this?", the sermons of Mina, "Let the one who is present convey to the one who is absent", the three pillars, the sura of help, the halt at al-Muhassab, the farewell going round, the departure from Mecca.
115. **Ghadir Khumm** (5 episodes): the complaint against 'Ali, the sermon on the road back, "Whoever has me as his mawla", the witnesses of al-Kufa, what is certain and what is rejected.
116. **The year eleven: the count of the expeditions** (7 episodes): the year opens in Medina, twenty-seven expeditions, thirty-eight detachments, "Did you split open his heart?", the turban of 'Abd ar-Rahman, the army of Usama.
117. **The signs that foretold it and the start of the illness** (9 episodes): "You will die", the night at al-Baqi', "Oh, my head!", the house of 'A'isha, the Thursday, the writing, the last sermon, the door of Abu Bakr, "Here is my back".
118. **Abu Bakr leads the prayer** (6 episodes): "Where is Abu Bakr?", the companions of Yusuf, "Have the people prayed?", who prayed behind whom, the curtain raised, the last look.
119. **The last moments and the death of the Prophet ﷺ** (8 episodes): the fever, the prayer enjoined, the siwak, "the highest company", 'Umar cannot believe it, Abu Bakr at his bedside, "Allah is living and does not die".
120. **The pledge to Abu Bakr and the day of the Saqifa** (9 episodes): between the death and the burial, 'Umar tells the story, "a commander from us", "I am not the best of you", 'Ali and az-Zubayr, the question of the testament.
121. **The time of his death, his age, his washing and his shroud** (5 episodes): a Monday in Rabi' al-Awwal, sixty-three years, washed in his shirt, the water of the well of Ghars, three white cloths.
122. **The prayer over him, his burial and the grief** (9 episodes): group after group, without an imam, buried where he was taken, the dream of 'A'isha, the ring of al-Mughira, his grave, the tears of Umm Ayman.
123. **The condolences, the elegies and what he left** (6 episodes): "In Allah is a consolation", Suhayl in Mecca, the elegy of Hassan, neither dinar nor dirham, the rider under the tree.
124. **"We are not inherited from"** (4 episodes): a charity and not an inheritance, Fadak, 'Ali renews his pledge, 'Umar calls the Companions to witness, Abu Bakr visits Fatima in her illness.
125. **His wives, the mothers of the believers** (8 episodes): Khadija and her daughters, the nine wives he left, the order of his marriages, Mariya and Rayhana.
126. **His children** (4 episodes): their number and their order, his four daughters, his son Ibrahim, "the eye sheds tears and the heart grieves".
127. **His freedmen** (9 episodes): Usama and Zayd, Abu Rafi', Thawban, Safina and the lion, Salman, Shuqran, Abu Bakra, Abu Muwayhiba.
128. **His slave girls** (4 episodes): Umm Ayman "my mother after my mother", Khulaysa, Razina, Salma, Shirin, Maymuna, Umm 'Ayyash.
129. **His servants among the Companions** (6 episodes): Anas ibn Malik, Bilal, Dhu Mikhmar, Rabi'a ibn Ka'b, Ibn Mas'ud, 'Uqba, Qays, al-Mughira, al-Miqdad and the blessed milk.
130. **His scribes and his trusted men** (10 episodes): Ubayy ibn Ka'b, Khalid ibn al-Walid, az-Zubayr, Zayd ibn Thabit, 'Amir ibn Fuhayra, the four caliphs, Mu'awiya, the ring, the number of the Companions.
131. **His belongings: ring, weapons and mounts** (7 episodes): the ring, the sword Dhu al-Faqar, the sandals, the cup, the kohl, the mantle, the horses, the mule and the donkey.
132. **Shama'il: his radiant beauty** (9 episodes): his face, his complexion, 'Ali and the rabbi, his eyes, his gait, his hair.
133. **Shama'il: his body, his scent and the seal** (6 episodes): his hands, his stature, his scent, Umm Sulaym, the seal of prophethood.
134. **Shama'il: described by 'Ali, Umm Ma'bad and Hind** (7 episodes): three long descriptions, his speech, his life at home, his gathering, al-Hasan and al-Husayn.
135. **Shama'il: his character** (8 episodes): "His character was the Qur'an", pardon, bravery, Anas, Abu 'Umayr, humility, speech, the smile.
136. **Shama'il: his generosity, modesty and humour** (6 episodes): the wind sent forth, the money from al-Bahrayn, work at home, Sahl's leaf, the she-camel's young, Zahir.
137. **Shama'il: his asceticism** (11 episodes): servant and prophet, the mat, the rider and the tree, barley bread, the two black things, the bed, the seven dinars, Bilal and the debts, sitting with the weak.
138. **Shama'il: his worship, his courage and the earlier books** (10 episodes): the thankful servant, the tears, Badr and Hunayn, his description in the Torah, the community of Ahmad, the images of the prophets, the greeting of Zayd ibn 'Amr.
139. **Proofs of Prophethood: the Qur'an and his life** (9 episodes): the challenge, the unlettered Prophet, the stories of the past, the signs in the horizons, "a revelation", Ibn Taymiyya on his life, his Law, his community and his truthfulness.
140. **Proofs of Prophethood: the moon split and the hadith of the sun** (11 episodes): the Companions who saw it, why the whole earth did not know of it, and the hadith of the sun's return, examined route by route and judged forged.
141. **Proofs of Prophethood: the prayers for rain** (8 episodes): the verse of Abu Talib, "around us and not upon us", the bedouin and the Kinani, Banu Fazara, Abu Lubaba, Tabuk, al-'Abbas.
142. **Proofs of Prophethood: the water multiplied** (9 episodes): the water welling from under his fingers, the well of al-Hudaybiya, the two trees, Jabir's bowl, the woman with the two waterskins, Abu Qatada and his vessel, the seven pebbles.
143. **Proofs of Prophethood: the milk, the butter and the meal of Abu Talha** (11 episodes): Abu Hurayra and the people of the Suffa, the young shepherd Ibn Mas'ud, Umm Sulaym's skin, "eat and do not measure", the loaf of Anas, Jabir's sheep, Zaynab's wedding.
144. **Proofs of Prophethood: the shared meals and the provisions of the journeys** (9 episodes): the meal of Abu Ayyub, Fatima's bowl, the dish of the Siddiq, the hundred and thirty and the ewe's liver, the leftover provisions at Tabuk, the dates of the Trench.
145. **Proofs of Prophethood: Jabir's dates, the bag of Abu Hurayra and the shoulder** (10 episodes): the debt of Jabir's father, the seven dates of al-'Irbad, the measured barley, the mill that turns by itself, the guests of the Prophet ﷺ, 'Umar's room.
146. **Proofs of Prophethood: the trees that obey and the trunk that moans** (11 episodes): the two trees of the valley, the cluster that comes down from the palm, the tree that bears witness, the nine hadiths of the trunk.
147. **Proofs of Prophethood: the pebbles that glorify and the camel that complains** (11 episodes): the pebbles in the palm, the stones that greet, the camels that prostrate, Ya'la's journey, the camel that asks for refuge.
148. **Proofs of Prophethood: the wolf, the lion and the gazelle** (7 episodes): the wolf that speaks to the shepherd, the envoy of the wolves, Safina's lion, the gazelle that comes back.
149. **Proofs of Prophethood: the lizard, the bird and the shining staffs** (5 episodes): the bedouin and the lizard, the bird bereft of its young, the staffs that give light, Tamim ad-Dari and the fire.
150. **Proofs of Prophethood: the wonders of the saints and the speech of the dead** (8 episodes): the donkey that was raised, the mother who calls on Allah, al-'Ala' and the sea, Zayd ibn Kharija, the newborn who answers.
151. **Proofs of Prophethood: the healings and the blessed mounts** (6 episodes): the woman who chooses Paradise, the fever that asks for leave, the blind man, the eyes and the mounts.
152. **Proofs of Prophethood: the prayers that were answered** (9 episodes): Ibn 'Abbas, Anas, the mother of Abu Hurayra, Sa'd, the reconciled spouses, the poet, the man the earth cast out.
153. **Proofs of Prophethood: the questions of the People of the Book** (11 episodes): the spirit, the rabbi, the four questions, the sick youth, the announcements in the earlier Books, Wabisa.
154. **Proofs of Prophethood: what he foretold and what came to pass** (9 episodes): the announcements of the Quran, Badr, the Byzantines, the sheet eaten away, Sa'd and Umayya, 'Adi and al-Hira, Thabit ibn Qays.
155. **Proofs of Prophethood: the future of the community and the caliphs** (10 episodes): Hudhayfa and the evil to come, the lands opened, the bracelets of Chosroes, Ibn Hawala, the caliphate of thirty years, Abu Bakr, 'Umar and 'Uthman, 'Ukasha, Fatima.
156. **Proofs of Prophethood: 'Umar, 'Uthman and the door of discord** (8 episodes): the longest hand, Uways, Umm Waraqa, the plague of 'Amwas, the well of Aris, the millstone of Islam, Abu Dharr.
157. **Proofs of Prophethood: the discords and 'Ali ibn Abi Talib** (8 episodes): the wooden sword, al-Haw'ab, 'Ali and az-Zubayr, 'Ammar, the Kharijites, the killing of 'Ali.
158. **Proofs of Prophethood: al-Hasan, the sea and the Turks** (8 episodes): the peace of al-Hasan, Sham, Umm Haram, India, the Turks, 'Abd Allah ibn Salam, Hujr.
159. **Proofs of Prophethood: al-Husayn, al-Harra and al-Hajjaj** (8 episodes): the red earth, Karbala', al-Harra, Ibn 'Abbas, the thirty impostors, al-Hajjaj.
160. **Proofs of Prophethood: the Banu Umayya and the Banu al-'Abbas** (7 episodes): 'Umar ibn 'Abd al-'Aziz, the jinn Surraq, "in a hundred years", the thousand months, the black banners.
161. **Proofs of Prophethood: the twelve caliphs and the fire of the Hijaz** (7 episodes): Baghdad, Malik and ash-Shafi'i, the best generation, half a day, the renewal of every century.
162. **Proofs of Prophethood: beside Nuh, Hud and Salih** (12 episodes): the Quran that lasts, walking on water, the angel of the mountains, a water of mercy, the east wind.
163. **Proofs of Prophethood: beside Ibrahim** (11 episodes): the fire that does not burn, the close friend and the beloved, the veils, the idols, the Night Journey.
164. **Proofs of Prophethood: beside Musa, and the sun held back** (15 episodes): the nine signs, the moaning trunk, the split moon, the water of the fingers, the sun held back.
165. **Proofs of Prophethood: beside Idris, Dawud and Sulayman** (11 episodes): the raised renown, the praises of the prophets, the softened iron, the wind, the 'ifrit, the speech of birds.
166. **Proofs of Prophethood: beside 'Isa** (17 episodes): the shoulder that spoke, the eye of Qatada, the blind man healed, the Table, the renunciation, the poem of as-Sarsari.

The long secondary passages (chains of transmission, parallel versions, discussions
of the scholars) stay in their place, folded and translated. Three sensitive passages,
in two episodes (chapters 3 and 103), are left in Arabic alone, under "Go further".

> ⚠️ The translations and the questions are **drafts** made by an AI, to be
> checked by a teacher.

```yaml
type: custom:halaqa-sira-card
language: en # same options as the Anbiya card
```

## 17. FAQ

**The card says « You are not a Halaqa learner yet ».**
Add a device of that module for this user (§ 2), or pick a learner in the
card editor.

**An action fails with « No Halaqa learner is linked to this user ».**
In an automation the action has no user: add `device_id`.

**I cannot find the card.**
It is in the **By card** tab of the picker. Clear the browser cache after an
update.

**With the hizb plan, « Next page » stays on a page already read.**
This is intended: the next hizb starts in the middle of that page. Read it from
the « Hizb » mark, then go on.

**Where is my data?**
In Home Assistant's `.storage/halaqa`, per user: it is part of the backups.

---

Data sources and licences: see the [README](../../README.md#data-sources).
A problem, an idea? [Open an issue](https://github.com/lunarok/ha-halaqa/issues).
