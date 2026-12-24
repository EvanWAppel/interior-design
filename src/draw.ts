// SVG primitives for the bedroom scenes. Every scene is a 380×230 room: wall above y=170,
// floor below. Each function returns markup with the exact strings the original emitted, so
// the golden test can compare output byte for byte.

/** Collects the gradients and patterns a scene defines, with page-unique ids. */
export class Defs {
  private count = 0;
  private items: string[] = [];

  /** Starts a scene: clears collected defs and advances the id counter. */
  beginScene(): number {
    this.items = [];
    return ++this.count;
  }

  /** The last id handed out; the scene's light glow takes this number. */
  get current(): number {
    return this.count;
  }

  get markup(): string {
    return this.items.join("");
  }

  /** Top-to-bottom linear gradient from `from` to `to`. */
  gradient(from: string, to: string): string {
    const id = "g" + ++this.count;
    this.items.push(
      `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`,
    );
    return `url(#${id})`;
  }

  /** Tiled pattern of `inner` markup, `w`×`h` user units. */
  pattern(w: number, h: number, inner: string): string {
    const id = "p" + ++this.count;
    this.items.push(`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${inner}</pattern>`);
    return `url(#${id})`;
  }
}

/** Indices 0..n-1, for the original's `[...Array(n)].map(...)` loops. */
export const range = (n: number): number[] => [...Array(n).keys()];

/** Soft blurred floor shadow under furniture. */
export const shadow = (x: number, y: number, rx: number, ry = 5): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx * 1.05}" ry="${ry * 1.6}" fill="#000" opacity=".28" filter="url(#blr)"/>`;

export const rect = (x: number, y: number, w: number, h: number, fill: string, extra = ""): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

/** Wooden plank floor. */
export const planks = (color: string, y = 170): string =>
  `${rect(0, y, 380, 60, color)}<g stroke="#000" stroke-opacity=".1" stroke-width="1.5">${range(7)
    .map((i) => `<path d="M${i * 60 + (i % 2 ? 20 : 0)} ${y}l${-30 + i * 8} 60"/>`)
    .join("")}<path d="M0 ${y + 18}h380M0 ${y + 38}h380"/></g>`;

/** Tiled floor drawn in perspective. */
export const tiles = (color: string, y = 170): string =>
  `${rect(0, y, 380, 60, color)}<g stroke="#000" stroke-opacity=".14" stroke-width="1.5">${range(13)
    .map((i) => `<path d="M${190 + (i - 6) * 30} ${y}L${190 + (i - 6) * 70} 230"/>`)
    .join("")}<path d="M0 ${y + 14}h380M0 ${y + 32}h380"/></g>`;

export interface WindowOptions {
  /** Glass fill: a colour or a gradient from `Defs.gradient`. */
  sky: string;
  frame?: string;
  /** Round-topped window. */
  arch?: boolean;
  /** Markup drawn behind the frame (the view outside). */
  view?: string;
  /** Glazing bars: a cross (default), an n×m grid, or none. */
  mull?: "cross" | "grid" | "none";
  n?: number;
  m?: number;
  /** Curtain colour; draws a pair of curtains on a rod. */
  curtain?: string;
  rod?: string;
}

