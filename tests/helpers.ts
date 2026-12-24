// Renders the frozen original and the TypeScript port into comparable snapshots.
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { mount } from "../src/mount.ts";

export const ORIGINAL = "tests/fixtures/original.html";
export const PORT = "index.html";
export const PORT_CSS = "src/style.css";

export interface Snapshot {
  /** `<body>` markup after the page's script has run, with script elements removed. */
  body: string;
  /** Every `<head>` element except scripts, styles and the port's own stylesheet link. */
  head: string[];
  css: string;
  errors: string[];
}

function strip(doc: Document): void {
  doc.querySelectorAll("script").forEach((s) => s.remove());
}

function headParts(doc: Document): string[] {
  return [...doc.head.children]
    .filter((el) => !["SCRIPT", "STYLE"].includes(el.tagName))
    .filter((el) => !(el.tagName === "LINK" && el.getAttribute("href") === "/src/style.css"))
    .map((el) => el.outerHTML);
}

/** Runs the original's inline script in jsdom, exactly as a browser would at parse time. */
export function renderOriginal(): Snapshot {
  const errors: string[] = [];
  const dom = new JSDOM(readFileSync(ORIGINAL, "utf8"), { runScripts: "dangerously" });
  dom.window.addEventListener("error", (e) => errors.push(String(e.message)));
  const doc = dom.window.document;
  const css = doc.querySelector("style")?.textContent ?? "";
  strip(doc);
  return { body: doc.body.innerHTML, head: headParts(doc), css, errors };
}

/** Loads the port's index.html (scripts off) and runs `mount` against its document. */
export function renderPort(): Snapshot {
  const dom = new JSDOM(readFileSync(PORT, "utf8"));
  const doc = dom.window.document;
  mount(doc);
  strip(doc);
  return { body: doc.body.innerHTML, head: headParts(doc), css: readFileSync(PORT_CSS, "utf8"), errors: [] };
}
