---
'@jaytam/antd-ms': minor
'@jaytam/request-ms': patch
---

**BREAKING (2.x Phase A0 / antd v4→v6 升级前置)：** 删除低使用与废弃公共面，缩小后续 antd5/6 迁移范围。详见 `docs/research/antd-v4-to-v6-upgrade-plan.md` §7 Phase A0。

从 `@jaytam/antd-ms` 移除：

- `src/components/__deprecated__`
- `MsDevopsLayout` / `MsDevopsPage`
- `MsViewList` / `MsTableView` 及表格 `filterType: 'view'` / `MsTableViewForm`
- `MsResizable` / `MsPageLoading` / `MsRows` / `MsStatistic` / `MsSortable`
- `MsFlow` / `MsGantt` 文档入口；workspace 移除 `@jaytam/ms-flow`、`@jaytam/ms-gantt`

`@jaytam/request-ms` 标记 `deprecated`；主包 2.x 仍再导出以兼容，**3.0.0 将移除**依赖与再导出。
