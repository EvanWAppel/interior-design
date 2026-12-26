// Colour logic for the Swatchbook: every style page is themed from its own palette, and text
// colours are chosen by WCAG contrast so they stay readable whatever the palette.
import type { Style } from "./content/types.ts";

export const INK = "#141414";
export const PAPER = "#f7f4ee";
/** Body background of style pages. */
export const PAGE = "#f5f3ee";

/** WCAG relative luminance of a #rrggbb colour. */
export function luminance(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`not a #rrggbb colour: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Whichever of ink and paper reads better on `bg`. */
export const textOn = (bg: string): string => (contrast(INK, bg) >= contrast(PAPER, bg) ? INK : PAPER);

const mixBlack = (hex: string, t: number) =>
  "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t)).toString(16).padStart(2, "0")).join("");

/**
 * A background for text in the style's colour: `bg` itself when ink or paper passes 4.5:1 on
 * it, else `bg` darkened in small steps until paper does (a few mid-tone tiles need this).
 */
export function readable(bg: string): { bg: string; text: string } {
  for (let t = 0; t <= 0.6; t += 0.02) {
    const c = t === 0 ? bg : mixBlack(bg, t);
    const text = textOn(c);
    if (contrast(c, text) >= 4.5) return { bg: c, text };
  }
  throw new Error(`no readable shade of ${bg}`);
}

function saturation(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

export interface Theme {
  /** Hero background (the style's tile colour) and its text colour. */
  hero: string;
  heroText: string;
  /** Darkest palette colour: the band behind the palette section, with its text colour. */
  band: string;
  bandText: string;
  /** Most saturated palette colour that holds 3:1 on the page: large numerals and rules. */
  accent: string;
}

export function themeFor(style: Style): Theme {
  const hexes = style.palette.map((s) => s.hex);
  const band = [...hexes].sort((a, b) => luminance(a) - luminance(b))[0];
  const usable = hexes.filter((h) => contrast(h, PAGE) >= 3);
  const accent = usable.length ? [...usable].sort((a, b) => saturation(b) - saturation(a))[0] : INK;
  const bandBg = contrast(textOn(band), band) >= 4.5 ? band : INK;
  const hero = readable(style.tile.bg);
  return { hero: hero.bg, heroText: hero.text, band: bandBg, bandText: textOn(bandBg), accent };
}

/** The most saturated palette colour that reads at 4.5:1 on `bg`, else the better of ink and paper. */
export function vividOn(palette: readonly string[], bg: string): string {
  const ok = palette.filter((h) => contrast(h, bg) >= 4.5);
  return ok.length ? [...ok].sort((a, b) => saturation(b) - saturation(a))[0] : textOn(bg);
}
