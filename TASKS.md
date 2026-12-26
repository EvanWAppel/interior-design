# TASKS — interior-design

`[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked.

Target: interior-design.evanappel.me live by Sun 2026-12-27. Groups run in order.

## A — Foundation (linear)

- [x] T-00 Requirements interview → PRD, TASKS, DECISIONS drafts
- [x] T-01 Tooling: npm, Vite, TypeScript strict, Vitest + jsdom, ESLint + typescript-eslint,
      prek, GitHub Actions `check`; `.gitignore` node_modules/dist; update `project.toml`
      commands + `CLAUDE.md` tool lines
- [x] T-02 Golden baseline: sha-guarded `tests/fixtures/original.html`; harness renders the
      original in jsdom and the TS page via `mount(document)`; body, CSS and head compared
- [x] T-03 Site checks: link hosts + https, CSP host allowlist, no network calls in `src/`

## B — Port (linear: each step moves code out of one script, so no fan-out)

- [x] T-04 Scaffold `index.html` + `src/style.css` + `src/main.ts` that runs the legacy script
      body unchanged; golden goes green
- [x] T-05 Extract `data.ts` (palette, timeline, styles, LT, SHAFT) with types
- [x] T-06 Extract `draw.ts` primitives, unit tests first; id counter + defs made explicit
- [x] T-07 Extract `scenes.ts` and `render.ts`; `main.ts` is just `mount`; no `any`, no
      `@ts-nocheck`
- [x] T-08 Review + merge group B (full suite first): review done, no high findings; fixes applied

## C — Launch extras (disjoint files; small, so done linearly)

- [x] T-09 `CONTENT-REVIEW.md` generated from `data.ts` + prose in `index.html` (script + test
      that it's current) → Evan checks
- [x] T-10 `public/_headers`: CSP per PRD + security headers; test against the allowlist
- [x] T-11 OG/Twitter meta + preview image (headless Chrome screenshot of the hero)
- [x] T-12 enki: portfolio card, EvanWAppel/enki#95 merged 2026-12-25

## D — Deploy

- [x] T-13 Create public `EvanWAppel/interior-design`, push, apply branch protection (2026-12-24;
      PRs #1, #2)
- [x] T-14a `wrangler.jsonc` (assets-only Worker on `dist/`), `.node-version`; verify with
      `wrangler dev` + curl (200, CSP, immutable /assets/*)
- [x] T-14 Workers Builds: import repo as Worker `interior-design` (Evan, dashboard)
- [x] T-15 Custom domain live + `routes` entry; Web Analytics on via the evanappel.me zone's
      automatic setup (beacon verified with curl 2026-12-25)
- [x] T-16 Verify with curl (200, headers, CSP, assets); update `project.toml` [deploy];
      refresh domain atlas

## R — Redesign (target Sun 2026-12-27)

- [x] R-00 Requirements interview → PRD phase 2, D-008..D-012 drafts
- [x] R-01 Mockups: 3 directions × (landing + MCM style page) on a private canvas → Evan picked C, Swatchbook (D-013)
- [x] R-02 Content model: one `Style` type for all 23; migrate the 18, restore MCM from its
      artifact, neutral-voice pass (facts kept)
- [x] R-03 Draft Bauhaus, Art Nouveau, 1970s, Wabi-sabi from cited sources (sources in data)
- [x] R-04 Build: design tokens + CSS from the chosen mockup; index + style page renderers;
      pre-render `/styles/<slug>/` in the Vite build
- [x] R-05 Drawings: restyle the room system; new rooms for MCM + the four new styles
- [x] R-06 Tests: completeness, pages, links/CSP, axe; retire golden (D-008)
- [x] R-07 CONTENT-REVIEW over all 23 → Evan ticks; screenshots → Evan reviews
- [ ] R-08 Review + merge; verify live; OG image refresh; enki card copy update
      R-07 done 2026-12-26: all rows checked by Evan; preview reviewed; D-008..D-014 confirmed.
      Earlier state: 52 rows carried over ticked, 246 to check (MCM + the four new styles
      in full, prose, links). Known soft spots flagged by the research agent: three sources seen only
      as search snippets (MoMA Wagenfeld lamp, Met Brandt infuser, an AOL shag claim); 1970s leans on
      design-press sources; Sacco (1968) and lava lamp (1963) predate the decade.
- [~] R-09 Bring the 17 original styles (+ Global Village) up to MCM's depth (story, tell sentences,
      pieces, history, relatives), drafted from cited sources like R-03
