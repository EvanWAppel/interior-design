// The shape of one style in the guide. Every style uses the same template; optional
// sections render only when a style has them.

export interface Swatch {
  name: string;
  hex: string;
}

/** A feature that gives the style away: a heading, and a sentence when there is one. */
export interface Tell {
  h: string;
  p?: string;
}

/** A famous object or building, with a sketch file in src/rooms/pieces/ when drawn. */
export interface Piece {
  name: string;
  by: string;
  year: string;
  note: string;
  url: string;
  sketch?: string;
}

export interface Beat {
  y: string;
  t: string;
}

export interface Relative {
  name: string;
  text: string;
}

export interface Link {
  label: string;
  url: string;
}

/** Where a claim comes from; drafted styles carry one per fact (D-011). */
export interface Source {
  field: string;
  claim: string;
  url: string;
}

/** How the style's card and page title are set: background colour and display type. */
export interface Tile {
  bg: string;
  /** Google Fonts css2 family spec, e.g. "Poiret One" or "Playfair Display:ital,wght@1,600". */
  family: string;
  /** Declarations for the display type (font-family, weight, style, transform, tracking). */
  css: string;
}

export interface Style {
  slug: string;
  name: string;
  /** Era as shown, e.g. "1922–1940" or "Beach-house classic". */
  era: string;
  /** Rough peak years for the timeline; null when the style has none on the chart. */
  start: number | null;
  end: number | null;
  summary: string;
  essay: string[];
  tells: Tell[];
  materials: string[];
  motifs?: string[];
  palette: Swatch[];
  paletteNote?: string;
  relatives?: Relative[];
  pieces?: Piece[];
  history?: Beat[];
  links: Link[];
  /** Room drawing: a procedural scene (src/scenes.ts) or a static file in src/rooms/. */
  room: { scene: string } | { file: string };
  tile: Tile;
  sources?: Source[];
}
