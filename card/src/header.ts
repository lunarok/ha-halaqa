/** Header of the Halaqa cards: what is shown above the card's content. */

/**
 * full: module title, the device's person and the progress; title: without
 * the person; progress: the progress line only; none: no header.
 */
export const HEADERS = ["full", "title", "progress", "none"] as const;
export type HeaderMode = (typeof HEADERS)[number];

export interface HeaderConfig {
  header?: string;
  /** Earlier option (0.3.2): false meant « without the person ». */
  show_name?: boolean;
}

export function headerMode(config: HeaderConfig | undefined): HeaderMode {
  const mode = config?.header as HeaderMode | undefined;
  if (mode && (HEADERS as readonly string[]).includes(mode)) return mode;
  return config?.show_name === false ? "title" : "full";
}

/** Throw on an unknown header mode (card configuration check). */
export function checkHeader(config: HeaderConfig): void {
  if (config.header && !(HEADERS as readonly string[]).includes(config.header)) {
    throw new Error(`header must be one of ${HEADERS.join(", ")}`);
  }
}

/** ha-form field of the visual editors. */
export function headerField(label: (mode: HeaderMode) => string) {
  return {
    name: "header",
    selector: {
      select: {
        mode: "dropdown",
        options: HEADERS.map((h) => ({ value: h, label: label(h) })),
      },
    },
  };
}
