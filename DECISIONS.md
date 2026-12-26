# DECISIONS — the Ledger

The durable *why*. One entry per decision with a **real trade-off** — what was chosen, what was rejected, and why. Append-only; newest at the bottom. The agent drafts the entry; the human confirms it.

> Entries D-001 to D-006 come from the 2026-12-24 interview. D-001 to D-007 confirmed by Evan 2026-12-24.

## D-001 · Host as an assets-only Cloudflare Worker (2026-12-24)
**Chose:** assets-only Worker via Workers Builds (`npm run build`, then `npx wrangler deploy`
serving `dist/`), as power-mix D-008. **Rejected:** Vercel (the usual home for TS frontends).
**Why:** DNS for evanappel.me is on Cloudflare, the sibling interactives use Workers, and the
config lives in `wrangler.jsonc` where the custom domain is reviewed in a PR.

## D-002 · Vite + vanilla strict TypeScript (2026-12-24)
**Chose:** Vite build to `dist/`, strict TS modules, no framework; the page keeps its
string-templated SVG. **Rejected:** `tsc` only with unbundled ES modules (no dev server,
`.js` import suffixes); React (a rewrite that makes markup parity hard to prove); power-mix's
no-build JS + JSDoc (Evan asked for TypeScript). **Why:** TS needs a compile step anyway, and
Vite gives a dev server and shares config with Vitest. The cost is a build in the deploy path.

## D-003 · Node toolchain; drop Python from this repo (2026-12-24)
**Chose:** npm, Vitest + jsdom, ESLint + typescript-eslint, `tsc --noEmit`, prek.
**Rejected:** keeping the scaffold's uv/pytest/ruff/ty. **Why:** the code is TypeScript; one
toolchain beats two. Overrides the house Python rules for this repo only.

## D-004 · Public repo (2026-12-24)
**Chose:** public `EvanWAppel/interior-design` with standard branch protection.
**Rejected:** private. **Why:** a portfolio piece with no secrets.

## D-005 · Port bar is golden-output parity (2026-12-24)
**Chose:** freeze the original and require the TS build to render identical markup and CSS.
**Rejected:** parity with approved fixes; a free redesign. **Why:** a port that also changes
behaviour can't be verified. Bugs found go to the backlog.

## D-006 · Content review via CONTENT-REVIEW.md (2026-12-24)
**Chose:** a generated checklist of timeline ranges, era strings, factual years/names in the
prose and every outbound link, which Evan ticks before the custom domain goes on.
**Rejected:** an automated link check only; no gate. **Why:** the agent doesn't judge the
facts, the list lives in git, and it regenerates when the data changes.

## D-007 · Ship the CSS unminified (2026-12-24)
**Chose:** `build.cssMinify: false`, and a test that the built stylesheet is byte-identical to
the original's. **Rejected:** Vite's default minifier, which lowers `light-dark()` into variable
tricks and rewrites media queries. **Why:** the review found that the minified CSS was
equivalent today, but no test could prove it, and a toolchain upgrade could change it quietly.
The cost is about 1 KB more over the wire after gzip.

> Entries D-008 to D-012 come from the 2026-12-25 redesign interview. Drafts until Evan confirms.

## D-008 · Retire golden parity; new test bar for the redesign (2026-12-25) — draft
**Chose:** drop the byte-parity tests and the frozen-original fixture once the redesign lands;
check data completeness, page builds, links, CSP, automated accessibility and a screenshot
review instead. **Rejected:** keeping parity (impossible: the point is to change the page).
**Why:** parity proved the port; the redesign changes every byte on purpose. Supersedes D-005.

## D-009 · Index plus one pre-rendered page per style (2026-12-25) — draft
**Chose:** a landing page linking to `/styles/<slug>/`, each built to static HTML at build time
from the TypeScript renderers. **Rejected:** one long editorial page (no room per style); an
exploration tool first (more interaction than content to support it); client-side routing
(blank pages without JS, worse link previews). **Why:** every style gets a full page, links
are shareable, and it stays an assets-only Worker.

## D-010 · Neutral voice; every style at equal depth (2026-12-25) — draft
**Chose:** one template for all styles, no featured style, no "avoid" framing.
**Rejected:** keeping Global Village as the lead story; a relationship layer of swaps.
**Why:** the site is now a general exploration rather than a personal style hunt.

## D-011 · Add Bauhaus, Art Nouveau, 1970s and Wabi-sabi (2026-12-25) — draft
**Chose:** four canonical gaps, drafted from cited sources and fact-checked via
CONTENT-REVIEW. **Rejected:** same set only; going broad (30+, past this weekend).
**Why:** they fill real holes in the story (Bauhaus → MCM, Art Nouveau between Victorian and
Deco, the 1970s after MCM, Wabi-sabi under Japandi) at a size that fits the deadline.

## D-012 · Choose the visual direction from mockups (2026-12-25) — draft
**Chose:** 2–3 distinct mockups of the landing page and one style page; Evan picks or mixes.
**Rejected:** building straight to a named direction. **Why:** the goal is a designer's eye;
the agent can't judge looks without a browser, so the human chooses before the build.

## D-013 · Swatchbook direction (2026-12-26) — draft
**Chose:** mockup C, "Swatchbook": a dark shell; each style shown in its own colours and a
typeface that evokes it; style pages themed from the style's palette. **Rejected:** A
Monograph (editorial serif), B Index (Swiss grid, index as timeline). **Why:** Evan's pick. Cost:
many display families; the landing loads each one subset to the glyphs of its style's name
(Google Fonts `text=`), and a style page loads only its own family.

## D-014 · Pre-render pages, then let Vite bundle them (2026-12-26) — draft
**Chose:** `scripts/prerender.ts` writes the landing and 23 style pages as static HTML from the
TypeScript renderers into `site/`; Vite builds `site/` as a multi-page app (hashed CSS, no
client JS). **Rejected:** client-side rendering (blank without JS, weak link previews);
dropping Vite for a hand-rolled bundler (D-002 stands). **Why:** fully static pages served by
the same assets-only Worker, with Vite's dev server and asset hashing kept.
