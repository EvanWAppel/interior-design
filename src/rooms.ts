// Room drawings: wraps a procedural scene in its lighting, grain and vignette.
import type { Defs } from "./draw.ts";
import { SCENES } from "./scenes.ts";

/** Where a scene's lamp light comes from (x across the 380-wide room) and whether it is warm. */
export const LIGHT: Record<string, { x: number; warm: boolean }> = {
  "Bauhaus": { x: 190, warm: false },
  "Art Nouveau": { x: 52, warm: true },
  "1970s": { x: 190, warm: true },
  "Wabi-sabi": { x: 290, warm: false },
  "Bohemian": { x: 285, warm: false },
  "Tuscan": { x: 286, warm: false },
  "Shabby chic": { x: 190, warm: false },
  "Maximalism": { x: 60, warm: true },
  "Traditional": { x: 190, warm: false },
  "Victorian": { x: 315, warm: true },
  "Art Deco": { x: 190, warm: true },
  "Hollywood Regency": { x: 190, warm: false },
  "Memphis": { x: 190, warm: false },
  "Scandinavian": { x: 300, warm: false },
  "Japandi": { x: 295, warm: false },
  "Minimalism": { x: 115, warm: false },
  "Industrial": { x: 285, warm: true },
  "Modern farmhouse": { x: 170, warm: false },
  "Coastal": { x: 290, warm: false },
  "Cottagecore": { x: 290, warm: false },
  "Dark academia": { x: 220, warm: true },
};

/** Sunlight falling from a window onto the floor, between these x positions. */
export const SUN_SHAFT: Record<string, readonly [number, number]> = {
  "Bauhaus": [236, 340],
  "Wabi-sabi": [250, 330],
  "Bohemian": [250,320],
  "Tuscan": [250,322],
  "Scandinavian": [260,340],
  "Minimalism": [40,190],
  "Industrial": [230,340],
  "Coastal": [240,340],
  "Cottagecore": [250,330],
};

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
export const sceneSvg = (d: Defs, name: string): string => {
  d.beginScene();
  const draw = SCENES[name];
  if (!draw) throw new Error(`no scene drawn for ${name}`);
  const body = draw(d);
  const light = LIGHT[name];
  if (!light) throw new Error(`no lighting for ${name}`);
  const id = d.current;
  const { x, warm } = light;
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
