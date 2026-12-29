/**
 * Halaqa validation card (custom:halaqa-validation-card), for the teacher:
 * the progress of the validations for every set of contents (fiqh books, stories,
 * hadith collections, tafsirs, tajweed colours), then the contents of a set
 * one after the other, the Arabic next to the translation to check.
 */
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { arabicNumber } from "./i18n";
import type { HomeAssistant, IndexResult, Run, Theme } from "./types";
import { TRUSTED, type ContentState, type Status } from "./validation";
import { vt, type ValidationKey } from "./validation-i18n";

const FONT_FAMILY = "Halaqa Amiri Quran";
const LANGUAGES = ["ar", "fr", "en", "id"] as const;
const MODULES = ["fiqh", "anbiya", "sira", "tafsir", "hadith", "tajweed"] as const;

type Counts = Record<Status, number> & { total: number | null };

interface Corpus {
  id: string;
  module: (typeof MODULES)[number];
  titles: Record<string, string>;
  languages: Record<string, Counts>;
}

interface Item {
  key: string;
  title: string;
  status: Status;
}

interface Detail {
  key: string;
  language: string;
  title: string;
  text_ar: string | null;
  text: string | null;
  items?: string[];
  notes_ar?: string[];
  explanation?: string | null;
  theme?: Theme;
  verses?: Array<{ surah: number; ayah: number; segments: Run[] }>;
}

export interface ValidationCardConfig {
  type: string;
  /** Language checked first (default: Home Assistant's). */
  language?: string;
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

@customElement("halaqa-validation-card")
export class HalaqaValidationCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: ValidationCardConfig;
  @state() private _corpora?: Corpus[];
  @state() private _allowed = false;
  @state() private _surahs: IndexResult["surahs"] = [];
  @state() private _language = "";
  @state() private _corpus?: Corpus;
  @state() private _surah = 1;
  @state() private _items?: Item[];
  @state() private _current?: string;
  @state() private _detail?: Detail;
  @state() private _remainingOnly = true;
  @state() private _error?: ValidationKey;

  private _started = false;
  private _request = 0;

  public setConfig(config: ValidationCardConfig): void {
    if (config.language && !(LANGUAGES as readonly string[]).includes(config.language)) {
      throw new Error(`language must be one of ${LANGUAGES.join(", ")}`);
    }
    this._config = config;
    if (config.language) this._language = config.language;
  }

  public static getStubConfig(): Partial<ValidationCardConfig> {
    return {};
  }

  public static getConfigForm() {
    const lang = document.querySelector<HTMLElement & { hass?: HomeAssistant }>("home-assistant")
      ?.hass?.language;
    return {
      schema: [
        {
          name: "language",
          selector: {
            select: {
              mode: "dropdown",
              options: LANGUAGES.map((l) => ({
                value: l,
                label: vt(lang, `lang_${l}` as ValidationKey),
              })),
            },
          },
        },
      ],
      computeLabel: () => vt(lang, "language"),
    };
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
    if (!changed.has("hass") || !this.hass || !this._config || this._started) return;
    this._started = true;
    if (!this._language) {
      const ui = (this._ui ?? "").split("-")[0];
      this._language = (LANGUAGES as readonly string[]).includes(ui) ? ui : "en";
    }
    void this._loadSummary();
  }

