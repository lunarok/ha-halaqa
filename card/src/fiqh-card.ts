/**
 * Halaqa Fiqh card (custom:halaqa-fiqh-card), the card of the fiqh module: a
 * Shafi'i matn (Safinat an-Naja, Abu Shuja', the Hadramiyya or a livret of
 * the institute), today's new section (fasl) and due reviews, the Arabic text
 * with its translation, and the grades « known well / hesitant / forgotten ».
 * Any section of the book can also be opened to read it.
 *
 * The translations shipped with Halaqa are drafts: the card always says when
 * the Arabic text or the translation has not been checked by a teacher.
 */
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { fqt, type FiqhKey } from "./fiqh-i18n";
import { checkHeader, headerField, headerMode } from "./header";
import "./quiz";
import { qt } from "./quiz-i18n";
import "./recorder";
import { rt } from "./recorder-i18n";
import type { HomeAssistant } from "./types";
import "./validation";

const FONT_FAMILY = "Halaqa Amiri Quran";
const DEFAULT_FONT_SIZE = 22;
const LANGUAGES = ["fr", "en", "id", "ar"] as const;
// Text shown: Arabic and translation, Arabic only, or translation only
const DISPLAYS = ["both", "arabic", "translation"] as const;
const TRUSTED = ["validated", "source"];

type Grade = "good" | "hesitant" | "forgotten";

interface UnitRef {
  unit: string;
  key: string;
  stage?: string;
  overdue_days?: number;
}

interface FiqhLearner {
  subentry_id: string;
  name: string;
  due_entity_id: string | null;
  language: string;
  book: string;
  book_available: boolean;
  new?: UnitRef[];
  due?: UnitRef[];
  learned?: string[];
  total?: number;
  progress?: number;
  reviewed_today?: number;
  next_new?: string | null;
  next_review?: string | null;
  finished?: boolean;
  done_today?: boolean;
}

interface BookToc {
  id: string;
  title: string;
  title_ar: string | null;
  author: string | null;
  custom: boolean;
  kitabs: Array<{ id: string; title: string; units: Array<{ id: string; title: string }> }>;
}

interface StatusResult {
  learner: FiqhLearner | null;
  learners: Array<{ subentry_id: string; name: string; is_current_user: boolean }>;
  book: BookToc | null;
  language: string;
}

interface Unit {
  id: string;
  kitab: string;
  title: string;
  title_ar: string | null;
  text_ar: string;
  text: string | null;
  items: string[];
  validation_ar: string;
  validation: string | null;
  notes_ar: string[];
  tags: string[];
  quran_refs: string[];
}

interface UnitResult {
  key: string;
  language: string;
  unit: Unit;
  kitab: { id: string; title: string | null };
  book: { id: string; title: string };
  provenance: {
    text_ar: { source?: string; url?: string; license?: string };
    translations: { by?: string; date?: string; license?: string };
  };
}

export interface FiqhCardConfig {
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

@customElement("halaqa-fiqh-card")
export class HalaqaFiqhCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: FiqhCardConfig;
  @state() private _status?: StatusResult;
  @state() private _unit?: UnitResult;
  @state() private _selected?: string;
  @state() private _hidden = true;
  @state() private _error?: FiqhKey;
  @state() private _busy = false;
  /** A quiz is open: the texts of the card are hidden, they could hold the answers. */
  @state() private _quizOpen = false;

  private _stamp?: string;
  private _request = 0;

  public static getConfigElement(): HTMLElement {
    return document.createElement("halaqa-fiqh-card-editor");
  }

  public static getStubConfig(): Partial<FiqhCardConfig> {
    return {};
  }

