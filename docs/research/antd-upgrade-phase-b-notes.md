# Phase B 完成备注（antd 5）

**分支：** `cursor/antd-upgrade-a0-2711` / PR #11  
**日期：** 2026-12-08  

## 已完成

| 项 | 状态 |
| --- | --- |
| `antd@5.29.3` + `@ant-design/icons@^5.6.1` | 完成 |
| 文档站去 `antd.less` / `antd5` alias，改 `reset.css` | 完成 |
| 公共 moment 路径 → dayjs（`src/utils` 等） | 完成 |
| 深导入收敛为 `antd` / 稳定子路径 | 完成（见下） |
| `MsConfigProvider` 注入 `getAntdTheme()`（含 Tabs L2） | 完成 |
| 高危 Less 已标 L4，且多在 `.ms-*` 根下 | 完成 |
| `pnpm test` / `pnpm build` / `pnpm build:docs` | 绿 |

## 仍保留的深导入

- `FormContext`：`antd/es/form/context`（MsGroup / MsCollapse）——无公开替代
- 少量类型仍走 `antd/es/*`（Cascader / Select / Upload 等）

`ConfigContext` 已改为 `ConfigProvider.ConfigContext`。

## Phase E 待清

- Table / Menu / Tabs / Upload / Modal / Dropdown / ClickEditWrap / UserDetailPopover 等 L4 `@{ant-prefix}` 刺穿
- snapshot 降噪与 DOM 依赖注释收口

## 下一相位

**Phase C：** `antd@6.7.3` + `@ant-design/icons@6`，再落地 peer 草案。
