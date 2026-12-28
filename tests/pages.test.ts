// The pages: every style reachable, links resolve, nothing loads from unknown hosts, and an
// automated accessibility check passes (colour contrast is covered by theme.test.ts, since
// jsdom has no layout).
import axe from "axe-core";
import { JSDOM } from "jsdom";
import { describe, expect, test } from "vitest";
import { STYLES, stylePath } from "../src/content/index.ts";
import { PAGES, doc } from "./helpers.ts";

const LOAD_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const internal = new Set(Object.keys(PAGES));

test("the landing page links to every style page", () => {
  const d = doc(PAGES["/"]);
  const tiles = [...d.querySelectorAll(".tiles a")].map((a) => a.getAttribute("href"));
  expect(tiles).toEqual(STYLES.map(stylePath));
});

describe.each(Object.entries(PAGES))("%s", (path, html) => {
  const d = doc(html);
  test("one h1, a main landmark, a title and a canonical URL", () => {
    expect(d.querySelectorAll("h1")).toHaveLength(1);
    expect(d.querySelector("main#main")).not.toBeNull();
    expect(d.title.length).toBeGreaterThan(10);
    expect(d.querySelector('link[rel="canonical"]')!.getAttribute("href")).toBe(`https://interior-design.evanappel.me${path}`);
  });
  test("internal links point at real pages and anchors", () => {
    for (const a of d.querySelectorAll("a[href^='/'], a[href^='#']")) {
      const href = a.getAttribute("href")!;
      const [p, hash] = href.startsWith("#") ? [path, href.slice(1)] : href.split("#");
      expect(internal, href).toContain(p);
      if (hash) expect(doc(PAGES[p]).getElementById(hash), href).not.toBeNull();
    }
  });
  test("external links are https and open in a new tab safely", () => {
    for (const a of d.querySelectorAll<HTMLAnchorElement>("a[href^='http']")) {
      expect(new URL(a.href).protocol, a.href).toBe("https:");
      expect(a.target).toBe("_blank");
      expect(a.rel).toContain("noopener");
    }
  });
  test("loads only from self and the font hosts; no scripts", () => {
    expect(d.querySelectorAll("script")).toHaveLength(0);
    for (const el of d.querySelectorAll("link[href], img[src]")) {
      const u = el.getAttribute("href") ?? el.getAttribute("src")!;
      if (el.getAttribute("rel") === "canonical") continue;
      if (u.startsWith("/") && !u.startsWith("//")) continue;
      expect(LOAD_HOSTS, u).toContain(new URL(u).hostname);
    }
  });
  test("passes axe (except colour contrast)", async () => {
    // axe runs inside the page's own window, so it sees that document.
    const dom = new JSDOM(html, { pretendToBeVisual: true, runScripts: "outside-only" });
    dom.window.eval(axe.source);
    const run = (dom.window as unknown as { axe: typeof axe }).axe.run;
    const result = await run(dom.window.document, { rules: { "color-contrast": { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
});
