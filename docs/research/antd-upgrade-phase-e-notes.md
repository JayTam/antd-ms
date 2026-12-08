# Phase E 备注（3.x 线收尾）

**分支：** `cursor/antd-upgrade-a0-2711` / PR #11  
**日期：** 2026-12-08

## 已完成于本 PR

- A0–D：antd6 peer、主题、dayjs、文档 reset、测试绿
- 高危 Less 已标 **L4 pierce**（Table / Menu / Tabs / Modal / Dropdown / Upload / ClickEditWrap / UserDetailPopover）

## 仍待 3.x 线内清理（非本 PR 阻塞）

1. 压降 `@{ant-prefix}` 刺穿：优先能用 L1/L2 token / L3 `classNames`/`styles` 的规则删 Less
2. MsTable / MsLayout Menu / Tabs（antd）DOM 专测与视觉回归
3. snapshot 进一步降噪（去掉不稳定属性）
4. antd7 前置废弃 API：按控制台 warning 持续清（popupClassName → classNames.popup 等）
5. 内部仍 `workspace:` 依赖 `@jaytam/request-ms` 的服务路径（ResourceTags / ResourceType 等；DocTips 已删）后续改为业务 axios，彻底移出依赖树
6. ~~MsTabs / MsDropdown / MsVerify / MsDocTips / MsInstance / fields「展示」分组~~：已在计划外追加删除 PR 落地

## 监控

- 宿主升级后用 `pnpm why antd` 确认单实例
- Form.List `onFinish` 行为回归
- Tag 间距已由 `MsConfigProvider` 补回 `marginInlineEnd: 8`
