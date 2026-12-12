---
title: 从 2.x 升级到 3.0
order: 3
toc: content
group:
  title: 开始使用
  order: 1
---

# 从 2.x 升级到 3.0

`@jaytam/antd-ms@3.0.0` 完成了底层架构向 **Ant Design 6** 与 **React 18+** 的全面升级，移除了 Less 编译期主题定制依赖，转向原生 CSS-in-JS Design Token 体系。

## 升级前检查清单

| 依赖项 | 2.x 要求 | 3.0 要求 |
| --- | --- | --- |
| `react` / `react-dom` | `>= 16.9.0` | `>= 18.0.0` |
| `antd` | `4.x` | `^6.0.0` |
| `@ant-design/icons` | `4.x` | `^6.0.0` |
| `react-router-dom` | `5.x / 6.x` | `^6.30.0` |

## 步骤一：升级依赖版本

```bash
pnpm add @jaytam/antd-ms@^3.0.0 antd@^6.0.0 @ant-design/icons@^6.0.0 react-router-dom@^6.30.0
```

## 步骤二：移除旧版 Less 主题注入

在 2.x（Ant Design 4）时代，需要在 `global.less` 中引入 `~antd/dist/antd.less` 并在构建配置里注入 `modifyVars`。升级到 3.0 后，请执行以下清理：

1. **删除**样式文件中的 `@import '~antd/dist/antd.less';`；
2. **删除** `config.ts` / `webpack` 中关于 `modifyVars` 的 `less-loader` 配置；
3. **改用**运行时 `getAntdTheme()` 与 `MsConfigProvider` 注入 Design Token：

```tsx | pure
// 3.0 推荐写法（纯运行时，无需 Less 编译）
import { MsConfigProvider, getAntdTheme } from '@jaytam/antd-ms';

const theme = getAntdTheme();

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <MsConfigProvider
      theme={{
        ...theme,
        token: {
          ...theme.token,
          colorPrimary: '#0066FF',
        },
      }}
    >
      {children}
    </MsConfigProvider>
  );
}
```

## 步骤三：核对国际化文件导入路径

3.0 规范化了 ESM 产物目录为 `es/`，请检查项目中是否仍存在旧的 `/esm/` 或 `/lib/esm/` 路径：

```diff
- import enMs from '@jaytam/antd-ms/esm/locale/en_US';
+ import enMs from '@jaytam/antd-ms/es/locale/en_US';
```

## 步骤四：检查静态反馈方法上下文

Ant Design 6 中静态调用 `message.success` / `Modal.confirm` 默认无法感知外层动态主题。`MsConfigProvider` 在 3.0 中默认开启 `withApp={true}`，会自动使用 `App` 组件包裹子树；在业务组件内部推荐配合 `App.useApp()` 使用，以确保暗色模式与自定义主题色生效。

## 常见问题

- **Q：原项目中仍在使用 `designToken` JS 变量怎么办？**
  `designToken` 在 3.0 中继续保留导出，可直接从 `@jaytam/antd-ms` 导入使用；但新增样式优先推荐使用 Ant Design 6 的 `theme.useToken()` 以支持实时换肤与暗色模式。
- **Q：组件级 API 有破坏性变更吗？**
  `MsTable`、`MsForm`、`MsDescriptions`、`MsLayout` 等业务组件的 `columns` 与 `valueType` 契约保持高度向后兼容；Ant Design 原生透传属性（如 `Modal` 的 `visible` → `open`、`Dropdown` 的 `overlay` → `menu`）请遵循 Ant Design 5/6 升级规范调整。
