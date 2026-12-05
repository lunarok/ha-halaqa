/**
 * Recording, in every Halaqa card (<halaqa-recorder>).
 *
 * The recitation of the text shown (a hifz passage, a khatm page, a hadith,
 * a fiqh unit), or a free recording with a title (a tafsir, a lesson) tied
 * to nothing. Record with the browser's MediaRecorder, listen again, start
 * again or keep. A kept recording is uploaded to Home Assistant
 * (authenticated API, converted there to Ogg/Opus) and listed under the
 * text. « Share » opens the phone's share menu (Web Share API) so the user
 * picks WhatsApp and the contact: the message leaves from the user's own
 * account. Where files cannot be shared, the file is downloaded instead and
 * a wa.me link opens WhatsApp with the text.
 *
 * Recordings are never given a public URL: the audio is fetched with the
 * user's token and played from a local blob.
 */
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { rt, type RecKey } from "./recorder-i18n";
import type { HomeAssistant } from "./types";

/** Long enough for a long surah, small enough to share (about 5 MB). */
const MAX_SECONDS = 15 * 60;
const BITRATE = 48000;
// In order of preference: Ogg/Opus is what WhatsApp voice messages use
// (Firefox); Chrome records webm/Opus, remuxed to Ogg by the integration;
// Safari only records mp4/AAC.
const MIME_TYPES = ["audio/ogg;codecs=opus", "audio/webm;codecs=opus", "audio/webm", "audio/mp4"];

export type RecordingModule = "khatm" | "hifz" | "hadith" | "fiqh";

export interface Recording {
  id: string;
  module: RecordingModule;
  key: string;
  title: string | null;
  page: number | null;
  surah: number | null;
  from_ayah: number | null;
  to_ayah: number | null;
  created: string;
  date: string;
  duration: number | null;
  kind: "new" | "review" | "free";
  grade: "good" | "hesitant" | "forgotten" | null;
  content_type: string;
  recorded_as: string;
  size: number;
  url: string;
}

interface ListResult {
  recordings: Recording[];
  retention: number;
  phone: string | null;
}

/** What the text sent with a file needs to know of a recording. */
type Described = Pick<Recording, "key" | "title" | "created">;

const FREE_KEY = "free";

type Phase = "idle" | "recording" | "recorded" | "saving";

function pickMime(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return MIME_TYPES.find((m) => MediaRecorder.isTypeSupported?.(m));
}

function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function extension(type: string): string {
  if (type.includes("ogg")) return "ogg";
  if (type.includes("webm")) return "webm";
  if (type.includes("mp4") || type.includes("aac")) return "m4a";
  return "audio";
}

