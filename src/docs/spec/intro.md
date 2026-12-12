---
title: 总览与主题实验室
order: 1
toc: content
---

# 设计系统总览

Antd Neo 3.0 的设计系统专为**高密度企业中台与云原生控制台**打造，基于 **Ant Design 6 CSS-in-JS Token 引擎** 构建，在视觉克制、信息清晰与运行期动态换肤之间取得平衡。

## 实时主题实验室

拖动或切换下方的品牌色、圆角与界面紧凑度，右侧预览组件将通过真实的 Ant Design 6 `<ConfigProvider>` 实时重绘，并同步生成可直接复制到项目中的 `NeoConfigProvider` 配置代码。

<TokenStudio></TokenStudio>

## 三层设计架构

为了让视觉规范在业务迭代中真正「可执行、不走样」，Antd Neo 将设计系统拆解为三层自底向上的契约：

| 层级 | 载体 | 职责 |
| --- | --- | --- |
| **L1 · 基础种子 Token** | `getAntdTheme().token` | 定义品牌主色、语义功能色（成功/警告/错误）、基础圆角与字体阶梯 |
| **L2 · 组件级 Token** | `getAntdTheme().components` | 精细调校 Tabs、Table、Form 等核心基础件在中台场景下的对比度与间距 |
| **L3 · 中台业务容器与原语** | `NeoLayout` / `NeoPage` / `NeoTable` / 28 `valueType` | 固化页面骨架、查询栏位置、表格末列操作收敛、状态表达与二次确认等交互规范 |

## 视觉调性特征

- **Porcelain Light & Obsidian Dark 双色美学**：浅色模式以纯净陶瓷白与冷静灰蓝层次承载高密度数据；暗色模式以深海曜石黑与清晰描边降低长时间运维的视觉疲劳。
- **冷静克制的品牌主色**：以 Cobalt Blue（`#006EFF` / `#0066FF`）作为唯一高饱和行动引导色，辅以精确的功能语义色，避免花哨装饰干扰业务判断。
- **信息密度与扫描效率优先**：表格数字采用等宽对齐、状态采用高辨识度圆点/标签、复杂操作收敛至 `NeoActions`，让一线运维与运营人员一眼定位关键异常。

## 继续阅读

- 查看完整色板、字体、间距与 Token API → [色彩、排版与 Design Tokens](/spec/tokens)
- 查看中台页面拼装与高频交互约定 → [中台布局与交互规范](/spec/patterns)
