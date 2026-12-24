// Content of the field guide: palettes, timeline and the seventeen style cards.
// Extracted verbatim from the original artifact; CONTENT-REVIEW.md is generated from here.

export const STYLE_NAMES = ["Bohemian","Tuscan","Shabby chic","Maximalism","Traditional","Victorian","Art Deco","Hollywood Regency","Memphis","Scandinavian","Japandi","Minimalism","Industrial","Modern farmhouse","Coastal","Cottagecore","Dark academia"] as const;
export type StyleName = (typeof STYLE_NAMES)[number];

/** A colour swatch: hex colour and its name. */
export type Swatch = readonly [color: string, name: string];

/** Global Village's spice-market palette, shown as named swatches. */
export const GLOBAL_VILLAGE_PALETTE: readonly Swatch[] = [
  ["#c1562e","Terracotta"],
  ["#e0a32e","Ochre"],
  ["#8a9a6b","Sage"],
  ["#2f6f73","Deep teal"],
  ["#5b2c4b","Eggplant"],
  ["#9c2f24","Paprika"],
  ["#f1e3c9","Raw cotton"],
  ["#5a341c","Cocoa"],
];

export interface Era {
  name: string;
  /** Rough years the look peaked in American homes; an end of TIMELINE_END means "today". */
  start: number;
  end: number;
  /** Drawn in the accent colour: the featured style. */
  featured?: boolean;
}

export const TIMELINE_START = 1830;
export const TIMELINE_END = 2026;
export const TIMELINE_TICKS = [1850, 1900, 1950, 2000];

export const TIMELINE: readonly Era[] = [
  { name: "Victorian", start: 1837, end: 1901 },
  { name: "Art Deco", start: 1922, end: 1940 },
  { name: "Hollywood Regency", start: 1935, end: 1965 },
  { name: "Scandinavian", start: 1950, end: 2026 },
  { name: "Traditional", start: 1900, end: 2026 },
  { name: "Bohemian", start: 1965, end: 1979 },
  { name: "Memphis", start: 1981, end: 1988 },
  { name: "Shabby chic", start: 1989, end: 2006 },
  { name: "Global Village", start: 1991, end: 2001, featured: true },
  { name: "Tuscan", start: 1993, end: 2008 },
  { name: "Minimalism", start: 1995, end: 2026 },
  { name: "Industrial", start: 2003, end: 2020 },
  { name: "Coastal", start: 1995, end: 2026 },
  { name: "Modern farmhouse", start: 2013, end: 2024 },
  { name: "Maximalism", start: 2018, end: 2026 },
  { name: "Cottagecore", start: 2018, end: 2026 },
  { name: "Dark academia", start: 2016, end: 2026 },
  { name: "Japandi", start: 2019, end: 2026 },
];

