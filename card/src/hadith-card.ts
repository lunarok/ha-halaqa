/**
 * Halaqa Hadith card (custom:halaqa-hadith-card), the card of the hadith
 * module: An-Nawawi's forty hadiths, today's new hadith and due reviews, the
 * Arabic text with its translation (French, English or Indonesian), the
 * explanation and benefits, and the grades « known well / hesitant /
 * forgotten ». Any of the 42 can also be opened to read it.
 *
 * Texts, translations and explanations come verbatim from HadeethEnc.com,
 * downloaded by the integration: the card shows them without any change and
 * names their source.
 */
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { hdt, type HadithKey } from "./hadith-i18n";
import { checkHeader, headerField, headerMode } from "./header";
import "./quiz";
import { qt } from "./quiz-i18n";
import "./recorder";
import { rt } from "./recorder-i18n";
import type { HomeAssistant } from "./types";
import "./validation";

const FONT_FAMILY = "Halaqa Amiri Quran";
const DEFAULT_FONT_SIZE = 24;
const LANGUAGES = ["fr", "en", "id", "ar"] as const;
// Text shown: Arabic and translation, Arabic only, or translation only
const DISPLAYS = ["both", "arabic", "translation"] as const;

type Grade = "good" | "hesitant" | "forgotten";

interface HadithRef {
  number: number;
  key: string;
  stage?: string;
  overdue_days?: number;
}

interface HadithLearner {
  subentry_id: string;
  name: string;
  device_id: string | null;
  due_entity_id: string | null;
  language: string;
  new: HadithRef[];
  due: HadithRef[];
  learned: number[];
  total: number;
  progress: number;
  reviewed_today: number;
  next_new: string | null;
  next_review: string | null;
  finished: boolean;
  done_today: boolean;
}

interface StatusResult {
  learner: HadithLearner | null;
  learners: Array<{
    subentry_id: string;
    name: string;
    collection?: string;
    collection_name?: string;
    is_current_user: boolean;
  }>;
  collection: {
    id: string;
    title: string;
    title_ar: string;
    name?: string;
    count: number;
    numbers?: number[];
  };
  language: string;
  titles: Record<string, string | null>;
}

/** The fields of a HadeethEnc hadith, as downloaded. */
interface Hadeeth {
  title?: string;
  hadeeth?: string;
  attribution?: string;
  grade?: string;
  explanation?: string;
  hints?: string[];
  hadeeth_ar?: string;
  explanation_ar?: string;
  hints_ar?: string[];
  words_meanings_ar?: Array<{ word?: string; meaning?: string }>;
  attribution_ar?: string;
  grade_ar?: string;
}

interface TextResult {
  number: number;
  key: string;
  // Reference in the book the hadith comes from (Bulugh al-Maram number)
  ref?: string | null;
  language: string;
  // Language of the text when not translated yet in the one asked for
  text_language?: string;
  state: "ready" | "downloading" | "missing" | "error";
  progress: number | null;
  total: number | null;
  hadith: Hadeeth | null;
  arabic_only: boolean;
  downloaded: string | null;
  source: string;
  source_url: string;
}

export interface HadithCardConfig {
  type: string;
  learner?: string;
  language?: string;
  font_size?: number;
  hide_text?: boolean;
  display?: (typeof DISPLAYS)[number];
  header?: string;
  show_name?: boolean;
  /** Record, download and share (default true). */
  recording?: boolean;
  /** Quiz on what is already learned (default true). */
  quiz?: boolean;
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

@customElement("halaqa-hadith-card")
export class HalaqaHadithCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: HadithCardConfig;
  @state() private _status?: StatusResult;
  @state() private _text?: TextResult;
  @state() private _selected?: number;
  @state() private _hidden = true;
  @state() private _error?: HadithKey;
  @state() private _busy = false;
  /** A quiz is open: the texts of the card are hidden, they could hold the answers. */
  @state() private _quizOpen = false;

  private _stamp?: string;
  private _poll?: number;
  private _request = 0;

  public static getConfigElement(): HTMLElement {
    return document.createElement("halaqa-hadith-card-editor");
  }

  public static getStubConfig(): Partial<HadithCardConfig> {
    return {};
  }

