// All styles in the guide, in order of appearance (earliest peak first).
import { BASE_STYLES } from "./styles.ts";
import { NEW_STYLES } from "./new-styles.ts";
import type { Style } from "./types.ts";

export type { Style } from "./types.ts";

const byAppearance = (a: Style, b: Style) => (a.start ?? 9999) - (b.start ?? 9999) || a.name.localeCompare(b.name);

export const STYLES: readonly Style[] = [...BASE_STYLES, ...NEW_STYLES].sort(byAppearance);

/** "01", "02" … the style's position in the guide. */
export const numberOf = (s: Style): string => String(STYLES.indexOf(s) + 1).padStart(2, "0");

export const stylePath = (s: Style): string => `/styles/${s.slug}/`;
