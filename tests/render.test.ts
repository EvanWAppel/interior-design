import { describe, expect, test } from "vitest";
import { STYLES, STYLE_NAMES, TIMELINE } from "../src/data.ts";
import { Defs } from "../src/draw.ts";
import { cards, scene, swatches, timeline } from "../src/render.ts";
import { mount } from "../src/mount.ts";

const parse = (html: string) => new DOMParser().parseFromString(`<div>${html}</div>`, "text/html").body.firstElementChild!;

test("swatches: one tile per colour, named", () => {
  expect(swatches([["#c1562e", "Terracotta"]])).toBe('<div><i style="background:#c1562e"></i><span>Terracotta</span></div>');
});

describe("timeline", () => {
  test("bars sit at the year's share of 1830–2026; ongoing styles read 'today'", () => {
    const el = parse(timeline([{ name: "Japandi", start: 2019, end: 2026 }]));
    const bar = el.querySelector<HTMLElement>(".bar")!;
    expect(bar.style.left).toBe("96.43%");
    expect(bar.title).toBe("2019–today");
  });
  test("short eras get a minimum visible width; the featured one is hot", () => {
    const el = parse(timeline([{ name: "X", start: 2000, end: 2000, featured: true }]));
    expect(el.querySelector<HTMLElement>(".bar.hot")!.style.width).toBe("1.2%");
  });
  test("axis ticks", () => {
    expect([...parse(timeline(TIMELINE)).querySelectorAll(".ax span")].map((s) => s.textContent)).toEqual(["1850", "1900", "1950", "2000"]);
  });
});

describe("scenes", () => {
  test.each(STYLE_NAMES)("%s draws a labelled, self-contained svg", (name) => {
    const d = new Defs();
    const svg = parse(scene(d, name)).querySelector("svg")!;
    expect(svg.getAttribute("aria-label")).toBe(`Drawing of a ${name} bedroom`);
    // Every url(#id) the drawing uses is defined in its own <defs>.
    const defined = new Set([...svg.querySelectorAll("defs [id]")].map((e) => e.id));
    for (const [, id] of svg.outerHTML.matchAll(/url\(#([\w-]+)\)/g)) expect(defined, id).toContain(id);
  });

  test("ids never repeat between cards", () => {
    // Generated ids only; the shared filters (blr, grn, pl …) repeat per svg, as in the original.
    const ids = [...parse(cards(STYLES)).querySelectorAll("[id]")].map((e) => e.id).filter((id) => /^(g|p|glow)\d+$/.test(id));
    expect(ids.length).toBeGreaterThan(50);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

test("cards show tags, palette, features and links", () => {
  const el = parse(cards(STYLES));
  expect(el.querySelectorAll(".tag:not(.mcm)")).toHaveLength(STYLES.filter((s) => s.tag === "gv").length);
  expect(el.querySelectorAll(".tag.mcm")).toHaveLength(2);
  const boho = el.querySelector("article")!;
  expect(boho.querySelectorAll(".pal i")).toHaveLength(6);
  expect(boho.querySelector(".lk a")!.getAttribute("href")).toBe("https://www.pinterest.com/search/pins/?q=bohemian%20bedroom");
  expect(el.querySelectorAll("a[href^='https://en.wikipedia.org/wiki/']")).toHaveLength(STYLES.filter((s) => s.wiki).length);
});

test("mount fails loudly when a section is missing", () => {
  const doc = document.implementation.createHTMLDocument();
  expect(() => mount(doc)).toThrow("#gvsw missing from the page");
});
