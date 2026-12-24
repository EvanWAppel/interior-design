import { defineConfig } from "vitest/config";

export default defineConfig({
  // cssMinify off: the minifier rewrites the stylesheet (lowers light-dark(), media ranges),
  // so the CSS that ships would no longer be the original's. It is 4.6 KB; gzip covers it.
  build: { outDir: "dist", emptyOutDir: true, cssMinify: false },
  test: { include: ["tests/**/*.test.ts"], environment: "jsdom" },
});
