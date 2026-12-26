// Writes the whole site as static files into site/ (D-014): the landing page, one page per
// style, the room drawings and the stylesheet. `vite build` then bundles site/ into dist/.
// Run: node scripts/prerender.ts
import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { STYLES } from "../src/content/index.ts";
import { Defs } from "../src/draw.ts";
import { landingPage } from "../src/pages/landing.ts";
import { stylePage } from "../src/pages/style.ts";
import { sceneSvg } from "../src/rooms.ts";

export const OUT = "site";

/** Writes the site into `out` (default site/); tests pass a temp directory. */
export function prerender(out = OUT): string[] {
  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(out, path)), { recursive: true });
    writeFileSync(join(out, path), text);
  };
  rmSync(out, { recursive: true, force: true });
  const written: string[] = [];
  const put = (path: string, text: string) => {
    write(path, text);
    written.push(path);
  };
  put("index.html", landingPage());
  const d = new Defs();
  for (const s of STYLES) {
    put(`styles/${s.slug}/index.html`, stylePage(s));
    if ("scene" in s.room) put(`rooms/${s.slug}.svg`, sceneSvg(d, s.room.scene).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ') + "\n");
    else {
      mkdirSync(join(out, "rooms"), { recursive: true });
      copyFileSync(join("src/rooms", s.room.file), join(out, "rooms", `${s.slug}.svg`));
      written.push(`rooms/${s.slug}.svg`);
    }
  }
  mkdirSync(join(out, "rooms/pieces"), { recursive: true });
  for (const f of readdirSync("src/rooms/pieces")) {
    copyFileSync(join("src/rooms/pieces", f), join(out, "rooms/pieces", f));
    written.push(`rooms/pieces/${f}`);
  }
  copyFileSync("src/site.css", join(out, "site.css"));
  written.push("site.css");
  return written;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = prerender();
  console.log(`prerender: ${files.filter((f) => f.endsWith(".html")).length} pages, ${files.length} files in ${OUT}/`);
}
