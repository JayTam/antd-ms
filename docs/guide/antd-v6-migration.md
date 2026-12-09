# 迁移到 `@jaytam/antd-ms@3.0.0`（antd 6）

本文面向从 **2.x（antd 4 硬依赖）** 升级到 **3.0.0（peer `antd@^6`）** 的宿主应用。

## 1. 安装

```bash
pnpm add @jaytam/antd-ms@3 antd@^6 @ant-design/icons@^6
# React 需 >= 18
```

确保仓库内 **只有一份** `antd` / `@ant-design/cssinjs`（`pnpm why antd`）。

## 2. 主题与 ConfigProvider

- **停止** 使用 less-loader `modifyVars` 消费库内 `modifyVars` 导出（2.x 文档路径已废弃）。
- 使用 `MsConfigProvider`（内部包装 antd `ConfigProvider` + 可选 `App`）：

```tsx
import { MsConfigProvider, getAntdTheme } from '@jaytam/antd-ms';

export function AppRoot({ children }) {
  return (
    <MsConfigProvider theme={getAntdTheme()} prefixCls="ant" withApp>
      {children}
    </MsConfigProvider>
  );
}
```

也可自行传入 `theme={{ token, components }}` 覆盖。

## 3. 日期：moment → dayjs

- DatePicker / 表单日期值类型为 **Dayjs**。
- 库内公共工具（如 `isTimeInstance`）以 dayjs 为主；仍可能 duck-type 识别遗留 moment 对象，但请勿再依赖 moment 公共导出。

## 4. 已删除 / 废弃面

- Phase A0 删除的低使用组件与 `ms-flow` / `ms-gantt` 子包：见升级方案 §7 A0。
- **计划外追加删除（3.0 同线）**：`MsTabs`、`MsDropdown`、`MsVerify`、`MsDocTips`、`MsInstance`；fields「展示」分组 `MsAvatar` / `MsImage` / `MsProgress` / `MsRate`。
  - `MsFormTabs` 的 card 模式改为 antd `Tabs`；`MsActions` 更多菜单改为 antd `Dropdown`；表格 `copyable` 列改为 `Typography.Text copyable`。
  - 宿主请改用 antd `Tabs` / `Dropdown` / `Typography` 等，或自管业务弹窗与文档提示。
- **`MsRequest` 不再从 `@jaytam/antd-ms` / `@jaytam/antd-ms/utils` 再导出**，文档页 `src/utils/request` 已移除。请改为宿主自管请求层；仓库内废弃的 `@jaytam/request-ms` 仅供库内个别 fields 服务与 demo 过渡，不纳入 3.0 洋葱发布。

## 5. Form.List / onFinish（antd 6）

antd 6 起 `onFinish` **不再**包含未注册的 Form.List 子树数据。若你曾依赖「整棵 List 默认进 values」，请改为显式 `Form.Item` 注册或自行合并。

## 6. 样式

- 库内仍有部分 `.ant-*` L4 刺穿（Table / Menu / Tabs 等），依赖 DOM；升级后请做视觉回归。
- 文档站使用 `antd/dist/reset.css` + CSS-in-JS，**不要**再引入 `antd/dist/antd.less`。

## 7. peer 与打包

3.0 起 `antd` / `@ant-design/icons` 为 **peerDependencies**；father 构建将其视为 external，勿重复打包进产物。
