---
title: 贡献与工程规范
order: 1
toc: content
group:
  title: 参与贡献
  order: 3
---

# 贡献与工程规范

欢迎参与 `@jaytam/antd-ms` 的研发与文档建设。本页汇总了仓库目录结构、本地开发命令、提交规范与版本发布约定，帮助你高效提交高质量 PR。

## 1. 仓库目录结构

本仓库使用 **pnpm** 管理依赖、**Dumi 2** 驱动文档站与组件调试、**Father 4** 以 bundless 模式同时产出 `es/` 与 `lib/` 双产物：

```text
antd-ms/
├── .dumi/                  # 文档站主题覆盖、自定义首页、Slot 与 Design Token 实验室
├── public/                 # 文档站静态资源（favicon.svg、logo.svg 等）
├── src/
│   ├── components/         # 19 个中台业务组件（每个组件含源码、__demo__、__test__ 与 index.md）
│   ├── fields/             # 28 种强语义字段原语
│   ├── design/             # getAntdTheme()、antdMsTheme 与 designToken
│   ├── locale/             # zh_CN / en_US 国际化文案
│   ├── hooks/              # 公共 React Hooks
│   ├── utils/              # 工具函数
│   └── docs/               # 指南（guide）、设计系统（spec）与总览页文档
├── .dumirc.ts              # Dumi 站点与路由配置
└── package.json            # 脚本与依赖定义
```

## 2. 本地开发与验证命令

请使用 **Node.js 20+** 与 **pnpm 10+**：

```bash
# 安装依赖
pnpm install

# 启动本地文档与组件调试站
pnpm start

# 运行单元测试
pnpm test

# 类型检查 + ESLint + Prettier 格式化校验
pnpm run lint

# 构建组件库产物（es/ 与 lib/）
pnpm run build

# 构建静态文档站（dist/）
pnpm run build:docs
```

> 需要在业务宿主项目中联调本地改动时，推荐使用 `yalc publish` / `yalc add @jaytam/antd-ms` 替代直接发布临时包。

## 3. Git 提交规范

仓库启用了 **Husky** + **lint-staged** + **commitlint**（`@commitlint/config-conventional`）。你可以直接执行 `pnpm commit` 进入交互式引导，或按如下格式手写提交信息：

```text
<type>(<scope>): <subject>
```

常用 `type` 说明：

| type | 含义 | 示例 |
| --- | --- | --- |
| `feat` | 新增组件、字段或功能特性 | `feat(ms-table): 支持列宽拖拽持久化` |
| `fix` | 修复 Bug 或样式回归 | `fix(ms-form): 修复分步表单校验状态未重置` |
| `docs` | 文档、示例或站点 UI 改进 | `docs(guide): 重写快速上手与 3.0 升级指南` |
| `refactor` | 不改变外部行为的代码重构 | `refactor(ms-field): 抽离通用枚举格式化逻辑` |
| `test` | 补充或修正单元测试 | `test(ms-actions): 补充折叠菜单交互用例` |
| `chore` | 工程配置、构建或依赖维护 | `chore(deps): 升级 antd 至 6.7.3` |

## 4. 语义化版本约定

版本发布遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)：

- **主版本号（`X.0.0`）**：包含不兼容的架构或 API 变更（例如 `3.0.0` 升级至 Ant Design 6）；
- **次版本号（`X.Y.0`）**：向下兼容的新组件、新 `valueType` 或新能力；
- **修订号（`X.Y.Z`）**：向下兼容的问题修复；
- **预发布版本（`X.Y.Z-beta.N`）**：统一使用 `beta` 标识先行验证，稳定后转为正式版本。

## 5. PR 提交流程

1. 从最新 `main` 切出特性或修复分支（如 `feat/ms-table-xxx` 或 `fix/ms-form-xxx`）；
2. 新增组件或字段时，务必同步补充 `index.md` 文档、可运行 `__demo__` 示例以及单元测试；
3. 提交前确保 `pnpm run lint:type`、`pnpm test` 与 `pnpm run build:docs` 全部通过；
4. 推送分支并提交 Pull Request，通过 CI（`lint` / `test` / `build`）与 Vercel 预览验收后采用 Squash Merge 合入 `main`。
