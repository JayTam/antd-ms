---
title: 色彩、排版与 Design Tokens
order: 2
toc: content
---

# 色彩、排版与 Design Tokens

Antd-MS 3.0 全面拥抱 **Ant Design 6 运行时 Design Token**，无需编译期 Less 变量注入，即可在全局或局部子树中完成品牌色定制与亮/暗色切换。

## 1. 接入方式

### 方式一：通过 `getAntdTheme()` 注入全局主题（推荐）

`getAntdTheme()` 返回与 Antd-MS 设计规范对齐的完整 Ant Design 6 `ThemeConfig`（默认导出为 `antdMsTheme`），传入 `MsConfigProvider` 即可生效：

```tsx | pure
import { MsConfigProvider, getAntdTheme } from '@jaytam/antd-ms';

const baseTheme = getAntdTheme();

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <MsConfigProvider
      theme={{
        ...baseTheme,
        token: {
          ...baseTheme.token,
          colorPrimary: '#0066FF',
          borderRadius: 8,
        },
      }}
    >
      {children}
    </MsConfigProvider>
  );
}
```

### 方式二：在组件内消费动态 Token

自定义业务样式优先通过 Ant Design 6 的 `theme.useToken()` 获取实时 Token，天然兼容暗色模式与品牌换肤：

```tsx | pure
import { theme } from 'antd';

export function StatCard({ title, value }: { title: string; value: string }) {
  const { token } = theme.useToken();
  return (
    <div
      style={{
        padding: token.paddingMD,
        borderRadius: token.borderRadiusLG,
        background: token.colorBgContainer,
        border: `1px solid ${token.colorBorderSecondary}`,
      }}
    >
      <div style={{ color: token.colorTextSecondary, fontSize: 12 }}>{title}</div>
      <div style={{ color: token.colorText, fontSize: 22, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
```

### 方式三：使用静态 `designToken` 常量

对于非动态换肤场景（如图表默认配色、静态导出配置），仍可直接导入 `designToken`：

```ts
import { designToken } from '@jaytam/antd-ms';
// designToken.color.primary -> '#006EFF'
// designToken.space.md -> '16px'
```

## 2. 色彩体系

### 品牌主色

用于核心主按钮（Primary Action）、当前导航激活态、焦点边框与关键数据高亮：

| 色板 | 角色 | 色值 | Antd Token | `designToken` |
| --- | --- | --- | --- | --- |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#006EFF;vertical-align:middle" /> | 品牌主色 | `#006EFF` | `token.colorPrimary` | `color.primary` |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#2E90FF;vertical-align:middle" /> | 悬浮态 | `#2E90FF` | `token.colorPrimaryHover` | `color.primaryHover` |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#0054AD;vertical-align:middle" /> | 按压态 | `#0054AD` | `token.colorPrimaryActive` | `color.primaryActive` |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#BAE1FF;vertical-align:middle" /> | 禁用浅色 | `#BAE1FF` | - | `color.primaryDisable` |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#E8F6FF;vertical-align:middle;border:1px solid rgba(0,0,0,0.08)" /> | 浅底高亮 | `#E8F6FF` | `token.colorPrimaryBg` | `color.primaryWhiteHover` |

### 语义功能色

在中台系统中严格绑定状态含义，配合 [`MsStatus`](/components/ms-status) 与反馈组件使用，避免混用：

| 色板 | 语义 | 主色值 | 浅底色 | Antd Token | 典型场景 |
| --- | --- | --- | --- | --- | --- |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#12B02C;vertical-align:middle" /> | 成功 Success | `#12B02C` | `#E8FCE8` | `token.colorSuccess` | 实例运行中、任务成功、健康检查通过 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#FF8800;vertical-align:middle" /> | 警告 Warning | `#FF8800` | `#FFF8E8` | `token.colorWarning` | 配额预警、即将过期、风险提示 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#F54545;vertical-align:middle" /> | 错误 Error | `#F54545` | `#FFEDED` | `token.colorError` | 启动失败、校验错误、高危删除确认 |

### 中性色层级

