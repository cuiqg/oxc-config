import type { OxfmtConfig } from "oxfmt";

export const fmtConfig: OxfmtConfig = {
  printWidth: 120,
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: true,
  singleAttributePerLine: true,
  arrowParens: "always",
  quoteProps: "as-needed",
  trailingComma: "es5",
  bracketSameLine: false,
  bracketSpacing: true,
  endOfLine: "lf",
  embeddedLanguageFormatting: "auto",
  htmlWhitespaceSensitivity: "css",
  insertFinalNewline: true,
  ignorePatterns: [],
  objectWrap: "preserve",
  overrides: [],
  jsdoc: true,
  associations: [],
  sortImports: true,
  sortTailwindcss: true,
  sortPackageJson: true,
};

export default fmtConfig;
