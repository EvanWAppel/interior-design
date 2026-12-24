// String renderers for the page's generated parts. Pure: same input, same markup.
import {
  type Era,
  type StyleName,
  type Style,
  type Swatch,
  LIGHT,
  SUN_SHAFT,
  TIMELINE_END,
  TIMELINE_START,
  TIMELINE_TICKS,
} from "./data.ts";
import { Defs } from "./draw.ts";
import { SCENES } from "./scenes.ts";

export const swatches = (palette: readonly Swatch[]): string =>
  palette.map(([c, n]) => `<div><i style="background:${c}"></i><span>${n}</span></div>`).join("");

/** A year's position along the timeline track, in percent with two decimals. */
const pct = (year: number): string => (((year - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100).toFixed(2);

export const timeline = (eras: readonly Era[]): string =>
  eras
    .map(
      ({ name, start, end, featured }) =>
        `<div class="row"><div class="nm">${name}</div><div class="tr"><div class="bar${featured ? " hot" : ""}" style="left:${pct(start)}%;width:${Math.max(1.2, Number(pct(end)) - Number(pct(start)))}%" title="${start}–${end === TIMELINE_END ? "today" : end}"></div></div></div>`,
    )
    .join("") +
  `<div class="ax"><div></div><div>${TIMELINE_TICKS.map((y) => `<span style="left:${pct(y)}%">${y}</span>`).join("")}</div></div>`;

/** Filters and lighting gradients every scene shares (repeated per svg, as in the original). */
const EFFECTS = `<filter id="blr" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="grn"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter>
<filter id="tone"><feColorMatrix type="saturate" values=".85"/></filter>
<linearGradient id="dv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
<linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
<linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="ao1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<linearGradient id="ao2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="lw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="rw" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e0" stop-opacity=".2"/><stop offset="1" stop-color="#fff8e0" stop-opacity="0"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>`;

/** A style's bedroom drawing, lit from its lamp side, with grain, vignette and ambient shading. */
export const scene = (d: Defs, name: StyleName): string => {
  d.beginScene();
  const body = SCENES[name](d);
  const id = d.current;
  const { x, warm } = LIGHT[name];
  const lc = warm ? "#ffcf80" : "#fffaf0";
  const shaft = SUN_SHAFT[name];
  const glow = `<radialGradient id="glow${id}" cx="${(x / 380).toFixed(3)}" cy=".25" r=".7"><stop offset="0" stop-color="${lc}" stop-opacity="${warm ? 0.3 : 0.4}"/><stop offset="1" stop-color="${lc}" stop-opacity="0"/></radialGradient>`;
  return `<svg viewBox="0 0 380 230" role="img" aria-label="Drawing of a ${name} bedroom"><defs>${EFFECTS}${d.markup}${glow}</defs><g filter="url(#tone)">${body}</g>
<rect width="380" height="230" fill="url(#glow${id})" style="mix-blend-mode:soft-light"/>
<rect width="380" height="230" fill="url(#glow${id})" opacity=".18"/>
${shaft?`<path d="M${shaft[0]} 150h${shaft[1]-shaft[0]}l${(shaft[1]-shaft[0])*0.6} 80h${-(shaft[1]-shaft[0])*1.9}z" fill="url(#shaft)" style="mix-blend-mode:screen"/>`:''}
<rect y="0" width="380" height="40" fill="url(#ceil)"/><rect y="148" width="380" height="22" fill="url(#ao1)"/><rect y="170" width="380" height="16" fill="url(#ao2)"/><rect y="186" width="380" height="44" fill="url(#fl)"/>
<path d="M0 0L22 10V168L0 186z" fill="url(#lw)"/><path d="M380 0L358 10V168L380 186z" fill="url(#rw)"/>
<rect width="380" height="230" filter="url(#grn)" opacity=".14" style="mix-blend-mode:multiply"/>
<rect width="380" height="230" fill="url(#vig)"/></svg>`;
};

export const card = (d: Defs, s: Style): string =>
  `<article class="card">${scene(d, s.name)}<div class="bd">
 <h3>${s.name}</h3><div class="era">${s.era}</div>
 ${s.tag === "gv" ?'<span class="tag">Close to Global Village</span>': s.tag === "mcm" ?'<span class="tag mcm">Shares roots with mid-century modern</span>':''}
 <p>${s.description}</p>
 <div class="pal">${s.palette.map(c=>`<i style="background:${c}"></i>`).join('')}</div>
 <ul>${s.features.map(f=>`<li>${f}</li>`).join('')}</ul>
 <div class="mat"><b>Materials:</b> ${s.materials}</div>
 <div class="lk"><a href="https://www.pinterest.com/search/pins/?q=${encodeURIComponent(s.photos)}" target="_blank" rel="noopener">Photos</a>${s.wiki ?`<a href="https://en.wikipedia.org/wiki/${s.wiki}" target="_blank" rel="noopener">Read more</a>`:''}</div>
</div></article>`;

/** All style cards; ids stay unique across the cards' svgs. */
export const cards = (styles: readonly Style[]): string => {
  const d = new Defs();
  return styles.map((s) => card(d, s)).join("");
};
