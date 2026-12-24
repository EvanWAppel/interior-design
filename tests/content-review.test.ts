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

test("covers the timeline, every card and every outbound link", () => {
  const text = generate();
  expect(text).toContain("<!-- timeline:Global Village -->");
  expect(text.match(/<!-- about:/g)).toHaveLength(17);
  expect(text).toContain("<!-- link:https://cari.institute/aesthetics/global-village-coffeehouse -->");
  expect(text.match(/<!-- link:/g)!.length).toBeGreaterThan(17 + 3);
});
