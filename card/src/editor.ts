/** Visual editor of the Halaqa card (uses Home Assistant's ha-form). */
import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { headerField, headerMode } from "./header";
import { t, type Key } from "./i18n";
import { rt } from "./recorder-i18n";
import type { HalaqaCardConfig, HomeAssistant, Learner, TranslationInfo } from "./types";

const THEMES = ["quran_com", "nuraniyah", "indonesia"];

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<{
      createCardElement(config: Record<string, unknown>): {
        constructor: { getConfigElement?: () => Promise<unknown> };
      };
    }>;
  }
}

/** ha-form is lazy-loaded by the frontend: load a built-in editor to define it. */
async function ensureHaForm(): Promise<void> {
  if (customElements.get("ha-form") || !window.loadCardHelpers) return;
  const helpers = await window.loadCardHelpers();
  const card = helpers.createCardElement({ type: "entities", entities: [] });
  await card.constructor.getConfigElement?.();
}

@customElement("halaqa-khatm-card-editor")
export class HalaqaCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: HalaqaCardConfig;
  @state() private _learners: Learner[] = [];
  @state() private _themeNames: Record<string, string> = {};
  @state() private _quranTranslations: TranslationInfo[] = [];

  public setConfig(config: HalaqaCardConfig): void {
    this._config = config;
  }

  async firstUpdated(): Promise<void> {
    await ensureHaForm();
    if (!this.hass) return;
    try {
      const res = await this.hass.callWS<{ learners: Learner[] }>({
        type: "halaqa/learners",
      });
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
    try {
      const res = await this.hass.callWS<{ resources: Record<string, string> }>({
        type: "frontend/get_translations",
        language: this.hass.language,
        category: "selector",
        integration: ["halaqa"],
      });
      const prefix = "component.halaqa.selector.tajweed_theme.options.";
      this._themeNames = Object.fromEntries(
        THEMES.map((id) => [id, res.resources[prefix + id] ?? id]),
      );
    } catch {
      this._themeNames = {};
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
        selector: {
          select: {
            mode: "dropdown",
            options: THEMES.map((id) => ({ value: id, label: this._themeNames[id] ?? id })),
          },
        },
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
      {
        name: "tafsir",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "", label: t(this.hass?.language, "no_tafsir") },
              { value: "jalalayn", label: t(this.hass?.language, "tafsir_jalalayn") },
              { value: "ibn_kathir", label: t(this.hass?.language, "tafsir_ibn_kathir") },
            ],
          },
        },
      },
      ...(this._config?.tafsir
        ? [
            {
              name: "tafsir_lang",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "", label: "—" },
                    ...(["ar", "fr", "en", "id"] as const).map((l) => ({
                      value: l,
                      label: t(this.hass?.language, `lang_${l}` as Key),
                    })),
                  ],
                },
              },
            },
            {
              name: "tafsir_display",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "collapsed", label: t(this.hass?.language, "tafsir_collapsed") },
                    { value: "expanded", label: t(this.hass?.language, "tafsir_expanded") },
                  ],
                },
              },
            },
          ]
        : []),
      { name: "font_size", selector: { number: { min: 16, max: 64, mode: "box" } } },
      { name: "height", selector: { number: { min: 200, max: 2000, mode: "box" } } },
      { name: "show_legend", selector: { boolean: {} } },
      { name: "recording", selector: { boolean: {} } },
      headerField((h) => t(this.hass?.language, `header_${h}` as Key)),
    ];
  }

  private _label = (field: { name: string }): string =>
    field.name === "recording"
      ? rt(this.hass?.language, "rec_option")
      : t(
      this.hass?.language,
      field.name as
        | "learner"
        | "theme"
        | "translation"
        | "tafsir"
        | "tafsir_lang"
        | "tafsir_display"
        | "font_size"
        | "height"
        | "show_legend"
        | "header",
    );

  private _changed(ev: CustomEvent<{ value: HalaqaCardConfig }>): void {
    const config = { ...ev.detail.value };
    for (const key of [
      "learner",
      "theme",
      "translation",
      "tafsir",
      "tafsir_lang",
      "tafsir_display",
      "font_size",
      "height",
    ] as const) {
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
        show_legend: true,
        recording: true,
        tafsir_display: "collapsed",
        header: headerMode(this._config),
        ...this._config,
      }}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`;
  }
}
