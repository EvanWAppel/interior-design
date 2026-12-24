import { describe, expect, test } from "vitest";
import { Defs, bed, pictureFrame, plant, rect, shadow, windowView } from "../src/draw.ts";

describe("Defs", () => {
  test("ids are unique across scenes; defs reset per scene", () => {
    const d = new Defs();
    expect(d.beginScene()).toBe(1);
    expect(d.gradient("#000", "#fff")).toBe("url(#g2)");
    expect(d.pattern(4, 4, "<i/>")).toBe("url(#p3)");
    expect(d.markup).toBe(
      '<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
        '<pattern id="p3" width="4" height="4" patternUnits="userSpaceOnUse"><i/></pattern>',
    );
    expect(d.beginScene()).toBe(4);
    expect(d.markup).toBe("");
    expect(d.current).toBe(4);
  });
});

describe("primitives", () => {
  test("rect keeps the original's attribute order and trailing extra", () => {
    expect(rect(1, 2, 3, 4, "#abc")).toBe('<rect x="1" y="2" width="3" height="4" fill="#abc" />');
    expect(rect(0, 0, 1, 1, "red", 'rx="2"')).toBe('<rect x="0" y="0" width="1" height="1" fill="red" rx="2"/>');
  });

  test("shadow scales the ellipse and uses the shared blur filter", () => {
    expect(shadow(10, 20, 10)).toBe('<ellipse cx="10" cy="20" rx="10.5" ry="8" fill="#000" opacity=".28" filter="url(#blr)"/>');
  });

  test("window: arch, grid mullions and curtains", () => {
    const plain = windowView(0, 0, 40, 60, { sky: "#9cf" });
    expect(plain).toContain('<rect x="0" y="0" width="40" height="60" fill="#9cf" />');
    expect(plain).toContain('<path d="M20 0v60M0 30h40" stroke="#fff" stroke-width="4"/>');
    const arch = windowView(0, 0, 40, 60, { sky: "#9cf", arch: true, mull: "none" });
    expect(arch).toContain('<path d="M0 60V20a20 20 0 0 1 40 0V60z" fill="#9cf"/>');
    expect(arch).not.toContain("stroke-width=\"4\"");
    const grid = windowView(0, 0, 30, 40, { sky: "#9cf", mull: "grid", n: 3, m: 2 });
    expect(grid.match(/stroke-width="3"/g)).toHaveLength(3);
    expect(windowView(0, 0, 30, 40, { sky: "#9cf", curtain: "#f00" })).toContain('stroke="#333"');
  });

  test("plant kinds all end with a pot and a shadow", () => {
    for (const kind of ["fid", "palm", "snake", "trail", "branch"] as const) {
      const svg = plant(50, 100, "#a52", kind);
      expect(svg).toMatch(/<path d="M38 80h24l-3 20h-18z" fill="#a52"\/><ellipse [^>]+filter="url\(#blr\)"\/>$/);
    }
  });

  test("bed draws one pillow per colour and an optional throw", () => {
    const svg = bed(100, 160, { duvet: "#fff", pillows: ["#a00", "#0a0", "#00a"], throwFill: "#123" });
    expect(svg.match(/rx="7" fill="url\(#pl\)"/g)).toHaveLength(3);
    expect(svg).toContain('fill="#123"');
    expect(bed(100, 160, { duvet: "#fff" })).not.toContain("url(#pl)");
  });

  test("picture frame nests a viewport-sized svg", () => {
    expect(pictureFrame(10, 10, 20, 30, "#c90", "<i/>")).toBe(
      '<rect x="6" y="6" width="28" height="38" fill="#c90" /><svg x="10" y="10" width="20" height="30" viewBox="0 0 20 30" preserveAspectRatio="none"><i/></svg>',
    );
  });
});
