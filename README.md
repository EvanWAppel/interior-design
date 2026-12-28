# interior-design

Swatchbook: a field guide to 23 interior design styles, from the Victorian parlour to Japandi.
Each style is shown in its own colours and in a typeface from its world, with a room drawing,
palette, the details that give it away, materials, and the styles it is mistaken for. Live at
https://interior-design.evanappel.me.

The site is fully static: TypeScript renderers pre-render every page to HTML (no client JS),
and Vite bundles them (D-014).

## Run it

```
npm ci && prek install
npm run dev             # prerender on change + Vite dev server
npm run check           # lint, typecheck, tests, build
npm run build && npm run preview   # dist/ served by wrangler dev, with _headers applied
npm run content-review  # regenerate CONTENT-REVIEW.md after changing content
```

## Layout

- `src/content/`: the styles (`styles.ts` from the original guide, `new-styles.ts` drafted with
  sources), their type (`types.ts`) and order (`index.ts`)
- `src/pages/`: landing page, style page template, shared HTML shell
- `src/theme.ts`: per-style colours chosen by WCAG contrast
- `src/draw.ts`, `src/scenes.ts`, `src/rooms.ts`: the procedural room drawings; `src/rooms/`:
  static rooms and the mid-century piece sketches
- `src/site.css`: the stylesheet, shipped unminified
- `scripts/prerender.ts`: writes `site/`, which `vite build` turns into `dist/`
- `content/sources/`: the original artifacts the content came from
- `public/`: `_headers` (CSP, caching) and `og.png`
