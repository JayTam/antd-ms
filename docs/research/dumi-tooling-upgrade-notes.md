# dumi / 构建工具链升级备注

**分支：** `cursor/upgrade-dumi-tooling-b4m2`（base：`cursor/remove-ms-components-a7k3`）  
**日期：** 2026-12-09（Asia/Shanghai）

## 本轮已升

| 包 | 旧（范围 / 安装） | 新 |
| --- | --- | --- |
| `dumi` | `^2.4.20` / 2.4.47 | `^2.4.57` / 2.4.57 |
| `father` | `^4.1.3` / 4.6.31 | `^4.6.45` / 4.6.45 |
| `husky` | `^8.0.3` | `^9.1.7`（hooks 去掉 `husky.sh`；新增 `prepare: husky`） |
| `lint-staged` | `^15.5.1` | `^17.7.0` |
| `tsx` | `^4.20.3` | `^4.23.15` |
| `@types/node` | `^22.11.0` | `^22.20.7` |
| `typescript` | `^5`（已解析 5.9.3） | `^5.9.3`（仍锁定 5.x） |

子包 `ms-icons` / `ms-request` / `schema-render` 的 `father`（及 schema-render 的 `dumi`）范围同步上调。

## 刻意未升（取舍）

| 包 | 最新稳定 | 原因 |
| --- | --- | --- |
| `dumi-theme-antd` | **仍为 0.4.4（无更新）** | peer 写死 `antd@^5`；仓库已用 `packageExtensions` 注入 antd6 + `peerDependencyRules.allowedVersions`。无 antd6 官方主题版本可跟。 |
| `prettier` | 3.10.2 | `@umijs/fabric` 依赖 `prettier@^2.8.8`；升 3 需先换 lint 栈。 |
| `jest` | 30.x | 已是 29.7 最新；升 30 需改配置/快照策略，另开 PR。 |
| `typescript` | 7.0.2 | 跨 6/7 破坏面大；本轮钉在 5.9.x。 |
| `@types/react` | 19.x | 运行时仍 React 18。 |

## 风险

- `dumi-theme-antd` × antd6 继续依赖 pnpm 扩展，主题包升级或 peer 收紧时可能再冲突。
- husky 9 需本地 `pnpm install` 触发 `prepare`；旧 clone 若未跑 prepare，hooks 可能不生效。
- father 4.6.x 内部 `@utoo/pack` 仍有 sass/postcss peer 警告（既有噪音，非本轮引入阻断）。
