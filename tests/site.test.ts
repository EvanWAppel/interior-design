// Site checks: what the page links to, loads from, and does at runtime.
import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { build } from "vite";
import { beforeAll, describe, expect, test } from "vitest";
import { renderOriginal, renderPort } from "./helpers.ts";

/** Hosts the page may link out to. */
const LINK_HOSTS = ["cari.institute", "en.wikipedia.org", "www.pinterest.com", "www.google.com"];
/** Hosts the page may load resources from (must match the CSP in public/_headers). */
const LOAD_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

const page = () => new DOMParser().parseFromString(renderPort().body, "text/html");

describe("outbound links", () => {
  const links = () => [...page().querySelectorAll("a[href]")].map((a) => a as HTMLAnchorElement);

  test("in-page anchors point at real sections", () => {
    const doc = page();
    const anchors = links().filter((a) => a.getAttribute("href")!.startsWith("#"));
    expect(anchors.length).toBeGreaterThan(0);
    for (const a of anchors) expect(doc.getElementById(a.getAttribute("href")!.slice(1))).not.toBeNull();
  });

  test("external links are https, on known hosts, and open safely", () => {
    const ext = links().filter((a) => !a.getAttribute("href")!.startsWith("#"));
    expect(ext.length).toBeGreaterThan(17);
    for (const a of ext) {
      const url = new URL(a.getAttribute("href")!);
      expect(url.protocol, a.href).toBe("https:");
      expect(LINK_HOSTS, a.href).toContain(url.hostname);
      expect(a.target).toBe("_blank");
      expect(a.rel).toContain("noopener");
    }
  });
});

describe("resources", () => {
  test("head loads only from self and the font hosts", () => {
    const doc = new JSDOM(readFileSync("index.html", "utf8")).window.document;
    const urls = [...doc.querySelectorAll("link[href], script[src]")].map(
      (el) => el.getAttribute("href") ?? el.getAttribute("src")!,
    );
    for (const u of urls) {
      if (u.startsWith("/") && !u.startsWith("//")) continue;
      expect(LOAD_HOSTS, u).toContain(new URL(u).hostname);
    }
  });

  test("src/ makes no network calls and touches no storage", () => {
    for (const f of readdirSync("src", { recursive: true, encoding: "utf8" })) {
      if (!/\.(ts|css)$/.test(f)) continue;
      const code = readFileSync(join("src", f), "utf8");
      expect(code, f).not.toMatch(/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|indexedDB)\b/);
      expect(code, f).not.toMatch(/@import|url\(\s*["']?https?:/);
    }
  });
});

describe("built site (vite build)", () => {
  let dir: string;
  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), "interior-design-dist-"));
    await build({ logLevel: "silent", build: { outDir: dir, emptyOutDir: true } });
  }, 60_000);

  test("minified bundle renders exactly what the original renders", () => {
    const html = readFileSync(join(dir, "index.html"), "utf8");
    const src = /<script type="module" crossorigin src="\/(assets\/[^"]+\.js)"><\/script>/.exec(html)?.[1];
    expect(src).toBeDefined();
    const js = readFileSync(join(dir, src!), "utf8");
    // One self-contained chunk, so it can run as a classic script in jsdom (no module support).
    expect(js).not.toMatch(/^\s*(import|export)\b/m);
    const errors: string[] = [];
    const dom = new JSDOM(html.replace(/<script type="module"[^>]*><\/script>/, ""), { runScripts: "outside-only" });
    dom.window.addEventListener("error", (e) => errors.push(String(e.message)));
    dom.window.eval(js);
    expect(errors).toEqual([]);
    dom.window.document.querySelectorAll("script").forEach((s) => s.remove());
    expect(dom.window.document.body.innerHTML).toBe(renderOriginal().body);
  });

  test("ships public/ alongside the page: _headers and the preview image", () => {
    for (const f of ["_headers", "og.png"]) expect(readdirSync(dir), f).toContain(f);
  });

  test("ships one stylesheet, byte-identical to the original's CSS", () => {
    const css = readdirSync(join(dir, "assets")).filter((f) => f.endsWith(".css"));
    expect(css).toHaveLength(1);
    expect(readFileSync(join(dir, "assets", css[0]), "utf8").trim()).toBe(renderOriginal().css.trim());
  });
});
