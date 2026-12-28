# PRD — interior-design

Interior styles field guide: eighteen decorating styles with sketches, palettes, telltale
features and a timeline, led by the 1990s Global Village look. Ported to TypeScript and live at
**interior-design.evanappel.me** by Sun 2026-12-27.

Interview: 2026-12-24. Decisions D-001 to D-006 in `DECISIONS.md` (drafts, awaiting Evan).

## Starting point

- `legacy/index.html`, 68 KB, imported unchanged from claude.ai artifact
  `7cWNNG26uh2uEWNSsaEDxR` (version `1797527186-b5de`). One file: markup, CSS, and one inline
  script holding the palette, timeline and style data, ~20 SVG drawing helpers and 17
  procedurally drawn bedroom scenes.
- Fully static. No storage, no `fetch`, no `window.claude`. External requests: Google Fonts
  only. Outbound links: CARI, Wikipedia, Pinterest, Google image search.
- Out of scope: the separate "Mid-century modern explained" artifact (`DC6ZivNTBcqj3YRAgTABqD`).
  The footer's mention of it stays as written.

## Goals

1. **Port to strict TypeScript** with Vite, no framework (D-002):
   - `index.html`: markup only, one module script
   - `src/style.css`: the original CSS, verbatim
   - `src/data.ts`: Global Village palette, timeline, the 17 styles, lighting tables (typed)
   - `src/draw.ts`: SVG primitives (gradients, patterns, bed, window, plant, lamp …)
   - `src/scenes.ts`: the 17 bedroom scenes
   - `src/render.ts`: pure string renderers for swatches, timeline and cards
   - `src/main.ts`: `mount(doc)` wires the renderers into the page
2. **Parity** (D-005). The built page renders exactly what the original renders, proven by a
   golden test captured from the original *before* any refactoring.
3. **Content review gate** (D-006). `CONTENT-REVIEW.md` lists every timeline range, every era
   string, every year or name stated as fact in the prose, and every outbound link. Evan ticks
   rows before the custom domain goes on. The agent produces the list and does not judge it.
4. **Deploy** as an assets-only Cloudflare Worker via Workers Builds (D-001): build command
   `npm run build`, deploy `npx wrangler deploy` serving `dist/`; other branches get Worker
   Previews. Custom domain `interior-design.evanappel.me` via a `routes` entry with
   `custom_domain: true`, added after the content check.
5. **Launch extras:**
   - `public/_headers` (copied into `dist/`): CSP `default-src 'self'`;
     `script-src 'self' https://static.cloudflareinsights.com`;
     `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com` (inline `style=` and the
     SVG `mix-blend-mode` styles are part of the parity baseline);
     `font-src https://fonts.gstatic.com`; `connect-src 'self' https://cloudflareinsights.com`;
     `img-src 'self'`; `frame-ancestors 'none'`; `base-uri 'none'`; `form-action 'none'`;
     plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
     Curl-verified on the preview.
   - Open Graph / Twitter meta and a 1200×630 preview image of the hero.
   - Cloudflare Web Analytics (cookieless), enabled by Evan in the dashboard.
   - A portfolio card on evanappel.me (enki repo, separate PR).

## Non-goals

- Changes to copy, data, drawings or UX. Bugs found go to the backlog (D-005).
- A UI framework, client-side routing, or anything needing a server or secret.

## Stack

- Node 26 + npm. Vite builds `dist/`; nothing else ships.
- TypeScript `strict: true`, `tsc --noEmit` for typecheck.
- Vitest (+ jsdom) for unit, golden and site tests. ESLint + typescript-eslint for lint.
- prek runs lint + typecheck + tests on commit. GitHub Actions `check` on every PR and `main`.
- Python/uv dropped from this repo (D-003); `project.toml` commands and `CLAUDE.md` tool
  lines change to match.

## Check

