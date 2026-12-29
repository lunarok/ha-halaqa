/**
 * Halaqa Anbiya card (custom:halaqa-anbiya-card), the card of the anbiya
 * module: the stories of the prophets by Ibn Kathir, one episode at a time,
 * Arabic with its translation. The whole text of the book is there; long
 * quotations, chains, variants and transmitted reports are folded.
 *
 * It is reading, not memorizing: an episode is only marked as read. Any
 * episode can be opened at any time, to read ahead or again.
 */
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { abt, type AnbiyaKey } from "./anbiya-i18n";
import { checkHeader, headerField, headerMode } from "./header";
import "./quiz";
import { qt } from "./quiz-i18n";
import type { HomeAssistant } from "./types";
import "./validation";

const FONT_FAMILY = "Halaqa Amiri Quran";
const DEFAULT_FONT_SIZE = 22;
const LANGUAGES = ["fr", "en", "id", "ar"] as const;
// Text shown: Arabic and translation, Arabic only, or translation only
const DISPLAYS = ["both", "arabic", "translation"] as const;

interface Reader {
  subentry_id: string;
  name: string;
  language: string;
  read_entity_id: string | null;
  available: boolean;
  new?: string | null;
  next?: string | null;
  next_date?: string | null;
  read?: string[];
  total?: number;
  progress?: number;
  finished?: boolean;
  done_today?: boolean;
}

interface Prophet {
  id: string;
  title: string;
  title_ar: string | null;
  episodes: Array<{ id: string; title: string }>;
}

interface StatusResult {
  learner: Reader | null;
  learners: Array<{ subentry_id: string; name: string }>;
  prophets: Prophet[];
  language: string;
}

interface Block {
  kind: string;
  folded: boolean;
  page: number | null;
  quran_refs: string[];
  text_ar: string;
  text: string | null;
}

interface EpisodeResult {
  key: string;
  language: string;
  prophet: string | null;
  episode: { id: string; title: string; title_ar: string | null; blocks: Block[] };
  provenance: {
    text_ar: { source?: string; url?: string; license?: string };
    translations: { by?: string; date?: string; license?: string };
  };
}

export interface AnbiyaCardConfig {
  type: string;
  learner?: string;
  language?: string;
  font_size?: number;
  display?: (typeof DISPLAYS)[number];
  /** Open the secondary passages (default false). */
  expand?: boolean;
  /** Quiz on the episodes read (default true). */
  quiz?: boolean;
  header?: string;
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

/** The titles of the book, marked §…§ in the data, on a line of their own. */
const titles = (text: string) => text.replace(/\s*§([^§]+)§\s*/g, "\n\n$1\n\n").trim();

/** Colour the verses: ﴿…﴾ in the Arabic, {…} in the translations. */
function withVerses(text: string) {
  return text
    .split(/(﴿[^﴾]*﴾|\{[^}]*\})/)
    .map((part) =>
      /^[﴿{]/.test(part) ? html`<span class="verse">${part}</span>` : part,
    );
}

@customElement("halaqa-anbiya-card")
export class HalaqaAnbiyaCard extends LitElement {
  /** Book read, and its labels: the Sira card changes both. */
  protected readonly module: "anbiya" | "sira" = "anbiya";
  protected readonly labels: typeof abt = abt;

  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: AnbiyaCardConfig;
  @state() private _status?: StatusResult;
  @state() private _data?: EpisodeResult;
  @state() private _selected?: string;
  @state() private _error?: AnbiyaKey;
  @state() private _busy = false;
  /** A quiz is open: the text is hidden, it holds the answers. */
  @state() private _quizOpen = false;

  private _stamp?: string;
  private _request = 0;

  public static getConfigElement(): HTMLElement {
    return document.createElement("halaqa-anbiya-card-editor");
  }

  public static getStubConfig(): Partial<AnbiyaCardConfig> {
    return {};
  }

  public setConfig(config: AnbiyaCardConfig): void {
    if (config.font_size !== undefined && !(Number(config.font_size) > 0)) {
      throw new Error("font_size must be a positive number");
    }
    if (config.language && !(LANGUAGES as readonly string[]).includes(config.language)) {
      throw new Error(`language must be one of ${LANGUAGES.join(", ")}`);
    }
    if (config.display && !(DISPLAYS as readonly string[]).includes(config.display)) {
      throw new Error(`display must be one of ${DISPLAYS.join(", ")}`);
    }
    checkHeader(config);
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
    // Reload when an episode is read elsewhere (button, other device).
    const entity = this._status?.learner?.read_entity_id;
    const stamp = entity ? this.hass.states[entity]?.last_updated : undefined;
    if (stamp && this._stamp && stamp !== this._stamp && !this._busy) {
      void this._load();
    }
    this._stamp = stamp;
  }

