import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

// Every page scripts/prerender.ts wrote into site/ is a Vite entry (D-014).
const pages = () => readdirSync("site", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html")).map((f) => resolve("site", f));

export default defineConfig(({ command }) => ({
  root: "site",
  publicDir: resolve("public"),
  build: {
    outDir: resolve("dist"),
    emptyOutDir: true,
    // No data: URIs (the CSP's img-src is 'self'), and the stylesheet ships as written (D-007).
    assetsInlineLimit: 0,
    cssMinify: false,
    rollupOptions: { input: command === "build" ? pages() : undefined },
  },
  test: { root: ".", include: ["tests/**/*.test.ts"], environment: "jsdom" },
}));