/** File names WhatsApp and file managers show: letters, digits and dashes only. */
function safe(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

@customElement("halaqa-recorder")
export class HalaqaRecorder extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  /** The card: its recordings only are listed. */
  @property({ attribute: false }) public module: RecordingModule = "hifz";
  /** The card's « learner » option (a device), else the logged-in user. */
  @property({ attribute: false }) public subentryId?: string;
  /** The text recorded; without it, free recordings and the list of all. */
  @property({ attribute: false }) public passageKey?: string;
  @property({ attribute: false }) public kind: "new" | "review" | "free" = "free";
  @property({ attribute: false }) public learnerName = "";
  /** Surah names, by number, for the text sent with the file. */
  @property({ attribute: false }) public surahName: (surah: number) => string = String;
  /** Name of a hadith or fiqh unit, by key, for the text sent with the file. */
  @property({ attribute: false }) public itemName?: (key: string) => string | undefined;
  /** WhatsApp number of the « Open WhatsApp » link (else the device's, from Home Assistant). */
  @property({ attribute: false }) public ustadhPhone?: string | null;
  /** Test option: also offer to share the file as the browser recorded it. */
  @property({ attribute: false }) public shareOriginal = false;

  @state() private _phase: Phase = "idle";
  @state() private _elapsed = 0;
  @state() private _local?: { blob: Blob; url: string; duration: number };
  @state() private _items: Recording[] = [];
  @state() private _retention = 90;
  @state() private _message?: string;
  @state() private _playing?: { id: string; url: string };
  @state() private _confirm?: string;
  @state() private _shareFailed?: string;
  /** Free recording (lesson, tafsir) while a text is shown. */
  @state() private _free = false;
  @state() private _title = "";
  @state() private _phone: string | null = null;

  private _recorder?: MediaRecorder;
  private _stream?: MediaStream;
  private _chunks: Blob[] = [];
  private _started = 0;
  private _timer?: number;
  /** Downloaded files, so a second tap on « Send » shares at once. */
  private _files = new Map<string, File>();
  private _loadedKey?: string;

  private get _lang(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _t(key: RecKey, vars?: Record<string, string | number>): string {
    return rt(this._lang, key, vars);
  }

  /** Key of what is recorded now: the text, or « free ». */
  private get _key(): string {
    return this.passageKey && !this._free ? this.passageKey : FREE_KEY;
  }

  /** Recordings listed: those of the text, or all those of the card. */
  private get _listKey(): string | undefined {
    return this.passageKey && !this._free ? this.passageKey : undefined;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._cancel();
    this._revokePlaying();
  }

  protected updated(): void {
    const key = `${this.module}|${this.subentryId ?? ""}|${this._listKey ?? ""}`;
    if (this.hass && this._loadedKey !== key) {
      this._loadedKey = key;
      if (this._phase === "recorded") this._discard();
      this._files.clear();
      this._revokePlaying();
      void this._list();
    }
  }

  private async _list(): Promise<void> {
    if (!this.hass) return;
    const msg: Record<string, unknown> = { type: "halaqa/recordings/list", module: this.module };
    if (this.subentryId) msg.subentry_id = this.subentryId;
    const key = this._listKey;
    if (key) msg.key = key;
    try {
      const res = await this.hass.callWS<ListResult>(msg);
      this._items = res.recordings;
      this._retention = res.retention;
      this._phone = res.phone ?? null;
    } catch {
      this._items = [];
    }
  }

  // -- recording ---------------------------------------------------------------

  private async _start(): Promise<void> {
    this._message = undefined;
    this._shareFailed = undefined;
    const mime = pickMime();
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      this._message = this._t("rec_no_mic");
      return;
    }
    try {
      this._stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      const name = (err as DOMException)?.name;
      this._message =
        name === "NotAllowedError" || name === "SecurityError"
          ? this._t("rec_denied")
          : this._t("rec_no_mic");
      return;
    }
    this._chunks = [];
    try {
      this._recorder = new MediaRecorder(
        this._stream,
        mime ? { mimeType: mime, audioBitsPerSecond: BITRATE } : { audioBitsPerSecond: BITRATE },
      );
    } catch {
      this._release();
      this._message = this._t("rec_error");
      return;
    }
    const recorder = this._recorder;
    recorder.addEventListener("dataavailable", (ev) => {
      if (ev.data.size) this._chunks.push(ev.data);
    });
    recorder.addEventListener("stop", () => this._stopped(recorder));
    recorder.addEventListener("error", () => {
      this._message = this._t("rec_error");
      this._cancel();
    });
    recorder.start(1000);
    this._started = Date.now();
    this._elapsed = 0;
    this._phase = "recording";
    this._timer = window.setInterval(() => {
      this._elapsed = (Date.now() - this._started) / 1000;
      if (this._elapsed >= MAX_SECONDS) {
        this._message = this._t("rec_max", { minutes: MAX_SECONDS / 60 });
        this._stop();
      }
    }, 250);
  }

  private _stop(): void {
    window.clearInterval(this._timer);
    if (this._recorder?.state === "recording") this._recorder.stop();
  }

  private _stopped(recorder: MediaRecorder): void {
    if (recorder !== this._recorder) return;
    const duration = (Date.now() - this._started) / 1000;
    this._release();
    const type = recorder.mimeType || this._chunks[0]?.type || "audio/webm";
    const blob = new Blob(this._chunks, { type });
    this._chunks = [];
    this._recorder = undefined;
    if (!blob.size) {
      this._phase = "idle";
      this._message = this._t("rec_error");
      return;
    }
    this._local = { blob, url: URL.createObjectURL(blob), duration };
    this._phase = "recorded";
  }

  private _release(): void {
    window.clearInterval(this._timer);
    this._stream?.getTracks().forEach((t) => t.stop());
    this._stream = undefined;
  }

  /** Stop without keeping anything (card closed, passage changed). */
  private _cancel(): void {
    const recorder = this._recorder;
    this._recorder = undefined;
    if (recorder?.state === "recording") recorder.stop();
    this._release();
    this._discard();
  }

  private _discard(): void {
    if (this._local) URL.revokeObjectURL(this._local.url);
    this._local = undefined;
    this._phase = "idle";
  }

  private async _keep(): Promise<void> {
    const local = this._local;
    if (!this.hass || !local) return;
    this._phase = "saving";
    const key = this._key;
    const form = new FormData();
    form.append("file", local.blob, `recording.${extension(local.blob.type)}`);
    form.append("key", key);
    form.append("module", this.module);
    form.append("duration", String(local.duration));
    form.append("kind", key === FREE_KEY ? "free" : this.kind);
    if (key === FREE_KEY && this._title.trim()) form.append("title", this._title.trim());
    if (this.subentryId) form.append("subentry_id", this.subentryId);
    try {
      const res = await this.hass.fetchWithAuth("/api/halaqa/recordings", {
        method: "POST",
        body: form,
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message ?? String(res.status));
      this._discard();
      this._title = "";
      this._items = [body as Recording, ...this._items];
    } catch (err) {
      this._phase = "recorded";
      this._message = this._t("rec_upload_error", { code: (err as Error).message });
    }
  }

  // -- listening, sharing -------------------------------------------------------

  private async _file(rec: Recording): Promise<File> {
    const cached = this._files.get(rec.id);
    if (cached) return cached;
    const res = await this.hass!.fetchWithAuth(rec.url);
    if (!res.ok) throw new Error(String(res.status));
    const blob = await res.blob();
    const file = new File([blob], this._fileName(rec), {
      type: rec.content_type || blob.type,
    });
    this._files.set(rec.id, file);
    return file;
  }

  private _fileName(rec: Recording): string {
    const parts = [this.learnerName, this._describe(rec), rec.date];
    return `${safe(parts.filter(Boolean).join(" ")).slice(0, 100)}.${extension(rec.content_type)}`;
  }

  /** « Surah Al-Mulk, verses 1-5 », « Page 12 », a hadith's name, a title. */
  private _describe(rec: Described): string {
    if (rec.key === FREE_KEY) return rec.title || this._t("rec_free");
    const m = rec.key.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+)|page:(\d+))$/);
    if (m?.[5]) return this._t("rec_page", { page: m[5] });
    if (m) {
      const surah = this.surahName(Number(m[1] ?? m[2]));
      return m[3]
        ? this._t("rec_surah_verses", { surah, from: m[3], to: m[4] })
        : this._t("rec_surah", { surah });
    }
    return this.itemName?.(rec.key) || rec.title || rec.key;
  }

  private _date(iso: string): string {
    return new Date(iso).toLocaleDateString(this._lang, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  /** « Cédric – Surah Al-Mulk, verses 1-5 – 4 December 2026 » */
  private _text(rec: Described): string {
    return this._t("rec_text", {
      name: this.learnerName,
      passage: this._describe(rec),
      date: this._date(rec.created),
    });
  }

  private async _play(rec: Recording): Promise<void> {
    if (this._playing?.id === rec.id) {
      this._revokePlaying();
      return;
    }
    try {
      const file = await this._file(rec);
      this._revokePlaying();
      this._playing = { id: rec.id, url: URL.createObjectURL(file) };
    } catch (err) {
      this._message = this._t("rec_share_error", { code: (err as Error).message });
    }
  }

  private _revokePlaying(): void {
    if (this._playing) URL.revokeObjectURL(this._playing.url);
    this._playing = undefined;
  }

  private async _share(rec: Recording): Promise<void> {
    this._message = undefined;
    const ready = this._files.has(rec.id);
    let file: File;
    try {
      file = await this._file(rec);
    } catch (err) {
      this._message = this._t("rec_share_error", { code: (err as Error).message });
      return;
    }
    await this._shareFile(file, this._text(rec), rec.id, ready);
  }

  /** Share the browser's own file (webm on Android): to compare in WhatsApp. */
  private async _shareLocal(): Promise<void> {
    const local = this._local;
    if (!local) return;
    const rec = {
      key: this._key,
      title: this._title.trim() || null,
      created: new Date().toISOString(),
    };
    const file = new File([local.blob], `original.${extension(local.blob.type)}`, {
      type: local.blob.type,
    });
    await this._shareFile(file, this._text(rec), "local", true);
  }

  private async _shareFile(file: File, text: string, id: string, ready: boolean): Promise<void> {
    const data: ShareData = { files: [file], text, title: text };
    if (!navigator.canShare?.({ files: [file] }) || !navigator.share) {
      this._shareFailed = id;
      this._message = this._t("rec_share_unavailable");
      return;
    }
    try {
      await navigator.share(data);
      this._shareFailed = undefined;
    } catch (err) {
      const name = (err as DOMException)?.name;
      if (name === "AbortError") return; // closed by the user
      if (name === "NotAllowedError" && !ready) {
        // The download took the tap's « user activation »: the file is now
        // cached, a second tap shares at once.
        this._message = this._t("rec_share_again");
        return;
      }
      this._shareFailed = id;
      this._message = this._t("rec_share_error", { code: name || String(err) });
    }
  }

  private async _download(rec: Recording): Promise<void> {
    try {
      const file = await this._file(rec);
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      this._message = this._t("rec_share_error", { code: (err as Error).message });
    }
  }

  private _whatsapp(rec: Recording): string {
    return `https://wa.me/${this._whatsappPhone}?text=${encodeURIComponent(this._text(rec))}`;
  }

  private get _whatsappPhone(): string | null {
    return this.ustadhPhone || this._phone;
  }

  private async _delete(rec: Recording): Promise<void> {
    if (this._confirm !== rec.id) {
      this._confirm = rec.id;
      return;
    }
    this._confirm = undefined;
    const msg: Record<string, unknown> = {
      type: "halaqa/recordings/delete",
      recording_id: rec.id,
    };
    if (this.subentryId) msg.subentry_id = this.subentryId;
    try {
      await this.hass!.callWS(msg);
      this._items = this._items.filter((r) => r.id !== rec.id);
      this._files.delete(rec.id);
      if (this._playing?.id === rec.id) this._revokePlaying();
    } catch (err) {
      this._message = this._t("rec_share_error", {
        code: (err as { code?: string })?.code ?? String(err),
      });
    }
  }

  // -- rendering -------------------------------------------------------------

  protected render() {
    if (!this.hass) return nothing;
    return html`
      ${this._renderRecorder()}
      ${this._message ? html`<div class="msg">${this._message}</div>` : nothing}
      ${this._renderList()}
    `;
  }

  private _renderRecorder() {
    switch (this._phase) {
      case "recording":
        return html`<div class="row">
          <span class="dot"></span>
          <span>${this._t("rec_recording", { time: clock(this._elapsed) })}</span>
          <button class="main" @click=${() => this._stop()}>⏹ ${this._t("rec_stop")}</button>
        </div>`;
      case "recorded":
      case "saving":
        return html`<div class="col">
          <audio controls preload="metadata" src=${this._local?.url ?? ""}></audio>
          <div class="row">
            <button ?disabled=${this._phase === "saving"} @click=${() => this._discard()}>
              ↺ ${this._t("rec_retry")}
            </button>
            <button
              class="main"
              ?disabled=${this._phase === "saving"}
              @click=${() => this._keep()}
            >
              ${this._phase === "saving" ? this._t("rec_saving") : `✓ ${this._t("rec_keep")}`}
            </button>
            ${this.shareOriginal
              ? html`<button @click=${() => this._shareLocal()}>
                  📤 ${this._t("rec_send_original")}
                </button>`
              : nothing}
          </div>
        </div>`;
      default:
        return html`${this._key === FREE_KEY
            ? html`<input
                class="title"
                type="text"
                maxlength="120"
                .value=${this._title}
                placeholder=${this._t("rec_title")}
                @input=${(ev: Event) => (this._title = (ev.target as HTMLInputElement).value)}
              />`
            : nothing}
          <div class="row">
            <button class="main" @click=${() => this._start()}>
              🎙️ ${this._t(this._key === FREE_KEY ? "rec_free" : "rec_record")}
            </button>
            ${this.passageKey
              ? html`<button class="link" @click=${() => this._toggleFree()}>
                  ${this._t(this._free ? "rec_free_back" : "rec_free_open")}
                </button>`
              : nothing}
          </div>`;
    }
  }

  private _toggleFree(): void {
    this._message = undefined;
    this._free = !this._free;
  }

  private _renderList() {
    const items = this._items;
    if (!items.length) return nothing;
    const label = this._listKey ? "rec_list" : "rec_all";
    return html`<details ?open=${!this._listKey || items.length <= 3}>
      <summary>${this._t(label, { count: items.length })}</summary>
      <ul>
        ${items.map((rec) => this._renderItem(rec))}
      </ul>
      <div class="note">
        ${this._retention > 0
          ? this._t("rec_retention", { days: this._retention })
          : this._t("rec_retention_forever")}
      </div>
    </details>`;
  }

  private _renderItem(rec: Recording) {
    const time = new Date(rec.created).toLocaleString(this._lang, {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
    const passage = this._listKey ? "" : `${this._describe(rec)} · `;
    return html`<li>
      <div class="meta">
        <span>${passage}${time}</span>
        ${rec.duration ? html`<span class="dim">${clock(rec.duration)}</span>` : nothing}
        ${rec.kind !== "free"
          ? html`<span class="tag">${this._t(`rec_${rec.kind}` as RecKey)}</span>`
          : nothing}
        ${rec.grade
          ? html`<span class="tag ${rec.grade}">${this._t(`rec_${rec.grade}` as RecKey)}</span>`
          : nothing}
      </div>
      <div class="row">
        <button @click=${() => this._play(rec)}>
          ${this._playing?.id === rec.id ? "■" : "▶"}
        </button>
        <button class="main" @click=${() => this._share(rec)}>📤 ${this._t("rec_send")}</button>
        ${this._shareFailed === rec.id
          ? html`<button @click=${() => this._download(rec)}>⬇ ${this._t("rec_download")}</button>
              ${this._whatsappPhone
                ? html`<a class="button" href=${this._whatsapp(rec)} target="_blank" rel="noreferrer"
                    >${this._t("rec_whatsapp")}</a
                  >`
                : nothing}`
          : nothing}
        <button class="del" @click=${() => this._delete(rec)}>
          ${this._confirm === rec.id ? this._t("rec_confirm_delete") : "🗑"}
        </button>
      </div>
      ${this._playing?.id === rec.id
        ? html`<audio controls autoplay src=${this._playing.url}></audio>`
        : nothing}
    </li>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .col {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    audio {
      width: 100%;
    }
    button,
    a.button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
      text-decoration: none;
    }
    button.main {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }
    button.link {
      border: none;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      text-decoration: underline;
    }
    input.title {
      box-sizing: border-box;
      width: 100%;
      margin-bottom: 8px;
      padding: 6px 10px;
      font: inherit;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
    }
    button.del {
      border: none;
      color: var(--secondary-text-color);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--error-color, #db4437);
      animation: blink 1s infinite;
    }
    @keyframes blink {
      50% {
        opacity: 0.2;
      }
    }
    .msg {
      margin-top: 6px;
      text-align: center;
      font-size: 0.9em;
      color: var(--warning-color, #b26a00);
    }
    details {
      margin-top: 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    li {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
      font-size: 0.9em;
    }
    .dim,
    .note {
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .note {
      margin-top: 4px;
    }
    .tag {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
    }
    .tag.good {
      background: var(--success-color, #43a047);
      color: #fff;
    }
    .tag.hesitant {
      background: var(--warning-color, #ffa600);
      color: #fff;
    }
    .tag.forgotten {
      background: var(--error-color, #db4437);
      color: #fff;
    }
  `;
}
