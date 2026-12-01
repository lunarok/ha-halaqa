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

import { arabicNumber } from "./i18n";
import { ht, type HifzKey } from "./hifz-i18n";
import type { HomeAssistant, Learner, PageVerse, Run, Theme } from "./types";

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
  theme: Theme;
  attribution: string;
}

export interface HifzCardConfig {
  type: string;
  learner?: string;
  theme?: string;
  font_size?: number;
  hide_text?: boolean;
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

  private _stamp?: string;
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
    const changed =
      this._config?.learner !== config.learner || this._config?.theme !== config.theme;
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
      const items = this._items();
      if (!items.some((p) => p.key === this._selected)) {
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
    this._selected = key;
    this._passage = undefined;
    // New passages are shown, reviews are recited from memory first.
    this._hidden = !this._isNew(key) && this._config?.hide_text !== false;
    if (!key || !this.hass) return;
    const msg: Record<string, unknown> = { type: "halaqa/hifz/passage", key };
    if (this._config?.theme) msg.theme = this._config.theme;
    try {
      const passage = await this.hass.callWS<PassageResult>(msg);
      if (this._selected === key) this._passage = passage;
    } catch {
      this._error = "error";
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
    return html`
      <ha-card>
        <div class="header">
          <div class="title">Hifz · ${learner.name}</div>
          <div class="sub">
            ${this._t("progress", {
              surahs: learner.memorized_surahs.length,
              pct: learner.progress.toFixed(1),
            })}
            ${learner.reviewed_today
              ? html` · ${this._t("reviewed", { count: learner.reviewed_today })}`
              : nothing}
          </div>
        </div>
        ${learner.done_today ? this._renderDone(learner) : this._renderToday(learner)}
        ${this._renderFooter()}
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
      ${this._renderPassage()}
    `;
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
              <p class="text" lang="ar" dir="rtl">
                ${data.verses.map(
                  (v) =>
                    html`<span>${this._runs(theme, v.segments)}<span class="ayah-end"
                        >&nbsp;۝${arabicNumber(v.ayah)}</span
                      ></span>
                      `,
                )}
              </p>
            </div>`}
        <button class="link" @click=${() => (this._hidden = !this._hidden)}>
          ${this._hidden ? this._t("show_text") : this._t("hide_text")}
        </button>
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

  private _renderFooter() {
    return html`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution ?? ""}</p>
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
      align-self: center;
      border: none;
      color: var(--primary-color);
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
      { name: "font_size", selector: { number: { min: 16, max: 64, mode: "box" } } },
      { name: "hide_text", selector: { boolean: {} } },
    ];
  }

  private _label = (field: { name: string }): string => {
    const key = (field.name === "hide_text" ? "hide_text_default" : field.name) as HifzKey;
    return ht(this.hass?.language, key);
  };

  private _changed(ev: CustomEvent<{ value: HifzCardConfig }>): void {
    const config = { ...ev.detail.value };
    for (const key of ["learner", "theme", "font_size"] as const) {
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
      .data=${{ hide_text: true, ...this._config }}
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