  private get _lang(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _t(key: AnbiyaKey, vars?: Record<string, string | number>): string {
    return this.labels(this._lang, key, vars);
  }

  private _message(type: string, extra: Record<string, unknown> = {}) {
    const msg: Record<string, unknown> = {
      type: `halaqa/anbiya/${type}`,
      module: this.module,
      ...extra,
    };
    if (this._config?.learner) msg.subentry_id = this._config.learner;
    return msg;
  }

  private get _language(): Record<string, string> {
    return this._config?.language ? { language: this._config.language } : {};
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this._config) return;
    this._busy = true;
    const request = ++this._request;
    try {
      const status = await this.hass.callWS<StatusResult>(
        this._message("status", this._language),
      );
      if (request !== this._request) return;
      this._status = status;
      this._error = undefined;
      const reader = status.learner;
      this._stamp = reader?.read_entity_id
        ? this.hass.states[reader.read_entity_id]?.last_updated
        : undefined;
      if (this._selected === undefined) {
        // Nothing left today: the last episode read, to read it again
        const target = reader?.new ?? reader?.read?.slice(-1)[0] ?? this._order[0];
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

  /** Every episode, in the order of the book. */
  private get _order(): string[] {
    return (this._status?.prophets ?? []).flatMap((p) => p.episodes.map((e) => e.id));
  }

  private async _select(id: string, scroll = false): Promise<void> {
    this._selected = id;
    this._data = undefined;
    if (!this.hass) return;
    try {
      const data = await this.hass.callWS<EpisodeResult>(
        this._message("episode", { episode: id, ...this._language }),
      );
      if (this._selected !== id) return;
      this._data = data;
      if (scroll) {
        await this.updateComplete;
        this.renderRoot.querySelector(".episode")?.scrollIntoView({ block: "start" });
      }
    } catch {
      this._error = "error";
    }
  }

  private async _mark(id: string, read: boolean): Promise<void> {
    if (!this.hass) return;
    this._busy = true;
    try {
      await this.hass.callWS(this._message("mark", { episode: id, read }));
      await this._load(); // the text stays on screen
    } catch {
      this._error = "error";
    } finally {
      this._busy = false;
    }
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
    const reader = status.learner;
    const mode = headerMode(this._config);
    return html`
      <ha-card>
        ${mode === "none" && reader?.available
          ? nothing
          : html`<div class="header">
              ${mode === "full" || mode === "title"
                ? html`<div class="title">
                    ${this._t("title")}${reader && mode === "full"
                      ? html` · ${reader.name}`
                      : nothing}
                  </div>`
                : nothing}
              <div class="sub">
                ${reader?.available
                  ? this._t("progress", {
                      count: reader.read?.length ?? 0,
                      total: reader.total ?? 0,
                    })
                  : this._t(reader ? "unavailable" : "no_learner")}
              </div>
            </div>`}
        ${reader?.available
          ? html`${this._quizOpen
                ? nothing
                : html`${reader.done_today ? this._renderDone(reader) : nothing}
                  ${this._renderBrowse(status.prophets, reader)} ${this._renderEpisode(reader)}`}
              ${this._renderQuiz()} ${this._renderFooter()}`
          : nothing}
      </ha-card>
    `;
  }

  private _renderDone(reader: Reader) {
    return html`<div class="done">
      <div class="big">✓ ${this._t(reader.finished ? "finished" : "done")}</div>
      ${reader.next_date && !reader.finished
        ? html`<div class="sub">
            ${this._t("next_new", { date: this._date(reader.next_date) })}
          </div>`
        : nothing}
    </div>`;
  }

  private _renderBrowse(prophets: Prophet[], reader: Reader) {
    const read = new Set(reader.read ?? []);
    return html`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select @change=${(ev: Event) => this._select((ev.target as HTMLSelectElement).value)}>
          ${prophets.map(
            (p) =>
              html`<optgroup label=${p.title}>
                ${p.episodes.map(
                  (e, i) =>
                    html`<option value=${e.id} .selected=${e.id === this._selected}>
                      ${read.has(e.id) ? "✓ " : ""}${i + 1}. ${e.title}
                    </option>`,
                )}
              </optgroup>`,
          )}
        </select>
      </label>
    </div>`;
  }

  private _renderEpisode(reader: Reader) {
    if (!this._selected) return nothing;
    const data = this._data;
    if (!data) return html`<div class="message">…</div>`;
    const { episode } = data;
    const wanted = this._config?.language ?? reader.language;
    const translated = data.language !== "ar";
    const display = this._config?.display ?? "both";
    // Without a translation, the Arabic is always shown
    const showAr = !translated || display !== "translation";
    const showTr = translated && display !== "arabic";
    const order = this._order;
    const at = order.indexOf(episode.id);
    const isRead = !!reader.read?.includes(episode.id);
    const fontSize = Number(this._config?.font_size) || DEFAULT_FONT_SIZE;
    return html`
      <div class="episode" style="--halaqa-font-size:${fontSize}px">
        <div class="sub">
          ${data.prophet}
          ${episode.id === reader.new
            ? html`<span class="badge new">${this._t("today")}</span>`
            : nothing}
          ${isRead ? html`<span class="badge">✓ ${this._t("read_already")}</span>` : nothing}
        </div>
        ${showTr ? html`<div class="name">${episode.title}</div>` : nothing}
        ${showAr && episode.title_ar
          ? html`<div class="name" lang="ar" dir="rtl">${episode.title_ar}</div>`
          : nothing}
        ${!translated && wanted !== "ar"
          ? html`<div class="warn">⚠ ${this._t("no_translation")}</div>`
          : nothing}
        ${episode.blocks.map((b) => this._renderBlock(b, data.language, showAr, showTr))}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[
            ...(showAr ? [{ key: data.key, language: "ar" }] : []),
            ...(showTr ? [{ key: data.key, language: data.language }] : []),
          ]}
        ></halaqa-validation>
        <div class="actions">
          <button
            ?disabled=${at <= 0}
            aria-label=${this._t("previous")}
            title=${this._t("previous")}
            @click=${() => this._select(order[at - 1], true)}
          >
            ‹
          </button>
          <button
            class=${isRead ? "" : "primary"}
            ?disabled=${this._busy}
            @click=${() => this._mark(episode.id, !isRead)}
          >
            ${this._t(isRead ? "mark_unread" : "mark_read")}
          </button>
          <button
            ?disabled=${at < 0 || at >= order.length - 1}
            aria-label=${this._t("next")}
            title=${this._t("next")}
            @click=${() => this._select(order[at + 1], true)}
          >
            ›
          </button>
        </div>
      </div>
    `;
  }

  private _renderBlock(b: Block, language: string, showAr: boolean, showTr: boolean) {
    // A side passage not translated yet: its Arabic, whatever the display
    const pending = showTr && !b.text;
    const texts = html`
      ${pending
        ? html`<p class="sub">${this._t("more_untranslated")}</p>`
        : nothing}
      ${showAr || pending
        ? html`<p class="ar" lang="ar" dir="rtl">${withVerses(titles(b.text_ar))}</p>`
        : nothing}
      ${showTr && b.text
        ? html`<p class="tr" lang=${language} dir="ltr">${withVerses(b.text)}</p>`
        : nothing}
    `;
    if (!b.folded) return texts;
    const page = b.page ? ` · ${this._t("page", { page: b.page })}` : "";
    return html`<details class="block" ?open=${this._config?.expand === true}>
      <summary>${this._t(`kind_${b.kind}` as AnbiyaKey)}${page}</summary>
      ${texts}
    </details>`;
  }

  /** Test what was read: the same quiz as in the other cards. */
  private _renderQuiz() {
    if (this._config?.quiz === false) return nothing;
    return html`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${this.module}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display === "arabic" ? "ar" : this._config?.language}
        .fontSize=${Number(this._config?.font_size) || DEFAULT_FONT_SIZE}
        .itemName=${this._itemName}
        @quiz-open=${(ev: CustomEvent<boolean>) => (this._quizOpen = ev.detail)}
      ></halaqa-quiz>
    </div>`;
  }

  /** « Nuh: The flood », in the list of what to read again. */
  private _itemName = (key: string): string | undefined => {
    const id = key.replace(/^\w+:/, "");
    for (const p of this._status?.prophets ?? []) {
      const found = p.episodes.find((e) => e.id === id);
      if (found) return `${p.title} · ${found.title}`;
    }
    return undefined;
  };

  private _renderFooter() {
    const src = this._data?.provenance.text_ar;
    const tr = this._data?.provenance.translations;
    return html`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${src?.source
          ? html`<p>
              ${this._t("source_ar", { source: src.source, license: src.license ?? "—" })}
              ${src.url
                ? html`<a href=${src.url} target="_blank" rel="noreferrer">Wikisource</a>`
                : nothing}
            </p>`
          : nothing}
        ${tr?.by && this._data?.language !== "ar"
          ? html`<p>
              ${this._t("source_tr", {
                by: tr.by,
                date: tr.date ?? "—",
                license: tr.license ?? "—",
              })}
            </p>`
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
    .done {
      padding: 8px 16px;
      text-align: center;
    }
    .done .big {
      color: var(--success-color, #43a047);
      font-size: 1.1em;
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
    .episode {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .name {
      font-weight: 500;
      font-size: 1.15em;
    }
    .badge {
      font-size: 0.8em;
      border-radius: 10px;
      padding: 1px 8px;
      margin-inline-start: 6px;
      background: var(--secondary-background-color, #eee);
    }
    .badge.new {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .warn {
      font-size: 0.85em;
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
      white-space: pre-line;
    }
    .verse {
      color: var(--primary-color, #03a9f4);
    }
    .block {
      border-inline-start: 3px solid var(--divider-color, #ccc);
      padding-inline-start: 12px;
    }
    .block[open] > p {
      margin-top: 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 8px 0;
    }
    .actions {
      display: grid;
      grid-template-columns: 48px 1fr 48px;
      gap: 8px;
    }
    button {
      font: inherit;
      cursor: pointer;
      height: 44px;
      border-radius: 22px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
    }
    button.primary {
      background: var(--primary-color, #03a9f4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
      font-weight: 500;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .quiz {
      padding: 8px 16px;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
      overflow-wrap: anywhere;
    }
  `;
}

/** Visual editor of the Anbiya card. */
@customElement("halaqa-anbiya-card-editor")
export class HalaqaAnbiyaCardEditor extends LitElement {
  protected readonly module: "anbiya" | "sira" = "anbiya";

  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: AnbiyaCardConfig;
  @state() private _learners: Array<{ subentry_id: string; name: string }> = [];

  public setConfig(config: AnbiyaCardConfig): void {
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
      const res = await this.hass.callWS<StatusResult>({
        type: "halaqa/anbiya/status",
        module: this.module,
      });
      this._learners = res.learners;
    } catch {
      this._learners = [];
    }
  }

  private get _schema() {
    const lang = this.hass?.language;
    const select = (name: string, options: Array<{ value: string; label: string }>) => ({
      name,
      selector: { select: { mode: "dropdown", options } },
    });
    return [
      select(
        "learner",
        this._learners.map((l) => ({ value: l.subentry_id, label: l.name })),
      ),
      select(
        "language",
        LANGUAGES.map((l) => ({ value: l, label: abt(lang, `lang_${l}` as AnbiyaKey) })),
      ),
      { name: "font_size", selector: { number: { min: 16, max: 64, mode: "box" } } },
      select(
        "display",
        DISPLAYS.map((d) => ({ value: d, label: abt(lang, `display_${d}` as AnbiyaKey) })),
      ),
      { name: "expand", selector: { boolean: {} } },
      { name: "quiz", selector: { boolean: {} } },
      headerField((h) => abt(lang, `header_${h}` as AnbiyaKey)),
    ];
  }

  private _label = (field: { name: string }): string =>
    field.name === "quiz"
      ? qt(this.hass?.language, "quiz_option")
      : abt(this.hass?.language, field.name as AnbiyaKey);

  private _changed(ev: CustomEvent<{ value: AnbiyaCardConfig }>): void {
    const config = { ...ev.detail.value };
    for (const key of ["learner", "language", "font_size", "display"] as const) {
      if (!config[key]) delete config[key];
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
        display: "both",
        expand: false,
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

/** List the card in the card picker of Home Assistant. */
export function registerCard(type: string, name: string, translate: typeof abt): void {
  window.customCards = window.customCards || [];
  if (window.customCards.some((c) => c.type === type)) return;
  window.customCards.push({
    type,
    name,
    get description() {
      const hass = (document.querySelector("home-assistant") as { hass?: HomeAssistant } | null)
        ?.hass;
      return translate(
        hass?.locale?.language ?? hass?.language ?? navigator.language,
        "description",
      );
    },
    preview: false,
    documentationURL: "https://github.com/lunarok/ha-halaqa",
  });
}

registerCard("halaqa-anbiya-card", "Halaqa Anbiya", abt);
