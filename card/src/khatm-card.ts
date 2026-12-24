/**
 * Halaqa Khatm card (custom:halaqa-khatm-card), the reading card of the khatm
 * module: shows a page of the Madani mushaf with the tajweed
 * colours of the learner's theme, a translated legend, and a « mark as read »
 * button that advances the learner's khatm.
 *
 * The Quranic text comes verbatim from the integration (Tanzil Uthmani text);
 * the card only wraps runs of it in coloured spans.
 */
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "./editor";
import "./recorder";
import { arabicNumber, language, t, type Key } from "./i18n";
import "./validation";
import { checkHeader, headerMode } from "./header";
import type {
  HalaqaCardConfig,
  IndexResult,
  HomeAssistant,
  Khatm,
  PageResult,
  PageVerse,
  Run,
  TafsirEntry,
} from "./types";

const TAFSIR_LANGS = ["ar", "fr", "en", "id"];

const FONT_FAMILY = "Halaqa Amiri Quran";
const DEFAULT_FONT_SIZE = 28;

/** @font-face must live in the document: fonts declared in a shadow root are ignored. */
function loadFont(): void {
  if (document.getElementById("halaqa-font")) return;
  const url = new URL("./fonts/amiri-quran-arabic-400-normal.woff2", import.meta.url);
  const style = document.createElement("style");
  style.id = "halaqa-font";
  style.textContent = `@font-face{font-family:"${FONT_FAMILY}";src:url("${url}") format("woff2");font-display:swap;}`;
  document.head.appendChild(style);
}

type Translations = Record<string, string>;

