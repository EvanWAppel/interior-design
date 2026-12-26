// One page per style (D-009), themed from the style's own palette (D-013).
import { STYLES, numberOf, stylePath, type Style } from "../content/index.ts";
import { PAGE, readable, themeFor } from "../theme.ts";
import { BODY_FONT, docEnd, docStart, esc, fontsUrl, join, siteFooter, siteHeader } from "./html.ts";

const peak = (s: Style) => (s.start === null || s.end === null ? null : `${s.start}–${s.end >= 2026 ? "today" : s.end}`);

function hero(s: Style): string {
  const p = peak(s);
  const facts: [string, string][] = [["Era", s.era]];
  if (p && p !== s.era) facts.push(["Peak years", p]);
  facts.push(["Palette", `${s.palette.length} colours`]);
  return `<section class="s-hero"><div class="wrap">
<div>
<p class="kicker">No. ${numberOf(s)} of ${STYLES.length}</p>
<h1><span style="${esc(s.tile.css)}">${esc(s.name)}</span></h1>
<p class="summary">${esc(s.summary)}</p>
<dl class="facts">${join(facts, ([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)}</dl>
</div>
<img src="/rooms/${esc(s.slug)}.svg" alt="Drawing of a ${esc(s.name)} room" width="380" height="230">
</div></section>
`;
}

const tells = (s: Style) => `<section class="wrap s-section" aria-labelledby="tells-h">
<h2 id="tells-h">What gives it away</h2>
<ol class="tells">${join(s.tells, (t, i) => `<li><span class="n" aria-hidden="true">${i + 1}</span><div><h3>${esc(t.h)}</h3>${t.p ? `<p>${esc(t.p)}</p>` : ""}</div></li>`)}</ol>
</section>
`;

const essay = (s: Style) =>
  s.essay.length
    ? `<section class="wrap s-section" aria-labelledby="essay-h" style="padding-top: 0">
<h2 id="essay-h">The story</h2>
<div class="essay">${join(s.essay, (p) => `<p>${esc(p)}</p>`)}</div>
</section>
`
    : "";

const colours = (s: Style) => `<section class="band" aria-labelledby="pal-h"><div class="wrap">
<div>
<h2 id="pal-h">Colours</h2>
${s.paletteNote ? `<p class="note">${esc(s.paletteNote)}</p>` : ""}
<ul class="swatches">${join(s.palette, (c) => `<li><i style="background: ${esc(c.hex)}"></i><span>${esc(c.name)}</span><code>${esc(c.hex)}</code></li>`)}</ul>
</div>
<div class="lists">
<div><h3>Materials</h3><ul>${join(s.materials, (m) => `<li>${esc(m)}</li>`)}</ul></div>
${s.motifs?.length ? `<div><h3>Motifs</h3><ul>${join(s.motifs, (m) => `<li>${esc(m)}</li>`)}</ul></div>` : ""}
</div>
</div></section>
`;

const pieces = (s: Style) =>
  s.pieces?.length
    ? `<section class="wrap s-section" aria-labelledby="pcs-h">
<h2 id="pcs-h">Famous pieces</h2>
<ul class="pieces">${join(
        s.pieces,
        (p) => `<li><a class="piece" href="${esc(p.url)}" target="_blank" rel="noopener">
${p.sketch ? `<img src="/rooms/pieces/${esc(p.sketch)}" alt="Sketch of the ${esc(p.name)}" width="200" height="150" loading="lazy">` : ""}
<span class="by">${esc([p.by, p.year].filter(Boolean).join(", "))}</span><span class="name">${esc(p.name)}</span><span class="note">${esc(p.note)}</span>
</a></li>`,
      )}</ul>
</section>
`
    : "";

const history = (s: Style) =>
  s.history?.length
    ? `<section class="wrap s-section" aria-labelledby="hist-h"${s.pieces?.length ? ' style="padding-top: 0"' : ""}>
<h2 id="hist-h">A short history</h2>
<dl class="history">${join(s.history, (b) => `<dt>${esc(b.y)}</dt><dd>${esc(b.t)}</dd>`)}</dl>
</section>
`
    : "";

const relatives = (s: Style) =>
  s.relatives?.length
    ? `<section class="relatives" aria-labelledby="rel-h"><div class="wrap s-section">
<h2 id="rel-h">Relatives and look-alikes</h2>
<div class="grid">${join(s.relatives, (r) => {
        // "1970s retro" still names the 1970s page.
        const page = STYLES.find((x) => r.name.toLowerCase() === x.name.toLowerCase() || r.name.toLowerCase().startsWith(x.name.toLowerCase() + " "));
        const name = page ? `<a href="${stylePath(page)}">${esc(r.name)}</a>` : esc(r.name);
        return `<div><h3>${name}</h3><p>${esc(r.text)}</p></div>`;
      })}</div>
</div></section>
`
    : "";

const seeMore = (s: Style) => `<section class="wrap s-section" aria-labelledby="more-h">
<h2 id="more-h">See real examples</h2>
<p class="links">${join(s.links, (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)}</p>
${
  s.sources?.length
    ? `<details class="sources" style="margin-top: 32px"><summary>Sources (${new Set(s.sources.map((x) => x.url)).size} pages)</summary><ol>${join(
        [...new Map(s.sources.map((x) => [x.url, x])).values()],
        (x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.url)}</a></li>`,
      )}</ol></details>`
    : ""
}
</section>
`;

function pager(s: Style): string {
  const i = STYLES.indexOf(s);
  const prev = STYLES[(i - 1 + STYLES.length) % STYLES.length];
  const next = STYLES[(i + 1) % STYLES.length];
  const link = (t: Style, rel: string, label: string) =>
    `<a class="${rel}" rel="${rel}" href="${stylePath(t)}" style="--tile: ${readable(t.tile.bg).bg}; --tile-text: ${readable(t.tile.bg).text}"><small>${label} · No. ${numberOf(t)}</small><span style="${esc(t.tile.css)}">${esc(t.name)}</span></a>`;
  return `<nav class="wrap pager" aria-label="Previous and next style">${link(prev, "prev", "Previous")}${link(next, "next", "Next")}</nav>
`;
}

export function stylePage(s: Style): string {
  const t = themeFor(s);
  const i = STYLES.indexOf(s);
  if (i < 0) throw new Error(`${s.name} is not in STYLES`);
  const neighbours = [STYLES[(i - 1 + STYLES.length) % STYLES.length], STYLES[(i + 1) % STYLES.length]];
  const families = [...new Set([s.tile.family, ...neighbours.map((n) => n.tile.family)])];
  return (
    docStart(
      {
        title: `${s.name}: interior style guide · Swatchbook`,
        description: `${s.name} (${s.era}). ${s.summary}`,
        path: stylePath(s),
        fonts: [fontsUrl([BODY_FONT]), fontsUrl(families)],
        themeColor: t.hero,
      },
      "style-page",
      `--page: ${PAGE}; --hero: ${t.hero}; --hero-text: ${t.heroText}; --band: ${t.band}; --band-text: ${t.bandText}; --accent: ${t.accent}`,
    ) +
    siteHeader(`<a href="/#styles">All styles</a><a href="/#timeline">Timeline</a>`) +
    `<main id="main">
${hero(s)}${tells(s)}${essay(s)}${colours(s)}${pieces(s)}${history(s)}${relatives(s)}${seeMore(s)}${pager(s)}</main>
${siteFooter}` +
    docEnd
  );
}
