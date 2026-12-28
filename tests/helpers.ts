// Shared test helpers: parse rendered pages, and the pages themselves.
import { JSDOM } from "jsdom";
import { STYLES } from "../src/content/index.ts";
import { landingPage } from "../src/pages/landing.ts";
import { stylePage } from "../src/pages/style.ts";

export const doc = (html: string): Document => new JSDOM(html).window.document;

/** Every page of the site, keyed by its path. */
export const PAGES: Record<string, string> = Object.fromEntries([
  ["/", landingPage()],
  ...STYLES.map((s) => [`/styles/${s.slug}/`, stylePage(s)]),
]);
