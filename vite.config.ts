import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

// Every page scripts/prerender.ts wrote into site/ is a Vite entry (D-014).
export const pagesIn = (root: string) =>
  existsSync(root) ? readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html")).map((f) => resolve(root, f)) : [];

// SITE_ROOT lets the build test prerender into a temp directory instead of site/.
const root = resolve(process.env.SITE_ROOT ?? "site");

export default defineConfig(({ command }) => ({
  root,
  publicDir: resolve("public"),
  build: {
    outDir: resolve("dist"),
    emptyOutDir: true,
    // No data: URIs (the CSP's img-src is 'self'), and the stylesheet ships as written (D-007).
    assetsInlineLimit: 0,
    cssMinify: false,
    rollupOptions: { input: command === "build" ? pagesIn(root) : undefined },
  },
  test: { root: ".", include: ["tests/**/*.test.ts"], environment: "jsdom" },
}));
