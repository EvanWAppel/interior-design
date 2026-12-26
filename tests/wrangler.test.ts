// wrangler.jsonc: an assets-only Worker serving the Vite build. Workers Builds fails if the
// dashboard name and this name differ, so pin it.
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

// JSONC: drop full-line // comments (the URLs in strings contain // mid-line, so leave those).
const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8").replace(/^\s*\/\/.*$/gm, ""));
const vite = readFileSync("vite.config.ts", "utf8");

test("named interior-design, matching the Workers Builds project", () => {
  expect(config.name).toBe("interior-design");
});

test("serves the Vite output directory with no Worker script", () => {
  expect(config.assets.directory).toBe("./dist");
  expect(vite).toContain('outDir: resolve("dist")');
  expect(config.main).toBeUndefined();
  expect(config.assets.run_worker_first).toBeUndefined();
});

test("workers.dev and preview URLs are set explicitly", () => {
  // Adding routes later makes wrangler infer workers_dev = false (and previews follow) unless
  // both are spelled out. Keep them explicit and in agreement.
  expect(typeof config.workers_dev).toBe("boolean");
  expect(config.preview_urls).toBe(config.workers_dev);
});

test("serves interior-design.evanappel.me as a custom domain", () => {
  expect(config.routes).toEqual([{ pattern: "interior-design.evanappel.me", custom_domain: true }]);
});

test("has a compatibility date", () => {
  expect(config.compatibility_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("build Node matches CI", () => {
  const ci = readFileSync(".github/workflows/check.yml", "utf8");
  const pinned = readFileSync(".node-version", "utf8").trim();
  expect(ci).toContain(`node-version: ${pinned}`);
});
