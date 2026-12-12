---
title: 介绍
order: 1
toc: content
group:
  title: 开始使用
  order: 1
---

# Antd Neo 介绍

**Antd Neo**（`antd-neo`）是面向企业级中后台与云原生控制台的 **Schema 驱动 React 业务组件系统**。它构建于 **Ant Design 6** 原生 CSS-in-JS 架构之上，提供 **19 个中台高阶业务容器** 与 **28 种强语义字段原语**，让研发团队用一份 `columns` 契约同时驱动列表页、表单页与详情页。

## 核心心智模型

传统中后台开发中，同一个业务实体（如「集群实例」）的字段定义往往要在表格列、搜索栏、新建表单、详情页里重复写 3–4 遍。Antd Neo 将这些重复劳动收敛为两层抽象：

1. **一份 `columns` 字段契约 → 三端同源渲染**
   只需通过 `valueType` 声明字段的业务语义（如 `'ip'`、`'select'`、`'dateRange'`、`'rulesConfig'`），组件会根据上下文自动切换渲染形态：
   - 在 [`NeoTable`](/components/ms-table) 中自动生成顶部的查询筛选表单与表格只读单元格；
   - 在 [`NeoForm`](/components/ms-form) 中自动渲染对应的编辑控件、校验规则与联动逻辑；
   - 在 [`NeoDescriptions`](/components/ms-descriptions) 中自动以规范化只读详情呈现。

2. **页面级高阶容器 → 声明式拼装中台页面**
   每个核心容器对应一种标准中台页面角色，内置请求状态托管（`loading` / 分页 / URL 同步 / 轮询）、操作区收敛与默认布局规范：

| 页面类型 | 推荐组合 | 核心能力 |
| --- | --- | --- |
| 控制台壳层 | [`NeoLayout`](/components/ms-layout) + [`NeoPage`](/components/ms-page) | 顶部导航 + 左侧菜单 + 面包屑 + 页头主操作区 |
| 标准列表页 | [`NeoPage`](/components/ms-page) + [`NeoTable`](/components/ms-table) + [`NeoActions`](/components/ms-actions) | 顶部筛选栏、数据请求托管、列设置/导出、表格末列操作收敛 |
| 新建 / 编辑页 | [`NeoPage`](/components/ms-page) + [`NeoForm`](/components/ms-form) | 分组表单、分步表单、弹窗/抽屉表单、字段级联与动态列表 |
| 资源详情页 | [`NeoPage`](/components/ms-page) + [`NeoDescriptions`](/components/ms-descriptions) + [`NeoStatus`](/components/ms-status) | 复用 `columns`、分组只读展示、支持行内快捷编辑 |

## 选型建议：Antd Neo 还是 Ant Design？

Antd Neo **不是** Ant Design 的替代品，而是针对中后台高频场景的上层业务封装。两者可以在同一个页面中自由混用：

| 场景 | 推荐方案 | 说明 |
| --- | --- | --- |
| 标准 CRUD 列表、筛选、多步表单、详情页 | **优先使用 Antd Neo** | 减少 60%+ 样板状态代码，团队界面交互天然一致 |
| 需要 28 种中台专用字段（IP/CIDR、规则配置、代码/Diff 对比等） | **优先使用 Antd Neo** | 通过 `valueType` 开箱即用，见 [字段总览](/fields) |
| 营销落地页、高度定制化的异形交互或独立动效页面 | **直接使用 Ant Design** | 避免与中台预设交互发生样式对抗 |
| 需要渐进式改造既有页面 | **两者混用** | `NeoTable` / `NeoForm` 透传 Ant Design 原生属性，可逐页接入 |

## 技术栈与环境要求

- **React**：`>= 18.0.0`
- **Ant Design**：`^6.0.0`（原生 CSS-in-JS，无需 Less 编译配置）
- **React Router**：`react-router-dom ^6.30.0`
- **TypeScript**：全量 TypeScript 源码与类型导出，无需额外安装 `@types`
- **按需加载**：原生支持 ES Modules Tree-Shaking；重型编辑器组件（`NeoCodeEditor`、`NeoDiffEditor`、`NeoRichText`）采用独立按需导出，不影响首屏体积
- **浏览器兼容**：现代浏览器（Chrome / Edge / Firefox / Safari 最近 2 个主版本）及 Electron

## 下一步

- 5 分钟跑通第一个页面 → [快速上手](/guide/install)
- 从旧版 `@jaytam/antd-ms@2.x`（Ant Design 4）迁移 → [从 Antd-MS 2.x 迁移到 1.0 Beta](/guide/migration)
- 深入理解 `columns` 与 `valueType` → [Schema 驱动与字段体系](/guide/schema)
- 调试实时主题与 Design Tokens → [设计系统总览](/spec/intro)
