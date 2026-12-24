/**
 * Halaqa Hifz card (custom:halaqa-hifz-card), the card of the memorization
 * module: today's new passages and due reviews, the text of the selected
 * passage (hidden by default for reviews, to recite from memory) with the
 * tajweed colours, and the grades « known well / hesitant / forgotten ».
 *
 * The Quranic text comes verbatim from the integration (Tanzil Uthmani text).
 */
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { arabicNumber, t } from "./i18n";
import { ht, type HifzKey } from "./hifz-i18n";
import "./validation";
import { checkHeader, headerField, headerMode } from "./header";
import "./quiz";
import { qt } from "./quiz-i18n";
import "./recorder";
import { rt } from "./recorder-i18n";
import type {
  HomeAssistant,
  IndexResult,
  Learner,
  PageResult,
  PageTranslation,
  PageVerse,
  Run,
  Theme,
  TranslationInfo,
} from "./types";

const FONT_FAMILY = "Halaqa Amiri Quran";
const DEFAULT_FONT_SIZE = 28;
const THEMES = ["quran_com", "nuraniyah", "indonesia"];
// Words shown as a cue when the text is hidden
const CUE_WORDS = 3;

type Grade = "good" | "hesitant" | "forgotten";

interface HifzPassage {
  key: string;
  surah: number;
  from_ayah: number;
  to_ayah: number;
  verses: number;
  stage?: string;
  overdue_days?: number;
}

interface HifzLearner {
  subentry_id: string;
  name: string;
  device_id: string | null;
  due_entity_id: string | null;
  media_player: string | null;
  ustadh_phone: string | null;
  recording_retention: number;
  tajweed_theme?: string;
  new: HifzPassage[];
  due: HifzPassage[];
  learned_today: number;
  reviewed_today: number;
  memorized_surahs: number[];
  progress: number;
  next_review: string | null;
  plan_finished: boolean;
  done_today: boolean;
}

interface StatusResult {
  learner: HifzLearner | null;
  learners: Array<{ subentry_id: string; name: string; is_current_user: boolean }>;
  surahs: Record<string, { name: string; name_ar: string; ayahs: number }>;
}

interface PassageResult {
  passage: HifzPassage;
  verses: PageVerse[];
  /** Mushaf pages of the passage. */
  pages: number[];
  translation: PageTranslation | null;
  theme: Theme;
  attribution: string;
}

export interface HifzCardConfig {
  type: string;
  learner?: string;
  theme?: string;
  font_size?: number;
  hide_text?: boolean;
  translation?: string;
  media_player?: string;
  header?: string;
  show_name?: boolean;
  /** Record the recitation under the passage (default true). */
  recording?: boolean;
  /** Quiz on what is already learned (default true). */
  quiz?: boolean;
  /** Test: also share the file as the browser recorded it (webm on Android). */
  share_original?: boolean;
}

/** @font-face must live in the document: fonts declared in a shadow root are ignored. */
function loadFont(): void {
  if (document.getElementById("halaqa-font")) return;
  const url = new URL("./fonts/amiri-quran-arabic-400-normal.woff2", import.meta.url);
  const style = document.createElement("style");
  style.id = "halaqa-font";
  style.textContent = `@font-face{font-family:"${FONT_FAMILY}";src:url("${url}") format("woff2");font-display:swap;}`;
  document.head.appendChild(style);
}