清晰的文字与背景对比阶梯是高密度表格可读性的基石：

| 色板 | 层级 | 色值 | `designToken` | 用途 |
| --- | --- | --- | --- | --- |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#20242E;vertical-align:middle" /> | 主标题 / 强调 | `#20242E` | `color.emphasis` | 页面标题、表格主键、关键数值 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#464F5C;vertical-align:middle" /> | 正文 / 次强调 | `#464F5C` | `color.subEmphasis` | 常规正文、表单标签、表格内容 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#78858F;vertical-align:middle" /> | 辅助说明 | `#78858F` | `color.secondary` | 表头、次要描述、时间戳、占位提示 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#C2C6CC;vertical-align:middle" /> | 置灰 / 禁用 | `#C2C6CC` | `color.dim` | 禁用态文字、不可用图标 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#E6E8EB;vertical-align:middle" /> | 分割线 / 边框 | `#E6E8EB` | `color.white` | 卡片描边、表格分隔线 |
| <span style="display:inline-block;width:44px;height:18px;border-radius:4px;background:#F7F8FA;vertical-align:middle;border:1px solid rgba(0,0,0,0.08)" /> | 浅灰表面 | `#F7F8FA` | `color.lightGray` | 表头底色、代码块背景、只读区块 |

## 3. 排版规范

- **字体族**：优先调用操作系统原生无衬线字体（`-apple-system, BlinkMacSystemFont, 'Inter', 'PingFang SC', 'Segoe UI', sans-serif`），保证跨平台渲染清晰且零额外字体加载开销；IP 地址、CIDR、ID 编号、代码片段与日志内容使用等宽字体（`JetBrains Mono` / 系统等宽）。
- **数字对齐**：表格金额、配额、百分比与时间列推荐开启 `font-variant-numeric: tabular-nums`，确保纵向扫描对齐。

| 级别 | 字号 | 字重 | `designToken` | 使用场景 |
| --- | --- | --- | --- | --- |
| 页面大标题 | `20px` | `600` | `fontSize.large` | `MsPage` 页头标题、大卡片核心指标 |
| 模块标题 | `16px` | `600` | `fontSize.medium` | 分组标题（`MsTitle`）、弹窗/抽屉标题 |
| 常规正文 | `14px` | `400` / `500` | `fontSize.normal` | 表单输入、表格内容、按钮与常规文案 |
| 辅助信息 | `12px` | `400` | `fontSize.small` | 表头说明、标签、页脚、时间与提示文案 |

## 4. 间距、圆角与栅格

### 间距阶梯（`4px` 基准倍增）

| 档位 | 尺寸 | `designToken` | 常见用途 |
| --- | --- | --- | --- |
| `xs` | `4px` | `space.xs` | 图标与文案间距、紧凑标签间隙 |
| `sm` | `8px` | `space.sm` | 按钮组间距、表单项内部辅助提示 |
| `md` | `16px` | `space.md` | 卡片内边距、表格与工具栏间距、栅格 Gutter |
| `lg` | `24px` | `space.lg` | 页面主区块间距、表单分组间隔 |

### 圆角规范

| 档位 | 尺寸 | `designToken` | 常见用途 |
| --- | --- | --- | --- |
| `sm` | `2px` | `borderRadius.sm` | 复选框、极小状态标签 |
| `md` | `4px` | `borderRadius.md` | 输入框、按钮、下拉菜单项 |
| `lg` | `8px` | `borderRadius.lg` | 卡片容器、弹窗、抽屉、代码块 |
| `full` | `50%` | `borderRadius.full` | 头像、状态圆点、胶囊徽标 |

### 24 栅格约定

沿用 Ant Design 24 栅格体系（标准列间距 `16px` 或 `24px`）：
- **表单页**：单列短表单建议限宽 `640px–720px`；多字段配置表单采用 `2` 列（`span={12}`）或 `3` 列（`span={8}`）栅格分组。
- **详情页**：`MsDescriptions` 默认 `3` 列排布，长文本字段（如备注、规则 JSON）单独占满整行（`span={3}`）。
