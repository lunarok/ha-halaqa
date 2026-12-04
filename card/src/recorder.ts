/**
 * Recording of the recitation, in the Hifz card (<halaqa-recorder>).
 *
 * Record with the browser's MediaRecorder, listen again, start again or
 * keep. A kept recording is uploaded to Home Assistant (authenticated API,
 * converted there to Ogg/Opus) and listed under the passage. « Send to the
 * teacher » opens the phone's share menu (Web Share API) so the learner
 * picks WhatsApp and the teacher: the message leaves from the learner's own
 * account. Where files cannot be shared, the file is downloaded instead and
 * a wa.me link opens WhatsApp with the text.
 *
 * Recordings are never given a public URL: the audio is fetched with the
 * user's token and played from a local blob.
 */
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { ht, type HifzKey } from "./hifz-i18n";
import type { HomeAssistant } from "./types";

/** Long enough for a long surah, small enough to share (about 5 MB). */
const MAX_SECONDS = 15 * 60;
const BITRATE = 48000;
// In order of preference: Ogg/Opus is what WhatsApp voice messages use
// (Firefox); Chrome records webm/Opus, remuxed to Ogg by the integration;
// Safari only records mp4/AAC.
const MIME_TYPES = ["audio/ogg;codecs=opus", "audio/webm;codecs=opus", "audio/webm", "audio/mp4"];

export interface Recording {
  id: string;
  key: string;
  surah: number;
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
}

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
  /** The card's « learner » option (a hifz device), else the logged-in user. */
  @property({ attribute: false }) public subentryId?: string;
  /** The passage recorded; without it, only the list of all recordings. */
  @property({ attribute: false }) public passageKey?: string;
  @property({ attribute: false }) public kind: "new" | "review" | "free" = "free";
  @property({ attribute: false }) public learnerName = "";
  /** Surah names, by number, for the text sent with the file. */
  @property({ attribute: false }) public surahName: (surah: number) => string = String;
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

  private _recorder?: MediaRecorder;
  private _stream?: MediaStream;
  private _chunks: Blob[] = [];
  private _started = 0;
  private _timer?: number;
  /** Downloaded files, so a second tap on « Send » shares at once. */
  private _files = new Map<string, File>();
  private _loadedKey?: string | null;

  private get _lang(): string | undefined {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _t(key: HifzKey, vars?: Record<string, string | number>): string {
    return ht(this._lang, key, vars);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._cancel();
    this._revokePlaying();
  }

  protected updated(): void {
    const key = this.passageKey ?? null;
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
    const msg: Record<string, unknown> = { type: "halaqa/recordings/list" };
    if (this.subentryId) msg.subentry_id = this.subentryId;
    if (this.passageKey) msg.key = this.passageKey;
    try {
      const res = await this.hass.callWS<ListResult>(msg);
      this._items = res.recordings;
      this._retention = res.retention;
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
    if (!this.hass || !local || !this.passageKey) return;
    this._phase = "saving";
    const form = new FormData();
    form.append("file", local.blob, `recitation.${extension(local.blob.type)}`);
    form.append("key", this.passageKey);
    form.append("duration", String(local.duration));
    form.append("kind", this.kind);
    if (this.subentryId) form.append("subentry_id", this.subentryId);
    try {
      const res = await this.hass.fetchWithAuth("/api/halaqa/recordings", {
        method: "POST",
        body: form,
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message ?? String(res.status));
      this._discard();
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
    const parts = [
      this.learnerName,
      this.surahName(rec.surah),
      rec.from_ayah ? `${rec.from_ayah}-${rec.to_ayah}` : "",
      rec.date,
    ];
    return `${safe(parts.filter(Boolean).join(" "))}.${extension(rec.content_type)}`;
  }

  private _date(iso: string): string {
    return new Date(iso).toLocaleDateString(this._lang, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  /** « Cédric – Surah Al-Mulk, verses 1-5 – 4 December 2026 » */
  private _text(rec: Pick<Recording, "surah" | "from_ayah" | "to_ayah" | "created">): string {
    const surah = this.surahName(rec.surah);
    const passage = rec.from_ayah
      ? this._t("rec_surah_verses", { surah, from: rec.from_ayah, to: rec.to_ayah ?? "" })
      : this._t("rec_surah", { surah });
    return this._t("rec_text", {
      name: this.learnerName,
      passage,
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
    if (!local || !this.passageKey) return;
    const m = this.passageKey.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);
    const rec = {
      surah: Number(m?.[1] ?? m?.[2] ?? 0),
      from_ayah: m?.[3] ? Number(m[3]) : null,
      to_ayah: m?.[4] ? Number(m[4]) : null,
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
    return `https://wa.me/${this.ustadhPhone}?text=${encodeURIComponent(this._text(rec))}`;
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
      ${this.passageKey ? this._renderRecorder() : nothing}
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
        return html`<div class="row">
          <button class="main" @click=${() => this._start()}>🎙️ ${this._t("rec_record")}</button>
        </div>`;
    }
  }

  private _renderList() {
    const items = this._items;
    if (!items.length) return nothing;
    const label = this.passageKey ? "rec_list" : "rec_all";
    return html`<details ?open=${!this.passageKey || items.length <= 3}>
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
    const passage = this.passageKey
      ? ""
      : rec.from_ayah
        ? `${this.surahName(rec.surah)} ${rec.from_ayah}-${rec.to_ayah} · `
        : `${this.surahName(rec.surah)} · `;
    return html`<li>
      <div class="meta">
        <span>${passage}${time}</span>
        ${rec.duration ? html`<span class="dim">${clock(rec.duration)}</span>` : nothing}
        ${rec.kind !== "free" ? html`<span class="tag">${this._t(rec.kind)}</span>` : nothing}
        ${rec.grade ? html`<span class="tag ${rec.grade}">${this._t(rec.grade)}</span>` : nothing}
      </div>
      <div class="row">
        <button @click=${() => this._play(rec)}>
          ${this._playing?.id === rec.id ? "■" : "▶"}
        </button>
        <button class="main" @click=${() => this._share(rec)}>📤 ${this._t("rec_send")}</button>
        ${this._shareFailed === rec.id
          ? html`<button @click=${() => this._download(rec)}>⬇ ${this._t("rec_download")}</button>
              ${this.ustadhPhone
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
