import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  shims: true,
  clean: true,
  platform: 'node',
  minify: true,
  exports: true,
  watch: true,
  dts: true,
})
