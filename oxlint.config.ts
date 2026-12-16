import { defineConfig } from "oxlint";
import { lintConfig } from "./src/lint.ts";

export default defineConfig({
  ...lintConfig,
});
