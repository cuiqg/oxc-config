import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'tsdown'
import { fmtConfig } from './src/fmt.ts'
import { lintConfig } from './src/lint.ts'

const outDir = 'dist'

export default defineConfig({
  entry: ['src/index.ts', 'src/fmt.ts', 'src/lint.ts'],
  outDir,
  format: ['esm'],
  shims: true,
  clean: true,
  platform: 'node',
  minify: true,
  exports: {
    packageJson: false,
    customExports: {
      './oxlintrc.jsonc': './dist/oxlintrc.jsonc',
      './oxfmtrc.jsonc': './dist/oxfmtrc.jsonc',
    },
  },
  dts: true,
  hooks: {
    'build:done': async () => {
      const targetDir = resolve(process.cwd(), outDir)
      await mkdir(targetDir, { recursive: true })
      await Promise.all([
        writeFile(resolve(targetDir, 'oxlintrc.jsonc'), `${JSON.stringify(lintConfig, null, 2)}\n`, 'utf8'),
        writeFile(resolve(targetDir, 'oxfmtrc.jsonc'), `${JSON.stringify(fmtConfig, null, 2)}\n`, 'utf8'),
      ])
    },
  },
})