- **Golden parity:** `tests/fixtures/original.html` is a frozen, sha-guarded copy of the
  artifact. The test runs its inline script in jsdom, and separately loads `index.html`'s body
  into jsdom and calls `mount(document)` from `src/main.ts`. It compares the full `<body>`
  markup (scripts stripped), and compares `src/style.css` with the original `<style>` text and
  the `<head>` metadata. The page is static after load, so there are no journeys to replay.
  Limit: no real layout or fonts; Evan eyeballs the preview once before launch.
- **Unit tests:** draw primitives and renderers, test-first as they are extracted.
- **Site checks:** every outbound link is https and on the expected hosts; every script, style
  and font host is on the CSP allowlist; no `fetch`/XHR/beacon in `src/`; the built page loads
  without script errors; `_headers` matches the allowlist.
- Affected tests + lint + typecheck at each merge; the full suite before each merge to `main`.

## Review

A fresh-context adversarial subagent reviews every PR to `main`. High-severity findings go to
Evan to adjudicate; nothing is auto-actioned.

## Repo & release

- `EvanWAppel/interior-design`, **public** (D-004), with standard branch protection on
  creation: PR required, 0 approvals, stale approvals dismissed, no force-push or deletion.
- Worker `interior-design`: Workers Builds, build `npm run build`, deploy
  `npx wrangler deploy`, Node 26 from `.node-version`.
- Nothing is created on GitHub, merged or deployed without Evan's explicit approval.

## Resolved questions

- `*.workers.dev` stays on alongside the custom domain (the proposed default, confirmed with the
  decisions 2026-12-24): PR previews keep working, and the page is public anyway.

---

# Phase 2 — Redesign: a general exploration of interior design

Interview: 2026-12-25. Decisions D-008 to D-012 in `DECISIONS.md` (drafts). Live by
**Sun 2026-12-27**; the current site stays up until the redesign replaces it.

## Goals

1. **Look good to a graphic designer.** A real type system, grid and colour logic, chosen by
   Evan from 2–3 mockups (landing + one style page each) before any build (D-012).
2. **General exploration, neutral voice** (D-010). Global Village stops being the hero and
   becomes one style among equals. The personal framing goes: MCM as "a look to avoid",
   the "close to Global Village" tags, the "Bringing it into a bedroom today" list as GV-only.
3. **Index + a page per style** (D-009). A landing page (timeline and a browsable grid of all
   styles) links to one page per style at `/styles/<slug>/`, each pre-rendered to static HTML.
4. **23 styles at the same depth:** today's 18 (Global Village included), mid-century modern
   restored from its artifact (`DC6ZivNTBcqj3YRAgTABqD`), and four new ones: Bauhaus, Art
   Nouveau, 1970s, Wabi-sabi (D-011).
5. **Each style page:** room drawing, era, short essay, palette (named swatches), the features
   that give it away, materials, motifs, relatives and how to tell it apart, famous pieces or
   places where the source has them, history beats, photo and reading links.
6. **Drawings:** keep one procedurally drawn room per style, restyled to one consistent
   illustration system matching the chosen direction; new rooms for MCM and the four new
   styles; small object sketches on style pages where useful.

## Content rules

- Existing fact-checked copy is reused; any rewrite for the neutral voice keeps its facts.
- MCM's copy gets a fresh CONTENT-REVIEW pass; the four new styles' copy is drafted from
  cited public sources (each fact with a source URL in the data), never from memory alone.
- `CONTENT-REVIEW.md` is regenerated over all 23 styles; every row ticked gates the launch.

## Check (replaces golden parity, D-008)

- Data completeness: every style has every required field, valid colours, a drawing, a slug.
- Pages: each style page and the index build, link to each other, and pass the site checks
  (link hosts, https, CSP allowlist, no network calls) and an automated accessibility check
  (axe-core in jsdom: landmarks, labels, alt text, heading order; colour contrast is checked
  in the screenshot review instead, since jsdom has no layout).
- Visual: headless-Chrome screenshots of the index and a sample of style pages at desktop and
  phone widths, for Evan to review at each merge.
- Unit tests for the drawing primitives and renderers continue.

## Non-goals

- A CMS, search backend, accounts or user-saved state.
- Photos hosted on the site (licensing); photos stay outbound links.
