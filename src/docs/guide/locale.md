---
title: 国际化与全局配置
order: 2
toc: content
group:
  title: 核心能力
  order: 2
---

# 国际化与全局配置

[`MsConfigProvider`](/components/ms-config-provider) 是 Antd-MS 的全局配置中枢，统一管理**多语言文案、Ant Design 6 主题注入、业务图标库、持久化命名空间**以及 `MsPage` 默认行为。

## 1. 国际化配置（中文 / 英文）

Antd-MS 默认使用简体中文。由于 `@jaytam/antd-ms` 与 `antd` 的语言包各自独立维护，切换语言时请将两者同步传入各自的 `ConfigProvider`：

```tsx | pure
import React from 'react';
import { ConfigProvider } from 'antd';
import enAntd from 'antd/locale/en_US';
import { MsConfigProvider, getAntdTheme } from '@jaytam/antd-ms';
import enMs from '@jaytam/antd-ms/es/locale/en_US';

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider locale={enAntd}>
      <MsConfigProvider locale={enMs} theme={getAntdTheme()}>
        {children}
      </MsConfigProvider>
    </ConfigProvider>
  );
}
```

### 内置语言包路径

所有语言包均位于 `@jaytam/antd-ms/es/locale/`（CommonJS 环境为 `@jaytam/antd-ms/lib/locale/`）：

| 语言 | 导入路径 |
| --- | --- |
| 简体中文（默认） | `@jaytam/antd-ms/es/locale/zh_CN` |
| 英文（US） | `@jaytam/antd-ms/es/locale/en_US` |

> 提示：点击本网站顶栏右侧的 `zh-CN / en-US` 切换按钮，可以即时预览所有组件示例在两种语言下的文案表现。

## 2. 全局配置项速查

除 `locale` 外，`MsConfigProvider` 支持以下高频全局能力：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `theme` | `AntdMsTheme \| ThemeConfig` | `getAntdTheme()` | 透传至 Ant Design 6 `ConfigProvider.theme`，统一控制品牌色、圆角与组件 Token |
| `prefixCls` | `string` | `'ant'` | 透传 Ant Design 样式类名前缀，适合微前端样式隔离场景 |
| `withApp` | `boolean` | `true` | 自动用 Ant Design `App` 包裹子树，使静态弹窗/提示方法继承主题上下文 |
| `iconScriptUrl` | `string \| string[]` | - | 注册自定义 iconfont 图标资源，供 [`MsIconFont`](/components/ms-icon-font) 全局调用 |
| `storeNameSpace` | `string` | - | 浏览器本地持久化（`localforage`）命名空间，用于隔离不同子应用的 `MsTable` 列配置缓存 |
| `pageAutoBack` | `boolean` | - | 全局控制 [`MsPage`](/components/ms-page) 是否自动显示返回按钮 |
| `sentryInfo` | `SentryConfigType` | - | 可选的 Sentry 错误监控集成配置 |

## 3. 运行时读取与命令式更新

在任意子组件中可通过 `MsConfigProvider.useConfig()` 读取当前全局配置，或在应用初始化阶段使用 `MsConfigProvider.setConfig()` 进行命令式补充：

```tsx | pure
import { MsConfigProvider } from '@jaytam/antd-ms';

// 在子组件内读取配置
function Toolbar() {
  const { locale, prefixCls } = MsConfigProvider.useConfig();
  return <span data-prefix={prefixCls}>{locale ? 'Custom Locale' : 'Default'}</span>;
}
```
