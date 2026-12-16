# AGENTS.md

本文件为在此仓库中工作的 AI 代理提供指引。

## 概览

`@cuiqg/oxc-config` 是一个共享配置包，导出 `fmtConfig`（Oxfmt）和 `lintConfig`（Oxlint）对象，供其他项目展开到自己的配置文件中。源码使用 TypeScript，构建产物为纯 ESM，发布到 npm。

## 工具链

- 包管理器：**pnpm 12.29.0**，在 `package.json` 的 `devEngines` 中固定。请使用 `pnpm`，不要使用 npm/yarn。
- 模块类型：ESM（`"type": "module"`）。
- 主要开发依赖：`tsdown`、`typescript`、`oxlint`、`oxfmt`、`bumpp`、`@stylistic/eslint-plugin`、`@cuiqg/tsc-config`。
- `oxlint` / `oxfmt` 同时是 peer 依赖，由使用方项目自行安装。

## 常用命令

- `pnpm install` — 安装依赖。
- `pnpm dev` — `tsdown --watch`，开发时监听构建。
- `pnpm build` — 构建到 `dist/`，一次性完成并退出。
- `pnpm lint` / `pnpm lint:fix` — 检查/修复本仓库的 lint 问题。
- `pnpm fmt` / `pnpm fmt:check` — 格式化/校验格式。
- `pnpm release` — 仅执行 `bumpp`：升级版本、提交并推送 `v*` 标签；发布由 `.github/workflows/publisher.yaml` 在标签推送后执行。

没有测试框架或测试脚本；`pnpm lint` 与 `pnpm fmt:check` 是仅有的校验。

## 目录结构

- `src/index.ts` — 统一导出 `fmtConfig`、`lintConfig`。
- `src/fmt.ts` / `src/lint.ts` — 配置对象，使用 `oxfmt` / `oxlint` 官方类型。
- `oxfmt.config.ts` / `oxlint.config.ts` — 本仓库自身使用的配置，展开自 `src/`。
- `tsdown.config.ts` — 构建配置：入口 `src/index.ts`，ESM、Node 平台、minify、生成 d.ts、`exports: true`。
- `bump.config.ts` — `bumpp` 配置。
- `tsconfig.json` — 继承 `@cuiqg/tsc-config`。
- `dist/` — 构建产物，不要手动编辑。

## 约定

- 代码风格遵循 `fmtConfig`：单引号、无分号、2 空格缩进、120 列宽、LF 换行、导入自动排序。
- **不要在 `tsdown.config.ts` 中设置 `watch: true`**。监听模式只放在 `pnpm dev` 脚本里；否则 `pnpm build` 和 `pnpm publish` 会一直不退出。
- 发布内容由 `package.json` 的 `files: ["dist"]` 白名单控制；npm 会自动带上 `package.json`、`README.md`、`LICENSE`。需要发布新文件时更新该白名单，而不是依赖 `.gitignore`。
- 发布目标由 `publishConfig.registry`（`https://registry.npmjs.org`）决定，即使本地全局 registry 是 npmmirror 也不会用到它。CI 使用 npm Trusted Publishing（OIDC），不需要 `NPM_TOKEN`；需在 npmjs.com 配置 Trusted Publisher 并允许 `npm publish`。
- 修改配置内容时，同步更新 `README.md` 中的说明。
- 提交前运行 `pnpm build`、`pnpm lint`、`pnpm fmt:check`。
