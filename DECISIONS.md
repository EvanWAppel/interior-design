# DECISIONS — the Ledger

The durable *why*. One entry per decision with a **real trade-off** — what was chosen, what was rejected, and why. Append-only; newest at the bottom. The agent drafts the entry; the human confirms it.

> Entries D-001 to D-006 come from the 2026-12-24 interview. Drafts until Evan confirms.

## D-001 · Host as an assets-only Cloudflare Worker (2026-12-24) — draft
**Chose:** assets-only Worker via Workers Builds (`npm run build`, then `npx wrangler deploy`
serving `dist/`), as power-mix D-008. **Rejected:** Vercel (the usual home for TS frontends).
**Why:** DNS for evanappel.me is on Cloudflare, the sibling interactives use Workers, and the
config lives in `wrangler.jsonc` where the custom domain is reviewed in a PR.

## D-002 · Vite + vanilla strict TypeScript (2026-12-24) — draft
**Chose:** Vite build to `dist/`, strict TS modules, no framework; the page keeps its
string-templated SVG. **Rejected:** `tsc` only with unbundled ES modules (no dev server,
`.js` import suffixes); React (a rewrite that makes markup parity hard to prove); power-mix's
no-build JS + JSDoc (Evan asked for TypeScript). **Why:** TS needs a compile step anyway, and
Vite gives a dev server and shares config with Vitest. The cost is a build in the deploy path.

## D-003 · Node toolchain; drop Python from this repo (2026-12-24) — draft
**Chose:** npm, Vitest + jsdom, ESLint + typescript-eslint, `tsc --noEmit`, prek.
**Rejected:** keeping the scaffold's uv/pytest/ruff/ty. **Why:** the code is TypeScript; one
toolchain beats two. Overrides the house Python rules for this repo only.

## D-004 · Public repo (2026-12-24) — draft
**Chose:** public `EvanWAppel/interior-design` with standard branch protection.
**Rejected:** private. **Why:** a portfolio piece with no secrets.

## D-005 · Port bar is golden-output parity (2026-12-24) — draft
**Chose:** freeze the original and require the TS build to render identical markup and CSS.
**Rejected:** parity with approved fixes; a free redesign. **Why:** a port that also changes
behaviour can't be verified. Bugs found go to the backlog.

## D-006 · Content review via CONTENT-REVIEW.md (2026-12-24) — draft
**Chose:** a generated checklist of timeline ranges, era strings, factual years/names in the
prose and every outbound link, which Evan ticks before the custom domain goes on.
**Rejected:** an automated link check only; no gate. **Why:** the agent doesn't judge the
facts, the list lives in git, and it regenerates when the data changes.

## D-007 · Ship the CSS unminified (2026-12-24) — draft
**Chose:** `build.cssMinify: false`, and a test that the built stylesheet is byte-identical to
the original's. **Rejected:** Vite's default minifier, which lowers `light-dark()` into variable
tricks and rewrites media queries. **Why:** the review found that the minified CSS was
equivalent today, but no test could prove it, and a toolchain upgrade could change it quietly.
The cost is about 1 KB more over the wire after gzip.
