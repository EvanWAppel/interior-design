// HTML building blocks shared by the page renderers.

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escapes text for element content or a quoted attribute. */
export const esc = (s: string | number): string => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

/** Joins a list of markup strings. */
export const join = <T>(items: readonly T[], f: (item: T, i: number) => string): string => items.map(f).join("");

/** A Google Fonts css2 stylesheet URL; `text` subsets it to just those characters. */
export function fontsUrl(families: string[], text?: string): string {
  const fam = families.map((f) => "family=" + encodeURIComponent(f).replace(/%20/g, "+").replace(/%3A/g, ":").replace(/%40/g, "@").replace(/%2C/g, ",").replace(/%3B/g, ";"));
  return "https://fonts.googleapis.com/css2?" + fam.join("&") + "&display=swap" + (text ? "&text=" + encodeURIComponent(text) : "");
}

export const SITE = "https://interior-design.evanappel.me";
export const BODY_FONT = "DM Sans:opsz,wght@9..40,400;9..40,500;9..40,700";

export interface Head {
  title: string;
  description: string;
  /** Path from the site root, e.g. "/" or "/styles/art-deco/". */
  path: string;
  fonts: string[];
  themeColor: string;
}

/** The document up to and including `<body>`; pair with `docEnd`. */
export function docStart(h: Head, bodyClass: string, bodyStyle = ""): string {
  const url = SITE + h.path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(h.title)}</title>
<meta name="description" content="${esc(h.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(h.title)}">
<meta property="og:description" content="${esc(h.description)}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Swatchbook: a grid of interior styles, each on a tile in its own colours and typeface.">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${h.themeColor}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${h.fonts.map((f) => `<link rel="stylesheet" href="${esc(f)}">`).join("\n")}
<link rel="stylesheet" href="/site.css">
</head>
<body class="${bodyClass}"${bodyStyle ? ` style="${esc(bodyStyle)}"` : ""}>
<a class="skip" href="#main">Skip to content</a>
`;
}

export const docEnd = "</body>\n</html>\n";

export function siteHeader(nav: string): string {
  return `<header class="shell"><div class="wrap top">
<a class="brand" href="/">Swatchbook <span>· interior styles</span></a>
<nav aria-label="Site">${nav}</nav>
</div></header>
`;
}

export const siteFooter = `<footer class="shell"><div class="wrap foot">
<strong>Swatchbook</strong>
<span>Room drawings, palettes and type pairings are made for this guide; the photo links open real examples on other sites.</span>
<span>Dates and claims are checked against cited sources. Peak years are rough, for American homes.</span>
</div></footer>
`;
