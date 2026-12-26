// public/_headers: the CSP must allow what the page loads and nothing it doesn't need.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { PAGES } from "./helpers.ts";

const headers = readFileSync("public/_headers", "utf8");
const csp: Record<string, string[]> = Object.fromEntries(
  /Content-Security-Policy:\s*(.+)/
    .exec(headers)![1]
    .split(";")
    .map((d) => {
      const [k, ...v] = d.trim().split(/\s+/);
      return [k, v];
    }),
);
const pages = Object.values(PAGES);
const sources = [...pages, ...readdirSync("src", { recursive: true, encoding: "utf8" }).filter((f) => /\.(ts|css)$/.test(f)).map((f) => readFileSync(join("src", f), "utf8"))];

test("headers apply to every path", () => {
  expect(headers).toMatch(/^\/\*$/m);
});

test("scripts: self plus the Cloudflare analytics beacon, nothing inline", () => {
  expect(csp["script-src"]).toEqual(["'self'", "https://static.cloudflareinsights.com"]);
  expect(csp["connect-src"]).toEqual(["'self'", "https://cloudflareinsights.com"]);
  for (const html of pages) expect(html).not.toMatch(/<script/);
});

test("no inline event handlers anywhere, since script-src forbids them", () => {
  for (const text of sources) expect(text).not.toMatch(/\son[a-z]+\s*=\s*["'`]/);
});

test("fonts and styles allow Google Fonts and the page's inline styles", () => {
  expect(csp["style-src"]).toEqual(["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"]);
  expect(csp["font-src"]).toEqual(["https://fonts.gstatic.com"]);
  for (const html of pages) expect(html).toContain("https://fonts.googleapis.com/css2");
});

test("locked down otherwise", () => {
  expect(csp["default-src"]).toEqual(["'self'"]);
  expect(csp["img-src"]).toEqual(["'self'"]);
  for (const d of ["frame-ancestors", "base-uri", "form-action", "object-src"]) expect(csp[d], d).toEqual(["'none'"]);
  expect(headers).toMatch(/X-Content-Type-Options: nosniff/);
  expect(headers).toMatch(/Referrer-Policy: strict-origin-when-cross-origin/);
});

test("only content-hashed assets are cached long", () => {
  expect(headers).toMatch(/^\/assets\/\*\n {2}Cache-Control: public, max-age=31536000, immutable$/m);
  expect(headers.match(/Cache-Control/g)).toHaveLength(1);
});
