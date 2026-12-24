/** Shapes returned by the Halaqa WebSocket API (custom_components/halaqa/websocket.py). */

export type Run = [text: string, rule: string | null];

export interface PageVerse {
  surah: number;
  ayah: number;
  basmala: Run[] | null;
  segments: Run[];
}

export interface Chapter {
  number: number;
  name_ar: string;
  name: string;
  ayahs: number;
}

export interface Theme {
  id: string;
  colors: Record<string, string | null>;
  source: string;
  legend: Record<string, string>;
  background: string | null;
  text_color: string | null;
}

export interface Khatm {
  position: number;
  next_page: number | null;
  portion_from_page: number | null;
  portion_to_page: number | null;
  /** page, hizb or juz. */
  unit: string;
  portion_from_unit: number | null;
  portion_to_unit: number | null;
  /** Exact limits ("2:75"), for hizb; no first verse when resuming inside one. */
  portion_from_verse: string | null;
  portion_to_verse: string | null;
  done_today: boolean;
  progress: number;
  finished: string | null;
}

export interface Learner {
  subentry_id: string;
  name: string;
  user_id: string;
  device_id: string | null;
  progress_entity_id: string | null;
  tajweed_theme: string;
  khatm: Khatm | null;
  is_current_user?: boolean;
}

export interface TranslationInfo {
  key: string;
  language: string;
  title: string;
  version: string | null;
  last_update: number | null;
  source: string;
  source_url: string;
  state?: string;
}

export interface PageTranslation {
  key: string;
  state: "ready" | "downloading" | "missing" | "error";
  progress?: number;
  total?: number;
  error?: string;
  info?: TranslationInfo;
  /** One [text, footnotes] per verse of the page, verbatim. */
  verses?: Array<[string, string]>;
}

export interface TafsirEntry {
  surah: number;
  from: number;
  to: number;
  text: string;
  /** False for a machine translation not reviewed yet. */
  reviewed: boolean;
  lang: string;
}

export interface PageTafsir {
  info: {
    id: string;
    title_ar: string;
    title: string;
    author: string;
    source: string;
    source_url: string;
    licence: string;
  };
  lang: string;
  state: "ready" | "error";
  /** Surahs shown in Arabic because they are not translated yet. */
  fallback: number[];
  entries: TafsirEntry[];
}

export interface PageResult {
  translation: PageTranslation | null;
  tafsir?: PageTafsir | null;
  page: number;
  page_count: number;
  juz: number;
  /** Hizb that start on this page: first verse ("2:75") -> number. */
  hizb_starts: Record<string, number>;
  chapters: Chapter[];
  verses: PageVerse[];
  theme: Theme;
  learner: Learner | null;
  attribution: string;
}

export interface IndexResult {
  page_count: number;
  surahs: Array<{
    number: number;
    name_ar: string;
    name: string;
    start_page: number;
    end_page: number;
  }>;
  juz_start_pages: number[];
}

export interface HalaqaCardConfig {
  type: string;
  learner?: string;
  theme?: string;
  font_size?: number;
  height?: number;
  translation?: string;
  /** jalalayn or ibn_kathir; none when absent. */
  tafsir?: string;
  /** ar, fr, en or id (default: Home Assistant's language, else Arabic). */
  tafsir_lang?: string;
  /** collapsed (default) or expanded. */
  tafsir_display?: string;
  show_legend?: boolean;
  header?: string;
  show_name?: boolean;
  /** Record, download and share (default true). */
  recording?: boolean;
}

/** The parts of the Home Assistant frontend object the card uses. */
export interface HomeAssistant {
  language: string;
  locale?: { language: string };
  states: Record<string, { state: string; last_updated: string }>;
  user?: { id: string; name: string };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  /** fetch() with the user's access token (authenticated Home Assistant API). */
  fetchWithAuth(path: string, init?: RequestInit): Promise<Response>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ): Promise<unknown>;
}
