import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { FILE, generate } from "../scripts/content-review.ts";

const untick = (s: string) => s.replace(/^- \[x\]/gm, "- [ ]");

test("CONTENT-REVIEW.md is current (run npm run content-review)", () => {
  const file = readFileSync(FILE, "utf8");
  expect(untick(file)).toBe(untick(generate()));
});

test("ticks survive regeneration", () => {
  const fresh = generate();
  const first = fresh.split("\n").find((l) => l.startsWith("- [ ]"))!;
  const regenerated = generate(fresh.replace(first, first.replace("- [ ]", "- [x]")));
  expect(regenerated).toContain(first.replace("- [ ]", "- [x]"));
  expect(regenerated.match(/^- \[x\]/gm)).toHaveLength(1);
});

test("a tick is dropped when the row's text changes, so a changed fact is re-checked", () => {
  const fresh = generate();
  const row = fresh.split("\n").find((l) => l.includes("<!-- timeline:Global Village "))!;
  const ticked = row.replace("- [ ]", "- [x]");
  // A tick recorded against different text (the fact was edited in src/) carries another hash.
  const stale = ticked.replace(/ [0-9a-f]{8} -->$/, " 00000000 -->");
  expect(generate(fresh.replace(row, stale))).toContain(row);
  expect(generate(fresh.replace(row, ticked.replace("- [x]", "- [X]")))).toContain(ticked);
  expect(generate(fresh.replace(row, ticked).replace(/\n/g, "\r\n"))).toContain(ticked);
});

test("row keys are unique", () => {
  const keys = [...generate().matchAll(/<!-- (.+) -->$/gm)].map((m) => m[1]);
  expect(new Set(keys).size).toBe(keys.length);
});

test("covers the timeline, every card and every outbound link", () => {
  const text = generate();
  expect(text).toMatch(/<!-- timeline:Global Village [0-9a-f]{8} -->/);
  expect(text.match(/<!-- about:/g)).toHaveLength(17);
  expect(text).toContain("<!-- link:https://cari.institute/aesthetics/global-village-coffeehouse ");
  expect(text.match(/<!-- link:/g)!.length).toBeGreaterThan(17 + 3);
});