export const windowView = (x: number, y: number, w: number, h: number, o: WindowOptions): string => {
  const f = o.frame ?? "#fff";
  const k = o.sky;
  let s = o.arch ? `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${k}"/>` : rect(x, y, w, h, k);
  s += o.view ?? "";
  const m = o.mull ?? "cross";
  if (m === "cross") s += `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${f}" stroke-width="4"/>`;
  if (m === "grid") {
    const cols = o.n ?? 3;
    const rows = o.m ?? 4;
    for (let i = 1; i < cols; i++) s += `<path d="M${x + (w * i) / cols} ${y}v${h}" stroke="${f}" stroke-width="3"/>`;
    for (let j = 1; j < rows; j++) s += `<path d="M${x} ${y + (h * j) / rows}h${w}" stroke="${f}" stroke-width="3"/>`;
  }
  s += o.arch
    ? `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}" fill="none" stroke="${f}" stroke-width="5"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${f}" stroke-width="5"/>`;
  s += rect(x - 6, y + h, w + 12, 5, f);
  if (o.curtain) {
    const c = o.curtain;
    s += `<path d="M${x - 14} ${y - 8}q-4 ${h / 2} 4 ${h + 14}h16q-10 ${-h / 2} 2 ${-h - 14}z" fill="${c}"/><path d="M${x + w + 14} ${y - 8}q4 ${h / 2} -4 ${h + 14}h-16q10 ${-h / 2} -2 ${-h - 14}z" fill="${c}"/><path d="M${x - 20} ${y - 9}h${w + 40}" stroke="${o.rod ?? "#333"}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return s;
};

export type PlantKind = "fid" | "palm" | "snake" | "trail" | "branch";

/** Blossom colour on the bare branch. */
const BLOSSOM = "#e8b4b8";

/** A potted plant standing at (x, y): fiddle-leaf fig, palm, snake plant, trailing or a branch. */
export const plant = (x: number, y: number, pot: string, kind: PlantKind = "fid"): string => {
  let l = "";
  if (kind === "fid")
    l =
      `<path d="M${x} ${y - 18}v-50" stroke="#4d6b35" stroke-width="3"/>` +
      [[-12, -62], [10, -56], [-10, -44], [12, -38], [0, -74], [-14, -30]]
        .map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="9" ry="13" fill="${b % 4 ? "#5f8a45" : "#4d7a3a"}" transform="rotate(${a * 3} ${x + a} ${y + b})"/>`)
        .join("");
  if (kind === "palm")
    l = `<g stroke="#5f8a45" stroke-width="4" fill="none" stroke-linecap="round"><path d="M${x} ${y - 18}q-6 -30 -30 -46"/><path d="M${x} ${y - 18}q4 -36 26 -50"/><path d="M${x} ${y - 18}q0 -40 2 -62"/><path d="M${x} ${y - 18}q-20 -14 -38 -16"/><path d="M${x} ${y - 18}q18 -16 36 -14"/></g>`;
  if (kind === "snake")
    l = [-8, -3, 2, 7]
      .map((a, i) => `<path d="M${x + a} ${y - 18}q${-3 + i * 2} -24 ${a / 2} -${34 + (i % 2) * 10}q4 14 4 ${34 + (i % 2) * 10}z" fill="${i % 2 ? "#5f7d3d" : "#47683a"}"/>`)
      .join("");
  if (kind === "trail")
    l =
      `<ellipse cx="${x}" cy="${y - 20}" rx="16" ry="6" fill="#5f8a45"/>` +
      [-12, -2, 10]
        .map(
          (a) =>
            `<path d="M${x + a} ${y - 18}q${a} 30 ${a / 2} 50" stroke="#5f8a45" stroke-width="2" fill="none"/>` +
            [10, 22, 34, 46].map((d) => `<ellipse cx="${x + a + (a / 2) * (d / 46)}" cy="${y - 18 + d}" rx="4" ry="3" fill="#6b9a4c"/>`).join(""),
        )
        .join("");
  if (kind === "branch")
    l =
      `<path d="M${x} ${y - 18}q-4 -30 -16 -52M${x} ${y - 24}q8 -20 22 -34" stroke="#4a3a2a" stroke-width="2" fill="none"/>` +
      [[-14, -62], [-8, -50], [18, -52], [12, -44], [-4, -40]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3" fill="${BLOSSOM}"/>`).join("");
  return l + `<path d="M${x - 12} ${y - 20}h24l-3 20h-18z" fill="${pot}"/>` + shadow(x, y + 1, 16, 3);
};

/** A row of book spines along a shelf at baseline y, filling width w. */
export const books = (x: number, y: number, w: number, colors: string[]): string => {
  let s = "";
  let i = 0;
  let cx = x;
  while (cx < x + w - 6) {
    const bw = 5 + ((i * 7) % 5);
    const bh = 18 + ((i * 11) % 9);
    s += rect(cx, y - bh, bw, bh, colors[i % colors.length]);
    cx += bw + 1;
    i++;
  }
  return s;
};

/** A framed picture; `inner` is drawn in the frame's own w×h coordinate space. */
export const pictureFrame = (x: number, y: number, w: number, h: number, color: string, inner: string): string =>
  `${rect(x - 4, y - 4, w + 8, h + 8, color)}<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${inner}</svg>`;

/** Table lamp standing on (x, y); `extra` is drawn after the shade (fringe, tassels). */
export const tableLamp = (x: number, y: number, base: string, shade: string, extra = ""): string =>
  `<path d="M${x - 6} ${y}q-6 -12 0 -20h12q6 8 0 20z" fill="${base}"/><path d="M${x} ${y - 20}v-6" stroke="#333" stroke-width="2"/><path d="M${x - 14} ${y - 26}l5 -18h18l5 18z" fill="${shade}"/>${extra}<path d="M${x - 30} ${y - 26}q30 26 60 0" fill="#fff6d0" opacity=".15"/>`;

/** Bedside table, w wide and h tall, standing on the floor line y. */
export const nightstand = (x: number, y: number, w: number, h: number, color: string): string =>
  `${rect(x, y - h, w, h, color, 'rx="2"')}${rect(x, y - h, w, 4, "#fff", 'opacity=".15"')}${rect(x, y - h, w, h, "url(#side)", 'rx="2"')}<path d="M${x + 3} ${y - h / 2}h${w - 6}" stroke="#000" stroke-opacity=".2"/><circle cx="${x + w / 2}" cy="${y - h * 0.72}" r="1.8" fill="#c9a13d"/>${shadow(x + w / 2, y + 1, w / 1.6, 3)}`;

export interface BedOptions {
  duvet: string;
  /** Markup drawn behind the bed (the headboard). */
  headboard?: string;
  /** Markup over the duvet (quilting, trim). */
  pattern?: string;
  skirt?: string;
  pillows?: string[];
  /** Throw blanket across the foot of the bed, and markup drawn on it. */
  throwFill?: string;
  throwPattern?: string;
  /** Leg colour; bare legs are drawn only when set. */
  legs?: string;
}

/** A bed seen from the side, w wide, starting at x, standing on the floor line. */
export const bed = (x: number, w: number, o: BedOptions): string => {
  const y = 170;
  const top = y - 38;
  const pillows = o.pillows ?? [];
  return `${shadow(x + w / 2, y + 2, w / 1.8, 6)}${o.headboard ?? ""}${rect(x, top, w, 30, o.duvet, 'rx="5"')}${o.pattern ?? ""}${rect(x, top, w, 30, "url(#dv)", 'rx="5"')}${rect(x, top + 22, w, 16, o.skirt ?? o.duvet, 'rx="3"')}${rect(x, top + 22, w, 16, "#000", 'opacity=".1" rx="3"')}${pillows
    .map((c, i, a) => {
      const px = x + 8 + i * ((w - 16) / a.length);
      const py = top - 14 + (i % 2 ? 3 : 0);
      const pw = (w - 16) / a.length - 4;
      const ph = 16 - (i % 2 ? 3 : 0);
      return `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="7" fill="${c}"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="7" fill="url(#pl)"/>`;
    })
    .join("")}${o.throwFill ? `<path d="M${x + w * 0.55} ${top + 1}h${w * 0.45}v${34}h${-w * 0.45}q-6 -18 0 -34z" fill="${o.throwFill}"/>${o.throwPattern ?? ""}` : ""}${o.legs ? `<path d="M${x + 4} ${y - 2}v6M${x + w - 4} ${y - 2}v6" stroke="${o.legs}" stroke-width="5"/>` : ""}`;
};

/** Oval rug with a border line and an optional centre medallion. */
export const ovalRug = (cx: number, cy: number, rx: number, ry: number, fill: string, border: string, centre?: string): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx - 10}" ry="${ry - 4}" fill="none" stroke="${border}" stroke-width="3"/>${centre ? `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.45}" ry="${ry * 0.45}" fill="${centre}"/>` : ""}`;

/** Rectangular rug in perspective, from x1 to x2 along its back edge at y; `pattern` drawn on top. */
export const flatRug = (x1: number, x2: number, y: number, fill: string, border: string, pattern = ""): string =>
  `<path d="M${x1} ${y}h${x2 - x1}l24 46h${-(x2 - x1) - 48}z" fill="${fill}"/><path d="M${x1 + 6} ${y + 5}h${x2 - x1 - 12}l18 36h${-(x2 - x1) - 24}z" fill="none" stroke="${border}" stroke-width="3"/>${pattern}`;