  public setConfig(config: FiqhCardConfig): void {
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

  private _t(key: FiqhKey, vars?: Record<string, string | number>): string {
    return fqt(this._lang, key, vars);
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this._config) return;
    this._busy = true;
    const request = ++this._request;
    try {
      const msg: Record<string, unknown> = { type: "halaqa/fiqh/status" };
      if (this._config.learner) msg.subentry_id = this._config.learner;
      if (this._config.language) msg.language = this._config.language;
      const status = await this.hass.callWS<StatusResult>(msg);
      if (request !== this._request) return;
      this._status = status;
      this._error = undefined;
      const entity = status.learner?.due_entity_id;
      this._stamp = entity ? this.hass.states[entity]?.last_updated : undefined;
      if (this._selected === undefined || !this._unit) {
        // Nothing left today: the last section studied, to read it again
        const learned = status.learner?.learned ?? [];
        const first = status.book?.kitabs[0]?.units[0]?.id;
        const target = this._items()[0]?.unit ?? learned[learned.length - 1] ?? first;
        if (target) await this._select(target);
      }
    } catch (err) {
      if (request !== this._request) return;
      const code = (err as { code?: string })?.code;
      this._error = code === "not_loaded" ? "not_loaded" : "error";
    } finally {
      this._busy = false;
    }
  }

  /** Today's work: due reviews first (most overdue first), then the new section. */
  private _items(): UnitRef[] {
    const learner = this._status?.learner;
    return learner ? [...(learner.due ?? []), ...(learner.new ?? [])] : [];
  }

  private _isNew(id?: string): boolean {
    return !!this._status?.learner?.new?.some((u) => u.unit === id);
  }

  private _isToday(id?: string): boolean {
    return this._items().some((u) => u.unit === id);
  }

  private async _select(id?: string): Promise<void> {
    this._selected = id;
    this._unit = undefined;
    // New sections and free reading are shown, reviews are recalled from memory first.
    this._hidden = this._isToday(id) && !this._isNew(id) && this._config?.hide_text !== false;
    await this._fetchUnit(id);
  }

  private async _fetchUnit(id?: string): Promise<void> {
    if (!id || !this.hass) return;
    const msg: Record<string, unknown> = { type: "halaqa/fiqh/unit", unit: id };
    if (this._config?.learner) msg.subentry_id = this._config.learner;
    if (this._config?.language) msg.language = this._config.language;
    try {
      const unit = await this.hass.callWS<UnitResult>(msg);
      if (this._selected === id) this._unit = unit;
    } catch {
      this._error = "error";
    }
  }

  private async _grade(grade: Grade): Promise<void> {
    const ref = this._items().find((u) => u.unit === this._selected);
    if (!this.hass || !ref) return;
    const msg: Record<string, unknown> = { type: "halaqa/fiqh/review", key: ref.key, grade };
    if (this._config?.learner) msg.subentry_id = this._config.learner;
    this._busy = true;
    try {
      await this.hass.callWS(msg);
      this._selected = undefined;
      this._unit = undefined;
      await this._load();
    } finally {
      this._busy = false;
    }
  }

  /** Recite the section shown, or record freely (a lesson), and share. */
  private _renderRecorder() {
    const learner = this._status?.learner;
    if (this._config?.recording === false || !learner) return nothing;
    const data = this._unit;
    const id = data && this._selected === data.unit.id ? data.unit.id : undefined;
    const kind = !id || !this._isToday(id) ? "free" : this._isNew(id) ? "new" : "review";
    return html`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .passageKey=${id ? data!.key : undefined}
        .kind=${kind}
        .learnerName=${learner.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`;
  }

  /** Title of a section, for the text shared with a recording. */
  private _itemName = (key: string): string | undefined => {
    const id = key.startsWith("fiqh:") ? key.slice(5) : key;
    const title = this._title(id);
    return title === id ? undefined : title;
  };

  private _title(id: string): string {
    for (const kitab of this._status?.book?.kitabs ?? []) {
      const unit = kitab.units.find((u) => u.id === id);
      if (unit) return unit.title;
    }
    return id;
  }