  public setConfig(config: HadithCardConfig): void {
    if (config.font_size !== undefined && !(Number(config.font_size) > 0)) {
      throw new Error("font_size must be a positive number");
    }
    if (config.language && !(LANGUAGES as readonly string[]).includes(config.language)) {
      throw new Error(`language must be one of ${LANGUAGES.join(", ")}`);
    }
    checkHeader(config);
    if (config.display && !(DISPLAYS as readonly string[]).includes(config.display)) {
      throw new Error(`display must be one of ${DISPLAYS.join(", ")}`);
    }
    const changed =
      this._config?.learner !== config.learner || this._config?.language !== config.language;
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

  private _t(key: HadithKey, vars?: Record<string, string | number>): string {
    return hdt(this._lang, key, vars);
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this._config) return;
    this._busy = true;
    const request = ++this._request;
    try {
      const msg: Record<string, unknown> = { type: "halaqa/hadith/status" };
      if (this._config.learner) msg.subentry_id = this._config.learner;
      if (this._config.language) msg.language = this._config.language;
      const status = await this.hass.callWS<StatusResult>(msg);
      if (request !== this._request) return;
      this._status = status;
      this._error = undefined;
      const entity = status.learner?.due_entity_id;
      this._stamp = entity ? this.hass.states[entity]?.last_updated : undefined;
      const items = this._items();
      if (this._selected === undefined || !this._text) {
        // Nothing left today: the last hadith learned, to read it again
        const learned = status.learner?.learned ?? [];
        await this._select(items[0]?.number ?? learned[learned.length - 1] ?? 1);
      }
    } catch (err) {
      if (request !== this._request) return;
      const code = (err as { code?: string })?.code;
      this._error = code === "not_loaded" ? "not_loaded" : "error";
    } finally {
      this._busy = false;
    }
  }

  /** Today's work: due reviews first (most overdue first), then the new hadith. */
  private _items(): HadithRef[] {
    const learner = this._status?.learner;
    return learner ? [...learner.due, ...learner.new] : [];
  }

  private _isNew(n?: number): boolean {
    return !!this._status?.learner?.new.some((h) => h.number === n);
  }

  private _isToday(n?: number): boolean {
    return this._items().some((h) => h.number === n);
  }

  private async _select(n?: number): Promise<void> {
    this._selected = n;
    this._text = undefined;
    // New hadiths and free reading are shown, reviews are recited from memory first.
    this._hidden =
      this._isToday(n) && !this._isNew(n) && this._config?.hide_text !== false;
    await this._loadText();
  }

  private async _loadText(): Promise<void> {
    const n = this._selected;
    window.clearTimeout(this._poll);
    if (!n || !this.hass) return;
    const msg: Record<string, unknown> = { type: "halaqa/hadith/text", number: n };
    const language = this._config?.language;
    if (language) msg.language = language;
    // The number is one of the collection shown (the learner's)
    const collection = this._status?.collection.id;
    if (collection) msg.collection = collection;
    const subentry = this._config?.learner ?? this._status?.learner?.subentry_id;
    if (subentry) msg.subentry_id = subentry;
    try {
      const text = await this.hass.callWS<TextResult>(msg);
      if (this._selected !== n) return;
      this._text = text;
      // While the hadiths download, ask again every few seconds.
      if (text.state === "downloading" || text.state === "missing") {
        this._poll = window.setTimeout(() => {
          if (!this.isConnected) return;
          void this._loadText().then(() => {
            // Titles of the list arrive with the download
            if (this._text?.state === "ready") void this._load();
          });
        }, 3000);
      }
    } catch {
      this._error = "error";
    }
  }

  private async _grade(grade: Grade): Promise<void> {
    const n = this._selected;
    const ref = this._items().find((h) => h.number === n);
    if (!this.hass || !ref) return;
    const msg: Record<string, unknown> = { type: "halaqa/hadith/review", key: ref.key, grade };
    if (this._config?.learner) msg.subentry_id = this._config.learner;
    this._busy = true;
    try {
      await this.hass.callWS(msg);
      this._selected = undefined;
      this._text = undefined;
      await this._load();
    } finally {
      this._busy = false;
    }
  }

  private _title(n: number): string {
    return this._status?.titles[String(n)] ?? "";
  }

