// The landing page: hero, a timeline of peak years, and a tile per style.
import { STYLES, numberOf, stylePath, type Style } from "../content/index.ts";
import { readable, vividOn } from "../theme.ts";
import { BODY_FONT, docEnd, docStart, esc, fontsUrl, join, siteFooter, siteHeader } from "./html.ts";

export const TIMELINE_START = 1830;
export const TIMELINE_END = 2026;
const TICKS = [1850, 1875, 1900, 1925, 1950, 1975, 2000];

const pct = (year: number) => (((Math.max(year, TIMELINE_START) - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100).toFixed(2) + "%";

/** Hero words set in a style's face, as on the tiles. */
const HERO_LOOK = "Art Deco";
const HERO_COUNT = "Memphis";

/** Display fonts for the landing: one stylesheet per family, subset to the glyphs it shows. */
export function landingFonts(styles: readonly Style[]): string[] {
  const text = new Map<string, Set<string>>();
  const add = (family: string, s: string) => {
    const set = text.get(family) ?? new Set<string>();
    for (const ch of s + s.toUpperCase() + s.toLowerCase()) set.add(ch);
    text.set(family, set);
  };
  for (const s of styles) add(s.tile.family, s.name);
  const byName = (n: string) => styles.find((s) => s.name === n);
  const look = byName(HERO_LOOK);
  const count = byName(HERO_COUNT);
  if (look) add(look.tile.family, "look");
  if (count) add(count.tile.family, String(styles.length));
  return [fontsUrl([BODY_FONT]), ...[...text].map(([family, chars]) => fontsUrl([family], [...chars].sort().join("")))];
}

const tile = (s: Style) => {
  const c = readable(s.tile.bg);
  return `<li><a class="tile" href="${stylePath(s)}" style="--tile: ${c.bg}; --tile-text: ${c.text}">
<span class="tile-meta"><span>No. ${numberOf(s)}</span><span>${esc(s.era)}</span></span>
<h3><span style="${esc(s.tile.css)}">${esc(s.name)}</span></h3>
<img src="/rooms/${esc(s.slug)}.svg" alt="" width="380" height="230" loading="lazy">
<span class="chips" aria-hidden="true">${join(s.palette.slice(0, 6), (c) => `<span style="background: ${esc(c.hex)}"></span>`)}</span>
</a></li>
`;
};

function timeline(styles: readonly Style[]): string {
  const onChart = styles.filter((s) => s.start !== null && s.end !== null);
  const early = onChart.filter((s) => (s.start as number) < TIMELINE_START);
  const offChart = styles.filter((s) => s.start === null || s.end === null);
  const rows = join(onChart, (s) => {
    const start = s.start as number;
    const end = s.end as number;
    const width = Math.max(0.8, ((end - Math.max(start, TIMELINE_START)) / (TIMELINE_END - TIMELINE_START)) * 100);
    const span = `${start}–${end === TIMELINE_END ? "today" : end}`;
    return `<div class="tl-name"><a href="${stylePath(s)}">${esc(s.name)}</a></div><div class="tl-track"><span class="sr">${span}</span><span class="tl-bar${start < TIMELINE_START ? " open" : ""}" style="left: ${pct(start)}; width: ${width.toFixed(2)}%; background: ${esc(s.tile.bg)}" title="${esc(s.name)}: ${span}" aria-hidden="true"></span></div>
`;
  });
  return `<section class="wrap timeline" id="timeline" aria-labelledby="tl-h">
<div class="section-head"><h2 id="tl-h">When each look peaked</h2><p>Rough years of peak popularity in American homes. A bar that reaches the right edge is still current.</p></div>
<div class="tl">
${rows}<div></div><div class="tl-axis" aria-hidden="true">${join(TICKS, (y) => `<span style="left: ${pct(y)}">${y}</span>`)}</div>
</div>
${early.length ? `<p class="tl-note">${join(early, (s) => `${esc(s.name)}'s roots go back before ${TIMELINE_START}: ${esc(s.era)}. `)}Bars that start before ${TIMELINE_START} fade in from the left edge.</p>` : ""}
${offChart.length ? `<p class="tl-note">Not on the chart: ${join(offChart, (s, i) => `${i ? "; " : ""}${esc(s.name)} (${esc(s.era)})`)}.</p>` : ""}
</section>
`;
}

export function landingPage(styles: readonly Style[] = STYLES): string {
  const look = styles.find((s) => s.name === HERO_LOOK);
  const count = styles.find((s) => s.name === HERO_COUNT);
  const word = (s: Style | undefined, text: string) => (s ? `<span style="${esc(s.tile.css)}; color: ${vividOn(s.palette.map((c) => c.hex), "#141414")}">${text}</span>` : text);
  return (
    docStart(
      {
        title: "Swatchbook: a field guide to interior styles",
        description: `${styles.length} interior design styles, from the Victorian parlour to Japandi, each in its own colours and typeface, with a room drawing, palette, tells, materials and history.`,
        path: "/",
        fonts: landingFonts(styles),
        themeColor: "#141414",
      },
      "landing",
    ) +
    siteHeader(`<a href="#styles">All ${styles.length} styles</a><a href="#timeline">Timeline</a><a href="#about">About</a>`) +
    `<main id="main">
<section class="wrap hero">
<h1>Every room has a ${word(look, "look")}. Here are ${word(count, String(styles.length))}.</h1>
<div>
<p class="lede">Each style is shown in its own colours and in a typeface from its world. Open one for its room, palette, the details that give it away, its materials, and the styles it is mistaken for.</p>
<div class="strip" aria-hidden="true">${join(styles, (s) => `<span style="background: ${s.tile.bg}"></span>`)}</div>
</div>
</section>
${timeline(styles)}
<section class="wrap styles" id="styles" aria-labelledby="st-h">
<div class="section-head"><h2 id="st-h">All ${styles.length} styles</h2><p>In order of appearance.</p></div>
<ul class="tiles">
${join(styles, tile)}</ul>
</section>
</main>
<div id="about">${siteFooter}</div>
` +
    docEnd
  );
}