/** Where a scene's lamp light comes from (x across the 380-wide room) and whether it is warm. */
export const LIGHT: Record<StyleName, { x: number; warm: boolean }> = {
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
export const SUN_SHAFT: Partial<Record<StyleName, readonly [number, number]>> = {
  "Bohemian": [250,320],
  "Tuscan": [250,322],
  "Scandinavian": [260,340],
  "Minimalism": [40,190],
  "Industrial": [230,340],
  "Coastal": [240,340],
  "Cottagecore": [250,330],
};

export interface Style {
  name: StyleName;
  era: string;
  /** Kinship tag on the card: close to Global Village, or shares roots with mid-century modern. */
  tag?: "gv" | "mcm";
  description: string;
  features: string[];
  materials: string;
  /** Six colours: wall, floor, sofa, rug, accent, trim. */
  palette: string[];
  /** Pinterest search for photos. */
  photos: string;
  /** Wikipedia article slug, when there is one. */
  wiki?: string;
}

export const STYLES: readonly Style[] = [
  {
    name: "Bohemian",
    era: "1960s–70s, revived in the 2010s",
    tag: "gv",
    description: "Free-spirited and collected, with no rule except \"more texture\". The modern cousin of Global Village, with more plants and lighter walls.",
    features: ["Layered rugs and floor cushions","Macramé, tapestries and trailing plants","Mixed patterns from many places","Low, lounge-y seating"],
    materials: "Rattan, jute, cotton, wool, reclaimed wood, brass",
    palette: ["#efe3d0","#b88a5a","#c9a26b","#a4442b","#d78b2e","#5a3a22"],
    photos: "bohemian bedroom",
  },
  {
    name: "Tuscan",
    era: "1990s–2000s (Italian farmhouse roots)",
    tag: "gv",
    description: "A sun-baked Italian villa imagined for American suburbs. Same decade and the same warm walls as Global Village, with grapes and olive branches in place of world crafts.",
    features: ["Faux-plaster or Venetian plaster walls","Wrought iron and scrolled details","Terracotta floor tile, exposed beams","Grapes, roosters, olive jars"],
    materials: "Terracotta, travertine, iron, distressed walnut, linen",
    palette: ["#d9a868","#9c5a35","#7a3b2e","#6b6b3a","#d8b04a","#3a2414"],
    photos: "tuscan style interior 90s",
  },
  {
    name: "Shabby chic",
    era: "Late 1980s–2000s",
    tag: "gv",
    description: "Soft, faded and romantic: flea-market finds painted white and allowed to chip. Popularised by designer Rachel Ashwell, whose Shabby Chic shop opened in 1989.",
    features: ["White painted, distressed furniture","Faded cabbage-rose florals","Loose slipcovers, ruffles","Chandeliers in plain rooms"],
    materials: "Painted pine, linen, cotton, chippy iron, crystal",
    palette: ["#f6f1ea","#d8c8b4","#efe6dc","#e5c3c3","#b9cfd9","#c9bfae"],
    photos: "shabby chic bedroom",
  },
  {
    name: "Maximalism",
    era: "Always, peaking again since about 2018",
    tag: "gv",
    description: "More is more: saturated colour, clashing pattern, and every wall used. Global Village is one flavour of maximalism.",
    features: ["Gallery walls floor to ceiling","Pattern on pattern","Bold painted ceilings and trim","Collections on display"],
    materials: "Velvet, wallpaper, lacquer, anything with personality",
    palette: ["#1f5c4a","#5a2a2a","#d14a6a","#e0a32e","#3a4fa0","#111111"],
    photos: "maximalist bedroom",
  },
  {
    name: "Traditional",
    era: "18th–19th-century roots, never left",
    description: "Calm, formal and symmetrical, built on English and French classics. Feels inherited rather than bought.",
    features: ["Matched pairs of lamps and chairs","Rolled-arm sofas, wingback chairs","Crown moulding and wainscoting","Damask, toile and florals"],
    materials: "Mahogany, cherry, silk, velvet, brass",
    palette: ["#e9e1cf","#6a4a30","#6b2e2e","#1f3a5f","#c9a86a","#4b3a2a"],
    photos: "traditional interior design bedroom",
  },
  {
    name: "Victorian",
    era: "1837–1901",
    description: "Dark, rich and crowded. Every surface patterned, every shelf full, heavy curtains shutting out the street.",
    features: ["Busy wallpaper and fringed lampshades","Button-tufted chairs and fainting couches","Curio cabinets, ornate carved wood","Heavy layered drapes"],
    materials: "Carved walnut, velvet, brocade, stained glass",
    palette: ["#3c2a3a","#3a2418","#6b1f2a","#2e4a32","#c9a13d","#1a1210"],
    photos: "victorian interior",
    wiki: "Victorian_decorative_arts",
  },
  {
    name: "Art Deco",
    era: "1920s–1930s",
    description: "Jazz Age glamour: geometry, gloss and gold. Fan shapes, sunbursts and stepped forms like a skyscraper.",
    features: ["Fan and sunburst motifs","Lacquer, mirror and chrome","Curved, channel-tufted seating","Black and gold with jewel colour"],
    materials: "Lacquered wood, marble, chrome, brass, velvet",
    palette: ["#14302b","#111111","#0f6b5a","#d6c08a","#c9a13d","#c9a13d"],
    photos: "art deco bedroom",
    wiki: "Art_Deco",
  },
  {
    name: "Hollywood Regency",
    era: "1930s–1960s, revived in the 2000s",
    description: "Movie-star glamour turned up loud: lacquered colour, mirrors, gilt and high contrast.",
    features: ["Black-and-white floors","Mirrored and lacquered furniture","Hot pink, emerald and turquoise","Gilded bamboo and animal print"],
    materials: "Lacquer, mirror glass, gilt metal, velvet, silk",
    palette: ["#f3c5cf","#222222","#0f6a55","#ffffff","#c9a13d","#111111"],
    photos: "hollywood regency interior",
    wiki: "Hollywood_Regency",
  },
  {
    name: "Memphis",
    era: "1981–1988",
    description: "A Milan design group led by Ettore Sottsass broke every rule of good taste: toy-like shapes, squiggles and clashing colour.",
    features: ["Squiggles, confetti dots and terrazzo","Primary colours plus pastel","Furniture built from simple shapes","Plastic laminate as a feature"],
    materials: "Laminate, terrazzo, painted metal, glass",
    palette: ["#fff4d6","#e9e3d6","#ff5a5f","#33b8e0","#ffd23f","#111111"],
    photos: "memphis design interior",
    wiki: "Memphis_Group",
  },
  {
    name: "Scandinavian",
    era: "1930s on, mainstream since the 1950s",
    tag: "mcm",
    description: "Light, functional and cosy for long dark winters. Shares its roots with mid-century modern (the \"Danish modern\" branch), so look closely at the legs and wood.",
    features: ["White walls, pale floors","Simple, useful furniture","Sheepskin, wool throws, candles","Very little ornament"],
    materials: "Birch, ash, pine, wool, linen, sheepskin",
    palette: ["#f4f3ef","#d9c7a8","#c9c9c4","#e6e2da","#9fb3a0","#4a4a48"],
    photos: "scandinavian bedroom",
    wiki: "Scandinavian_design",
  },
  {
    name: "Japandi",
    era: "Late 2010s to today",
    tag: "mcm",
    description: "Japanese calm meets Scandinavian comfort: low furniture, natural texture and quiet, handmade imperfection. Its low, clean-lined wood pieces can read as mid-century.",
    features: ["Low beds and seating","Paper lanterns and ceramics","Muted earth tones","Wabi-sabi: beauty in imperfection"],
    materials: "Oak, ash, bamboo, paper, stone, linen",
    palette: ["#ebe5da","#a88b6a","#cbbfae","#d9d2c4","#5f6b55","#3a332c"],
    photos: "japandi bedroom",
    wiki: "Japandi",
  },
  {
    name: "Minimalism",
    era: "1990s to today",
    description: "Only what is needed, and lots of empty space. Storage is hidden, colour is quiet and every object is chosen.",
    features: ["Clear surfaces, hidden storage","Monochrome or neutral palette","Few, simple furniture pieces","Light as decoration"],
    materials: "Plaster, concrete, pale wood, linen, glass",
    palette: ["#f5f5f3","#d4d0c8","#e8e6e1","#ecebe7","#bdbab3","#8a8780"],
    photos: "minimalist bedroom",
    wiki: "Minimalism",
  },
  {
    name: "Industrial",
    era: "Loft conversions from the 1970s, peak about 2005–2020",
    description: "Old factories made into homes: the raw building is the decoration.",
    features: ["Exposed brick, ducts and pipes","Black steel and factory windows","Bare-bulb (Edison) lights","Worn leather and reclaimed wood"],
    materials: "Brick, steel, concrete, reclaimed timber, leather",
    palette: ["#a9573a","#5b5853","#7b4a2a","#3d3b38","#d9a441","#2a2725"],
    photos: "industrial loft bedroom",
  },
  {
    name: "Modern farmhouse",
    era: "2010s (boosted by TV renovation shows)",
    description: "Country comfort made crisp: white walls, black accents and barn details.",
    features: ["Shiplap walls and sliding barn doors","White, black and natural wood","Galvanised metal and farm signs","Big round mirrors, linen bedding"],
    materials: "Painted pine, reclaimed wood, galvanised steel, linen",
    palette: ["#f7f6f2","#a07a52","#e9e5dc","#d8d2c6","#2b2b2b","#6b5a48"],
    photos: "modern farmhouse bedroom",
  },
  {
    name: "Coastal",
    era: "Beach-house classic",
    description: "Breezy and bright, like a summer rental: blue and white, sun-bleached wood and woven texture.",
    features: ["Blue and white stripes","Driftwood and whitewashed wood","Rattan and seagrass","Shells, coral and sea glass, used lightly"],
    materials: "Linen, cotton, rattan, seagrass, whitewashed wood",
    palette: ["#eef4f6","#d9c8a8","#ffffff","#2f5d8a","#7fb3c8","#c4b08a"],
    photos: "coastal bedroom",
  },
  {
    name: "Cottagecore",
    era: "Internet revival from about 2018",
    description: "A cosy English cottage: florals, quilts and things you could have made yourself.",
    features: ["Floral wallpaper and chintz","Patchwork quilts, crochet, lace","Dried flowers and baskets","Painted vintage furniture"],
    materials: "Cotton, wool, painted wood, wicker, ceramic",
    palette: ["#f3ead8","#9c7a55","#c9d6b0","#d9a5a0","#e8c46a","#6a7d55"],
    photos: "cottagecore bedroom",
    wiki: "Cottagecore",
  },
  {
    name: "Dark academia",
    era: "Internet aesthetic from about 2015",
    description: "An old university library at night: deep colour, books everywhere, brass lamps and worn leather.",
    features: ["Floor-to-ceiling books","Deep green, brown and burgundy","Leather armchairs, tweed and plaid","Busts, globes, candles"],
    materials: "Dark wood, leather, brass, wool, tweed",
    palette: ["#2d2a24","#3a2418","#5a3a26","#2e4636","#b8923e","#1a1512"],
    photos: "dark academia bedroom",
    wiki: "Dark_academia",
  },
];