  private _date(iso: string): string {
    return new Date(iso + "T00:00:00").toLocaleDateString(this._lang, {
      weekday: "long",
      day: "numeric",
      month: "long",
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
    const book = status.book;
    const mode = headerMode(this._config);
    // The title follows the text shown: Arabic, translation, or both
    const display = status.language === "ar" ? "arabic" : (this._config.display ?? "both");
    const arabicTitle = display === "arabic" && !!book?.title_ar;
    return html`
      <ha-card>
        ${mode === "none" && learner?.book_available
          ? nothing
          : html`<div class="header">
          ${mode === "full" || mode === "title"
            ? html`<div class="title" lang=${arabicTitle ? "ar" : nothing} dir=${arabicTitle ? "rtl" : nothing}>
                  ${book ? (arabicTitle ? book.title_ar : book.title) : this._t("title")}${learner && mode === "full"
                    ? html` · ${learner.name}`
                    : nothing}
                </div>
                ${book?.title_ar && display === "both"
                  ? html`<div class="sub" lang="ar" dir="rtl">${book.title_ar}</div>`
                  : nothing}`
            : nothing}
          ${learner?.book_available
            ? html`<div class="sub">
                ${this._t("progress", {
                  count: learner.learned?.length ?? 0,
                  total: learner.total ?? 0,
                })}
                ${learner.reviewed_today
                  ? html` · ${this._t("reviewed", { count: learner.reviewed_today })}`
                  : nothing}
              </div>`
            : html`<div class="sub">${this._t(learner ? "no_book" : "no_learner")}</div>`}
        </div>`}
        ${this._quizOpen
          ? nothing
          : html`${learner?.book_available
              ? learner.done_today
                ? this._renderDone(learner)
                : this._renderToday()
              : nothing}
            ${book ? this._renderBrowse(book, learner) : nothing} ${this._renderUnit()}
            ${this._renderRecorder()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `;
  }

  private _renderDone(learner: FiqhLearner) {
    return html`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${learner.finished ? html`<div>${this._t("finished")}</div>` : nothing}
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

  private _renderToday() {
    return html`
      <ul class="list">
        ${this._items().map((u) => {
          const isNew = this._isNew(u.unit);
          return html`<li>
            <button
              class="item ${u.unit === this._selected ? "selected" : ""}"
              @click=${() => this._select(u.unit)}
            >
              <span class="badge ${isNew ? "new" : ""}"
                >${isNew ? this._t("new") : this._t("review")}</span
              >
              <span class="name">${this._title(u.unit)}</span>
              ${!isNew && u.overdue_days
                ? html`<span class="late">${this._t("overdue", { days: u.overdue_days })}</span>`
                : nothing}
            </button>
          </li>`;
        })}
      </ul>
    `;
  }

  private _renderBrowse(book: BookToc, learner: FiqhLearner | null) {
    const learned = new Set(learner?.learned ?? []);
    return html`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          @change=${(ev: Event) => this._select((ev.target as HTMLSelectElement).value)}
        >
          ${book.kitabs.map(
            (kitab) =>
              html`<optgroup label=${kitab.title}>
                ${kitab.units.map(
                  (u) =>
                    html`<option value=${u.id} ?selected=${u.id === this._selected}>
                      ${learned.has(u.id) ? "✓ " : ""}${u.title}
                    </option>`,
                )}
              </optgroup>`,
          )}
        </select>
      </label>
    </div>`;
  }

  private _renderWarnings(u: Unit, showAr = true, showTr = true) {
    const warnings: FiqhKey[] = [];
    if (showAr && !TRUSTED.includes(u.validation_ar)) warnings.push("draft_ar");
    if (showTr && u.validation && !TRUSTED.includes(u.validation)) {
      warnings.push(u.validation === "reviewed" ? "reviewed_tr" : "draft_tr");
    }
    if (!warnings.length && !u.tags.length) return nothing;
    return html`<div class="warnings">
      ${warnings.map((w) => html`<div class="warn">⚠ ${this._t(w)}</div>`)}
      ${u.tags.length
        ? html`<div class="tags">
            ${u.tags.map((tag) => {
              const key = `tag_${tag}` as FiqhKey;
              return html`<span class="tag">${fqt(this._lang, key) || tag}</span>`;
            })}
          </div>`
        : nothing}
    </div>`;
  }

  private _renderUnit() {
    const data = this._unit;
    if (!this._selected) return nothing;
    if (!data) return html`<div class="message">…</div>`;
    const u = data.unit;
    const ar = data.language === "ar" || !u.text;
    const lang = ar ? "ar" : data.language;
    const fontSize = Number(this._config?.font_size) || DEFAULT_FONT_SIZE;
    const isToday = this._isToday(u.id);
    const isNew = this._isNew(u.id);
    const display = this._config?.display ?? "both";
    // Without a translation, the Arabic is always shown
    const showAr = ar || display !== "translation";
    const showTr = !ar && display !== "arabic";
    return html`
      <div class="unit" style="--halaqa-font-size:${fontSize}px">
        <div class="kitab sub">${data.kitab.title ?? data.kitab.id}</div>
        <div class="name">
          ${!showTr && u.title_ar
            ? html`<span lang="ar" dir="rtl">${u.title_ar}</span>`
            : html`${u.title}${u.title_ar && showAr && !ar
                ? html` · <span lang="ar" dir="rtl">${u.title_ar}</span>`
                : nothing}`}
        </div>
        ${this._renderWarnings(u, showAr, showTr)}
        ${this._hidden
          ? html`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="utitle" lang=${lang} dir=${ar ? "rtl" : "ltr"}>
                ${ar ? (u.title_ar ?? u.title) : u.title}
              </p>
            </div>`
          : html`
              ${showAr ? html`<p class="ar" lang="ar" dir="rtl">${u.text_ar}</p>` : nothing}
              ${showTr ? html`<p class="tr pre" lang=${lang} dir="ltr">${u.text}</p>` : nothing}
              ${u.items.length && (ar || showTr)
                ? html`<div class="items" lang=${lang} dir=${ar ? "rtl" : "ltr"}>
                    <div class="sub">${this._t("list")}</div>
                    <ol>
                      ${u.items.map((item) => html`<li>${item}</li>`)}
                    </ol>
                  </div>`
                : nothing}
              ${u.quran_refs.length
                ? html`<div class="refs sub">
                    ${u.quran_refs.map((ref) => this._t("quran", { ref })).join(" · ")}
                  </div>`
                : nothing}
              ${u.notes_ar.length && showAr
                ? html`<details class="notes">
                    <summary>${this._t("notes_ar")}</summary>
                    <ul lang="ar" dir="rtl">
                      ${u.notes_ar.map((n) => html`<li>${n}</li>`)}
                    </ul>
                  </details>`
                : nothing}
            `}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[
            ...(showAr ? [{ key: data.key, language: "ar" }] : []),
            ...(showTr ? [{ key: data.key, language: data.language }] : []),
          ]}
          @halaqa-validation-changed=${() => this._fetchUnit(u.id)}
        ></halaqa-validation>
        ${isToday
          ? html`<div class="tools">
                <button class="link" @click=${() => (this._hidden = !this._hidden)}>
                  ${this._hidden ? this._t("show_text") : this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${(isNew ? (["good", "hesitant"] as Grade[]) : (["good", "hesitant", "forgotten"] as Grade[])).map(
                  (g) =>
                    html`<button
                      class="g ${g}"
                      ?disabled=${this._busy}
                      @click=${() => this._grade(g)}
                    >
                      ${isNew && g === "good" ? this._t("memorized") : this._t(g)}
                    </button>`,
                )}
              </div>`
          : nothing}
      </div>
    `;
  }

  /** Test what is already learned: the same quiz in the three cards. */
  private _renderQuiz() {
    const learner = this._status?.learner;
    if (this._config?.quiz === false || !learner?.book_available) return nothing;
    return html`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display === "arabic" ? "ar" : this._config?.language}
        .fontSize=${Number(this._config?.font_size) || DEFAULT_FONT_SIZE}
        .itemName=${this._itemName}
        @quiz-open=${(ev: CustomEvent<boolean>) => (this._quizOpen = ev.detail)}
      ></halaqa-quiz>
    </div>`;
  }

  private _renderFooter() {
    const data = this._unit;
    const book = this._status?.book;
    const src = data?.provenance.text_ar;
    const tr = data?.provenance.translations;
    return html`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${book?.author ? html`<p>${book.title} · ${book.author}</p>` : nothing}
        ${book?.custom ? html`<p>${this._t("custom_book")}</p>` : nothing}
        ${src?.source
          ? html`<p>
              ${this._t("source_ar", { source: src.source, license: src.license ?? "—" })}
              ${src.url
                ? html`<a href=${src.url} target="_blank" rel="noreferrer">${src.url}</a>`
                : nothing}
            </p>`
          : nothing}
        ${tr?.by && data?.language !== "ar"
          ? html`<p>${this._t("source_tr", { by: tr.by, date: tr.date ?? "—" })}</p>`
          : nothing}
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
    .late {
      color: var(--warning-color, #b26a00);
      font-size: 0.9em;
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
    .unit {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .warnings {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .warn {
      font-size: 0.85em;
      color: var(--warning-color, #b26a00);
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tag {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      border: 1px solid var(--warning-color, #b26a00);
      color: var(--warning-color, #b26a00);
    }
    .ar {
      font-family: "${unsafeCSS(FONT_FAMILY)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
      line-height: 2;
      margin: 0;
      text-align: right;
      white-space: pre-line;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
    }
    .pre {
      white-space: pre-line;
    }
    .items ol {
      margin: 4px 0;
      padding-inline-start: 24px;
    }
    .utitle {
      font-style: italic;
    }
    .cue {
      padding: 8px 0;
      text-align: center;
    }
    .notes summary {
      font-size: 0.85em;
    }
    .notes li {
      line-height: 1.8;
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
      overflow-wrap: anywhere;
    }
  `;
}

/** Visual editor of the Fiqh card. */
@customElement("halaqa-fiqh-card-editor")
export class HalaqaFiqhCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: FiqhCardConfig;
  @state() private _learners: Array<{ subentry_id: string; name: string }> = [];

  public setConfig(config: FiqhCardConfig): void {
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
      const res = await this.hass.callWS<StatusResult>({ type: "halaqa/fiqh/status" });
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
            options: this._learners.map((l) => ({ value: l.subentry_id, label: l.name })),
          },
        },
      },
      {
        name: "language",
        selector: {
          select: {
            mode: "dropdown",
            options: LANGUAGES.map((l) => ({ value: l, label: fqt(lang, `lang_${l}` as FiqhKey) })),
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
              label: fqt(lang, `display_${d}` as FiqhKey),
            })),
          },
        },
      },
      { name: "hide_text", selector: { boolean: {} } },
      { name: "recording", selector: { boolean: {} } },
      { name: "quiz", selector: { boolean: {} } },
      headerField((h) => fqt(lang, `header_${h}` as FiqhKey)),
    ];
  }

  private _label = (field: { name: string }): string => {
    if (field.name === "recording") return rt(this.hass?.language, "rec_option");
    if (field.name === "quiz") return qt(this.hass?.language, "quiz_option");
    const key = (field.name === "hide_text" ? "hide_text_default" : field.name) as FiqhKey;
    return fqt(this.hass?.language, key);
  };

  private _changed(ev: CustomEvent<{ value: FiqhCardConfig }>): void {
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
if (!window.customCards.some((c) => c.type === "halaqa-fiqh-card")) {
  window.customCards.push({
    type: "halaqa-fiqh-card",
    name: "Halaqa Fiqh",
    get description() {
      const hass = (document.querySelector("home-assistant") as { hass?: HomeAssistant } | null)
        ?.hass;
      return fqt(hass?.locale?.language ?? hass?.language ?? navigator.language, "description");
    },
    preview: false,
    documentationURL: "https://github.com/lunarok/ha-halaqa",
  });
}