  private _date(iso: string): string {
    return new Date(iso.length === 10 ? iso + "T00:00:00" : iso).toLocaleDateString(this._lang, {
      weekday: iso.length === 10 ? "long" : undefined,
      day: "numeric",
      month: "long",
      year: iso.length === 10 ? undefined : "numeric",
    });
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;
    if (this._error) {
      return html`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;
    }
    const status = this._status;
    if (!status) return html`<ha-card><div class="message">…</div></ha-card>`;
    const learner = status.learner;
    const mode = headerMode(this._config);
    // The title follows the text shown: Arabic only, or the translation
    const arabicTitle =
      status.language === "ar" || (this._config.display ?? "both") === "arabic";
    return html`
      <ha-card>
        ${mode === "none" && learner
          ? nothing
          : html`<div class="header">
          ${mode === "full" || mode === "title"
            ? html`<div class="title" lang=${arabicTitle ? "ar" : nothing} dir=${arabicTitle ? "rtl" : nothing}>
                ${arabicTitle ? status.collection.title_ar : status.collection.name || this._t("title")}${learner && mode === "full"
                  ? html` · ${learner.name}`
                  : nothing}
              </div>`
            : nothing}
          ${learner
            ? html`<div class="sub">
                ${this._t("progress", { count: learner.learned.length, total: learner.total })}
                ${learner.reviewed_today
                  ? html` · ${this._t("reviewed", { count: learner.reviewed_today })}`
                  : nothing}
              </div>`
            : html`<div class="sub">${this._t("no_learner")}</div>`}
        </div>`}
        ${this._quizOpen
          ? nothing
          : html`${learner
              ? learner.done_today
                ? this._renderDone(learner)
                : this._renderToday(learner)
              : nothing}
            ${this._renderBrowse()} ${this._renderHadith()} ${this._renderRecorder()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `;
  }

  private _renderDone(learner: HadithLearner) {
    return html`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${learner.finished
        ? html`<div>${this._t("finished", { total: learner.total })}</div>`
        : nothing}
      ${learner.next_new && !learner.finished
        ? html`<div class="sub">${this._t("next_new", { date: this._date(learner.next_new) })}</div>`
        : nothing}
      ${learner.next_review
        ? html`<div class="sub">
            ${this._t("next_review", { date: this._date(learner.next_review) })}
          </div>`
        : nothing}
    </div>`;
  }

  private _renderToday(learner: HadithLearner) {
    return html`
      <ul class="list">
        ${this._items().map((h) => {
          const isNew = learner.new.some((n) => n.number === h.number);
          return html`<li>
            <button
              class="item ${h.number === this._selected ? "selected" : ""}"
              @click=${() => this._select(h.number)}
            >
              <span class="badge ${isNew ? "new" : ""}"
                >${isNew ? this._t("new") : this._t("review")}</span
              >
              <span class="name">${this._t("number", { n: h.number })}</span>
              <span class="range">${this._title(h.number)}</span>
              ${!isNew && h.overdue_days
                ? html`<span class="late">${this._t("overdue", { days: h.overdue_days })}</span>`
                : nothing}
            </button>
          </li>`;
        })}
      </ul>
    `;
  }

  private _renderBrowse() {
    const collection = this._status?.collection;
    const numbers =
      collection?.numbers ?? Array.from({ length: collection?.count ?? 42 }, (_, i) => i + 1);
    const learned = new Set(this._status?.learner?.learned ?? []);
    return html`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          .value=${String(this._selected ?? "")}
          @change=${(ev: Event) => this._select(Number((ev.target as HTMLSelectElement).value))}
        >
          ${numbers.map(
            (n) =>
              html`<option value=${n} ?selected=${n === this._selected}>
                ${learned.has(n) ? "✓ " : ""}${n}. ${this._title(n)}
              </option>`,
          )}
        </select>
      </label>
    </div>`;
  }

  private _renderHadith() {
    const data = this._text;
    if (!this._selected) return nothing;
    if (!data) return html`<div class="message">…</div>`;
    if (!data.hadith) {
      return html`<div class="message sub ${data.state === "error" ? "warn" : ""}">
        ${data.state === "error"
          ? this._t("download_error")
          : this._t("downloading", { progress: data.progress ?? 0, total: data.total ?? 42 })}
      </div>`;
    }
    const h = data.hadith;
    const ar = data.arabic_only;
    const lang = ar ? "ar" : (data.text_language ?? data.language);
    const dir = ar ? "rtl" : "ltr";
    const notTranslated =
      !ar && !!data.text_language && data.text_language !== data.language;
    const fontSize = Number(this._config?.font_size) || DEFAULT_FONT_SIZE;
    const isToday = this._isToday(this._selected);
    const isNew = this._isNew(this._selected);
    const explanation = ar ? h.explanation_ar : h.explanation;
    const hints = (ar ? h.hints_ar : h.hints) ?? [];
    const display = this._config?.display ?? "both";
    // « Arabic only » as the language has no translation to show
    const showAr = ar || display !== "translation";
    const showTr = !ar && display !== "arabic";
    const words = showAr
      ? (h.words_meanings_ar ?? []).filter((w) => w && (w.word || w.meaning))
      : [];
    return html`
      <div class="hadith" style="--halaqa-font-size:${fontSize}px">
        <div class="name">
          ${this._t("number", { n: data.number })}${data.ref
            ? html` <span class="sub">(${data.ref})</span>`
            : nothing}${this._title(data.number) && !(ar && this._hidden)
            ? html` · <span class="htitle" lang=${lang} dir="auto">${this._title(data.number)}</span>`
            : nothing}
        </div>
        ${notTranslated && !this._hidden
          ? html`<div class="sub">${this._t("not_translated")}</div>`
          : nothing}
        ${this._hidden
          ? html`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="htitle" lang=${lang} dir=${dir}>${ar ? this._title(data.number) : h.title}</p>
            </div>`
          : html`
              ${showAr ? html`<p class="ar" lang="ar" dir="rtl">${h.hadeeth_ar}</p>` : nothing}
              ${showTr
                ? html`<p class="tr" lang=${lang} dir="ltr">${h.hadeeth}</p>
                    <p class="meta" lang=${lang} dir="ltr">
                      ${h.attribution}${h.grade ? html` · ${h.grade}` : nothing}
                    </p>`
                : html`<p class="meta" lang="ar" dir="rtl">
                    ${h.attribution_ar}${h.grade_ar ? html` · ${h.grade_ar}` : nothing}
                  </p>`}
              ${explanation || hints.length
                ? html`<details class="explain" lang=${lang} dir=${dir}>
                    <summary>${this._t("explanation")}</summary>
                    ${explanation ? html`<p class="pre">${explanation}</p>` : nothing}
                    ${hints.length
                      ? html`<div class="sub">${this._t("benefits")}</div>
                          <ul>
                            ${hints.map((hint) => html`<li class="pre">${hint}</li>`)}
                          </ul>`
                      : nothing}
                  </details>`
                : nothing}
              ${words.length
                ? html`<details class="explain" lang="ar" dir="rtl">
                    <summary>${this._t("words")}</summary>
                    <dl>
                      ${words.map(
                        (w) => html`<dt>${w.word ?? ""}</dt>
                          <dd>${w.meaning ?? ""}</dd>`,
                      )}
                    </dl>
                  </details>`
                : nothing}
            `}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[
            ...(showAr ? [{ key: data.key, language: "ar" }] : []),
            ...(showTr && !notTranslated ? [{ key: data.key, language: data.language }] : []),
          ]}
        ></halaqa-validation>
        ${isToday
          ? html`<div class="tools">
                <button class="link" @click=${() => (this._hidden = !this._hidden)}>
                  ${this._hidden ? this._t("show_text") : this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${isNew
                  ? html`
                      <button
                        class="g good"
                        ?disabled=${this._busy}
                        @click=${() => this._grade("good")}
                      >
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
                        html`<button
                          class="g ${g}"
                          ?disabled=${this._busy}
                          @click=${() => this._grade(g)}
                        >
                          ${this._t(g)}
                        </button>`,
                    )}
              </div>`
          : nothing}
      </div>
    `;
  }

  /** Recite the hadith shown, or record freely (a lesson), and share. */
  private _renderRecorder() {
    const learner = this._status?.learner;
    if (this._config?.recording === false || !learner) return nothing;
    const data = this._text;
    const key = this._selected && data?.hadith ? data.key : undefined;
    const kind = !key || !this._isToday(this._selected) ? "free" : this._isNew(this._selected) ? "new" : "review";
    return html`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .passageKey=${key}
        .kind=${kind}
        .learnerName=${learner.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`;
  }

  /** « Hadith 12 · Title », for the text shared with a recording. */
  private _itemName = (key: string): string | undefined => {
    const n = Number(key.split(":").pop());
    if (!n) return undefined;
    const title = this._title(n);
    return `${this._t("number", { n })}${title ? ` · ${title}` : ""}`;
  };

  /** Test what is already learned: the same quiz in the three cards. */
  private _renderQuiz() {
    const learner = this._status?.learner;
    if (this._config?.quiz === false || !learner) return nothing;
    return html`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display === "arabic" ? "ar" : this._config?.language}
        .fontSize=${Number(this._config?.font_size) || DEFAULT_FONT_SIZE}
        .itemName=${this._itemName}
        @quiz-open=${(ev: CustomEvent<boolean>) => (this._quizOpen = ev.detail)}
      ></halaqa-quiz>
    </div>`;
  }

  private _renderFooter() {
    const data = this._text;
    return html`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>
          ${this._t("source_credit", {
            source: data?.source ?? "HadeethEnc.com",
            date: data?.downloaded ? this._date(data.downloaded) : "—",
          })}
          <a href=${data?.source_url ?? "https://hadeethenc.com"} target="_blank" rel="noreferrer"
            >${data?.source ?? "HadeethEnc.com"}</a
          >
        </p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `;
  }

  static styles = css`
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
    .warn {
      color: var(--warning-color, #b26a00);
    }
    .list {
      list-style: none;
      margin: 8px 0 0;
      padding: 0 8px;
      max-height: 200px;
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
    .browse {
      padding: 4px 16px;
    }
    .browse label {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    select {
      font: inherit;
      padding: 6px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      max-width: 100%;
    }
    .hadith {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .ar {
      font-family: "${unsafeCSS(FONT_FAMILY)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
      line-height: 2;
      margin: 0;
      text-align: right;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
    }
    .meta {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .htitle {
      font-style: italic;
    }
    .cue {
      padding: 8px 0;
      text-align: center;
    }
    .pre {
      white-space: pre-line;
    }
    .explain summary {
      font-size: 0.9em;
    }
    .explain p,
    .explain li,
    .explain dd {
      line-height: 1.6;
    }
    .explain dt {
      font-weight: 500;
    }
    button.link {
      border: none;
      color: var(--primary-color, #03a9f4);
    }
    .tools {
      display: flex;
      justify-content: center;
      gap: 8px;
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
      padding: 16px;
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
      padding: 4px 0;
    }
    .quiz {
      padding: 8px 16px;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    .rec {
      padding: 8px 16px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
  `;
}

/** Visual editor of the Hadith card. */
@customElement("halaqa-hadith-card-editor")
export class HalaqaHadithCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: HadithCardConfig;
  @state() private _learners: Array<{
    subentry_id: string;
    name: string;
    collection_name?: string;
  }> = [];

  public setConfig(config: HadithCardConfig): void {
    this._config = config;
  }

  async firstUpdated(): Promise<void> {
    // ha-form is lazy-loaded: the entities card's editor loads it.
    if (!customElements.get("ha-form") && window.loadCardHelpers) {
      const helpers = await window.loadCardHelpers();
      const card = helpers.createCardElement({ type: "entities", entities: [] });
      await card.constructor.getConfigElement?.();
    }
    if (!this.hass) return;
    try {
      const res = await this.hass.callWS<StatusResult>({ type: "halaqa/hadith/status" });
      this._learners = res.learners;
    } catch {
      this._learners = [];
    }
  }

  private get _schema() {
    const lang = this.hass?.language;
    return [
      {
        name: "learner",
        selector: {
          select: {
            mode: "dropdown",
            options: this._learners.map((l) => ({
              value: l.subentry_id,
              label: l.collection_name ? `${l.name} · ${l.collection_name}` : l.name,
            })),
          },
        },
      },
      {
        name: "language",
        selector: {
          select: {
            mode: "dropdown",
            options: LANGUAGES.map((l) => ({
              value: l,
              label: hdt(lang, `lang_${l}` as HadithKey),
            })),
          },
        },
      },
      { name: "font_size", selector: { number: { min: 16, max: 64, mode: "box" } } },
      {
        name: "display",
        selector: {
          select: {
            mode: "dropdown",
            options: DISPLAYS.map((d) => ({
              value: d,
              label: hdt(lang, `display_${d}` as HadithKey),
            })),
          },
        },
      },
      { name: "hide_text", selector: { boolean: {} } },
      { name: "recording", selector: { boolean: {} } },
      { name: "quiz", selector: { boolean: {} } },
      headerField((h) => hdt(lang, `header_${h}` as HadithKey)),
    ];
  }

  private _label = (field: { name: string }): string => {
    if (field.name === "recording") return rt(this.hass?.language, "rec_option");
    if (field.name === "quiz") return qt(this.hass?.language, "quiz_option");
    const key = (field.name === "hide_text" ? "hide_text_default" : field.name) as HadithKey;
    return hdt(this.hass?.language, key);
  };

  private _changed(ev: CustomEvent<{ value: HadithCardConfig }>): void {
    const config = { ...ev.detail.value };
    for (const key of ["learner", "language", "font_size", "display"] as const) {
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
        display: "both",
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
if (!window.customCards.some((c) => c.type === "halaqa-hadith-card")) {
  window.customCards.push({
    type: "halaqa-hadith-card",
    name: "Halaqa Hadith",
    get description() {
      const hass = (document.querySelector("home-assistant") as { hass?: HomeAssistant } | null)
        ?.hass;
      return hdt(hass?.locale?.language ?? hass?.language ?? navigator.language, "description");
    },
    preview: false,
    documentationURL: "https://github.com/lunarok/ha-halaqa",
  });
}