@customElement("halaqa-hifz-card")
export class HalaqaHifzCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: HifzCardConfig;
  @state() private _status?: StatusResult;
  @state() private _passage?: PassageResult;
  @state() private _selected?: string;
  @state() private _hidden = true;
  @state() private _error?: HifzKey;
  @state() private _busy = false;
  /** A quiz is open: the texts of the card are hidden, they could hold the answers. */
  @state() private _quizOpen = false;
  @state() private _playing?: string;
  /** Passage played in the browser, and the verse being played. */
  @state() private _local?: { key: string; index: number; total: number };
  @state() private _audioError = false;
  private _audio?: HTMLAudioElement;
  private _queue: string[] = [];
  /** A mushaf page opened from the surah / juz / page menus, to read freely. */
  @state() private _browse?: PageResult;
  @state() private _index?: IndexResult;
  /** Surah chosen in the menu: the one played from the page. */
  private _browseSurah?: number;

  private _stamp?: string;
  private _poll?: number;
  private _request = 0;

  public static getConfigElement(): HTMLElement {
    return document.createElement("halaqa-hifz-card-editor");
  }

  public static getStubConfig(): Partial<HifzCardConfig> {
    return {};
  }

  public setConfig(config: HifzCardConfig): void {
    if (config.font_size !== undefined && !(Number(config.font_size) > 0)) {
      throw new Error("font_size must be a positive number");
    }
    checkHeader(config);
    const changed =
      this._config?.learner !== config.learner ||
      this._config?.theme !== config.theme ||
      this._config?.translation !== config.translation;
    this._config = config;
    if (changed && this.hass) {
      this._selected = undefined;
      void this._load();
    }
  }

  public getCardSize(): number {
    return 10;
  }

  public getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback(): void {
    super.connectedCallback();
    loadFont();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._poll);
    this._stopLocal();
  }

  protected updated(changed: PropertyValues): void {
    if (!changed.has("hass") || !this.hass || !this._config) return;
    if (!this._status && !this._error && !this._busy) {
      void this._load();
      return;
    }
    // Reload when the reviews change elsewhere (service, other device, midnight).
    const entity = this._status?.learner?.due_entity_id;
    const stamp = entity ? this.hass.states[entity]?.last_updated : undefined;
    if (stamp && this._stamp && stamp !== this._stamp && !this._busy) {
      void this._load();
    }
    this._stamp = stamp;
  }

  private get _lang(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _t(key: HifzKey, vars?: Record<string, string | number>): string {
    return ht(this._lang, key, vars);
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this._config) return;
    this._busy = true;
    const request = ++this._request;
    try {
      const msg: Record<string, unknown> = { type: "halaqa/hifz/status" };
      if (this._config.learner) msg.subentry_id = this._config.learner;
      const status = await this.hass.callWS<StatusResult>(msg);
      if (request !== this._request) return;
      this._status = status;
      this._error = undefined;
      const entity = status.learner?.due_entity_id;
      this._stamp = entity ? this.hass.states[entity]?.last_updated : undefined;
      if (!this._index) {
        this._index = await this.hass.callWS<IndexResult>({ type: "halaqa/index" });
      }
      const items = this._items();
      if (!this._browse && !items.some((p) => p.key === this._selected)) {
        await this._select(items[0]?.key);
      }
    } catch (err) {
      if (request !== this._request) return;
      const code = (err as { code?: string })?.code;
      this._error = code === "not_loaded" ? "not_loaded" : "error";
    } finally {
      this._busy = false;
    }
  }

  /** Today's work: due reviews first (most overdue first), then new passages. */
  private _items(): HifzPassage[] {
    const learner = this._status?.learner;
    return learner ? [...learner.due, ...learner.new] : [];
  }

  private _isNew(key?: string): boolean {
    return !!this._status?.learner?.new.some((p) => p.key === key);
  }

  private async _select(key?: string): Promise<void> {
    if (key !== this._local?.key) this._stopLocal();
    this._browse = undefined;
    this._selected = key;
    this._passage = undefined;
    // New passages are shown, reviews are recited from memory first.
    this._hidden = !this._isNew(key) && this._config?.hide_text !== false;
    await this._loadPassage();
  }

  private async _loadPassage(): Promise<void> {
    const key = this._selected;
    window.clearTimeout(this._poll);
    if (!key || !this.hass) return;
    const msg: Record<string, unknown> = { type: "halaqa/hifz/passage", key };
    if (this._config?.theme) msg.theme = this._config.theme;
    if (this._config?.translation) msg.translation = this._config.translation;
    try {
      const passage = await this.hass.callWS<PassageResult>(msg);
      if (this._selected !== key) return;
      this._passage = passage;
      // While the translation downloads, ask again every few seconds.
      const state = passage.translation?.state;
      if (state === "downloading" || state === "missing") {
        this._poll = window.setTimeout(() => {
          if (this.isConnected) void this._loadPassage();
        }, 3000);
      }
    } catch {
      this._error = "error";
    }
  }

  /** Open a mushaf page, from the surah, juz or page menu. */
  private async _openPage(page: number): Promise<void> {
    if (!this.hass || !(page >= 1)) return;
    window.clearTimeout(this._poll);
    const msg: Record<string, unknown> = { type: "halaqa/page", page };
    const theme = this._config?.theme ?? this._status?.learner?.tajweed_theme;
    if (theme) msg.theme = theme;
    if (this._config?.translation) msg.translation = this._config.translation;
    this._selected = undefined;
    this._passage = undefined;
    this._stopLocal();
    try {
      const data = await this.hass.callWS<PageResult>(msg);
      this._browse = data;
      const state = data.translation?.state;
      if (state === "downloading" || state === "missing") {
        this._poll = window.setTimeout(() => {
          if (this.isConnected && this._browse?.page === page) void this._openPage(page);
        }, 3000);
      }
    } catch {
      this._error = "error";
    }
  }

  private get _player(): string | undefined {
    return this._config?.media_player || this._status?.learner?.media_player || undefined;
  }

  /** « Listen » on the speaker and « Listen here » in the browser, for a passage key. */
  private _playButtons(key: string) {
    return html`${this._player
      ? this._playing === key
        ? html`<button class="link" @click=${() => this._stop()}>■ ${this._t("stop")}</button>`
        : html`<button class="link" @click=${() => this._listen(key)}>
            ▶ ${this._t("listen")}
          </button>`
      : nothing}
    ${this._local?.key === key
      ? html`<button class="link" @click=${() => this._stopLocal()}>
          ■ ${this._t("stop")} (${this._local!.index + 1}/${this._local!.total})
        </button>`
      : html`<button class="link" @click=${() => this._listenLocal(key)}>
          🎧 ${this._t("listen_browser")}
        </button>`}`;
  }

  /**
   * The passage played from a page opened with the menus: the verses of the
   * chosen surah on this page (by default the surah with most verses there).
   */
  private _pageKey(data: PageResult): string | undefined {
    const counts = new Map<number, number[]>();
    for (const v of data.verses) counts.set(v.surah, [...(counts.get(v.surah) ?? []), v.ayah]);
    let surah = this._browseSurah;
    if (!surah || !counts.has(surah)) {
      surah = [...counts.entries()].sort((a, b) => b[1].length - a[1].length)[0]?.[0];
    }
    const ayahs = surah ? counts.get(surah) : undefined;
    if (!surah || !ayahs?.length) return undefined;
    const from = Math.min(...ayahs);
    const to = Math.max(...ayahs);
    const total = this._status?.surahs[String(surah)]?.ayahs;
    if (from === 1 && to === total) return `quran:surah:${surah}`;
    return `quran:range:${surah}:${from}-${surah}:${to}`;
  }

  /** « An-Nasr · whole surah » or « Al-Baqara · verses 1-5 », for a passage key. */
  private _passageLabel(key: string): string {
    const m = key.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);
    if (!m) return "";
    const surah = Number(m[1] ?? m[2]);
    const name = this._status?.surahs[String(surah)]?.name ?? String(surah);
    return m[1]
      ? `${name} · ${this._t("whole")}`
      : `${name} · ${this._t("verses", { from: m[3], to: m[4] })}`;
  }

  private async _listen(key = this._selected): Promise<void> {
    const player = this._player;
    if (!this.hass || !key || !player) return;
    const data: Record<string, unknown> = { item: key, media_player: player };
    const learner = this._status?.learner;
    if (this._config?.learner && learner?.device_id) data.device_id = learner.device_id;
    try {
      await this.hass.callService("halaqa", "play", data);
      this._playing = key;
    } catch {
      this._playing = undefined;
    }
  }

  /** Play the passage in the browser: same verses, reciter and repetitions as on a speaker. */
  private async _listenLocal(key = this._selected): Promise<void> {
    if (!this.hass || !key) return;
    this._stopLocal();
    const msg: Record<string, unknown> = { type: "halaqa/hifz/playlist", key };
    if (this._config?.learner) msg.subentry_id = this._config.learner;
    try {
      const res = await this.hass.callWS<{ key: string; urls: string[] }>(msg);
      if (!res.urls.length) return;
      this._queue = res.urls;
      this._audio = new Audio();
      this._audio.addEventListener("ended", () => this._playLocal((this._local?.index ?? 0) + 1));
      this._audio.addEventListener("error", () => {
        this._audioError = true;
        this._stopLocal();
      });
      this._audioError = false;
      this._local = { key, index: 0, total: res.urls.length };
      this._playLocal(0);
    } catch {
      this._audioError = true;
      this._stopLocal();
    }
  }

  private _playLocal(index: number): void {
    const audio = this._audio;
    if (!audio || !this._local) return;
    if (index >= this._queue.length) {
      this._stopLocal();
      return;
    }
    this._local = { ...this._local, index };
    audio.src = this._queue[index];
    audio.play().catch(() => {
      this._audioError = true;
      this._stopLocal();
    });
  }

  private _stopLocal(): void {
    if (this._audio) {
      this._audio.pause();
      this._audio.removeAttribute("src");
      this._audio = undefined;
    }
    this._queue = [];
    this._local = undefined;
  }

  private async _stop(): Promise<void> {
    const player = this._player;
    this._playing = undefined;
    if (this.hass && player) {
      await this.hass.callService("halaqa", "stop", { media_player: player });
    }
  }

  private async _grade(grade: Grade): Promise<void> {
    const key = this._selected;
    if (!this.hass || !key) return;
    const msg: Record<string, unknown> = { type: "halaqa/hifz/review", key, grade };
    if (this._config?.learner) msg.subentry_id = this._config.learner;
    this._busy = true;
    try {
      await this.hass.callWS(msg);
      this._selected = undefined;
      await this._load();
    } finally {
      this._busy = false;
    }
  }

  /** Surah name in the text sent with a recording (Arabic name in Arabic). */
  private _surahLabel = (surah: number): string => {
    const s = this._status?.surahs[String(surah)];
    if (!s) return String(surah);
    return (this._lang ?? "").startsWith("ar") ? s.name_ar : s.name;
  };

  /** Record, keep and send the recitation of a passage (or list them all, without key). */
  private _recorder(key?: string, kind: "new" | "review" | "free" = "free") {
    const learner = this._status?.learner;
    if (this._config?.recording === false || !learner) return nothing;
    return html`<halaqa-recorder
      .hass=${this.hass}
      .module=${"hifz"}
      .subentryId=${this._config?.learner}
      .passageKey=${key}
      .kind=${kind}
      .learnerName=${learner.name}
      .surahName=${this._surahLabel}
      .ustadhPhone=${learner.ustadh_phone}
      .shareOriginal=${this._config?.share_original === true}
    ></halaqa-recorder>`;
  }

  /** State of the tajweed colours of the pages shown. */
  private _validation(theme: Theme, pages: number[]) {
    return html`<halaqa-validation
      .hass=${this.hass}
      .items=${pages.map((p) => ({ key: `tajweed:${theme.id}:${p}`, language: "ar" }))}
    ></halaqa-validation>`;
  }

  private _surahName(surah: number): string {
    const s = this._status?.surahs[String(surah)];
    return s ? `${s.name_ar} · ${s.name}` : String(surah);
  }

  private _range(p: HifzPassage): string {
    const ayahs = this._status?.surahs[String(p.surah)]?.ayahs;
    if (p.from_ayah === 1 && p.to_ayah === ayahs) return this._t("whole");
    return this._t("verses", { from: p.from_ayah, to: p.to_ayah });
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;
    if (this._error) {
      return html`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;
    }
    const status = this._status;
    if (!status) return html`<ha-card><div class="message">…</div></ha-card>`;
    const learner = status.learner;
    if (!learner) {
      return html`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`;
    }
    const mode = headerMode(this._config);
    return html`
      <ha-card>
        ${mode === "none"
          ? nothing
          : html`<div class="header">
          ${mode === "progress"
            ? nothing
            : html`<div class="title">
                Hifz${mode === "full" ? html` · ${learner.name}` : nothing}
              </div>`}
          <div class="sub">
            ${this._t("progress", {
              surahs: learner.memorized_surahs.length,
              pct: learner.progress.toFixed(1),
            })}
            ${learner.reviewed_today
              ? html` · ${this._t("reviewed", { count: learner.reviewed_today })}`
              : nothing}
          </div>
        </div>`}
        ${this._quizOpen
          ? nothing
          : html`${learner.done_today ? this._renderDone(learner) : this._renderToday(learner)}
            ${this._renderBrowse(learner)}
            ${this._browse ? this._renderPage(this._browse) : this._renderPassage()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `;
  }

  private _renderDone(learner: HifzLearner) {
    const next = learner.next_review
      ? new Date(learner.next_review + "T00:00:00").toLocaleDateString(this._lang, {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
      : undefined;
    return html`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${learner.plan_finished ? html`<div>${this._t("plan_finished")}</div>` : nothing}
      ${next ? html`<div class="sub">${this._t("next_review", { date: next })}</div>` : nothing}
      ${this._browse ? nothing : this._recorder()}
    </div>`;
  }

  private _renderToday(learner: HifzLearner) {
    const items = this._items();
    return html`
      <ul class="list">
        ${items.map((p) => {
          const isNew = learner.new.some((n) => n.key === p.key);
          return html`<li>
            <button
              class="item ${p.key === this._selected ? "selected" : ""}"
              @click=${() => this._select(p.key)}
            >
              <span class="badge ${isNew ? "new" : ""}"
                >${isNew ? this._t("new") : this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(p.surah)}</span>
              <span class="range">${this._range(p)}</span>
              ${!isNew && p.overdue_days
                ? html`<span class="late">${this._t("overdue", { days: p.overdue_days })}</span>`
                : nothing}
            </button>
          </li>`;
        })}
      </ul>
    `;
  }

  /** Surah, juz and page menus, as in the Khatm card: open any page to read it. */
  private _renderBrowse(learner: HifzLearner) {
    const index = this._index;
    if (!index) return nothing;
    const page = this._browse?.page;
    const key = this._browse ? this._pageKey(this._browse) : undefined;
    const surah = key ? Number(key.split(":")[2]) : undefined;
    const juz = this._browse?.juz;
    const memorized = new Set(learner.memorized_surahs);
    const go = (ev: Event) => {
      this._browseSurah = undefined;
      void this._openPage(Number((ev.target as HTMLSelectElement).value));
    };
    const goSurah = (ev: Event) => {
      const number = Number((ev.target as HTMLSelectElement).value);
      const start = index.surahs.find((s) => s.number === number)?.start_page;
      if (!start) return;
      this._browseSurah = number;
      void this._openPage(start);
    };
    const pages = Array.from({ length: index.page_count }, (_, i) => i + 1);
    return html`<div class="browse">
      <div class="sub">${this._t("browse")}</div>
      <div class="menus">
        <label class="menu surah-menu">
          <span>${t(this._lang, "surah")}</span>
          <select @change=${goSurah}>
            <option value="" ?selected=${!surah}>—</option>
            ${index.surahs.map(
              (s) => html`<option value=${s.number} ?selected=${s.number === surah}>
                ${memorized.has(s.number) ? "✓ " : ""}${s.number}. ${s.name_ar} · ${s.name}
              </option>`,
            )}
          </select>
        </label>
        <label class="menu">
          <span>${t(this._lang, "juz")}</span>
          <select @change=${go}>
            <option value="" ?selected=${!juz}>—</option>
            ${index.juz_start_pages.map(
              (start, i) => html`<option value=${start} ?selected=${i + 1 === juz}>${i + 1}</option>`,
            )}
          </select>
        </label>
        <label class="menu">
          <span>${t(this._lang, "page")}</span>
          <select @change=${go}>
            <option value="" ?selected=${!page}>—</option>
            ${pages.map((p) => html`<option value=${p} ?selected=${p === page}>${p}</option>`)}
          </select>
        </label>
      </div>
    </div>`;
  }

  private _style(theme: Theme): string {
    const fontSize = Number(this._config?.font_size) || DEFAULT_FONT_SIZE;
    return [
      `--halaqa-font-size:${fontSize}px`,
      theme.background ? `--halaqa-page-bg:${theme.background}` : "",
      theme.text_color ? `--halaqa-text:${theme.text_color}` : "",
    ].join(";");
  }

  /** A page opened from the menus: read only, with the same colours and translation. */
  private _renderPage(data: PageResult) {
    const pageKey = this._pageKey(data);
    const theme = data.theme;
    const tr = data.translation;
    const lang = tr?.info?.language ?? "";
    const trVerses = tr?.state === "ready" ? tr.verses : undefined;
    return html`<div class="passage">
      <div class="page" style=${this._style(theme)}>
        ${data.verses.map((v, i) => {
          const start = v.ayah === 1
            ? html`<div class="surah-banner" lang="ar" dir="rtl">
                سُورَةُ ${this._status?.surahs[String(v.surah)]?.name_ar ?? ""}
              </div>
              ${v.basmala
                ? html`<div class="basmala" lang="ar" dir="rtl">${this._runs(theme, v.basmala)}</div>`
                : nothing}`
            : nothing;
          const [text, notes] = trVerses?.[i] ?? ["", ""];
          return html`${start}
            <div class=${trVerses ? "bi" : "flow"}>
              <p class="text" lang="ar" dir="rtl">
                ${this._runs(theme, v.segments)}<span class="ayah-end"
                  >&nbsp;۝${arabicNumber(v.ayah)}</span
                >
              </p>
              ${trVerses
                ? html`<p class="tr" lang=${lang} dir="ltr">
                      <span class="tr-num">${v.surah}:${v.ayah}</span> ${text}
                    </p>
                    ${notes
                      ? html`<details class="notes" lang=${lang} dir="ltr">
                          <summary>${t(this._lang, "footnotes")}</summary>
                          <p>${notes}</p>
                        </details>`
                      : nothing}`
                : nothing}
            </div>`;
        })}
      </div>
      ${tr?.state === "downloading" || tr?.state === "missing"
        ? html`<div class="sub">
            ${t(this._lang, "downloading", { progress: tr.progress ?? 0, total: tr.total ?? 114 })}
          </div>`
        : nothing}
      ${pageKey
        ? html`<div class="tools">
            <span class="sub">${this._passageLabel(pageKey)}</span>
            ${this._playButtons(pageKey)}
          </div>
          ${this._recorder(pageKey)}`
        : nothing}
      ${this._audioError
        ? html`<div class="sub warn center">${this._t("audio_error")}</div>`
        : nothing}
      ${this._validation(data.theme, [data.page])}
      <div class="tools">
        ${data.page > 1
          ? html`<button class="link" @click=${() => this._openPage(data.page - 1)}>
              ‹ ${t(this._lang, "previous")}
            </button>`
          : nothing}
        ${this._items().length
          ? html`<button class="link" @click=${() => this._select(this._items()[0]?.key)}>
              ${this._t("back_today")}
            </button>`
          : html`<button class="link" @click=${() => (this._browse = undefined)}>
              ${this._t("close")}
            </button>`}
        ${data.page < data.page_count
          ? html`<button class="link" @click=${() => this._openPage(data.page + 1)}>
              ${t(this._lang, "next")} ›
            </button>`
          : nothing}
      </div>
    </div>`;
  }

  private _color(theme: Theme, run: Run): string | null {
    return run[1] ? theme.colors[run[1]] ?? null : null;
  }

  private _runs(theme: Theme, runs: Run[]) {
    return runs.map((run) => {
      const color = this._color(theme, run);
      return color ? html`<span style="color:${color}">${run[0]}</span>` : run[0];
    });
  }

  private _cue(verse: PageVerse): string {
    const text = verse.segments.map((r) => r[0]).join("");
    return text.split(" ").slice(0, CUE_WORDS).join(" ") + " …";
  }

  private _renderPassage() {
    const data = this._passage;
    if (!this._selected) return nothing;
    if (!data) return html`<div class="message">…</div>`;
    const theme = data.theme;
    const fontSize = Number(this._config?.font_size) || DEFAULT_FONT_SIZE;
    const style = [
      `--halaqa-font-size:${fontSize}px`,
      theme.background ? `--halaqa-page-bg:${theme.background}` : "",
      theme.text_color ? `--halaqa-text:${theme.text_color}` : "",
    ].join(";");
    const isNew = this._isNew(this._selected);
    const first = data.verses[0];
    const tr = data.translation;
    const lang = tr?.info?.language ?? "";
    const trVerses = tr?.state === "ready" ? tr.verses : undefined;
    return html`
      <div class="passage">
        ${this._hidden && first
          ? html`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${style}>${this._cue(first)}</p>
            </div>`
          : html`<div class="page" style=${style}>
              ${first?.basmala
                ? html`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(theme, first.basmala)}
                  </div>`
                : nothing}
              ${trVerses
                ? data.verses.map((v, i) => {
                    const [text, notes] = trVerses[i] ?? ["", ""];
                    return html`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(theme, v.segments)}<span class="ayah-end"
                          >&nbsp;۝${arabicNumber(v.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${lang} dir="ltr">
                        <span class="tr-num">${v.surah}:${v.ayah}</span> ${text}
                      </p>
                      ${notes
                        ? html`<details class="notes" lang=${lang} dir="ltr">
                            <summary>${t(this._lang, "footnotes")}</summary>
                            <p>${notes}</p>
                          </details>`
                        : nothing}
                    </div>`;
                  })
                : html`<p class="text" lang="ar" dir="rtl">
                    ${data.verses.map(
                      (v) =>
                        html`<span>${this._runs(theme, v.segments)}<span class="ayah-end"
                            >&nbsp;۝${arabicNumber(v.ayah)}</span
                          ></span>
                          `,
                    )}
                  </p>`}
            </div>
            ${tr?.state === "downloading" || tr?.state === "missing"
              ? html`<div class="sub">
                  ${t(this._lang, "downloading", {
                    progress: tr.progress ?? 0,
                    total: tr.total ?? 114,
                  })}
                </div>`
              : tr?.state === "error"
                ? html`<div class="sub warn">${t(this._lang, "translation_error")}</div>`
                : nothing}`}
        <div class="tools">
          <button class="link" @click=${() => (this._hidden = !this._hidden)}>
            ${this._hidden ? this._t("show_text") : this._t("hide_text")}
          </button>
          ${this._selected ? this._playButtons(this._selected) : nothing}
        </div>
        ${this._audioError
          ? html`<div class="sub warn center">${this._t("audio_error")}</div>`
          : nothing}
        ${this._recorder(this._selected, isNew ? "new" : "review")}
        ${this._validation(theme, data.pages)}
        <div class="grades">
          ${isNew
            ? html`
                <button class="g good" ?disabled=${this._busy} @click=${() => this._grade("good")}>
                  ${this._t("memorized")}
                </button>
                <button
                  class="g hesitant"
                  ?disabled=${this._busy}
                  @click=${() => this._grade("hesitant")}
                >
                  ${this._t("hesitant")}
                </button>
              `
            : (["good", "hesitant", "forgotten"] as Grade[]).map(
                (g) =>
                  html`<button class="g ${g}" ?disabled=${this._busy} @click=${() => this._grade(g)}>
                    ${this._t(g)}
                  </button>`,
              )}
        </div>
      </div>
    `;
  }

  private _quizItemName = (key: string): string | undefined =>
    this._passageLabel(key) || undefined;

  /** Test what is already learned: the same quiz in the three cards. */
  private _renderQuiz() {
    const learner = this._status?.learner;
    if (this._config?.quiz === false || !learner) return nothing;
    return html`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"hifz"}
        .subentryId=${this._config?.learner}
        .fontSize=${Number(this._config?.font_size) || DEFAULT_FONT_SIZE}
        .itemName=${this._quizItemName}
        @quiz-open=${(ev: CustomEvent<boolean>) => (this._quizOpen = ev.detail)}
      ></halaqa-quiz>
    </div>`;
  }

  private _renderFooter() {
    return html`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution ?? ""}</p>
        ${this._passage?.translation?.info
          ? html`<p>
              ${t(this._lang, "translation_credit", {
                title: this._passage.translation.info.title,
                version: this._passage.translation.info.version ?? "?",
                source: this._passage.translation.info.source,
              })}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`
          : nothing}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `;
  }

  static styles = css`
    :host {
      --halaqa-page-bg: var(--card-background-color, #fff);
      --halaqa-text: var(--primary-text-color);
    }
    ha-card {
      overflow: hidden;
    }
    .message {
      padding: 16px;
    }
    .header {
      padding: 12px 16px 4px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .list {
      list-style: none;
      margin: 8px 0 0;
      padding: 0 8px;
      max-height: 220px;
      overflow-y: auto;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .item {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 10px;
      border: none;
      border-radius: 8px;
      text-align: start;
      padding: 8px;
    }
    .item.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
    }
    .badge {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
    }
    .badge.new {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .name {
      font-weight: 500;
    }
    .range,
    .late {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .late {
      color: var(--warning-color, #b26a00);
    }
    .passage {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .page {
      max-height: calc(var(--halaqa-font-size) * 2.3 * 10);
      overflow-y: auto;
      background: var(--halaqa-page-bg);
      color: var(--halaqa-text);
      padding: 8px 16px;
      border-radius: 8px;
    }
    .text,
    .basmala {
      font-family: "${unsafeCSS(FONT_FAMILY)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
    }
    .text {
      margin: 0;
      line-height: 2.3;
      text-align: justify;
      text-align-last: center;
    }
    .basmala {
      text-align: center;
      line-height: 2.2;
    }
    .ayah-end {
      white-space: nowrap;
    }
    .cue {
      padding: 8px 0;
    }
    .cue .text {
      text-align: center;
      opacity: 0.8;
    }
    button.link {
      border: none;
      color: var(--primary-color, #03a9f4);
    }
    .tools {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
    }
    .browse {
      padding: 8px 16px 0;
    }
    .menus {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      gap: 8px;
      margin-top: 4px;
    }
    .menu {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      color: var(--secondary-text-color);
      font-size: 0.8em;
    }
    .menu select {
      font: inherit;
      font-size: 1.15em;
      color: var(--primary-text-color);
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      padding: 6px 8px;
      min-width: 0;
      max-width: 100%;
    }
    .surah-banner {
      text-align: center;
      font-family: "${unsafeCSS(FONT_FAMILY)}", "Amiri Quran", "Amiri", serif;
      font-size: calc(var(--halaqa-font-size) * 0.9);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      margin: 8px 0 4px;
    }
    .flow {
      display: inline;
    }
    .flow .text {
      display: inline;
    }
    .bi {
      padding: 4px 0 8px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }
    .bi .text {
      text-align: right;
      text-align-last: auto;
    }
    .tr {
      margin: 2px 0 0;
      line-height: 1.5;
      font-size: 0.95em;
    }
    .tr-num {
      color: var(--secondary-text-color);
      font-size: 0.8em;
    }
    .notes summary {
      font-size: 0.8em;
    }
    .notes p {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .center {
      text-align: center;
    }
    .warn {
      color: var(--warning-color, #b26a00);
    }
    .grades {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      gap: 8px;
    }
    .g {
      height: 44px;
      font-weight: 500;
      color: #fff;
      border: none;
    }
    .g.good {
      background: var(--success-color, #43a047);
    }
    .g.hesitant {
      background: var(--warning-color, #ffa600);
    }
    .g.forgotten {
      background: var(--error-color, #db4437);
    }
    .done {
      padding: 24px 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .done .big {
      color: var(--success-color, #43a047);
      font-size: 1.2em;
    }
    details {
      padding: 4px 16px 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    .quiz {
      padding: 8px 16px;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
  `;
}

/** Visual editor of the Hifz card. */
@customElement("halaqa-hifz-card-editor")
export class HalaqaHifzCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: HifzCardConfig;
  @state() private _learners: Array<Pick<Learner, "subentry_id" | "name">> = [];
  @state() private _quranTranslations: TranslationInfo[] = [];

  public setConfig(config: HifzCardConfig): void {
    this._config = config;
  }

  async firstUpdated(): Promise<void> {
    // ha-form is lazy-loaded: the khatm editor's helper loads it.
    if (!customElements.get("ha-form") && window.loadCardHelpers) {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement({ type: "entities", entities: [] });
      await card.constructor.getConfigElement?.();
    }
    if (!this.hass) return;
    try {
      const res = await this.hass.callWS<StatusResult>({ type: "halaqa/hifz/status" });
      this._learners = res.learners;
    } catch {
      this._learners = [];
    }
    try {
      const res = await this.hass.callWS<{ translations: TranslationInfo[] }>({
        type: "halaqa/translations",
      });
      this._quranTranslations = res.translations;
    } catch {
      this._quranTranslations = [];
    }
  }

  private get _schema() {
    return [
      {
        name: "learner",
        selector: {
          select: {
            mode: "dropdown",
            options: this._learners.map((l) => ({ value: l.subentry_id, label: l.name })),
          },
        },
      },
      {
        name: "theme",
        selector: { select: { mode: "dropdown", options: THEMES } },
      },
      {
        name: "translation",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "", label: t(this.hass?.language, "no_translation") },
              ...this._quranTranslations.map((q) => ({
                value: q.key,
                label: `${q.language.toUpperCase()} · ${q.title}${q.version ? ` (v${q.version})` : ""}`,
              })),
            ],
          },
        },
      },
      { name: "media_player", selector: { entity: { domain: "media_player" } } },
      { name: "font_size", selector: { number: { min: 16, max: 64, mode: "box" } } },
      { name: "hide_text", selector: { boolean: {} } },
      { name: "recording", selector: { boolean: {} } },
      { name: "quiz", selector: { boolean: {} } },
      headerField((h) => ht(this.hass?.language, `header_${h}` as HifzKey)),
    ];
  }

  private _label = (field: { name: string }): string => {
    if (field.name === "translation") return t(this.hass?.language, "translation");
    if (field.name === "recording") return rt(this.hass?.language, "rec_option");
    if (field.name === "quiz") return qt(this.hass?.language, "quiz_option");
    const key = (field.name === "hide_text" ? "hide_text_default" : field.name) as HifzKey;
    return ht(this.hass?.language, key);
  };

  private _changed(ev: CustomEvent<{ value: HifzCardConfig }>): void {
    const config = { ...ev.detail.value };
    for (const key of ["learner", "theme", "translation", "media_player", "font_size"] as const) {
      if (config[key] === "" || config[key] === undefined || config[key] === null) {
        delete config[key];
      }
    }
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }),
    );
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    return html`<ha-form
      .hass=${this.hass}
      .data=${{
        hide_text: true,
        recording: true,
        quiz: true,
        header: headerMode(this._config),
        ...this._config,
      }}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`;
  }
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "halaqa-hifz-card")) {
  window.customCards.push({
    type: "halaqa-hifz-card",
    name: "Halaqa Hifz",
    get description() {
      const hass = (document.querySelector("home-assistant") as { hass?: HomeAssistant } | null)
        ?.hass;
      return ht(hass?.locale?.language ?? hass?.language ?? navigator.language, "description");
    },
    preview: false,
    documentationURL: "https://github.com/lunarok/ha-halaqa",
  });
}
