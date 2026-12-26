// Every style is complete, with the same template fields (D-010), and its drawing exists.
import { existsSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { STYLES } from "../src/content/index.ts";
import { NEW_STYLES } from "../src/content/new-styles.ts";
import { SCENES } from "../src/scenes.ts";
import { LIGHT } from "../src/rooms.ts";

const HEX = /^#[0-9a-f]{6}$/;

test("23 styles with unique names and slugs, ordered by first appearance", () => {
  expect(STYLES).toHaveLength(23);
  expect(new Set(STYLES.map((s) => s.slug)).size).toBe(23);
  expect(new Set(STYLES.map((s) => s.name)).size).toBe(23);
  const starts = STYLES.map((s) => s.start ?? 9999);
  expect(starts).toEqual([...starts].sort((a, b) => a - b));
});

test("mid-century modern and the four new styles are in", () => {
  const names = STYLES.map((s) => s.name);
  for (const n of ["Mid-century modern", "Bauhaus", "Art Nouveau", "1970s", "Wabi-sabi", "Global Village"]) expect(names).toContain(n);
});

describe.each(STYLES.map((s) => [s.name, s] as const))("%s", (_, s) => {
  test("required fields", () => {
    expect(s.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const f of [s.era, s.summary]) expect(f.trim().length).toBeGreaterThan(3);
    expect(s.tells.length).toBeGreaterThanOrEqual(4);
    expect(s.materials.length).toBeGreaterThanOrEqual(3);
    expect(s.links.length).toBeGreaterThanOrEqual(1);
  });
  test("palette: at least six valid colours, named", () => {
    expect(s.palette.length).toBeGreaterThanOrEqual(6);
    for (const c of s.palette) {
      expect(c.hex).toMatch(HEX);
      expect(c.name.length).toBeGreaterThan(0);
    }
    expect(s.tile.bg).toMatch(HEX);
  });
  test("peak years are ordered and end by 2026", () => {
    if (s.start === null || s.end === null) return;
    expect(s.start).toBeLessThanOrEqual(s.end);
    expect(s.end).toBeLessThanOrEqual(2026);
  });
  test("has a room drawing", () => {
    if ("scene" in s.room) {
      expect(SCENES[s.room.scene], s.room.scene).toBeTypeOf("function");
      expect(LIGHT[s.room.scene], s.room.scene).toBeDefined();
    } else expect(existsSync(`src/rooms/${s.room.file}`)).toBe(true);
    for (const p of s.pieces ?? []) if (p.sketch) expect(existsSync(`src/rooms/pieces/${p.sketch}`), p.sketch).toBe(true);
  });
  test("links are https", () => {
    for (const u of [...s.links.map((l) => l.url), ...(s.pieces ?? []).map((p) => p.url), ...(s.sources ?? []).map((x) => x.url)]) expect(new URL(u).protocol, u).toBe("https:");
  });
});

test("every new style cites its sources (D-011)", () => {
  expect(NEW_STYLES).toHaveLength(4);
  for (const s of NEW_STYLES) expect(s.sources?.length ?? 0, s.name).toBeGreaterThanOrEqual(8);
});
