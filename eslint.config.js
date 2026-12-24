import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/", "dist/", ".worktrees/", "tests/fixtures/", ".wrangler/"] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  { files: ["src/**/*.ts"], languageOptions: { globals: globals.browser } },
  {
    files: ["tests/**/*.ts", "scripts/**/*.ts", "*.config.{js,ts}"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    // Tests assert on DOM lookups they have just checked exist.
    rules: { "@typescript-eslint/no-non-null-assertion": "off" },
  },
);
