# Ant Design v4 → v6 升级方案（`@jaytam/antd-ms`）

**日期：** 2026-12-06  
**范围：** React 组件库 `@jaytam/antd-ms`（含 monorepo `packages/*`），不含 Vue。  
**性质：** 研究与执行计划；**不**包含实际升级实现。  
**取代：** 同目录下简报 `antd-v4-to-latest-migration.md`；样式细节以 `antd-style-customization-audit.md` 为补充证据。  
**已拍板方向（产品决策）：** 目标 antd **最新稳定 major（v6）**；库内路径 **4 → 5 → 6**；对外 **硬切 major（2.x 停在 antd4）**；antd 改为 **peerDependency**；**一次**对外发布 **`3.0.0`（绑定 antd6）**；**`@jaytam/request-ms` 废弃**，不纳入本升级与后续洋葱发布；**一批低使用/废弃组件与 `ms-flow` / `ms-gantt` 子包列入升级前置删除清单**（见 §7 Phase A0）——**仅计划项，本文档不落地删除代码**。

---

## 1. Executive verdict

`@jaytam/antd-ms@2.25.0` 应把目标锁定在 **antd 6.x（npm `latest` = `6.7.2`，2026-11-23）**，但库内必须先完整走过 **v4→v5（CSS-in-JS / Design Token / dayjs / API 改名）**，再 **v5→v6（icons@6、DOM、Form.List 语义、废弃 API）**；对外只发 **一个** 硬切 major **`3.0.0`**（peer `antd@^6`），**2.x 线继续服务 antd4 消费者**。升级执行前先按 **Phase A0** 删除低使用/废弃组件与 `ms-flow`/`ms-gantt`（另开 PR，非本文），以缩小后续样式与发布面。对本仓库，爆炸半径最大的不是 API 改名，而是 **约 389 处 `@{ant-prefix}` Less 刺穿 + moment 公共日期路径 + `antd/es/*` 深导入 + 子包洋葱发布顺序**；`modifyVars` 本身只是一小块机械映射。

---

## 2. Current stack inventory

### 2.1 根包 `@jaytam/antd-ms`

| 项 | 现状 | 证据 |
| --- | --- | --- |
| 版本 | `2.25.0` | `package.json` |
| antd | **硬依赖** `antd@4.24.16`（非 peer） | `package.json` `dependencies` |
| React | `react` / `react-dom` `^18`（dev）；peer `>=16.9.0` | `package.json` |
| 日期库 | **同时** `moment@^2.29.2` + `dayjs@1.11.13` | `package.json`；业务路径仍以 moment 为主（见 §5） |
| 图标 | `@ant-design/icons@^4.8.1` **仅在** `devDependencies` | `package.json` |
| 文档主题 | `dumi@^2.4.20` + `dumi-theme-antd@0.4.4`；`antd5: npm:antd@5.29.3` **仅主题 chrome** | `package.json`；`.dumirc.ts` 按 issuer 把主题解析到 `antd5` |
| 构建 | `father@^4` bundless → `es/` + `lib/`；**无** `externals` 排除 antd | `.fatherrc.ts`；`docs/adr/0007-*.md` |
| 样式副作用 | `sideEffects: ["*.less","*.css"]` | `package.json` |
| 现有 peer | 仅 `react` / `react-dom` / `react-router-dom` | `package.json` |
| pnpm 规则 | `peerDependencyRules.allowedVersions.antd: ">=4"`；`dumi-theme-antd` packageExtensions 注入 `antd@^5` | `package.json` `pnpm` |

### 2.2 源码体量（2026-12-06 实测）

| 指标 | 数量 | 路径 |
| --- | --- | --- |
| `src/components/*` 顶层入口 | 39（含 `__deprecated__`） | `src/components/` |
| `src/fields/*` 顶层入口 | 45 | `src/fields/` |
| `from 'antd'` / `antd/...` 引用文件 | **473** | `src/**/*.{ts,tsx}` |
| `antd/es/*` 或 `antd/lib/*` 深导入文件 | **55** | 例：`antd/es/form/context`、`antd/es/config-provider`、`antd/es/menu/hooks/useItems` |
| `src/**/*.less` | **104** | 组件 / 字段样式 |
| 全仓 `*.less`（排除 node_modules） | **122** | 含 `.dumi`、子包 |
| `@ant-prefix: ant` 声明文件 | **65** | 几乎全在 `src/` |
| 使用 `@{ant-prefix}` 的文件 / 选择器命中 | **58 文件 / ~389 次** | 最重：`MsTable/index.less` |
| `!important`（`src/**/*.less`） | **87** | Devops Menu、DocTips 等 |
| 硬编码 `.ant-*`（未走变量） | 2 文件 | `CustomizeTabs`、`MsDrawer/DualColumn` |
| 测试文件 / snapshot | **133** / **37** | `src/**/__test__` 等 |
| `MsConfigProvider` → antd `theme` / `prefixCls` | **无** | `src/components/MsConfigProvider/provider.tsx` |