  private get _ui(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _t(key: ValidationKey, vars?: Record<string, string | number>): string {
    return vt(this._ui, key, vars);
  }

  private async _loadSummary(): Promise<void> {
    try {
      const [summary, index] = await Promise.all([
        this.hass!.callWS<{ corpora: Corpus[]; can_validate: boolean }>({
          type: "halaqa/validation/summary",
        }),
        this._surahs.length
          ? undefined
          : this.hass!.callWS<IndexResult>({ type: "halaqa/index" }),
      ]);
      this._corpora = summary.corpora;
      this._allowed = summary.can_validate;
      if (index) this._surahs = index.surahs;
      this._error = undefined;
    } catch (err) {
      this._error = (err as { code?: string })?.code === "not_loaded" ? "not_loaded" : "error";
    }
  }

  private async _open(corpus: Corpus): Promise<void> {
    this._corpus = corpus;
    await this._loadItems();
  }

  private _close(): void {
    this._request++;
    this._corpus = undefined;
    this._items = undefined;
    this._current = undefined;
    this._detail = undefined;
    void this._loadSummary();
  }

  /** Languages of a set: tajweed colours have a single entry, under « ar ». */
  private _languageOf(corpus: Corpus): string {
    return corpus.module === "tajweed" ? "ar" : this._language;
  }

  private async _loadItems(): Promise<void> {
    const corpus = this._corpus;
    if (!corpus || !this.hass) return;
    const request = ++this._request;
    this._items = undefined;
    this._current = undefined;
    this._detail = undefined;
    let items: Item[] = [];
    try {
      const result = await this.hass.callWS<{ items: Item[] }>({
        type: "halaqa/validation/items",
        corpus: corpus.module === "tafsir" ? `${corpus.id}:${this._surah}` : corpus.id,
        language: this._languageOf(corpus),
      });
      items = result.items;
    } catch {
      // A set with nothing in this language (a surah not translated yet)
    }
    if (request !== this._request) return;
    this._items = items;
    const first = this._shown[0];
    if (first) await this._show(first.key);
  }

  /** The contents walked through; the one shown stays in the list once checked. */
  private get _shown(): Item[] {
    return (this._items ?? []).filter(
      (i) => !this._remainingOnly || !TRUSTED.includes(i.status) || i.key === this._current,
    );
  }

  private async _show(key?: string): Promise<void> {
    this._current = key;
    this._detail = undefined;
    if (!key || !this.hass || !this._corpus) return;
    try {
      const detail = await this.hass.callWS<Detail>({
        type: "halaqa/validation/item",
        key,
        language: this._languageOf(this._corpus),
      });
      if (this._current === key) this._detail = detail;
    } catch {
      if (this._current === key) this._error = "error";
    }
  }

  /** Once a content is recorded as checked, the next one is shown. */
  private _changed(ev: CustomEvent<{ key: string; state: ContentState }>): void {
    const { key, state: result } = ev.detail;
    const shown = this._shown;
    const next = shown[shown.findIndex((i) => i.key === key) + 1];
    this._items = this._items?.map((i) => (i.key === key ? { ...i, status: result.status } : i));
    if (key === this._current && result.status !== "draft" && next) void this._show(next.key);
  }

  private _name(corpus: Corpus): string {
    const theme = `theme_${corpus.id.split(":")[1]}` as ValidationKey;
    if (corpus.module === "tajweed") return this._t(theme) ?? corpus.id;
    const ui = (this._ui ?? "en").split("-")[0];
    const { titles } = corpus;
    return titles[ui] ?? titles.en ?? titles.fr ?? titles.ar ?? corpus.id;
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;
    return html`<ha-card>
      <div class="content">
        <div class="title">${this._t("title")}</div>
        ${this._error
          ? html`<div>${this._t(this._error)}</div>`
          : !this._corpora
            ? html`<div>…</div>`
            : this._corpus
              ? this._renderCorpus(this._corpus)
              : this._renderSummary(this._corpora)}
      </div>
    </ha-card>`;
  }

  private _renderLanguage(change: () => void) {
    return html`<label>
      <span>${this._t("language")}</span>
      <select
        @change=${(ev: Event) => {
          this._language = (ev.target as HTMLSelectElement).value;
          change();
        }}
      >
        ${LANGUAGES.map(
          (l) =>
            html`<option value=${l} ?selected=${l === this._language}>
              ${this._t(`lang_${l}` as ValidationKey)}
            </option>`,
        )}
      </select>
    </label>`;
  }

  private _renderSummary(corpora: Corpus[]) {
    return html`
      ${this._renderLanguage(() => undefined)}
      ${this._allowed ? nothing : html`<div class="sub">${this._t("not_allowed")}</div>`}
      ${MODULES.map((module) => {
        const rows = corpora.filter((c) => c.module === module);
        return rows.length
          ? html`<div class="module">${this._t(`module_${module}` as ValidationKey)}</div>
              ${rows.map((c) => this._renderRow(c))}`
          : nothing;
      })}
    `;
  }

  private _renderRow(corpus: Corpus) {
    const counts = corpus.languages[this._languageOf(corpus)];
    const done = counts ? counts.validated + counts.source : 0;
    const total = counts?.total;
    // Reviewed contents, in a lighter shade: a teacher still has to approve them
    const share = (n: number) => (total ? (100 * n) / total : 0);
    return html`<button
      class="row"
      ?disabled=${!this._allowed || !counts}
      @click=${() => this._open(corpus)}
    >
      <span class="name">${this._name(corpus)}</span>
      <span class="count"
        >${!counts
          ? "—"
          : total
            ? this._t("progress", { done, total })
            : this._t("checked", { done: done + counts.reviewed })}</span
      >
      ${total
        ? html`<span class="bar" aria-hidden="true"
            ><span class="ok" style="width:${share(done)}%"></span
            ><span class="half" style="width:${share(counts.reviewed)}%"></span
          ></span>`
        : nothing}
    </button>`;
  }

  private _renderCorpus(corpus: Corpus) {
    return html`
      <div class="head">
        <button @click=${() => this._close()}>${this._t("back")}</button>
        <span class="name">${this._name(corpus)}</span>
      </div>
      ${corpus.module === "tajweed" ? nothing : this._renderLanguage(() => void this._loadItems())}
      ${corpus.module === "tafsir"
        ? html`<label>
            <span>${this._t("surah")}</span>
            <select
              @change=${(ev: Event) => {
                this._surah = Number((ev.target as HTMLSelectElement).value);
                void this._loadItems();
              }}
            >
              ${this._surahs.map(
                (s) =>
                  html`<option value=${s.number} ?selected=${s.number === this._surah}>
                    ${s.number}. ${s.name} · ${s.name_ar}
                  </option>`,
              )}
            </select>
          </label>`
        : nothing}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._remainingOnly}
          @change=${(ev: Event) => {
            this._remainingOnly = (ev.target as HTMLInputElement).checked;
            if (!this._current && this._shown[0]) void this._show(this._shown[0].key);
          }}
        />
        <span>${this._t("remaining_only")}</span>
      </label>
      ${this._renderWalk(corpus)}
    `;
  }

  private _renderWalk(corpus: Corpus) {
    if (!this._items) return html`<div>…</div>`;
    if (!this._items.length) return html`<div>${this._t("empty")}</div>`;
    const shown = this._shown;
    if (!shown.length) return html`<div class="ok-text">✓ ${this._t("all_done")}</div>`;
    const at = shown.findIndex((i) => i.key === this._current);
    return html`
      <div class="nav">
        <button ?disabled=${at <= 0} @click=${() => this._show(shown[at - 1]?.key)}>
          ${this._t("previous")}
        </button>
        <select
          aria-label=${this._t("choose")}
          .value=${this._current ?? ""}
          @change=${(ev: Event) => this._show((ev.target as HTMLSelectElement).value)}
        >
          ${shown.map(
            (i) =>
              html`<option value=${i.key} ?selected=${i.key === this._current}>
                ${TRUSTED.includes(i.status) ? "✓ " : ""}${i.title}
              </option>`,
          )}
        </select>
        <button
          ?disabled=${at < 0 || at >= shown.length - 1}
          @click=${() => this._show(shown[at + 1]?.key)}
        >
          ${this._t("next")}
        </button>
      </div>
      <div class="sub center">${this._t("position", { n: at + 1, total: shown.length })}</div>
      ${this._detail ? this._renderDetail(this._detail) : html`<div>…</div>`}
      ${this._current
        ? html`<halaqa-validation
            expanded
            .hass=${this.hass}
            .items=${[{ key: this._current, language: this._languageOf(corpus) }]}
            @halaqa-validation-changed=${this._changed}
          ></halaqa-validation>`
        : nothing}
    `;
  }

  private _renderDetail(d: Detail) {
    const { theme } = d;
    const dir = d.language === "ar" ? "rtl" : "ltr";
    return html`
      ${d.verses && theme
        ? html`<p
            class="ar page"
            lang="ar"
            dir="rtl"
            style="background:${theme.background ?? "none"};color:${theme.text_color ?? "inherit"}"
          >
            ${d.verses.map(
              (v) =>
                html`${v.segments.map(([text, rule]) => {
                  const color = rule ? theme.colors[rule] : null;
                  return color ? html`<span style="color:${color}">${text}</span>` : text;
                })}<span>&nbsp;۝${arabicNumber(v.ayah)} </span>`,
            )}
          </p>`
        : nothing}
      ${d.text_ar ? html`<p class="ar" lang="ar" dir="rtl">${d.text_ar}</p>` : nothing}
      ${d.text ? html`<p class="tr" lang=${d.language} dir="ltr">${d.text}</p>` : nothing}
      ${d.items?.length
        ? html`<ol lang=${d.language} dir=${dir}>
            ${d.items.map((i) => html`<li>${i}</li>`)}
          </ol>`
        : nothing}
      ${d.explanation
        ? html`<details>
            <summary>${this._t("explanation")}</summary>
            <p class="tr" lang=${d.language} dir=${dir}>${d.explanation}</p>
          </details>`
        : nothing}
      ${d.notes_ar?.length
        ? html`<details>
            <summary>${this._t("notes_ar")}</summary>
            <ul lang="ar" dir="rtl">
              ${d.notes_ar.map((n) => html`<li>${n}</li>`)}
            </ul>
          </details>`
        : nothing}
    `;
  }

  static styles = css`
    ha-card {
      overflow: hidden;
    }
    .content {
      padding: 12px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub,
    .count,
    summary,
    label {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .center {
      text-align: center;
    }
    .module {
      font-weight: 500;
      margin-top: 8px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    select {
      font: inherit;
      min-width: 0;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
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
      cursor: default;
      opacity: 0.6;
    }
    .row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 6px 12px;
      text-align: start;
      border-radius: 12px;
      padding: 10px 12px;
    }
    .bar {
      grid-column: 1 / -1;
      display: flex;
      height: 6px;
      border-radius: 3px;
      overflow: hidden;
      background: var(--divider-color, #ddd);
    }
    .ok {
      background: var(--success-color, #43a047);
    }
    .half {
      background: var(--success-color, #43a047);
      opacity: 0.45;
    }
    .ok-text {
      color: var(--success-color, #43a047);
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .name {
      font-weight: 500;
    }
    .nav {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 8px;
    }
    .ar {
      font-family: "${unsafeCSS(FONT_FAMILY)}", "Amiri Quran", "Amiri", serif;
      font-size: 22px;
      line-height: 2;
      margin: 0;
      white-space: pre-line;
    }
    .page {
      white-space: normal;
      padding: 8px 12px;
      border-radius: 8px;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
    ol,
    ul {
      margin: 0;
      padding-inline-start: 24px;
    }
    summary {
      cursor: pointer;
    }
  `;
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "halaqa-validation-card")) {
  window.customCards.push({
    type: "halaqa-validation-card",
    name: "Halaqa Validation",
    get description() {
      const hass = (document.querySelector("home-assistant") as { hass?: HomeAssistant } | null)
        ?.hass;
      return vt(hass?.locale?.language ?? hass?.language ?? navigator.language, "description");
    },
    preview: false,
    documentationURL: "https://github.com/lunarok/ha-halaqa",
  });
}