@customElement("halaqa-khatm-card")
export class HalaqaKhatmCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: HalaqaCardConfig;
  @state() private _data?: PageResult;
  @state() private _error?: Key;
  @state() private _busy = false;
  @state() private _showLegend = false;
  @state() private _translations: Translations = {};
  @state() private _index?: IndexResult;

  private _page?: number;
  private _request = 0;
  private _progressStamp?: string;
  private _translationsLang?: string;

  public static getConfigElement(): HTMLElement {
    return document.createElement("halaqa-khatm-card-editor");
  }

  public static getStubConfig(): Partial<HalaqaCardConfig> {
    return { show_legend: true };
  }

  public setConfig(config: HalaqaCardConfig): void {
    if (config.font_size !== undefined && !(Number(config.font_size) > 0)) {
      throw new Error("font_size must be a positive number");
    }
    checkHeader(config);
    const changed =
      this._config?.learner !== config.learner ||
      this._config?.theme !== config.theme ||
      this._config?.translation !== config.translation ||
      this._config?.tafsir !== config.tafsir ||
      this._config?.tafsir_lang !== config.tafsir_lang;
    this._config = config;
    this._showLegend = config.show_legend !== false;
    if (changed && this.hass) {
      this._page = undefined;
      void this._load();
    }
  }

  public getCardSize(): number {
    return 12;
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
    const lang = this._lang;
    if (lang !== this._translationsLang) {
      this._translationsLang = lang;
      void this._loadTranslations(lang);
    }
    if (!this._data && !this._error && !this._busy) {
      void this._load();
      return;
    }
    // Reload when the learner's progress changes (button, automation, other device).
    const entity = this._data?.learner?.progress_entity_id;
    const stamp = entity ? this.hass.states[entity]?.last_updated : undefined;
    if (stamp && this._progressStamp && stamp !== this._progressStamp) {
      void this._load(this._page);
    }
    this._progressStamp = stamp;
  }

  private get _lang(): string {
    return language(this.hass?.locale?.language ?? this.hass?.language);
  }

  /** The tafsir language: the card's option, else the interface's, else Arabic. */
  private get _tafsirLang(): string {
    const chosen = this._config?.tafsir_lang;
    if (chosen && TAFSIR_LANGS.includes(chosen)) return chosen;
    const ui = this._lang;
    return TAFSIR_LANGS.includes(ui) ? ui : "ar";
  }

  private _t(key: Key, vars?: Record<string, string | number>): string {
    return t(this._lang, key, vars);
  }

  private async _loadTranslations(lang: string): Promise<void> {
    try {
      const res = await this.hass!.callWS<{ resources: Translations }>({
        type: "frontend/get_translations",
        language: lang,
        category: "selector",
        integration: ["halaqa"],
      });
      this._translations = res.resources;
    } catch {
      this._translations = {};
    }
  }

  private _ruleName(rule: string): string {
    return (
      this._translations[`component.halaqa.selector.tajweed_rule.options.${rule}`] ??
      rule
    );
  }

  private async _load(page?: number): Promise<void> {
    if (!this.hass || !this._config) return;
    this._busy = true;
    const request = ++this._request;
    try {
      const msg: Record<string, unknown> = { type: "halaqa/page" };
      if (page) msg.page = page;
      if (this._config.learner) msg.subentry_id = this._config.learner;
      if (this._config.theme) msg.theme = this._config.theme;
      if (this._config.translation) msg.translation = this._config.translation;
      if (this._config.tafsir) {
        msg.tafsir = this._config.tafsir;
        msg.tafsir_lang = this._tafsirLang;
      }
      if (!this._index) {
        this._index = await this.hass.callWS<IndexResult>({ type: "halaqa/index" });
      }
      const data = await this.hass.callWS<PageResult>(msg);
      // Only the latest request wins (a progress update can trigger a reload
      // while the user is already turning the page).
      if (request !== this._request) return;
      const turned = this._data?.page !== data.page;
      this._data = data;
      this._page = data.page;
      if (turned) {
        await this.updateComplete;
        this.shadowRoot?.querySelector(".page")?.scrollTo({ top: 0 });
      }
      this._error = undefined;
      this._pollTranslation(data);
      const entity = data.learner?.progress_entity_id;
      this._progressStamp = entity ? this.hass.states[entity]?.last_updated : undefined;
    } catch (err) {
      if (request !== this._request) return;
      const code = (err as { code?: string })?.code;
      this._error = code === "not_loaded" ? "not_loaded" : "error";
    } finally {
      this._busy = false;
    }
  }

  private _poll?: number;

  /** While a translation downloads, ask again every few seconds. */
  private _pollTranslation(data: PageResult): void {
    window.clearTimeout(this._poll);
    if (data.translation?.state === "downloading" || data.translation?.state === "missing") {
      this._poll = window.setTimeout(() => {
        if (this.isConnected) void this._load(this._page);
      }, 3000);
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._poll);
  }

  private _go(page: number): void {
    if (!this._data || page < 1 || page > this._data.page_count) return;
    void this._load(page);
  }

  private async _markRead(): Promise<void> {
    const data = this._data;
    if (!this.hass || !data?.learner) return;
    const page = data.page;
    const service: Record<string, unknown> = { to_page: page };
    // Without device_id the service acts on the logged-in user; a card pinned
    // to a learner (shared tablet) targets that learner's device.
    if (this._config?.learner && data.learner.device_id) {
      service.device_id = data.learner.device_id;
    }
    // Turn to the next page of the portion once it is marked as read.
    const portionEnd = data.learner.khatm?.portion_to_page ?? page;
    const next = Math.min(page < portionEnd ? page + 1 : page, data.page_count);
    this._page = next;
    this._busy = true;
    try {
      await this.hass.callService("halaqa", "mark_read", service);
      await this._load(next);
    } finally {
      this._busy = false;
    }
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;
    if (this._error) {
      return html`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;
    }
    const data = this._data;
    if (!data) {
      return html`<ha-card><div class="message">…</div></ha-card>`;
    }
    const theme = data.theme;
    const fontSize = Number(this._config.font_size) || DEFAULT_FONT_SIZE;
    const height = Number(this._config.height) || 0;
    const pageStyle = [
      `--halaqa-font-size:${fontSize}px`,
      height ? `--halaqa-page-height:${height}px` : "",
      theme.background ? `--halaqa-page-bg:${theme.background}` : "",
      theme.text_color ? `--halaqa-text:${theme.text_color}` : "",
    ].join(";");

    return html`
      <ha-card>
        ${this._renderTitle(data)} ${this._renderHeader(data)}
        <div class="page ${theme.background ? "themed" : ""}" style=${pageStyle}>
          ${this._renderVerses(data)}
        </div>
        ${this._renderNav(data)} ${this._renderActions(data)} ${this._renderRecorder(data)}
        ${this._renderLegend(data)}
        <halaqa-validation
          class="validation"
          .hass=${this.hass}
          .items=${[{ key: `tajweed:${data.theme.id}:${data.page}`, language: "ar" }]}
        ></halaqa-validation>
        ${this._renderFooter(data)}
      </ha-card>
    `;
  }

  /** Title and progress, as on the other Halaqa cards. */
  private _renderTitle(data: PageResult) {
    const learner = data.learner;
    const mode = headerMode(this._config);
    if (mode === "none") return nothing;
    const k = learner?.khatm;
    const surahs = k
      ? (this._index?.surahs ?? []).filter((s) => s.end_page <= k.position).length
      : 0;
    return html`<div class="top">
      ${mode === "progress"
        ? nothing
        : html`<div class="title">
            ${this._t("title")}${learner && mode === "full" ? html` · ${learner.name}` : nothing}
          </div>`}
      ${k
        ? html`<div class="sub">
            ${this._t("progress", { surahs, pct: k.progress.toFixed(1) })}
          </div>`
        : nothing}
    </div>`;
  }

  /** Surah, juz and page menus: they show where the page is and jump elsewhere. */
  private _renderHeader(data: PageResult) {
    const index = this._index;
    const surah = data.verses[0]?.surah ?? data.chapters[0]?.number;
    const pages = Array.from({ length: data.page_count }, (_, i) => i + 1);
    const go = (ev: Event) => this._go(Number((ev.target as HTMLSelectElement).value));
    return html`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${go} ?disabled=${!index}>
            ${(index?.surahs ?? []).map(
              (s) => html`<option value=${s.start_page} ?selected=${s.number === surah}>
                ${s.number}. ${s.name_ar} · ${s.name}
              </option>`,
            )}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${go} ?disabled=${!index}>
            ${(index?.juz_start_pages ?? []).map(
              (start, i) => html`<option value=${start} ?selected=${i + 1 === data.juz}>
                ${i + 1}
              </option>`,
            )}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${go}>
            ${pages.map(
              (p) => html`<option value=${p} ?selected=${p === data.page}>${p}</option>`,
            )}
          </select>
        </label>
      </div>
    `;
  }

  private _color(run: Run): string | null {
    return run[1] ? this._data!.theme.colors[run[1]] ?? null : null;
  }

  private _renderRuns(runs: Run[]) {
    return runs.map((run) => {
      const color = this._color(run);
      return color
        ? html`<span class="r" style="color:${color}" title=${this._ruleName(run[1]!)}
            >${run[0]}</span
          >`
        : run[0];
    });
  }

  private _renderVerses(data: PageResult) {
    const tr = data.translation;
    if (tr?.state === "ready" && tr.verses) return this._renderBilingual(data, tr.verses);
    if (data.tafsir) {
      // Verse by verse, so that the tafsir sits under the verses it explains.
      const notice =
        tr && tr.state !== "ready"
          ? html`<div class="tr-notice ${tr.state === "error" ? "warn" : ""}">
              ${tr.state === "error"
                ? this._t("translation_error")
                : this._t("downloading", { progress: tr.progress ?? 0, total: tr.total ?? 114 })}
            </div>`
          : nothing;
      return html`${notice}${this._renderBilingual(data)}`;
    }
    const notice =
      tr?.state === "downloading" || tr?.state === "missing"
        ? html`<div class="tr-notice">
            ${this._t("downloading", { progress: tr.progress ?? 0, total: tr.total ?? 114 })}
          </div>`
        : tr?.state === "error"
          ? html`<div class="tr-notice warn">${this._t("translation_error")}</div>`
          : nothing;
    return html`${notice}${this._renderMushaf(data)}`;
  }

  /** Tafsir entries by the verse they follow ("surah:ayah"): the last verse
   * they explain, or the last verse of their surah on this page. */
  private _tafsirPlaces(data: PageResult): Map<string, TafsirEntry[]> {
    const places = new Map<string, TafsirEntry[]>();
    const last = new Map<number, number>();
    for (const v of data.verses) last.set(v.surah, Math.max(last.get(v.surah) ?? 0, v.ayah));
    for (const entry of data.tafsir?.entries ?? []) {
      const ayah = Math.min(entry.to, last.get(entry.surah) ?? entry.to);
      const key = `${entry.surah}:${ayah}`;
      places.set(key, [...(places.get(key) ?? []), entry]);
    }
    return places;
  }

  private _renderTafsir(entry: TafsirEntry) {
    const rtl = entry.lang === "ar";
    const label =
      entry.from === entry.to
        ? this._t("tafsir_verse", { from: entry.from })
        : this._t("tafsir_verses", { from: entry.from, to: entry.to });
    const body = html`
      ${entry.reviewed
        ? nothing
        : html`<p class="machine">${this._t("machine_translation")}</p>`}
      <p class="tafsir-text" lang=${entry.lang} dir=${rtl ? "rtl" : "ltr"}>${entry.text}</p>
    `;
    return html`<details
      class="tafsir"
      ?open=${this._config?.tafsir_display === "expanded"}
    >
      <summary>
        ${label}${entry.reviewed ? nothing : html` <span class="badge">${this._t("machine_badge")}</span>`}
      </summary>
      ${body}
    </details>`;
  }

  /** Verse by verse: the Arabic, then its translation and notes, unchanged,
   * then the tafsir when the card shows one. */
  private _renderBilingual(data: PageResult, translations?: Array<[string, string]>) {
    const chapters = new Map(data.chapters.map((c) => [c.number, c]));
    const lang = data.translation?.info?.language ?? "";
    const places = this._tafsirPlaces(data);
    const fallback = data.tafsir?.fallback ?? [];
    const tafsirNotice =
      data.tafsir?.state === "error"
        ? html`<div class="tr-notice warn">${this._t("tafsir_error")}</div>`
        : fallback.length
          ? html`<div class="tr-notice">${this._t("tafsir_fallback")}</div>`
          : nothing;
    return html`${tafsirNotice}${data.verses.map((verse, i) => {
      const [text, notes] = translations?.[i] ?? ["", ""];
      return html`
        ${verse.ayah === 1
          ? this._renderSurahStart(verse, chapters.get(verse.surah)?.name_ar)
          : nothing}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderHizbStart(data, verse)}${this._renderRuns(verse.segments)}<span class="ayah-end"
              >&nbsp;۝${arabicNumber(verse.ayah)}</span
            >
          </p>
          ${translations
            ? html`<p class="tr" lang=${lang} dir="ltr">
                <span class="tr-num">${verse.surah}:${verse.ayah}</span> ${text}
              </p>`
            : nothing}
          ${notes
            ? html`<details class="notes" lang=${lang} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${notes}</p>
              </details>`
            : nothing}
          ${(places.get(`${verse.surah}:${verse.ayah}`) ?? []).map((e) => this._renderTafsir(e))}
        </div>
      `;
    })}`;
  }

  /** Mushaf layout: the verses run on as in the printed page. */
  private _renderMushaf(data: PageResult) {
    const chapters = new Map(data.chapters.map((c) => [c.number, c]));
    const blocks: unknown[] = [];
    let line: unknown[] = [];
    const flush = () => {
      if (line.length) blocks.push(html`<p class="text" lang="ar" dir="rtl">${line}</p>`);
      line = [];
    };
    for (const verse of data.verses) {
      if (verse.ayah === 1) {
        flush();
        blocks.push(this._renderSurahStart(verse, chapters.get(verse.surah)?.name_ar));
      }
      line.push(
        html`<span class="verse">${this._renderHizbStart(data, verse)}${this._renderRuns(verse.segments)}<span class="ayah-end"
              >&nbsp;۝${arabicNumber(verse.ayah)}</span
            ></span>
            `,
      );
    }
    flush();
    return blocks;
  }

  private _renderSurahStart(verse: PageVerse, name?: string) {
    return html`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${name ?? ""}</div>
      ${verse.basmala
        ? html`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(verse.basmala)}
          </div>`
        : nothing}
    `;
  }

  private _renderNav(data: PageResult) {
    const next = data.learner?.khatm?.next_page;
    return html`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${data.page <= 1 || this._busy}
          @click=${() => this._go(data.page - 1)}
        >
          ›
        </button>
        ${next && next !== data.page
          ? html`<button class="link" @click=${() => this._go(next)}>
              ${this._t("my_page")} (${next})
            </button>`
          : html`<span></span>`}
        <button
          class="icon"
          title=${this._t("next")}
          ?disabled=${data.page >= data.page_count || this._busy}
          @click=${() => this._go(data.page + 1)}
        >
          ‹
        </button>
      </div>
    `;
  }

  private _renderActions(data: PageResult) {
    const learner = data.learner;
    if (!learner) {
      return html`<div class="hint">${this._t("no_learner")}</div>`;
    }
    const k = learner.khatm;
    if (!k) return nothing;
    let status;
    if (k.finished) status = this._t("khatm_done");
    else if (k.done_today) status = `✓ ${this._t("portion_done")}`;
    else if (k.unit === "hizb") status = this._hizbPortion(k);
    else if (k.portion_from_page === k.portion_to_page)
      status = this._t("portion_one", { from: k.portion_from_page ?? "" });
    else
      status = this._t("portion", {
        from: k.portion_from_page ?? "",
        to: k.portion_to_page ?? "",
      });
    const read = data.page <= k.position;
    // The page holds the end of the last hizb read and the start of the next one.
    const shared = read && !k.done_today && data.page === k.next_page;
    return html`
      <div class="actions">
        <div class="status">
          ${headerMode(this._config) === "full" ? html`<span>${learner.name}</span>` : nothing}
          <span>${status}</span>
          <span class="pct">${k.progress.toFixed(1)} %</span>
        </div>
        ${shared
          ? html`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${() => this._go(data.page + 1)}
            >
              ${this._t("hizb_continue", {
                hizb: Object.values(data.hizb_starts)[0] ?? "",
              })}
            </button>`
          : read
            ? html`<div class="read">✓ ${this._t("already_read")}</div>`
            : html`<button
                class="primary"
                ?disabled=${this._busy}
                @click=${() => this._markRead()}
              >
                ${data.page > k.position + 1
                  ? this._t("mark_read_to", { page: data.page })
                  : this._t("mark_read")}
              </button>`}
      </div>
    `;
  }

  /** Today's portion by hizb, with its exact limits. */
  private _hizbPortion(k: Khatm): string {
    const [first, last] = [k.portion_from_unit ?? "", k.portion_to_unit ?? ""];
    return this._t(k.portion_from_verse ? "portion_hizb" : "portion_hizb_rest", {
      units: first === last ? first : `${first}–${last}`,
      start: k.portion_from_verse ?? "",
      from: k.portion_from_page ?? "",
      end: k.portion_to_verse ?? "",
      to: k.portion_to_page ?? "",
    });
  }

  /** Where a hizb starts, for the learners who read by hizb. */
  private _renderHizbStart(data: PageResult, verse: PageVerse) {
    const hizb = data.hizb_starts[`${verse.surah}:${verse.ayah}`];
    if (!hizb || data.learner?.khatm?.unit !== "hizb") return nothing;
    return html`<span class="hizb" lang=${this._lang} dir="auto"
      >${this._t("hizb")} ${hizb}</span
    > `;
  }

  /** Record the reading of the page, or a free recording (a tafsir), and share. */
  private _renderRecorder(data: PageResult) {
    const learner = data.learner;
    if (this._config?.recording === false || !learner) return nothing;
    return html`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"khatm"}
        .subentryId=${this._config?.learner}
        .passageKey=${`quran:page:${data.page}`}
        .learnerName=${learner.name}
      ></halaqa-recorder>
    </div>`;
  }

  /** Every coloured rule of the theme, grouped by colour: the same on every page. */
  private _legendEntries(data: PageResult): Array<[string, string[]]> {
    const groups = new Map<string, string[]>();
    for (const [rule, color] of Object.entries(data.theme.colors)) {
      if (!color) continue;
      const names = groups.get(color) ?? [];
      const name = this._ruleName(rule);
      if (!names.includes(name)) names.push(name);
      groups.set(color, names);
    }
    return [...groups.entries()];
  }

  private _renderLegend(data: PageResult) {
    const entries = this._legendEntries(data);
    const theme = data.theme;
    return html`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${entries.length
          ? html`<ul style=${theme.background ? `background:${theme.background}` : ""}>
              ${entries.map(
                ([color, names]) => html`<li>
                  <span class="swatch" style="background:${color}"></span>
                  <span
                    class="label"
                    style=${theme.text_color ? `color:${theme.text_color}` : ""}
                    title=${theme.legend[color] ?? ""}
                    >${names.join(this._lang === "ar" ? "، " : ", ")}</span
                  >
                </li>`,
              )}
            </ul>`
          : html`<div class="hint">${this._t("no_rule")}</div>`}
      </details>
    `;
  }

  private _renderFooter(data: PageResult) {
    return html`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${data.attribution}</p>
        <p>
          <a href="https://tanzil.net" target="_blank" rel="noreferrer">tanzil.net</a> ·
          <a href="https://github.com/cpfair/quran-tajweed" target="_blank" rel="noreferrer"
            >cpfair/quran-tajweed</a
          >
          · Amiri Quran (SIL OFL 1.1)
        </p>
        ${data.translation?.info
          ? html`<p>
              ${this._t("translation_credit", {
                title: data.translation.info.title,
                version: data.translation.info.version ?? "?",
                source: data.translation.info.source,
              })}
              <a href=${data.translation.info.source_url} target="_blank" rel="noreferrer"
                >${data.translation.info.source}</a
              >
            </p>`
          : nothing}
        ${data.tafsir
          ? html`<p>
                ${this._t("tafsir_credit", {
                  title: data.tafsir.info.title,
                  author: data.tafsir.info.author,
                  source: data.tafsir.info.source,
                  licence: data.tafsir.info.licence,
                })}
                <a href=${data.tafsir.info.source_url} target="_blank" rel="noreferrer"
                  >${data.tafsir.info.source}</a
                >
              </p>
              <p>${this._t("tafsir_translation_credit")}</p>`
          : nothing}
        <p class="warn">${this._t("generated")}</p>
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
    .validation {
      padding: 0 16px;
    }
    .top {
      padding: 12px 16px 0;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      align-items: end;
      gap: 8px;
      padding: 12px 16px 8px;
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
      cursor: pointer;
    }
    .page {
      /* Fixed height (15 lines by default) so the card does not jump from page
         to page; a longer page scrolls inside. */
      height: var(
        --halaqa-page-height,
        calc(var(--halaqa-font-size) * 2.3 * 15 + 16px)
      );
      overflow-y: auto;
      box-sizing: border-box;
      background: var(--halaqa-page-bg);
      color: var(--halaqa-text);
      padding: 8px 16px;
      margin: 0 8px;
      border-radius: 8px;
    }
    .page.themed {
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
    }
    .text,
    .basmala,
    .surah-banner {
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
    .surah-banner {
      text-align: center;
      font-size: calc(var(--halaqa-font-size) * 0.85);
      margin: 12px 0 4px;
      padding: 4px 0;
      border-top: 1px solid currentColor;
      border-bottom: 1px solid currentColor;
      opacity: 0.85;
    }
    .bi {
      padding: 4px 0 10px;
      border-bottom: 1px solid rgba(127, 127, 127, 0.2);
    }
    .bi .text {
      text-align: right;
      text-align-last: auto;
    }
    .tr {
      margin: 2px 0 0;
      font-size: 0.95em;
      line-height: 1.5;
    }
    .tr-num {
      opacity: 0.6;
      font-size: 0.85em;
    }
    .notes {
      padding: 2px 0 0;
      font-size: 0.85em;
      opacity: 0.85;
    }
    .notes p {
      margin: 4px 0;
      white-space: pre-line;
    }
    .tafsir {
      margin: 6px 0 0;
      padding: 4px 8px;
      border-inline-start: 3px solid var(--primary-color, #3b7a57);
      background: rgba(127, 127, 127, 0.06);
      border-radius: 4px;
      font-size: 0.9em;
    }
    .tafsir summary {
      cursor: pointer;
      opacity: 0.8;
    }
    .tafsir .badge {
      font-size: 0.8em;
      padding: 0 6px;
      border-radius: 8px;
      background: rgba(255, 152, 0, 0.2);
    }
    .tafsir-text {
      margin: 4px 0;
      line-height: 1.6;
      white-space: pre-line;
    }
    .tafsir-text[dir="rtl"] {
      font-size: 1.1em;
      line-height: 1.9;
    }
    .machine {
      margin: 4px 0 0;
      font-size: 0.85em;
      font-style: italic;
      opacity: 0.75;
    }
    .tr-notice {
      font-size: 0.9em;
      padding: 6px 0;
      opacity: 0.8;
    }
    .hizb {
      display: inline-block;
      font-family: var(--ha-font-family-body, sans-serif);
      font-size: 12px;
      line-height: 1.6;
      vertical-align: middle;
      padding: 0 8px;
      border: 1px solid currentColor;
      border-radius: 10px;
      opacity: 0.75;
    }
    .ayah-end {
      white-space: nowrap;
    }
    .nav {
      box-sizing: content-box;
      height: 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 16px 0;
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
    button.icon {
      font-size: 1.4em;
      line-height: 1;
      padding: 4px 14px 6px;
    }
    button.link {
      border: none;
      color: var(--primary-color);
    }
    button.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 500;
      width: 100%;
      padding: 10px 16px;
    }
    .rec {
      padding: 4px 16px 8px;
    }
    .actions {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .status {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .status .pct {
      margin-inline-start: auto;
    }
    .read,
    button.primary {
      /* Same height read or not, so the card keeps its size. */
      box-sizing: border-box;
      height: 44px;
    }
    .read {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--success-color, #43a047);
      padding: 6px;
    }
    .hint {
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 8px 16px;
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
    .legend ul {
      list-style: none;
      margin: 4px 0 0;
      padding: 8px;
      border-radius: 6px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 6px 12px;
    }
    .legend li {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9em;
    }
    .swatch {
      flex: none;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
    }
    .warn {
      color: var(--warning-color, #b26a00);
      font-size: 0.85em;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
    .footer a {
      color: var(--primary-color);
    }
  `;
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

/** First name of the card: dashboards saved with it keep working. Not listed in the picker. */
customElements.define("halaqa-card", class extends HalaqaKhatmCard {});

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "halaqa-khatm-card")) {
  window.customCards.push({
    type: "halaqa-khatm-card",
    name: "Halaqa Khatm",
    // A getter, so the card picker shows it in the language of Home Assistant.
    get description() {
      const hass = (document.querySelector("home-assistant") as { hass?: HomeAssistant } | null)
        ?.hass;
      return t(hass?.locale?.language ?? hass?.language ?? navigator.language, "description");
    },
    preview: false,
    documentationURL: "https://github.com/lunarok/ha-halaqa",
  });
}
