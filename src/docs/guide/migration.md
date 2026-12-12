---
title: 从 2.x 迁移到 1.0 Beta
order: 3
toc: content
group:
  title: 开始使用
  order: 1
---

# 从 Antd-MS 2.x 迁移到 Antd Neo 1.0 Beta

全新 **Antd Neo** 从 `1.0.0-beta.1` 起步（暂未发布 1.0 正式版），正式启用独立开源品牌 **Antd Neo**（主包 `antd-neo`，子包组织 `@antd-neo/*`），并完成底层架构向 **Ant Design 6** 与 **React 18+** 的全面升级，移除 Less 编译期主题定制依赖，转向原生 CSS-in-JS Design Token 体系。

## 升级前检查清单

| 依赖项 | 旧版 2.x（`@jaytam/antd-ms`） | 新版 1.0 Beta（`antd-neo`） |
| --- | --- | --- |
| `react` / `react-dom` | `>= 16.9.0` | `>= 18.0.0` |
| `antd` | `4.x` | `^6.0.0` |
| `@ant-design/icons` | `4.x` | `^6.0.0` |
| `react-router-dom` | `5.x / 6.x` | `^6.30.0` |

## 步骤一：切换包名并升级依赖

```bash
pnpm add antd-neo@beta antd@^6.0.0 @ant-design/icons@^6.0.0 react-router-dom@^6.30.0
```

## 步骤二：组件前缀平滑迁移（`Neo*` 首推，`Ms*` 兼容保留）

Antd Neo 1.0 Beta 为所有业务组件与类型提供了一等 **`Neo*`** 导出（如 `NeoTable`、`NeoForm`、`NeoLayout`、`NeoDescriptions`、`NeoField`、`NeoActions`、`NeoConfigProvider`），同时**100% 保留原有 `Ms*` 兼容别名**，你可以先换包上线，再按页面渐进替换前缀：

```diff
- import { MsConfigProvider, MsTable, MsForm } from '@jaytam/antd-ms';
+ import { NeoConfigProvider, NeoTable, NeoForm } from 'antd-neo';
```

## 步骤三：移除旧版 Less 主题注入

在 2.x（Ant Design 4）时代，需要在 `global.less` 中引入 `~antd/dist/antd.less` 并在构建配置里注入 `modifyVars`。迁移到 Antd Neo 1.0 Beta 后，请执行以下清理：

1. **删除**样式文件中的 `@import '~antd/dist/antd.less';`；
2. **删除** `config.ts` / `webpack` 中关于 `modifyVars` 的 `less-loader` 配置；
3. **改用**运行时 `getAntdTheme()` 与 `NeoConfigProvider` 注入 Design Token：

```tsx | pure
// Antd Neo 1.0 Beta 推荐写法（纯运行时，无需 Less 编译）
import { NeoConfigProvider, getAntdTheme } from 'antd-neo';

const theme = getAntdTheme();

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <NeoConfigProvider
      theme={{
        ...theme,
        token: {
          ...theme.token,
          colorPrimary: '#0066FF',
        },
      }}
    >
      {children}
    </NeoConfigProvider>
  );
}
```

## 步骤四：核对国际化文件导入路径

Antd Neo 规范化了 ESM 产物目录为 `es/`，请将旧的 `/esm/` 路径更新为 `antd-neo/es/locale/*`：

```diff
- import enMs from '@jaytam/antd-ms/esm/locale/en_US';
+ import enNeo from 'antd-neo/es/locale/en_US';
```

## 步骤五：检查静态反馈方法上下文

Ant Design 6 中静态调用 `message.success` / `Modal.confirm` 默认无法感知外层动态主题。`NeoConfigProvider` 默认开启 `withApp={true}`，会自动使用 `App` 组件包裹子树；在业务组件内部推荐配合 `App.useApp()` 使用，以确保暗色模式与自定义主题色生效。

## 常见问题

- **Q：原项目中仍在使用 `MsTable` / `MsForm` 或 `designToken` 怎么办？**
  `antd-neo@1.0-beta` 完整保留了所有 `Ms*` 兼容别名与 `designToken` 导出，现有业务代码无需一次性重写；新代码优先推荐 `Neo*` 与 Ant Design 6 的 `theme.useToken()`。
- **Q：组件级 API 有破坏性变更吗？**
  `columns` 与 `valueType` 契约保持高度向后兼容；Ant Design 原生透传属性（如 `Modal` 的 `visible` → `open`、`Dropdown` 的 `overlay` → `menu`）请遵循 Ant Design 5/6 升级规范调整。