### 2.3 子包（洋葱发布，ADR-0003 / 0004）

| 包 | antd 关系 | 样式耦合 | 发布顺序角色 |
| --- | --- | --- | --- |
| `@jaytam/icons` | 无 antd dep；`prefixCls` 默认 `anticon` | 运行时注入 CSS | 洋葱底层 |
| `@jaytam/request-ms` | **已拍板废弃**；今日仍 hard dep `antd@4.24.16`，**不**再为 antd6 升级或发布 | 无 Less | **移出**升级洋葱 |
| `@jaytam/schema-render` | 无 antd runtime dep；dev 有 `babel-plugin-import` / `@umijs/plugin-antd` | 无样式 | 洋葱中层 |
| `@jaytam/ms-flow` | **peer** `antd@4.24.16` + peer `@jaytam/antd-ms` | 本地 `.ms-flow*` Less，几乎不刺穿 `.ant-*` | **计划删除**（Phase A0），不升 peer |
| `@jaytam/ms-gantt` | 无 antd | VisActor；隔离好 | **计划删除**（Phase A0），不参与 antd6 |

**升级期发布顺序（修订）：** **icons → schema-render → antd-ms**（不再包含 request-ms；A0 删除后也不再含 ms-flow / ms-gantt）。  
历史 ADR-0003 仍写「icons → request-ms → schema-render → antd-ms」；执行 antd6 升级时应按本文件修订，并另开废弃/移除 `request-ms` 与 Phase A0 组件/子包的变更，**不**再为已列删除包做 antd peer 迁移。

### 2.4 文档站点双轨现状

- 主题壳：`dumi-theme-antd` + `antd5` alias（antd **5.29.3**），`themeConfig.theme.token.colorPrimary: '#006EFF'`（`.dumirc.ts`）。
- 组件 demo：**仍绑定库内 antd4**；`.dumi/global.less` 仍 `@import '~antd/dist/antd.less'`；暗色开关关闭以免观感错乱（`.dumirc.ts` 注释）。

---

## 3. Target version

