import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { FILE, generate } from "../scripts/content-review.ts";

const untick = (s: string) => s.replace(/^- \[x\]/gm, "- [ ]");

test("CONTENT-REVIEW.md is current (run npm run content-review)", () => {
  expect(untick(readFileSync(FILE, "utf8"))).toBe(untick(generate()));
});

test("ticks survive regeneration; a changed fact or [X]/CRLF is handled", () => {
  const fresh = generate();
  const row = fresh.split("\n").find((l) => l.includes("<!-- timeline:Art Deco "))!;
  const ticked = row.replace("- [ ]", "- [x]");
  expect(generate(fresh.replace(row, ticked))).toContain(ticked);
  expect(generate(fresh.replace(row, ticked.replace(/ [0-9a-f]{8} -->$/, " 00000000 -->")))).toContain(row);
  expect(generate(fresh.replace(row, ticked.replace("- [x]", "- [X]")))).toContain(ticked);
  expect(generate(fresh.replace(row, ticked).replace(/\n/g, "\r\n"))).toContain(ticked);
});

test("row keys are unique", () => {
  const keys = [...generate().matchAll(/<!-- (.+) -->$/gm)].map((m) => m[1]);
  expect(new Set(keys).size).toBe(keys.length);
});

test("covers every style, and drafted rows carry their sources", () => {
  const text = generate();
  expect(text.match(/^## /gm)!.length).toBe(23 + 3);
  expect(text).toMatch(/\*\*Bauhaus\*\* story: .* · sources: <https:\/\//);
});
