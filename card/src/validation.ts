/**
 * State of a content (halaqa-validation), under the texts of every card: who
 * checked it and when. For the people allowed to validate, also the buttons
 * « reviewed », « validated » and « to be corrected ».
 *
 * A draft is only shown to them: the cards say it themselves where it matters
 * (fiqh, tafsir). Fires `halaqa-validation-changed` once a state is recorded.
 */
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { HomeAssistant } from "./types";
import { vt, type ValidationKey } from "./validation-i18n";

export type Status = "draft" | "reviewed" | "validated" | "source";
export const TRUSTED: readonly string[] = ["validated", "source"];

export interface ContentRef {
  key: string;
  language: string;
}

export interface ContentState {
  status: Status;
  trusted: boolean;
  by: string | null;
  date: string | null;
  note: string | null;
  outdated: { status: Status; by: string | null; date: string | null } | null;
}

interface GetResult {
  states: Record<string, Record<string, ContentState>>;
  can_validate: boolean;
  user_name: string | null;
}

/** The teacher's name, typed once on this device. */
const NAME_KEY = "halaqa-validation-by";

@customElement("halaqa-validation")
export class HalaqaValidation extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public items: ContentRef[] = [];
  /** Buttons always visible (review card), instead of folded. */
  @property({ type: Boolean }) public expanded = false;
  @state() private _result?: GetResult;
  @state() private _by?: string;
  @state() private _notes: Record<string, string> = {};
  @state() private _busy = false;
  @state() private _failed = false;

  private _loaded = "";

  protected willUpdate(changed: PropertyValues): void {
    if (!changed.has("items") && !changed.has("hass")) return;
    // The cards make a new array at each render: only its content matters
    const wanted = JSON.stringify(this.items);
    if (!this.hass || wanted === this._loaded) return;
    this._loaded = wanted;
    this._result = undefined;
    this._notes = {};
    this._failed = false;
    void this._load(wanted);
  }

  private async _load(wanted: string): Promise<void> {
    if (!this.items.length || !this.hass) return;
    try {
      const result = await this.hass.callWS<GetResult>({
        type: "halaqa/validation/get",
        keys: [...new Set(this.items.map((i) => i.key))],
        languages: [...new Set(this.items.map((i) => i.language))],
      });
      if (wanted === this._loaded) this._result = result;
    } catch {
      // The text stays readable without its state
    }
  }

  private _t(key: ValidationKey, vars?: Record<string, string | number>): string {
    return vt(this.hass?.locale?.language ?? this.hass?.language, key, vars);
  }

  private get _name(): string {
    return this._by ?? localStorage.getItem(NAME_KEY) ?? this._result?.user_name ?? "";
  }

  private async _set(item: ContentRef, status: Status): Promise<void> {
    if (!this.hass) return;
    const wanted = this._loaded;
    const id = `${item.key} ${item.language}`;
    this._busy = true;
    this._failed = false;
    try {
      const by = this._name.trim();
      const { state: result } = await this.hass.callWS<{ state: ContentState }>({
        type: "halaqa/validation/set",
        ...item,
        status,
        by,
        note: this._notes[id] ?? "",
      });
      if (this._by !== undefined) localStorage.setItem(NAME_KEY, by);
      if (wanted === this._loaded && this._result) {
        const states = { ...this._result.states };
        states[item.key] = { ...states[item.key], [item.language]: result };
        this._result = { ...this._result, states };
        this._notes = { ...this._notes, [id]: "" };
      }
      this.dispatchEvent(
        new CustomEvent("halaqa-validation-changed", {
          detail: { ...item, state: result },
          bubbles: true,
          composed: true,
        }),
      );
    } catch {
      this._failed = true;
    } finally {
      this._busy = false;
    }
  }

  private _label(item: ContentRef): string {
    if (item.key.startsWith("tajweed:")) {
      return this._t("part_tajweed", { page: item.key.split(":")[2] });
    }
    return item.language === "ar"
      ? this._t("part_arabic")
      : this._t("part_translation", {
          lang: this._t(`lang_${item.language}` as ValidationKey),
        });
  }

  private _date(iso: string | null): string {
    if (!iso) return "—";
    const date = new Date(`${iso}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? iso
      : date.toLocaleDateString(this.hass?.locale?.language ?? this.hass?.language);
  }

  private _describe(s: ContentState): string {
    const vars = { by: s.by ?? "", date: this._date(s.date) };
    if (s.status === "source") return this._t("source");
    if (s.status === "draft") return this._t(s.by ? "draft_by" : "draft", vars);
    return this._t(s.by ? s.status : (`${s.status}_plain` as ValidationKey), vars);
  }

  private _renderState(item: ContentRef, s: ContentState) {
    const old = s.outdated;
    return html`<div class="state ${s.status}">
      ${s.trusted ? "✓ " : ""}${this._label(item)}${" · "}${this._describe(s)}
      ${s.note ? html`<div class="note">${this._t("note", { note: s.note })}</div>` : nothing}
      ${old
        ? html`<div class="note">
            ${this._t("outdated", { by: old.by ?? "—", date: this._date(old.date) })}
          </div>`
        : nothing}
    </div>`;
  }

  private _renderForm(found: Array<[ContentRef, ContentState]>) {
    const buttons: Array<[Status, ValidationKey]> = [
      ["validated", "set_validated"],
      ["reviewed", "set_reviewed"],
      ["draft", "set_draft"],
    ];
    return html`
      <label>
        <span>${this._t("by")}</span>
        <input
          type="text"
          maxlength="100"
          .value=${this._name}
          @input=${(ev: Event) => (this._by = (ev.target as HTMLInputElement).value)}
        />
      </label>
      ${found.map(([item, s]) => {
        const id = `${item.key} ${item.language}`;
        return html`<div class="part">
          ${this._renderState(item, s)}
          <textarea
            rows="1"
            maxlength="1000"
            aria-label=${this._t("remark")}
            placeholder=${this._t("remark")}
            .value=${this._notes[id] ?? ""}
            @input=${(ev: Event) =>
              (this._notes = { ...this._notes, [id]: (ev.target as HTMLTextAreaElement).value })}
          ></textarea>
          <div class="buttons">
            ${buttons.map(
              ([status, label]) =>
                html`<button
                  class=${status}
                  ?disabled=${this._busy}
                  @click=${() => this._set(item, status)}
                >
                  ${this._t(label)}
                </button>`,
            )}
          </div>
        </div>`;
      })}
      ${this._failed ? html`<div class="error">${this._t("set_error")}</div>` : nothing}
    `;
  }

  protected render() {
    const result = this._result;
    if (!result) return nothing;
    const found = this.items
      .map((item) => [item, result.states[item.key]?.[item.language]] as const)
      .filter((pair): pair is [ContentRef, ContentState] => !!pair[1]);
    if (!found.length) return nothing;
    if (this.expanded && result.can_validate) return this._renderForm(found);
    const shown = found.filter(([, s]) => s.status === "validated" || s.status === "reviewed");
    return html`
      ${shown.map(([item, s]) => this._renderState(item, s))}
      ${result.can_validate
        ? html`<details>
            <summary>${this._t("review")}</summary>
            ${this._renderForm(found)}
          </details>`
        : nothing}
    `;
  }

  static styles = css`
    :host {
      display: block;
      font-size: 0.9em;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      padding: 4px 0;
    }
    .state {
      color: var(--secondary-text-color);
      overflow-wrap: anywhere;
    }
    .state.validated {
      color: var(--success-color, #43a047);
    }
    .state.draft {
      color: var(--warning-color, #b26a00);
    }
    .note {
      color: var(--primary-text-color);
      white-space: pre-line;
    }
    .part {
      margin-top: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      color: var(--secondary-text-color);
    }
    input,
    textarea {
      font: inherit;
      box-sizing: border-box;
      width: 100%;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      resize: vertical;
    }
    .buttons {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    button {
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      min-height: 40px;
      padding: 4px 8px;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
    }
    button.validated {
      border-color: var(--success-color, #43a047);
      color: var(--success-color, #43a047);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .error {
      color: var(--error-color, #db4437);
    }
  `;
}
