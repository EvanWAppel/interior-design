// The built site (prerender + vite build): every page ships, every asset it names exists, no
// scripts, no data: URIs, and the stylesheet ships as written.
import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build } from "vite";
import { beforeAll, describe, expect, test } from "vitest";
import { STYLES } from "../src/content/index.ts";
import { prerender } from "../scripts/prerender.ts";

let dir: string;
let html: string[];
beforeAll(async () => {
  // Its own site/ and dist/ in temp, so a running dev server or build is never disturbed.
  const site = mkdtempSync(join(tmpdir(), "interior-design-site-"));
  prerender(site);
  dir = mkdtempSync(join(tmpdir(), "interior-design-dist-"));
  process.env.SITE_ROOT = site;
  try {
    await build({ configFile: resolve("vite.config.ts"), logLevel: "silent", build: { outDir: dir, emptyOutDir: true } });
  } finally {
    delete process.env.SITE_ROOT;
  }
  html = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html"));
}, 60_000);

test("the landing page and one page per style", () => {
  expect(html.sort()).toEqual(["index.html", ...STYLES.map((s) => `styles/${s.slug}/index.html`)].sort());
});

describe("every built page", () => {
  test("names only assets that exist, and no scripts or data: URIs", () => {
    for (const f of html) {
      const text = readFileSync(join(dir, f), "utf8");
      expect(text, f).not.toMatch(/<script/);
      expect(text, f).not.toContain("data:");
      for (const [, u] of text.matchAll(/(?:src|href)="(\/[^"#]*)"/g)) {
        if (u === "/" || u.startsWith("/styles/")) {
          expect(readdirSync(join(dir, u)), `${f} → ${u}`).toContain("index.html");
          continue;
        }
        expect(readdirSync(join(dir, u.split("/").slice(1, -1).join("/"))), `${f} → ${u}`).toContain(u.split("/").pop());
      }
    }
  });
});

test("ships public/ alongside the pages: _headers and the preview image", () => {
  for (const f of ["_headers", "og.png"]) expect(readdirSync(dir), f).toContain(f);
});

test("one stylesheet, byte-identical to src/site.css (D-007)", () => {
  const css = readdirSync(join(dir, "assets")).filter((f) => f.endsWith(".css"));
  expect(css).toHaveLength(1);
  expect(readFileSync(join(dir, "assets", css[0]), "utf8").trim()).toBe(readFileSync("src/site.css", "utf8").trim());
});

test("src/ makes no network calls and touches no storage", () => {
  for (const f of readdirSync("src", { recursive: true, encoding: "utf8" })) {
    if (!/\.(ts|css)$/.test(f)) continue;
    const code = readFileSync(join("src", f), "utf8");
    expect(code, f).not.toMatch(/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|indexedDB)\b/);
    expect(code, f).not.toMatch(/@import|url\(\s*["']?https?:/);
  }
});
