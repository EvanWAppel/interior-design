# interior-design

Interior styles field guide: eighteen decorating styles with sketches, palettes, telltale
features and a timeline, led by the 1990s Global Village look. Live (soon) at
https://interior-design.evanappel.me.

A strict-TypeScript port of a single-file claude.ai artifact. The page renders byte-for-byte
what the original rendered; `tests/golden.test.ts` holds it to that.

## Run it

```
npm ci && prek install
npm run dev             # Vite dev server
npm run check           # lint, typecheck, tests, build
npm run build && npm run preview   # dist/ served by wrangler dev, with _headers applied
npm run content-review  # regenerate CONTENT-REVIEW.md after changing data or prose
```

## Layout

- `index.html`: markup and the static hero drawing
- `src/style.css`: the original stylesheet, shipped unminified
- `src/data.ts`: palettes, timeline, the 17 style cards
- `src/draw.ts`: SVG primitives (beds, windows, plants, lamps, rugs …)
- `src/scenes.ts`: one bedroom drawing per style
- `src/render.ts`: swatches, timeline and card markup; `src/mount.ts` puts them on the page
- `public/`: `_headers` (CSP, caching) and `og.png`, copied into `dist/`
- `tests/fixtures/original.html`: the frozen artifact the golden test compares against