| 线路 | 状态 | 证据（2026-12-06） |
| --- | --- | --- |
| **antd 6.x** | **npm `latest` = `6.7.2`**（发布 **2026-11-23**） | [npm antd](https://www.npmjs.com/package/antd)；`npm view antd dist-tags` → `"latest":"6.7.2"`；[changelog](https://ant.design/changelog/) |
| antd 6.0.0 | 首个 v6 稳定版 **2025-11-22** | GitHub Releases / changelog |
| antd 5.x | `latest-5` = **5.29.3**；5x 文档站仍维护 | [5x.ant.design](https://5x.ant.design/)；npm dist-tag `latest-5` |
| antd 4.x | `latest-4` / `conch` = **4.24.16**（本库已钉死） | npm dist-tags |

**对本库的目标：** 开发与发布以 **`antd@^6.7.2`（或发布时的最新 6.x patch）** 为准；内部迁移中转站使用 **`antd@5.29.3`（当前 latest-5）** 清完 v5 清单后再进 v6。  
**不**以 antd5 作为对外长期 peer 目标（与已拍板「一次 3.0.0 绑定 antd6」一致）。

---

## 4. Official migration path & why not skip v5

### 4.1 官方路径（必须遵守）

1. **v4 → v5**：[从 v4 到 v5](https://5x.ant.design/docs/react/migration-v5-cn/)（EN: [migration-v5](https://5x.ant.design/docs/react/migration-v5/)）

   - 先升到 **最新 4.x**，清控制台 warning（本库已在 `4.24.16`）。
   - 安装 `antd@5.x`；可选 `@ant-design/compatible@v5-compatible-v4`、`@ant-design/pro-components`。
   - 跑 [`@ant-design/codemod-v5`](https://github.com/ant-design/codemod-v5)：`npx -p @ant-design/codemod-v5 antd5-codemod src`。
   - Less → Token：[migrate-less-variables](https://5x.ant.design/docs/react/migrate-less-variables/)；主题 API：[customize-theme](https://5x.ant.design/docs/react/customize-theme/)。

2. **v5 → v6**：[从 v5 到 v6](https://ant.design/docs/react/migration-v6-cn/)（EN: [migration-v6](https://ant.design/docs/react/migration-v6/)）
   - **先升到最新 v5**，再装 `antd@6` + `@ant-design/icons@6`（两者必须同升；icons@6 **不兼容** antd5）。
   - React **≥ 18**（本库已满足运行时；peer 需上调）。
   - 推荐 Ant Design CLI 扫废弃 API。

### 4.2 为什么不能「一步跳过 v5」

| 原因 | 说明 |
| --- | --- |
| **官方前置条件** | v6 指南第 1 条：先到 **最新 v5** 并处理废弃 warning（[migration-v6](https://ant.design/docs/react/migration-v6/)）。 |
| **样式引擎断层** | v5 删除 Less / `antd/dist/antd.css`，改 CSS-in-JS（`@ant-design/cssinjs`）。本库 104 个 Less + 文档 `antd.less` 属于 **v5 必做功**，不是 v6 增量。 |
| **日期库断层** | v5 内置 moment→dayjs；本库 Form/Field 仍导出 Moment 语义。跳过 v5 等于同时改引擎与日期模型。 |
| **API 两层改名** | v4→v5：`visible`→`open`、`dropdownClassName`→`popupClassName` 等；v5→v6：再废弃为 `classNames.popup.*` / `styles.*` / `destroyOnHidden` 等。无 v5 中转会混淆「已坏」与「仅 warning」。 |
| **icons 锁步** | icons@6 只与 antd6 配对；中间态若误装会导致构建失败（官方醒目标注）。 |
| **别名共存非库默认** | 官方不推荐长期多版本共存（ConfigProvider / 样式冲突）；alias 是应用逃生舱，不适合作为 wrapper 库的对外模型（[migration-v5 多版本共存](https://5x.ant.design/docs/react/migration-v5-cn/)）。 |

**结论：** 库内 git 历史上可以是连续 PR（4→5 分支 → 再 5→6），但**逻辑上必须两段**；对外消费者只看到 **`2.x (antd4)` → `3.0.0 (antd6)`** 一次硬切。

---

## 5. Repo-specific blast radius

按技术爆炸半径排序（非日历估时）。

### 5.1 P0 — 样式刺穿（最大）

- **58** 个 Less 文件、**~389** 次 `@{ant-prefix}-*` 选择器假定全局未哈希的 `.ant-*` 与 antd4 DOM。
- v5 CSS-in-JS + v6 DOM 重构会连续打碎这些选择器（官方 v6 明确警告自定义内部 DOM 样式）。
- 优先重写清单（来自样式审计）：

| 路径                                                        | 风险原因                        |
| ----------------------------------------------------------- | ------------------------------- |
| `src/components/MsTable/index.less`                         | ~95 次前缀；深 `>` 链 / 固定列  |
| `src/components/MsDevopsLayout/components/Menu/index.less`  | 高 `!important` + `.anticon`    |
| `src/components/MsLayout/components/menu.less` + `Menu.tsx` | Less + `querySelector` 双耦合   |
| `src/components/MsTabs/index.less`                          | ink-bar / card DOM              |
| `src/components/MsDropdown/components/Wrapper/index.less`   | overlay / menu item             |
| `src/components/MsModal/index.less`                         | close / content / body 面板结构 |
| `src/fields/MsUpload/index.less`                            | Upload List DOM（v5 文档点名）  |
| `src/fields/components/ClickEditWrap/index.less`            | Input/Select 大量 `!important`  |
| `src/fields/MsUserPopover/.../UserDetailPopover/index.less` | placement 类名矩阵              |

### 5.2 P0 — 主题契约断裂

- 对外文档仍教消费者：`modifyVars` + less-loader（`src/docs/guide/design.md`）。
- 实际导出：`src/design/modifyVars/index.ts`（仅颜色 Less 键）+ 并行 `designToken` / `global/index.less`（**未**接入 antd ConfigProvider）。
- `MsConfigProvider` **不**包装 antd `ConfigProvider`，无 `theme` / `prefixCls` 所有权 → v5+ 必须新增主题注入点，否则库与宿主主题分裂。

### 5.3 P1 — moment → dayjs（公共 API）

| 路径 | 用途 |
| --- | --- |
| `src/components/MsForm/utils/formValues.ts` | `Moment` 解析 / 序列化；测试断言 `moment.isMoment` |
| `src/components/MsField/tools/formateDate.ts` | 公开日期格式化，类型为 `Moment` |
| `src/utils/base/index.ts` | `isMoment` 分支 |
| `src/fields/MsRulesConfig/.../TooltipVerifyField` | `moment.isMoment` |
| `packages/ms-request/src/util/base.ts` | **废弃包**内双日期库；升级主路径可忽略，随包移除一并消失 |

字段封装：`MsDate` / `MsDateRange` / `MsTime` / `MsTimeRange` 会随 antd DatePicker 值类型变为 **Dayjs**。这是 **3.0.0 semver 硬断点**（消费者表单值类型变化）。

### 5.4 P1 — 深导入 / 内部 Context

运行时深导入（升级时易碎）：

- `antd/es/form/context` → `FormContext`：`MsCollapse/IndentContainer.tsx`、`MsGroup/GroupContainer.tsx`
- `antd/es/config-provider` → `ConfigContext`：`MsTableColumnTitle`、`MsTableEditableCell`
- 另有大量 **类型**深导入（`NamePath`、`ColumnType`、`UploadFile`、`menu/hooks/useItems` 等，55 文件）—— v5/v6 路径可能搬迁，应逐步改为 `antd/es/X` 稳定类型出口或 `import type { X } from 'antd'`。

`getPrefixCls` 运行时调用点：`MsLayout/Menu.tsx`、`MsDigit`、`MsIp`、`MsRichText`、`useExpandable` 等 —— Less 写死 `@ant-prefix: ant` 与运行时 prefix 可能漂移。

### 5.5 P2 — 组件 API 与静态方法

- 仓库内对 antd `visible=` / `dropdownClassName` 的**直接**透传表面已较少（MsModal/MsDrawer 公共 API 已偏 `open` 命令式）；仍须对 **透传 props**、Table filter、Tag、Slider、Select popup 类名跑 codemod + 人工扫 473 个引用文件。
- 未检出 `Comment` / `PageHeader` / `BackTop` / `LocaleProvider` 使用 —— 该项成本低。
- 静态 `message` / `notification`：生产路径见于 `MsFormList`、`MsRulesConfig`、`MsUserPopover`、`MsPartUpload` 及大量 demo；`MsConfigProvider` unmount 时 `destroy()`。v5+ 推荐 `App` / hooks；React 19 场景若曾用 patch，到 v6 删除。

### 5.6 P2 — Form.List / onFinish（v6 语义）

- `MsFormList` 基于 `Form.List`（`FormListWrapper.tsx`）。
- v6：**`onFinish` 不再包含未注册的 Form.List 子树数据**（[migration-v6](https://ant.design/docs/react/migration-v6-cn/)）。
- `MsForm` 的 `valuesNormal` / 提交转换（`useFormSubmit`、`formValues`）必须加回归用例，覆盖 List 场景。

### 5.7 P2 — 测试与快照

- **133** 测试文件、**37** snapshot：CSS-in-JS 与 DOM 变更会导致大面积 snap 更新；Table / Form / Upload / Select 单测优先保行为而非像素。
- `schema-render` 仍挂 `babel-plugin-import`（dev）—— v5+ 官方不再支持，文档/示例构建需清理。

### 5.8 P3 — 文档双 antd

- 升级完成后应 **去掉** `antd5` alias 与 `.dumi/global.less` 的 `antd.less`，统一到 antd6 + `reset.css` / ConfigProvider，避免主题 5 + demo 6 的第三套分裂。

---

## 6. Style / theme migration approach

### 6.1 总策略：三通道归一

今日三条断开通道（审计结论）：

1. 编译期 `modifyVars`（颜色子集）
2. 并行 `designToken` / `global/index.less`（库内几乎未用）
3. 海量 classname 刺穿（真实视觉系统）

升级后目标：

```text
designToken（单一事实源）
    ↓
MsConfigProvider → antd ConfigProvider theme={{ token, components, algorithm }}
    ↓
组件优先用 token / 语义 classNames·styles；Less 仅保留 .ms-* 布局壳
```

官方依据：[customize-theme](https://5x.ant.design/docs/react/customize-theme/)、[migrate-less-variables](https://5x.ant.design/docs/react/migrate-less-variables/)、[compatible-style](https://5x.ant.design/docs/react/compatible-style/)。

### 6.2 `modifyVars` → Design Token（机械映射）

当前 `src/design/modifyVars/index.ts` 键 → v5+ `theme.token`（对照官方 Less→Token 表与 Seed Token 命名）：

| Less（现网）                    | 建议 token                                     | 现网色值  |
| ------------------------------- | ---------------------------------------------- | --------- |
| `primary-color`                 | `colorPrimary`                                 | `#006EFF` |
| `primary-color-hover`           | `colorPrimaryHover`                            | `#2e90ff` |
| `primary-color-active`          | `colorPrimaryActive`                           | `#0054ad` |
| `link-color`                    | `colorLink`                                    | `#006EFF` |
| `success-color`                 | `colorSuccess`                                 | `#12b02c` |
| `warning-color`                 | `colorWarning`                                 | `#ff8800` |
| `error-color`                   | `colorError`                                   | `#f54545` |
| `*-outline` / `*-deprecated-bg` | 对应 `color*Outline` / `color*Bg` 或交算法推导 | 见文件    |

实现要点：

- 导出 **`theme` 对象**（或 `getAntdTheme()`），供宿主：  
  ` <ConfigProvider theme={antdMsTheme}>` 或经扩展后的 `MsConfigProvider`。
- 废弃文档中的 `less-loader modifyVars` 路径；过渡期可用 `@ant-design/compatible` 的 `convertLegacyToken` **仅**服务仍停在 Less 的宿主应用（官方 migration-v5 less 迁移节），**库自身**不再依赖。
- 将 `design/global` 的 fontSize / space / borderRadius 对齐进 `token`（`fontSize`、`borderRadius`、`margin*`/`padding*`），消灭「文档站 `#106FFB` / 产品 `#006EFF`」双主色（升级后 docs 与产品统一 `#006EFF`）。

### 6.3 覆盖层级 L1–L4（可执行定义）

| 层级 | 含义 | 手段 | 本库适用 |
| --- | --- | --- | --- |
| **L1 Token** | 全局 Seed / Map Token | `ConfigProvider.theme.token` | 主色、成功/警告/错误、圆角、字号；替代 `modifyVars` |
| **L2 Component Token** | 单组件算法输入 | `theme.components.Table / Menu / Tabs / …` | 能覆盖的间距、选中色优先上收（对照 migrate-less-variables 表） |
| **L3 语义 API** | 官方稳定样式口 | `classNames` / `styles`（v5 起，v6 进一步统一 popup 命名） | 新代码与改写弹层、Modal、Drawer 时 **只走这层** |
| **L4 刺穿 / 本地壳** | `.ant-*` 或哈希类、深子选择器、`!important` | Less/CSS | **仅**过渡；目标是压到 `.ms-*` 布局壳。禁止新增 L4 |

**迁移操作顺序（每个组件）：**  
能 L1/L2 解决的删掉对应 Less 刺穿 → 剩余用 L3 → 实在不行的 L4 困在 `.ms-xxx` 根下并加注释「依赖 DOM，v7 再清」。

### 6.4 文档与构建样式入口

| 现状 | 目标 |
| --- | --- |
| `.dumi/global.less` → `antd/dist/antd.less` | 删除；改 `antd/dist/reset.css` 或外层 `App`（[migration-v5](https://5x.ant.design/docs/react/migration-v5-cn/)） |
| `.dumirc.ts` Less `theme` 变量（若残留） | 全部改为 `themeConfig.theme.token`（已有部分 token） |
| `import './index.less'` 副作用 + father 拷贝 Less | 短期保留 `sideEffects`；刺穿清除后可改为 cssinjs / 普通 CSS；无 antd less `@import` |
| 消费者 Umi `antd.import: true` / babel-plugin-import | 文档声明：**禁止**；CSS-in-JS 自带按需 |

### 6.5 子包样式隔离

| 包 | 策略 |
| --- | --- |
| `ms-flow` | 保持 `.ms-flow*` BEM；不引入 `.ant-*` 刺穿；peer 升到 antd6 后只吃宿主 ConfigProvider |
| `ms-gantt` | 继续零 antd 样式耦合 |
| `ms-icons` | `IconContext.prefixCls` 与 antd icons major 对齐；随 icons@6 验证注入 CSS |
| `ms-request` | **废弃**；不参与 token / peer 改造，随仓库移除或 npm deprecate |
| `schema-render` | 保持无样式；清理 babel-plugin-import 示例 |

### 6.6 可选视觉冻结

若 3.0.0 需要「先可运行再对齐视觉」，可在过渡分支使用 `@ant-design/compatible` 的 v4 `defaultTheme` 挂到 ConfigProvider（[migration-v5「使用 V4 主题包」](https://5x.ant.design/docs/react/migration-v5-cn/)）。**不建议**作为 3.0.0 默认长期主题——devops 主色本就不是 antd 默认蓝，应以自有 token 为准。

---

## 7. Phased execution plan

原则：**库内多阶段 / 对外一次 major。** 2.x 继续发 antd4 补丁；不在 2.x 上 peer 宽到 5/6。  
**删除清单先于 antd major 落地**：缩小样式/发布面后再做 Phase B/C（本文档只列清单，**不**在研究 PR 里删代码）。

### Phase A0 — 计划删除清单（仍在 2.x / antd4；**执行 PR 落地中/已落地**）

目的：在升 antd5/6 之前拿掉低使用与废弃面，避免为其做 Token/DOM/peer 迁移。

| 类别 | 计划删除项 |
| --- | --- |
| 废弃目录 | `src/components/__deprecated__`（全部） |
| 布局 | Devops 布局组件全部：`MsDevopsLayout`、`MsDevopsPage`（及专属 context/utils 接线） |
| 导航分组 | 导航分组相关：`MsViewList`、`MsTableView`（及表格 `filterType: 'view'` / `MsTableViewForm` 若仅服务该能力） |
| 业务组件 | `MsResizable`、`MsPageLoading`、`MsRows`、`MsStatistic`、`MsSortable` |
| 流程/甘特 | `MsFlow`、`MsGantt`；子包 `@jaytam/ms-flow`、`@jaytam/ms-gantt`（从 workspace / CI / 洋葱移除） |

执行注意（落地 PR 时，非本文）：

- 先清导出、locale、demo、CI、`.dumirc` alias、changeset 包列表，再删目录。
- `MsDropdown` 等若依赖 Devops 内工具函数，需先迁出（如 `attachPropertiesToComponent`）再删布局。
- `MsForm` / `MsTable` 中对 devops layout context 的分支一并拆除。
- A0 完成后重测 §2.2 指标，作为 Phase B 基线；**不再**为 ms-flow/ms-gantt 做 antd6 peer。

**A0 之后计划外追加删除（用户拍板，非上表原清单）：**  
`MsTabs`、`MsDropdown`、`MsVerify`、`MsDocTips`、`MsInstance`；以及 fields 文档「展示」分组：`MsAvatar`、`MsImage`、`MsProgress`、`MsRate`。`MsRequest` 文档页与主包再导出已移除（与 request-ms 废弃一致）。业务 fields（Resource* / User* / PartUpload）**另案确认后再删**。

### Phase A — 盘点与门禁（仍在 2.x / antd4）

- 固化本文件指标：Less 刺穿列表、深导入列表、moment 公共出口、测试基线（**建议在 A0 之后重测一次**）。
- 决定 `MsConfigProvider` 扩展草案（类型加 `theme?` / `prefixCls?`，内部包一层 antd `ConfigProvider` + 建议包 `App`）。
- 文档标注：即将废弃 `modifyVars` 消费方式（可先 `deprecated` 提示，不删 2.x 导出）。

### Phase B — 内部升到 **最新 antd5**（不发布给外人，或仅 private tag）

爆炸半径：样式引擎 + dayjs + API 改名 + 文档构建（**仅针对 A0 后保留组件**）。

1. 依赖：`antd@5.29.3`（或当时 latest-5）、`@ant-design/icons@^5`；移除对 antd less 的引用。
2. `npx -p @ant-design/codemod-v5 antd5-codemod src packages`（先 commit）。
3. moment 公共路径改为 dayjs；测试从 `moment.isMoment` 迁到 dayjs。
4. 按 §6 L1–L4 重写高危 Less；**保留面**优先 Table / Layout Menu / Tabs / Upload / Modal / Dropdown。
5. 深导入改为稳定入口；验证 `FormContext` / `ConfigContext`。
6. 去掉 demo/docs 对 `antd.less` / babel-plugin-import 的依赖；**临时**可让 dumi 与库同用 antd5，删除 `antd5` alias 或反转为「只剩一套」。
7. `pnpm lint:type` / `pnpm test` / `pnpm build` / `pnpm build:docs` 全绿。

### Phase C — 内部再升到 **antd6**（仍可不对外）

爆炸半径：icons@6、DOM、Form.List、废弃 API。

1. 确认已在最新 5.x 且 warning 清完。
2. 同提交：`antd@6` + `@ant-design/icons@6`。
3. Ant Design CLI / 控制台：把将在 v7 删除的 API 尽量改完（库要当废弃=错误）。
4. 回归 Form.List `onFinish`；Tag margin；Modal/Drawer mask；Table/Menu DOM 相关 Less。
5. peer 草案落地到分支：`antd: ^6.0.0`，`@ant-design/icons: ^6.0.0`，`react: >=18`。

### Phase D — 包装与洋葱发布 → 对外 **`3.0.0`**

1. 根包：`antd`（及 icons）从 `dependencies` 移到 **`peerDependencies` + `devDependencies`**；father **externals** 排除（见 §8）；**去掉**对 `@jaytam/request-ms` 的 dependency 与 `src/utils` 再导出（与废弃配套，可同 major 或先行 PR）。
2. **不对** `request-ms` / 已在 A0 删除的 ms-flow、ms-gantt 做 antd 升级或 peer 对齐。
3. 发布顺序：**icons（若需）→ schema-render → antd-ms@3.0.0**。
4. CHANGELOG / 迁移指南：peer 安装、`ConfigProvider`/`MsConfigProvider` 主题、dayjs、已删 `modifyVars` 路径、破坏性 props、**request-ms / MsRequest 再导出移除**、**A0 删除组件列表**。
5. **2.x**：继续 antd4；不在同一 package 版本上双支持。

### Phase E — 收尾（3.x 线内）

- 清剩余 L4 刺穿；snapshot 降噪。
- 监控 antd7 前置废弃项。
- Non-goal 外的增强（React 19 文档、CSS variables 深度定制）按需。

```text
2.x (antd4 hard dep) ─────────────────────────────► 维护至日落
         \
          \__ A0 删清单 → A 门禁 → B(antd5) → C(antd6) → D 发布 3.0.0 (peer antd^6)
```

---

## 8. Packaging：peerDeps、father externals、洋葱顺序

### 8.1 peerDependency 模型（3.0.0）

| 包 | 建议 peer | 建议 devDependency | 备注 |
| --- | --- | --- | --- |
| `@jaytam/antd-ms` | `antd: ^6.0.0`；`@ant-design/icons: ^6.0.0`；`react`/`react-dom`: `>=18` | 同版本用于文档与测试 | **禁止**再把 antd 放进 `dependencies`（双实例 / 双 cssinjs cache）；**不再依赖** `@jaytam/request-ms` |
| `@jaytam/request-ms` | — | — | **废弃**：不升 peer、不随 3.0 发布；npm deprecate / 移出 workspace |
| `@jaytam/ms-flow` / `@jaytam/ms-gantt` | — | — | **Phase A0 计划删除**；不升 peer、不随 3.0 发布 |
| `@jaytam/icons` / `schema-render` | 保持与 antd 无关或仅 React | — | — |

`pnpm.peerDependencyRules.allowedVersions.antd` 在 3.x 应改为与 `^6` 一致，避免装错 major 却静默通过。

社区依据：antd 讨论区关于二次封装勿打包 antd、避免重复 cssinjs 的实践（例：[ant-design#43331](https://github.com/ant-design/ant-design/discussions/43331)）；优先从 `antd` 再导出使用 `StyleProvider` 以免 cssinjs 版本漂移。

### 8.2 father externals

根 `.fatherrc.ts` 今日 **无** externals，bundless 模式下依赖仍通过 import 声明留给消费者解析——但若未来改为 bundle 或有人预打包，必须显式：

```ts
// 示意：3.0.0 起保证不打进产物
extraExternals: ['antd', '@ant-design/icons', 'react', 'react-dom'],
```

并在文档中写明：消费者 bundler 提供 **单一** antd；可用 `pnpm why antd` / Ant Design CLI doctor 查重复安装。

### 8.3 洋葱发布顺序（升级版）

antd major 变更时（**修订洋葱**，相对 ADR-0003 去掉 request-ms）：

1. 先发 **不依赖 antd** 或仅改 peer 声明的包（icons、schema-render）。
2. 再发 **`@jaytam/antd-ms@3.0.0`**。
3. **`request-ms` / ms-flow / ms-gantt`：** 不参与上述链；A0 删除或单独 npm deprecate，并在主包移除相关再导出。

叶子/主包发布失败则整链阻塞（ADR-0003 后果条款对剩余包仍然适用）。

### 8.4 文档站点依赖

- 删除 `antd5` npm alias 与按 issuer 解析插件（`.dumirc.ts`）。
- `dumi-theme-antd` 的 packageExtensions 改为与 antd6 兼容的范围（升级时验证主题包是否已支持 antd6；若不支持，需换主题策略或钉兼容版本并隔离）。

---

## 9. Risks / non-goals

### 9.1 Risks

| 风险 | 影响 | 缓解 |
| --- | --- | --- |
| L4 Less 在 v5 与 v6 **两次**破碎 | 视觉回归、高优先组件不可用 | **先做 A0 删除**再验收保留面；优先 L1–L3；Table/Menu 专测 |
| 消费者仍用 less-loader `modifyVars` | 3.0 主题不生效 | 迁移文档 + `MsConfigProvider` 主题示例；过渡 `compatible` 仅给宿主 |
| 双 antd 实例 | 主题/弹层/静态 message 失效 | peer + externals + doctor |
| moment 值类型泄漏到宿主 | 运行时与类型双重 break | 3.0 CHANGELOG 置顶；提供 dayjs 工具替代导出 |
| `Form.List` onFinish 语义 | 提交丢字段 | 专项测试 |
| `antd/es/form/context` 等私有路径 | 编译失败 | 尽早改为公开 API |
| dumi-theme-antd vs antd6 | 文档站阻塞 | 先验证主题包；不行则降级主题或延后 docs 视觉 |
| icons major 弄错 | 构建失败 | antd 与 icons 同 lockstep PR |
| 2.x / 3.x 文档混淆 | 错误安装 peer | docVersions、npm README 明确 peer 表 |

### 9.2 Non-goals

- **不**实现本次升级编码（本文仅为计划；**含**不在本 PR 删除 §7 A0 清单组件）。
- **不**升级 / 维护 Vue 封装。
- **不**升级或继续发布 **`@jaytam/request-ms`**（已拍板废弃；从 antd6 洋葱链移除）。
- **不**为 Phase A0 计划删除的组件/子包做 antd5/6 迁移或 peer 对齐。
- **不**在同一 major 内双支持 antd4 + antd6。
- **不**把「应用内 npm alias 多版本共存」当作库的推荐架构。
- **不**以日历人天估时；工作量以 §5 爆炸半径与 §7 阶段门禁为准。
- **不**强制宿主升级 React 19（v6 支持 ≥18 即可）。
- **不**在 3.0.0 范围重做业务组件 API 无关的 UX 改版（除非 antd DOM 逼迫）。

---

## 10. Source index

### 官方 Ant Design

| 资源                               | URL                                                      |
| ---------------------------------- | -------------------------------------------------------- |
| Changelog（含 6.7.2 / 2026-11-23） | https://ant.design/changelog/                            |
| npm `antd`（`latest` 元数据）      | https://www.npmjs.com/package/antd                       |
| 从 v4 到 v5（中文）                | https://5x.ant.design/docs/react/migration-v5-cn/        |
| V4 to V5（英文）                   | https://5x.ant.design/docs/react/migration-v5/           |
| 从 v5 到 v6（中文）                | https://ant.design/docs/react/migration-v6-cn/           |
| From v5 to v6（英文）              | https://ant.design/docs/react/migration-v6/              |
| Less → Component Token             | https://5x.ant.design/docs/react/migrate-less-variables/ |
| 定制主题 / Design Token            | https://5x.ant.design/docs/react/customize-theme/        |
| 样式兼容 StyleProvider             | https://5x.ant.design/docs/react/compatible-style/       |
| codemod-v5                         | https://github.com/ant-design/codemod-v5                 |
| `@ant-design/compatible`           | https://www.npmjs.com/package/@ant-design/compatible     |
| v5 文档站                          | https://5x.ant.design/                                   |
| GitHub Releases                    | https://github.com/ant-design/ant-design/releases        |

### 本仓库

| 资源                       | 路径                                                         |
| -------------------------- | ------------------------------------------------------------ |
| 根包依赖与 peer            | `package.json`                                               |
| father 配置                | `.fatherrc.ts`                                               |
| dumi / 双 antd 主题        | `.dumirc.ts`、`.dumi/global.less`                            |
| modifyVars                 | `src/design/modifyVars/index.ts`                             |
| designToken                | `src/design/global/index.ts`、`src/design/global/index.less` |
| 设计文档（消费者契约）     | `src/docs/guide/design.md`                                   |
| MsConfigProvider           | `src/components/MsConfigProvider/provider.tsx`               |
| 洋葱发布 ADR               | `docs/adr/0003-onion-publish-subpackages-first.md`           |
| 子包独立 ADR               | `docs/adr/0004-subpackages-are-independent.md`               |
| 产物布局 ADR               | `docs/adr/0007-publish-readiness-and-antd-layout.md`         |
| 样式审计（补充）           | `docs/research/antd-style-customization-audit.md`            |
| 旧迁移简报（已由本文取代） | `docs/research/antd-v4-to-latest-migration.md`               |

### 检索命令备忘（复验指标）

```bash
rg -l '@\{ant-prefix\}' src --glob '*.less' | wc -l
rg -c '@\{ant-prefix\}' src --glob '*.less'
rg -l "from ['\"]antd/(es|lib)/" src --glob '*.{ts,tsx}' | wc -l
rg -l "from ['\"]moment['\"]" src packages --glob '*.{ts,tsx}'
npm view antd dist-tags --json
```

---

_Primary-source 声明：antd 版本与迁移条款取自 ant.design / npm（检索日 2026-12-06）；仓库数字取自同日工作区 `rg`/`find` 实测。社区讨论仅用于 peer/重复安装实践补充，不替代官方迁移指南。_
