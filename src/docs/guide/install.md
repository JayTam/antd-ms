---
title: 快速上手
order: 2
toc: content
group:
  title: 开始使用
  order: 1
---

# 快速上手

本指南帮助你在 5 分钟内完成 `@jaytam/antd-ms@3.x` 的安装、全局主题接入，并编写第一个 Schema 驱动的中台页面。

## 1. 环境与前置依赖

`@jaytam/antd-ms@3.0.0` 基于 **Ant Design 6** 与 **React 18+** 构建，请确认宿主项目满足以下 Peer Dependencies：

```json
{
  "react": ">=18.0.0",
  "react-dom": ">=18.0.0",
  "antd": "^6.0.0",
  "@ant-design/icons": "^6.0.0",
  "react-router-dom": "^6.30.0"
}
```

> 若项目仍停留在 `antd@4.x`，请先阅读 [从 2.x 升级到 3.0](/guide/migration)，或继续使用 `@jaytam/antd-ms@2.x`。

## 2. 安装包

`@jaytam/antd-ms` 已发布至公有 npm 仓库，直接使用你偏好的包管理器安装即可：

:::code-group

```bash [pnpm]
pnpm add @jaytam/antd-ms
```

```bash [npm]
npm install @jaytam/antd-ms
```

```bash [yarn]
yarn add @jaytam/antd-ms
```

:::

## 3. 全局入口配置

在应用根节点包裹 [`MsConfigProvider`](/components/ms-config-provider)。Ant Design 6 采用原生 CSS-in-JS，**无需**再手动引入 `antd.less` 或配置 `less-loader`：

```tsx | pure
import React from 'react';
import { MsConfigProvider, getAntdTheme } from '@jaytam/antd-ms';

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <MsConfigProvider theme={getAntdTheme()} withApp>
      {children}
    </MsConfigProvider>
  );
}
```

- `theme={getAntdTheme()}`：注入 Antd-MS 默认品牌色与组件级 Token，你也可以按需覆盖任意 `token` 字段（详见 [色彩、排版与 Design Tokens](/spec/tokens)）。
- `withApp`（默认 `true`）：自动用 Ant Design `App` 包裹子树，让静态调用的 `message` / `notification` / `modal` 自动继承主题与暗色模式。

## 4. 编写第一个 Schema 页面

只需声明一份 `columns`，即可用 [`MsForm`](/components/ms-form) 渲染出包含输入、下拉枚举与 IP 地址校验的完整表单；将同一份 `columns` 交给 [`MsTable`](/components/ms-table) 或 [`MsDescriptions`](/components/ms-descriptions)，即可直接复用为列表页与详情页。

```tsx | demo
/**
 * defaultShowCode: true
 */
import { MsForm } from '@jaytam/antd-ms';
import { message } from 'antd';

const columns = [
  {
    title: '集群名称',
    dataIndex: 'name',
    formItemProps: {
      rules: [{ required: true, message: '请输入集群名称' }],
    },
  },
  {
    title: '网络类型',
    dataIndex: 'network',
    valueType: 'select' as const,
    valueEnum: {
      vpc: { text: '专有网络 VPC' },
      classic: { text: '经典网络' },
    },
  },
  {
    title: '私网地址',
    dataIndex: 'ip',
    valueType: 'ip' as const,
  },
];

export default () => {
  return (
    <MsForm
      columns={columns}
      onFinish={async (values) => {
        message.success(`提交成功：${JSON.stringify(values)}`);
      }}
    />
  );
};
```

## 5. 按需引入重型编辑器

为了保证主包体积精简，`MsCodeEditor`、`MsDiffEditor` 与 `MsRichText` 仅在显式导入时打包：

```tsx | pure
import { MsCodeEditor, MsDiffEditor, MsRichText } from '@jaytam/antd-ms';
```

## 下一步

- 了解 `columns` 三端同源机制 → [Schema 驱动与字段体系](/guide/schema)
- 配置中英文切换与全局图标 → [国际化与全局配置](/guide/locale)
- 浏览所有 19 个业务组件与 28 种字段 → [组件总览](/components) · [字段总览](/fields)
