// Golden parity (D-005): the port must render exactly what the frozen original renders.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, test } from "vitest";
import { ORIGINAL, renderOriginal, renderPort, type Snapshot } from "./helpers.ts";

// sha256 of the artifact as imported (commit dd0c42b). The baseline must never drift.
const ORIGINAL_SHA = "f0880cc2e33cdde31025f3b912f5479f59c793c8dc1d7d936599047848dcc413";

// Head elements the port adds on purpose: link-preview metadata (T-11). Nothing else may differ.
const PORT_HEAD_EXTRAS = /^<meta (name="description"|property="og:|name="twitter:)/;

let want: ReturnType<typeof renderOriginal>;
let got: Snapshot;
beforeAll(() => {
  want = renderOriginal();
  got = renderPort();
});

test("frozen original is untouched", () => {
  const sha = createHash("sha256").update(readFileSync(ORIGINAL)).digest("hex");
  expect(sha).toBe(ORIGINAL_SHA);
});

describe("original renders in jsdom", () => {
  // Guards the harness: an empty render would make parity trivially true.
  test("without script errors", () => expect(want.errors).toEqual([]));
  test("17 style cards, 18 timeline rows, 8 swatches", () => {
    const doc = new DOMParser().parseFromString(want.body, "text/html");
    expect(doc.querySelectorAll("#cards article.card")).toHaveLength(17);
    expect(doc.querySelectorAll("#tl .row")).toHaveLength(18);
    expect(doc.querySelectorAll("#gvsw > div")).toHaveLength(8);
  });
});

describe("port matches the original", () => {
  // Section by section first, for a readable diff when parity breaks.
  test.each(["header", "#global-village", "#timeline", "#styles", "footer"])("%s", (sel) => {
    const part = (s: Snapshot) =>
      new DOMParser().parseFromString(s.body, "text/html").querySelector(sel)?.outerHTML;
    expect(part(got)).toBe(part(want));
  });
  test("whole body", () => expect(got.body).toBe(want.body));
  test("CSS is the original's, verbatim", () => expect(got.css.trim()).toBe(want.css.trim()));
  test("head is the original's plus link-preview metadata only", () => {
    expect(got.head.filter((h) => !PORT_HEAD_EXTRAS.test(h))).toEqual(want.head);
  });
});
