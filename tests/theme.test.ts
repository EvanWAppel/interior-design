import { describe, expect, test } from "vitest";
import { STYLES } from "../src/content/index.ts";
import { PAGE, contrast, luminance, readable, textOn, themeFor, vividOn } from "../src/theme.ts";

test("luminance and contrast follow WCAG", () => {
  expect(luminance("#000000")).toBe(0);
  expect(luminance("#ffffff")).toBe(1);
  expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
  expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  expect(() => luminance("red")).toThrow("not a #rrggbb colour");
});

test("text on a colour is whichever of ink and paper reads better", () => {
  expect(textOn("#ffffff")).toBe("#141414");
  expect(textOn("#14302b")).toBe("#f7f4ee");
});

test("vividOn picks a saturated colour that still passes 4.5:1", () => {
  expect(vividOn(["#14302b", "#d6c08a", "#c9a13d"], "#141414")).toBe("#c9a13d");
  expect(vividOn(["#141414"], "#141414")).toBe("#f7f4ee");
});

test("readable keeps a colour that passes, and darkens one that doesn't just enough", () => {
  expect(readable("#14302b")).toEqual({ bg: "#14302b", text: "#f7f4ee" });
  const gv = readable("#c1562e");
  expect(gv.bg).not.toBe("#c1562e");
  expect(contrast(gv.bg, gv.text)).toBeGreaterThanOrEqual(4.5);
  expect(contrast(gv.bg, "#c1562e")).toBeLessThan(1.25);
});

describe.each(STYLES.map((s) => [s.name, s] as const))("%s theme", (_, s) => {
  const t = themeFor(s);
  test("tile, hero and band text pass 4.5:1", () => {
    const tile = readable(s.tile.bg);
    expect(contrast(tile.bg, tile.text)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t.hero, t.heroText)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t.band, t.bandText)).toBeGreaterThanOrEqual(4.5);
  });
  test("swatch labels pass 4.5:1 on the band", () => {
    expect(contrast(t.bandText, t.band)).toBeGreaterThanOrEqual(4.5);
  });
  test("accent numerals pass 3:1 on the page (large text)", () => {
    expect(contrast(t.accent, PAGE)).toBeGreaterThanOrEqual(3);
  });
});
