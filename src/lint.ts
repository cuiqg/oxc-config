import type { OxlintConfig } from "oxlint";

export const lintConfig: OxlintConfig = {
  plugins: ["unicorn", "oxc", "vue", "import", "node", "eslint", "promise"],
  categories: {
    correctness: "error",
  },
  rules: {
    "stylistic/array-bracket-spacing": "error",
    "stylistic/array-element-newline": ["error", "consistent"],
    "stylistic/array-bracket-newline": ["error", "consistent"],
  },
  env: {
    builtin: true,
    vue: true,
    node: true,
  },
  jsPlugins: [
    {
      name: "stylistic",
      specifier: "@stylistic/eslint-plugin",
    },
  ],
  ignorePatterns: [
    "src/components/ui/**",
    "src-tauri/**",
    "src/auto-imports.d.ts",
    "src/typed-router.d.ts",
    "fixtures",
    "dist",
  ],
};

export default lintConfig;
