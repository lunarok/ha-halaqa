/**
 * <halaqa-quiz>: tests what the learner has already learned, in the Hifz,
 * Hadith, Fiqh, Anbiya and Sira cards (custom_components/halaqa/quiz.py makes the questions).
 *
 * The card corrects the answers itself. Lists and texts are recalled from
 * memory, then the learner says what they had: no machine judges a recitation.
 * While a quiz is open, `quiz-open` tells the card to hide its own texts, which
 * could hold the answers.
 */
import { LitElement, css, html, nothing, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { qt, type QuizKey } from "./quiz-i18n";
import type { HomeAssistant } from "./types";

const FONT_FAMILY = "Halaqa Amiri Quran";
const COUNTS = [5, 10, 20];
const TRUSTED = ["validated", "source"];
/** Kinds whose place in the text is the answer: told with the correction only. */
const SECRET_CONTEXT = ["which_surah", "hadith_title", "story"];

interface Question {
  key: string;
  shape: "choice" | "list" | "recall";
  kind: string;
  prompt: string;
  prompt_lang: string;
  context: { name?: string; ayah?: number; number?: number; title?: string };
  options: string[];
  options_lang: string;
  answer: number | null;
  items: string[];
  text: string;
  text_lang: string;
  validation: string;
}

interface PastQuiz {
  date: string;
  questions: number;
  points: number;
}

interface FinishResult {
  questions: number;
  points: number;
  percent: number;
  missed: string[];
  history: PastQuiz[];
}

@customElement("halaqa-quiz")
export class HalaqaQuiz extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property() public module: "hifz" | "hadith" | "fiqh" | "anbiya" | "sira" = "hifz";
  @property() public subentryId?: string;
  /** Language of the texts (hadith, fiqh): by default the learner's. */
  @property() public language?: string;
  @property({ type: Number }) public fontSize = 24;
  /** Name of an item, for the list of what to revise. */
  @property({ attribute: false }) public itemName?: (key: string) => string | undefined;

  @state() private _open = false;
  @state() private _busy = false;
  @state() private _message?: QuizKey;
  @state() private _last?: PastQuiz;
  @state() private _questions: Question[] = [];
  @state() private _index = 0;
  /** Option chosen (choice), or -1 once the answer is shown (list, recall). */
  @state() private _given?: number;
  @state() private _ticked = new Set<number>();
  @state() private _result?: FinishResult;
  @state() private _revised = false;
  private _answers: Array<{ key: string; points: number }> = [];

  private get _lang(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  /** Stories are read, not memorized: no reviews. */
  private get _isStory(): boolean {
    return this.module === "anbiya" || this.module === "sira";
  }

  private _t(key: QuizKey, vars?: Record<string, string | number>): string {
    return qt(this._lang, key, vars);
  }

  private _number(value: number): string {
    return value.toLocaleString(this._lang, { maximumFractionDigits: 1 });
  }

  protected updated(changed: Map<string, unknown>): void {
    // Another learner chosen in the editor: their quiz, not the one in progress
    if (changed.has("subentryId") && changed.get("subentryId") !== undefined) this._close();
  }

  private _call<T>(type: string, data: Record<string, unknown> = {}): Promise<T> {
    const msg: Record<string, unknown> = {
      type: `halaqa/quiz/${type}`,
      module: this.module,
      ...data,
    };
    if (this.subentryId) msg.subentry_id = this.subentryId;
    return this.hass!.callWS<T>(msg);
  }

  private _toggle(open: boolean): void {
    this._open = open;
    this.dispatchEvent(new CustomEvent("quiz-open", { detail: open }));
  }

  private _reset(): void {
    this._questions = [];
    this._answers = [];
    this._index = 0;
    this._given = undefined;
    this._ticked = new Set();
    this._result = undefined;
    this._revised = false;
    this._message = undefined;
  }

  private async _openPanel(): Promise<void> {
    this._reset();
    this._toggle(true);
    try {
      const res = await this._call<{ history: PastQuiz[] }>("history");
      this._last = res.history[0];
    } catch {
      this._message = "quiz_error";
    }
  }

  private _close(): void {
    this._reset();
    if (this._open) this._toggle(false);
  }

  private async _start(count: number): Promise<void> {
    this._reset();
    this._busy = true;
    try {
      const data: Record<string, unknown> = { count };
      if (this.language && this.module !== "hifz") data.language = this.language;
      const res = await this._call<{ state: string; questions: Question[] }>("start", data);
      this._questions = res.questions;
      if (res.state === "empty") {
        this._message = this._isStory ? "quiz_empty_read" : "quiz_empty";
      }
      else if (res.state === "downloading") this._message = "quiz_downloading";
      else if (res.state !== "ready") this._message = "quiz_error";
    } catch {
      this._message = "quiz_error";
    } finally {
      this._busy = false;
    }
  }

  private async _answer(points: number): Promise<void> {
    this._answers.push({ key: this._questions[this._index].key, points });
    this._given = undefined;
    this._ticked = new Set();
    if (this._index + 1 < this._questions.length) {
      this._index += 1;
      return;
    }
    await this._finish();
  }

  private async _finish(): Promise<void> {
    this._busy = true;
    try {
      this._result = await this._call<FinishResult>("finish", { answers: this._answers });
      this._last = this._result.history[0];
    } catch {
      this._message = "quiz_save_error";
      this._questions = [];
    } finally {
      this._busy = false;
    }
  }

  private async _revise(): Promise<void> {
    if (!this._result) return;
    this._busy = true;
    try {
      await this._call("revise", { keys: this._result.missed });
      this._revised = true;
    } catch {
      this._message = "quiz_save_error";
    } finally {
      this._busy = false;
    }
  }

  private _tick(index: number): void {
    const ticked = new Set(this._ticked);
    if (!ticked.delete(index)) ticked.add(index);
    this._ticked = ticked;
  }

  protected render() {
    if (!this.hass) return nothing;
    if (!this._open) {
      return html`<button class="link" @click=${() => this._openPanel()}>
        🎯 ${this._t("quiz_open")}
      </button>`;
    }
    const question = this._questions[this._index];
    return html`<section aria-label=${this._t("quiz_title")}>
      ${this._result
        ? this._renderResult(this._result)
        : question
          ? this._renderQuestion(question)
          : this._renderIntro()}
      ${this._message
        ? html`<div class="sub" role="status">${this._t(this._message)}</div>`
        : nothing}
      <button class="link" @click=${() => this._close()}>
        ${this._t(question && !this._result ? "quiz_quit" : "quiz_close")}
      </button>
    </section>`;
  }

  private _renderCounts() {
    return html`<div class="row">
      ${COUNTS.map(
        (n) => html`<button ?disabled=${this._busy} @click=${() => this._start(n)}>
          ${this._t("quiz_count", { n })}
        </button>`,
      )}
    </div>`;
  }

  private _renderIntro() {
    const last = this._last;
    return html`<div class="title">${this._t("quiz_title")}</div>
      <div class="sub">${this._t(this._isStory ? "quiz_intro_read" : "quiz_intro")}</div>
      ${last
        ? html`<div class="sub">
            ${this._t("quiz_last", {
              date: new Date(last.date + "T00:00:00").toLocaleDateString(this._lang, {
                day: "numeric",
                month: "long",
              }),
              points: this._number(last.points),
              total: last.questions,
            })}
          </div>`
        : nothing}
      ${this._renderCounts()}`;
  }

  /** A text in its own language and direction. */
  private _text(text: string, lang: string, cls = "") {
    const ar = lang === "ar";
    return html`<p
      class="${ar ? "ar" : ""} ${cls}"
      style=${ar ? `font-size:${this.fontSize}px` : nothing}
      lang=${lang || nothing}
      dir=${ar ? "rtl" : "auto"}
    >${text}</p>`;
  }

  private _context(q: Question): string {
    const c = q.context;
    // The name mixes Latin and Arabic letters: isolated, so the rest keeps its order
    if (c.name) {
      return this._t("ctx_verse", { name: `\u2068${c.name}\u2069`, ayah: c.ayah ?? "" });
    }
    if (c.number) return this._t("ctx_hadith", { n: c.number });
    return c.title && c.title !== q.prompt ? c.title : "";
  }

  private _renderQuestion(q: Question) {
    const shown = this._given !== undefined;
    const context = shown || !SECRET_CONTEXT.includes(q.kind) ? this._context(q) : "";
    return html`
      <div class="sub">
        ${this._t("quiz_position", { n: this._index + 1, total: this._questions.length })}
      </div>
      <div class="title">
        ${this._t(`q_${q.kind}` as QuizKey, { n: q.items.length })}
      </div>
      ${context ? html`<div class="sub"><bdi>${context}</bdi></div>` : nothing}
      ${TRUSTED.includes(q.validation)
        ? nothing
        : html`<div class="warn">
            ⚠ ${this._t(q.validation === "reviewed" ? "quiz_reviewed" : "quiz_draft")}
          </div>`}
      ${this._text(q.prompt, q.prompt_lang, "prompt")}
      ${q.shape === "choice" ? this._renderChoice(q) : this._renderFromMemory(q)}
    `;
  }

  private _nextLabel(): string {
    const last = this._index + 1 === this._questions.length;
    return this._t(last ? "quiz_finish" : "quiz_next");
  }

  private _renderFull(q: Question) {
    if (!q.text) return nothing;
    // The next verse is an answer: shown at once. A long text is folded.
    if (q.kind === "next_verse") return this._text(q.text, q.text_lang);
    return html`<details>
      <summary>${this._t("quiz_full")}</summary>
      ${this._text(q.text, q.text_lang, "pre")}
    </details>`;
  }

  private _renderChoice(q: Question) {
    const given = this._given;
    const right = given === q.answer;
    return html`
      <div class="options">
        ${q.options.map((option, i) => {
          const mark =
            given === undefined ? "" : i === q.answer ? "right" : i === given ? "wrong" : "";
          return html`<button
            class="option ${mark}"
            ?disabled=${given !== undefined}
            @click=${() => (this._given = i)}
          >
            ${mark ? html`<span>${mark === "right" ? "✓" : "✗"}</span>` : nothing}
            ${this._text(option, q.options_lang)}
          </button>`;
        })}
      </div>
      ${given === undefined
        ? nothing
        : html`<div class="verdict ${right ? "right" : "wrong"}" role="status">
              ${this._t(right ? "quiz_right" : "quiz_wrong")}
            </div>
            ${this._renderFull(q)}
            <button class="main" ?disabled=${this._busy} @click=${() => this._answer(right ? 1 : 0)}>
              ${this._nextLabel()}
            </button>`}
    `;
  }

  private _renderFromMemory(q: Question) {
    if (this._given === undefined) {
      return html`<button class="main" @click=${() => (this._given = -1)}>
        ${this._t("quiz_show")}
      </button>`;
    }
    if (q.shape === "list") {
      const ar = q.prompt_lang === "ar";
      return html`
        <div class="sub">${this._t("quiz_tick")}</div>
        <div class="options" dir=${ar ? "rtl" : "ltr"}>
          ${q.items.map(
            (item, i) => html`<label class="option">
              <input
                type="checkbox"
                .checked=${this._ticked.has(i)}
                @change=${() => this._tick(i)}
              />
              ${this._text(item, q.prompt_lang)}
            </label>`,
          )}
        </div>
        ${this._renderFull(q)}
        <button
          class="main"
          ?disabled=${this._busy}
          @click=${() => this._answer(this._ticked.size / q.items.length)}
        >
          ${this._ticked.size} / ${q.items.length} · ${this._nextLabel()}
        </button>
      `;
    }
    const grades: Array<[QuizKey, string, number]> = [
      ["quiz_good", "good", 1],
      ["quiz_hesitant", "hesitant", 0.5],
      ["quiz_forgotten", "forgotten", 0],
    ];
    return html`${this._text(q.text, q.text_lang, "pre")}
      <div class="row grades">
        ${grades.map(
          ([label, cls, points]) => html`<button
            class="g ${cls}"
            ?disabled=${this._busy}
            @click=${() => this._answer(points)}
          >
            ${this._t(label)}
          </button>`,
        )}
      </div>`;
  }

  private _renderResult(result: FinishResult) {
    const drafts = this._questions.some((q) => !TRUSTED.includes(q.validation));
    return html`
      <div class="score">
        ${this._t("quiz_result", {
          points: this._number(result.points),
          total: result.questions,
        })}
      </div>
      ${drafts ? html`<div class="warn">⚠ ${this._t("quiz_draft")}</div>` : nothing}
      ${result.missed.length
        ? html`<div>
              <div class="title">${this._t(this._isStory ? "quiz_missed_read" : "quiz_missed")}</div>
              <ul>
                ${result.missed.map(
                  (key) => html`<li><bdi>${this.itemName?.(key) ?? key}</bdi></li>`,
                )}
              </ul>
            </div>
            ${this._isStory // stories have no reviews
              ? nothing
              : this._revised
              ? html`<div class="sub" role="status">✓ ${this._t("quiz_revised")}</div>`
              : html`<button class="main" ?disabled=${this._busy} @click=${() => this._revise()}>
                  ${this._t("quiz_revise")}
                </button>`}`
        : html`<div class="verdict right">${this._t("quiz_all_good")}</div>`}
      <div class="sub">${this._t("quiz_again")}</div>
      ${this._renderCounts()}
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .title {
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .warn {
      font-size: 0.85em;
      color: var(--warning-color, #b26a00);
    }
    p {
      margin: 0;
      line-height: 1.6;
    }
    .pre {
      white-space: pre-line;
    }
    .ar {
      font-family: "${unsafeCSS(FONT_FAMILY)}", "Amiri Quran", "Amiri", serif;
      line-height: 2;
      text-align: right;
    }
    .prompt {
      padding: 4px 0;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
      min-height: 40px;
    }
    button:disabled {
      cursor: default;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .link {
      border: none;
      color: var(--primary-color, #03a9f4);
      align-self: center;
    }
    :host > .link {
      display: block;
      margin: 0 auto;
    }
    .main {
      background: var(--primary-color, #03a9f4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
      align-self: center;
      min-width: 50%;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .row button {
      flex: 1;
      white-space: nowrap;
    }
    .options {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .option {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      box-sizing: border-box;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 10px;
      text-align: start;
      cursor: pointer;
    }
    .option p {
      flex: 1;
    }
    .option input {
      width: 20px;
      height: 20px;
      flex: none;
    }
    .option.right {
      border: 2px solid var(--success-color, #43a047);
    }
    .option.wrong {
      border: 2px solid var(--error-color, #db4437);
    }
    .option.right span,
    .verdict.right {
      color: var(--success-color, #43a047);
    }
    .option.wrong span,
    .verdict.wrong {
      color: var(--error-color, #db4437);
    }
    .verdict {
      font-weight: 500;
      text-align: center;
    }
    .score {
      font-size: 2em;
      text-align: center;
    }
    .g {
      color: #fff;
      border: none;
      font-weight: 500;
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
    ul {
      margin: 4px 0;
      padding-inline-start: 24px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
  `;
}
