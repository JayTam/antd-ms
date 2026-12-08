# Phase A 基线（A0 后重测）

**测量日：** 2026-12-08（Asia/Shanghai）  
**分支：** `cursor/antd-upgrade-a0-2711`（A0 已落地）  
**用途：** Phase B（antd5）开工前的门禁基线；对照升级计划 §2.2 / §10。

## 汇总

| 指标 | A0 前（计划 §2.2） | A0 后（本基线） |
| --- | --- | --- |
| `src/**/*.less` | 104 | **89** |
| `@{ant-prefix}` 文件 / 命中 | 58 / ~389 | **50 / 298** |
| `from 'antd'` 引用文件 | 473 | **433** |
| `antd/es|lib` 深导入文件 | 55 | **48** |
| 顶层组件入口 | 39（含 `__deprecated__`） | ~27（已删 Devops/视图/业务/flow 文档入口） |

## `@{ant-prefix}` Top（命中数）

| 文件 | 次数 |
| --- | --- |
| `src/components/MsTable/index.less` | 95 |
| `src/fields/MsUserPopover/.../UserDetailPopover/index.less` | 20 |
| `src/components/MsTabs/index.less` | 20 |
| `src/components/MsDropdown/components/Wrapper/index.less` | 12 |
| `src/fields/components/ClickEditWrap/index.less` | 11 |
| `src/components/MsLayout/components/menu.less` | 11 |
| `src/fields/MsCollapse/index.less` | 10 |
| `src/components/MsVerify/components/FormVerify/index.less` | 9 |
| `src/fields/MsUpload/index.less` | 7 |
| `src/components/MsModal/index.less` | 6 |

Phase B 高危优先：Table / Layout Menu / Tabs / Upload / Modal / Dropdown / ClickEditWrap / UserDetailPopover。

## 深导入（运行时高危）

仍存在运行时深导入（非仅 type）：

- `antd/es/form/context` → `FormContext`：`MsCollapse/IndentContainer`、`MsGroup/GroupContainer`
- `antd/es/config-provider` → `ConfigContext`：`MsTableColumnTitle`、`MsTableEditableCell`
- `antd/es/form/FormItem`：`DescriptionTitle`
- `antd/es/menu/hooks/useItems`（类型）：`MsDropdown`

其余多为 `NamePath` / `ColumnType` / `UploadFile` 等类型深导入，Phase B 改为 `import type { X } from 'antd'` 或稳定子路径。

## moment 公共出口

| 路径 | 用途 |
| --- | --- |
| `src/components/MsForm/utils/formValues.ts` | Moment 解析/序列化 |
| `src/components/MsField/tools/formateDate.ts` | 公开日期格式化 |
| `src/utils/base/index.ts` | `isMoment` 分支 |
| `src/fields/MsRulesConfig/.../TooltipVerifyField` | `moment.isMoment` |
| `packages/ms-request/src/util/base.ts` | 废弃包内（随 Phase D 移除） |

## 硬编码 `.ant-*`（生产 Less）

- `src/components/MsTabs/components/CustomizeTabs/index.less`
- `src/components/MsDrawer/components/DualColumn/index.less`

（测试内 `querySelector('.ant-*')` 另计，Phase B 随 DOM 改 snapshot。）

## 门禁结论

- A0 已缩小约 **~90** 次刺穿、**~40** 个 antd 引用文件、**15** 个 Less 文件。  
- Phase B 可开工：依赖升 antd5 → codemod → dayjs → 高危 Less → 深导入 → docs 去 `antd.less`。

### 复验命令

```bash
rg -l '@\{ant-prefix\}' src --glob '*.less' | wc -l
rg -c '@\{ant-prefix\}' src --glob '*.less'
rg -l "from ['\"]antd/(es|lib)/" src --glob '*.{ts,tsx}' | wc -l
rg -l "from ['\"]moment['\"]" src packages --glob '*.{ts,tsx}'
```
