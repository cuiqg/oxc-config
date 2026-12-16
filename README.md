# @cuiqg/oxc-config

为 [oxlint](https://oxc.rs) 与 [oxfmt](https://oxc.rs) 准备的共享配置集合。

把一份统一的 lint / format 规则抽成可导出的配置对象，多个项目直接继承，省去在每个仓库里复制粘贴几十行规则，也让团队内的代码风格保持一致。

## 特性

- **开箱即用**：`fmtConfig` / `lintConfig` 两个对象，直接展开进项目的 `oxlint.config.ts` / `oxfmt.config.ts`
- **多入口导出**：可整包导入，也可只导入 `fmt` 或 `lint`；同时发布 JSONC 版本
- **类型安全**：基于 oxlint、oxfmt 官方配置类型（`OxlintConfig` / `OxfmtConfig`）编写，改错字段会有类型提示
- **插件齐全**：内置 `unicorn`、`oxc`、`vue`、`import`、`node`、`eslint`、`promise` 插件集
- **约定好的风格**：单引号、无分号、2 空格缩进、120 列宽、LF 换行、导入自动排序等
- **纯 ESM**：仅导出 ESM，体积经 minify 处理，零运行时依赖（`oxlint` / `oxfmt` 为 peer 依赖）

## 安装

```bash
pnpm add -D @cuiqg/oxc-config oxlint oxfmt
# 或者
npm i -D @cuiqg/oxc-config oxlint oxfmt
```

`oxlint` 与 `oxfmt` 是 peer 依赖，需要在使用方项目里自行安装。

## 导出入口

| 子路径                             | 内容                       |
| ---------------------------------- | -------------------------- |
| `@cuiqg/oxc-config`                | `fmtConfig` + `lintConfig` |
| `@cuiqg/oxc-config/fmt`            | 仅 `fmtConfig`             |
| `@cuiqg/oxc-config/lint`           | 仅 `lintConfig`            |
| `@cuiqg/oxc-config/oxlintrc.jsonc` | Oxlint 的 JSONC 配置       |
| `@cuiqg/oxc-config/oxfmtrc.jsonc`  | Oxfmt 的 JSONC 配置        |

## 使用

### oxlint

在 `oxlint.config.ts` 中：

```ts
import { lintConfig } from '@cuiqg/oxc-config/lint'
import { defineConfig } from 'oxlint'

export default defineConfig({
  ...lintConfig,
})
```

需要覆盖个别规则时，展开后再追加即可：

```ts
export default defineConfig({
  ...lintConfig,
  rules: {
    ...lintConfig.rules,
    'no-console': 'off',
  },
})
```

也可以直接使用构建时生成的 JSONC 配置：

```jsonc
// oxlint.config.jsonc
{
  "extends": ["@cuiqg/oxc-config/oxlintrc.jsonc"],
}
```

### oxfmt

在 `oxfmt.config.ts` 中：

```ts
import { fmtConfig } from '@cuiqg/oxc-config/fmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...fmtConfig,
})
```

`oxfmtrc.jsonc` 随包发布，可按 Oxfmt 支持的配置文件格式直接引用或复制。

### 在编辑器里生效

配合 `oxc.oxc-vscode` 扩展，把 oxc 设为默认格式化器，保存时自动格式化：

```jsonc
// .vscode/settings.json
{
  "editor.defaultFormatter": "oxc.oxc-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.format.oxc": "explicit",
    "source.fixAll.oxc": "always",
  },
}
```

## 配置内容

### `fmtConfig`

| 选项     | 值                                                   |
| -------- | ---------------------------------------------------- |
| 缩进     | 2 空格，不用 Tab（`tabWidth: 2` / `useTabs: false`） |
| 行宽     | `printWidth: 120`                                    |
| 引号     | 单引号 `singleQuote: true`                           |
| 分号     | 不使用 `semi: false`                                 |
| 尾随逗号 | `es5`                                                |
| 换行符   | `lf`，文件末尾保留换行                               |
| 属性换行 | 单个属性独占一行 `singleAttributePerLine: true`      |
| 排序     | 导入、Tailwind 类名、`package.json` 均自动排序       |

### `lintConfig`

- `categories.correctness` 全量开启为 `error`
- 追加 `@stylistic/eslint-plugin` 提供的数组风格规则：
  - `stylistic/array-bracket-spacing`
  - `stylistic/array-element-newline`（`consistent`）
  - `stylistic/array-bracket-newline`（`consistent`）
- 环境同时开启 `builtin`、`vue`、`node`
- 默认忽略：`src/components/ui/**`、`src-tauri/**`、`src/auto-imports.d.ts`、`src/typed-router.d.ts`、`fixtures`、`dist`
