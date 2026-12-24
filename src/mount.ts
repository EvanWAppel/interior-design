import { GLOBAL_VILLAGE_PALETTE, STYLES, TIMELINE } from "./data.ts";
import { cards, swatches, timeline } from "./render.ts";

/** Fills the page's generated sections: the Global Village swatches, timeline and style cards. */
export function mount(doc: Document): void {
  const fill = (id: string, html: string) => {
    const el = doc.getElementById(id);
    if (!el) throw new Error(`#${id} missing from the page`);
    el.innerHTML = html;
  };
  fill("gvsw", swatches(GLOBAL_VILLAGE_PALETTE));
  fill("tl", timeline(TIMELINE));
  fill("cards", cards(STYLES));
}
