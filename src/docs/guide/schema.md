---
title: Schema 驱动与字段体系
order: 1
toc: content
group:
  title: 核心能力
  order: 2
---

# Schema 驱动与字段体系

Antd Neo 围绕 **「一份字段契约，三端同源渲染」** 与 **「状态与行为下沉至容器」** 两条核心原则设计，帮助团队彻底告别中后台页面中重复的表单项、单元格格式化与分页状态样板代码。

## 1. 统一的 `columns` 字段契约

在 Antd Neo 中，业务实体的每个字段通过统一的 `Column` 对象描述：

```tsx | pure
const columns = [
  {
    title: '实例名称',
    dataIndex: 'name',
    valueType: 'text',
    copyable: true,
  },
  {
    title: '运行状态',
    dataIndex: 'status',
    valueType: 'select',
    valueEnum: {
      running: { text: '运行中', status: 'Success' },
      stopped: { text: '已停止', status: 'Default' },
      error: { text: '异常', status: 'Error' },
    },
  },
  {
    title: '私网 CIDR',
    dataIndex: 'cidr',
    valueType: 'ip',
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    valueType: 'dateTime',
    hideInForm: true, // 仅在列表与详情展示，不在新建表单中出现
  },
];
```

### 三端自动映射规则

同一份 `columns` 传入不同业务容器时，底层由 [`NeoField`](/components/ms-field) 自动切换 `mode`（`'read'` / `'edit'`）：

| 容器组件 | 渲染模式 | 自动生成的界面能力 |
| --- | --- | --- |
| [`NeoTable`](/components/ms-table) | 顶部 `edit` + 表格 `read` | 自动生成筛选查询表单、表格列展示、状态圆点、一键复制与省略提示 |
| [`NeoForm`](/components/ms-form) | `edit` | 自动渲染对应输入控件、校验规则、表单栅格与字段联动 |
| [`NeoDescriptions`](/components/ms-descriptions) | `read`（支持切换 `edit`） | 自动分组呈现详情字段，开启编辑配置后可直接在详情页行内修改 |

当某个字段仅在特定视图展示时，可通过声明式开关精确控制：`hideInSearch`、`hideInTable`、`hideInForm`、`hideInDescriptions`。

## 2. 28 种内置强语义字段原语

相比手写 `Input` + 正则校验 + 自定义格式化，Antd Neo 内置了 28 种高频中台字段原语，按业务语义分为 5 大类：

| 分类 | 代表 `valueType` | 典型中台场景 |
| --- | --- | --- |
| 文本与数值 | `text`、`textarea`、`digit`、`money`、`percent`、`password` | 名称、配额数字、计费金额、百分比与密钥输入 |
| 选择与枚举 | `select`、`radio`、`checkbox`、`switch`、`cascader`、`treeSelect`、`segmented` | 状态筛选、地域级联、资源树选择与分段切换 |
| 日期与时间 | `date`、`dateTime`、`dateRange`、`dateTimeRange`、`time`、`timeRange`、`fromNow` | 审计日志时间窗、有效期设置、相对时间展示 |
| 运维与网络 | `ip`、`rulesConfig`、`code`、`diff` | IP/CIDR 网段录入、告警/路由规则编排、YAML/JSON 配置对比 |
| 富内容与媒体 | `richText`、`image`、`avatar`、`color` | 公告富文本编辑、资源缩略图与品牌色选择 |

完整清单与交互示例请查看 [字段总览](/fields)。

## 3. 异步状态托管（`request` 协议）

中后台列表页最繁琐的逻辑往往是重复维护 `dataSource`、`loading`、`current`、`pageSize`、`sorter` 与搜索参数同步。[`NeoTable`](/components/ms-table) 与下拉类字段（如 `MsSelect`、`MsCascader`）统一抽象了 `request` 协议：

```tsx | pure
<NeoTable
  rowKey="id"
  columns={columns}
  request={async (params) => {
    const res = await fetchInstances(params);
    return {
      data: res.list,
      total: res.total,
      success: true,
    };
  }}
/>
```

开启 `request` 后，容器自动接管：
- **请求生命周期**：首次加载、刷新、分页切换、排序筛选自动维护 `loading` 态；
- **URL 参数同步**：查询条件自动双向同步至浏览器 URL，刷新页面或分享链接即可复现筛选结果；
- **进阶增强**：一行配置即可开启防抖（`debounceTime`）、定时轮询（`polling`）与列显隐持久化。

## 4. 渐进式扩展与自定义

预设覆盖 80% 的高频中台场景，遇到特殊业务字段时无需抛弃框架，可通过以下方式平滑扩展：
- **单列定制**：在单条 `column` 中传入 `render`（只读态）或 `renderFormItem`（编辑态）；
- **全局复用**：通过 [`NeoField`](/components/ms-field) 扩展机制注册自定义 `valueType`，全站表格与表单均可直接复用。
