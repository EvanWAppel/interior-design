// Link previews: Open Graph and Twitter tags on every page, with an image at the right size.
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { PAGES, doc } from "./helpers.ts";

const SITE = "https://interior-design.evanappel.me";

describe.each(Object.entries(PAGES))("%s", (path, html) => {
  const d = doc(html);
  const meta = (k: string) => d.querySelector(`meta[property="${k}"], meta[name="${k}"]`)?.getAttribute("content");
  test("Open Graph and Twitter tags", () => {
    expect(meta("og:type")).toBe("website");
    expect(meta("og:url")).toBe(SITE + path);
    expect(meta("og:title")).toBe(d.title);
    expect(meta("og:description")!.length).toBeGreaterThan(50);
    expect(meta("description")).toBe(meta("og:description"));
    expect(meta("og:image")).toBe(`${SITE}/og.png`);
    expect(meta("twitter:card")).toBe("summary_large_image");
  });
});

test("preview image is 1200×630 and shipped from public/", () => {
  const png = readFileSync("public/og.png");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});
