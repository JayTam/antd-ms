# Ant Design style customization & override audit (antd-ms)

**Date:** 2026-12-06  
**Scope:** Read-only inventory of how `@jaytam/antd-ms` customizes / overrides Ant Design v4 styles today.  
**Primary sources:** repo source under `src/`, `packages/`, `.dumi/`, `package.json`, `.dumirc.ts`, `.fatherrc.ts`, `src/docs/guide/design.md`.  
**Related:** `docs/research/antd-v4-to-latest-migration.md` (v4→v5/v6 migration brief).

**Headline counts**

| Metric | Count | Where |
| --- | --- | --- |
| `*.less` under `src/` | **104** | component / field styles |
| All `*.less` (src + packages + `.dumi`) | **120** | includes docs theme + subpackages |
| Files declaring `@ant-prefix: ant` | **65** | all under `src/` |
| Files using `@{ant-prefix}-…` selectors | **58** | 7 declare prefix but never interpolate |
| `@{ant-prefix}` selector occurrences | **~389** | heaviest: `MsTable/index.less` (95) |
| Hardcoded `.ant-*` (not via variable) | **2 files** | `CustomizeTabs`, `MsDrawer/DualColumn` |
| Hardcoded `.anticon` in less | **~13 hits** | Actions, DevopsLayout Menu, Verify, FormTabs, … |
| `!important` in `src/**/*.less` | **87** | heaviest: DevopsLayout Menu (18), DocTips (17) |
| Components importing `design/global/index.less` | **1** | `MsStatistic` only |
| Runtime `designToken` usage in components | **0** | exported only |
| `MsConfigProvider` → antd `prefixCls` / `theme` | **No** | business context only |

---

## 1. `modifyVars` system

### 1.1 Role

`src/design/modifyVars/index.ts` exports a plain JS object of **antd Less theme variable overrides**. It is intended for **consumer apps** (webpack less-loader / Umi `modifyVars`) so compiled antd CSS matches the devops palette. It is **not** applied inside the library at runtime, and **not** wired through `ConfigProvider`.

### 1.2 Full contents

```1:34:src/design/modifyVars/index.ts
const modifyVarsConfig = {
  // -------- Colors -----------
  'link-color': '#006EFF',// 链接色

  // >>> Primary
  'primary-color': '#006EFF',// 全局主色
  'primary-color-hover': '#2e90ff',
  'primary-color-active': '#0054ad',
  'primary-color-outline': '#bae1ff',
  'primary-color-deprecated-bg': '#e8f6ff',

  // >>> Success
  'success-color': '#12b02c', // 成功色
  'success-color-hover': '#46cb6f',
  'success-color-active': '#009d1f',
  'success-color-outline': '#aff1b1',
  'success-color-deprecated-bg': '#e8fce8',

  // >>> Warning
  'warning-color': '#ff8800', // 警告色
  'warning-color-hover': '#ffa52e',
  'warning-color-active': '#e07000',
  'warning-color-outline': '#ffe8ba',
  'warning-color-deprecated-bg': '#fff8e8',

  // >>> Error
  'error-color': '#f54545', // 错误色
  'error-color-hover': '#f55953',
  'error-color-active': '#c1363b',
  'error-color-outline': '#fccdca',
  'error-color-deprecated-bg': '#ffeded',
};

export default modifyVarsConfig;
```

**What is set:** only **semantic color** keys for link / primary / success / warning / error, each with hover / active / outline / deprecated-bg.  
**What is not set:** font sizes, border-radius, spacing, layout, motion, component-specific Less vars (`@btn-*`, `@table-*`, `@menu-*`, etc.). Component look is mostly forced by class piercing (section 3).

### 1.3 Public export path

```1:2:src/design/index.ts
export { default as modifyVars } from './modifyVars/index';
export { default as designToken } from './global/index';
```

Re-exported from package root:

```1:2:src/index.ts
export * from './components/index';
export * from './design/index';
```

Docs instruct consumers to import the **CJS** build path for less-loader (CommonJS default export is reliable in Node config files):

```23:36:src/docs/guide/design.md
// 注意：需要从 cjs 中导入 modifyVars 对象
import modifyVars from '@jaytam/antd-ms/lib/cjs/design/modifyVars';
import { defineConfig } from '@jaytam/umiconfig';

const config = defineConfig({
  // ...其他配置
  modifyVars: {
    ...modifyVars,
  },
  // ...其他配置
});
```

> Note: father outputs CJS to `lib/` (see `.fatherrc.ts`), so the documented path `@jaytam/antd-ms/lib/cjs/design/modifyVars` may be outdated vs actual `lib/design/modifyVars` after father 4 bundless — consumers should verify against published layout. Named export `modifyVars` from `@jaytam/antd-ms` also exists via `src/index.ts`.

### 1.4 How consumers apply it (docs / dumirc / umi)

| Surface | Uses library `modifyVars`? | What it does instead |
| --- | --- | --- |
| **Docs** `src/docs/guide/design.md` | Documents the contract | Umi/webpack `modifyVars: { ...modifyVars }` |
| **Root `.dumirc.ts`** | **No** | Sets dumi `theme` Less vars directly: `@primary-color: '#106FFB'`, `@font-size-base: '12px'`, plus dumi layout vars |
| **`.dumi/global.less`** | **No** | `@import '~antd/dist/antd.less'` then site chrome overrides |
| **Library runtime** | **No** | Components do not call less-loader; published `.less` is raw |

**Doc-site vs product palette mismatch (important):**

| Token | `modifyVars` / `designToken` | dumi `.dumirc.ts` `theme` |
| --- | --- | --- |
| Primary | `#006EFF` | `#106FFB` |
| Font base | not in modifyVars (`designToken` normal = 14px) | `12px` |

So the documentation site does **not** demonstrate the same antd theme injection path that product apps are told to use.

### 1.5 Relation to antd Less

These keys are antd 4 Less variables (`antd/es/style/themes/default.less` family). Applying them at compile time recolors antd’s own generated CSS. They do **not** affect antd v5+ `ConfigProvider.theme` tokens without a conversion step (`@ant-design/compatible` / manual map — see migration brief).

---

## 2. `designToken` / `src/design/global/*`

### 2.1 Dual representation

| Artifact | Path | Audience |
| --- | --- | --- |
| JS object `designToken` | `src/design/global/index.ts` | TSX inline styles |
| Less variables | `src/design/global/index.less` | App / component Less |
| Barrel | `src/design/index.ts` → root `export *` | npm consumers |

Values are kept in **parallel by convention** (docs table in `design.md`); there is **no codegen** syncing JS ↔ Less ↔ `modifyVars`.

### 2.2 What’s JS token vs Less vars

Same design system axes in both:

- **color:** primary (+ hover/active/disable/whiteHover), emphasis/subEmphasis/secondary/dim, white/gray scale, success/warning/error families  
- **fontSize:** small 12 / normal 14 / medium 16 / large 20  
- **fontWeight:** 400 / 500 / 600  
- **space:** xs 4 / sm 8 / md 16 / lg 24  
- **borderRadius:** sm 2 / md 4 / lg 8 / full 50%

Less naming uses kebab + `-color` suffix (`@primary-hover-color`); JS uses camelCase nests (`designToken.color.primaryHover`).

### 2.3 Relationship to antd

| Layer | Feeds antd? | Notes |
| --- | --- | --- |
| `modifyVars` | Yes (compile-time Less) | Subset of colors only; keys are antd’s |
| `design/global/index.less` | **No** | Local devops tokens; names diverge from antd (`@primary-hover-color` ≠ antd `@primary-color-hover`) |
| `designToken` JS | **No** | Not passed to `ConfigProvider.theme` |

**Overlap:** primary/success/warning/error hex values match `modifyVars`.  
**Extra in global/token (not in modifyVars):** emphasis/secondary/gray scale, font, space, radius.  
**Only consumer inside the library:** `MsStatistic` imports the Less file:

```1:2:src/components/MsStatistic/index.less
@import url('../../design/global/index.less');
@ant-prefix: ant;
```

A repo-wide search found **no** component TS/TSX importing `designToken` for runtime styling (export-only today).

### 2.4 Docs contract

`src/docs/guide/design.md` documents three capabilities:

1. `modifyVars` → override antd Less  
2. Import `@jaytam/antd-ms/lib/esm/design/global/index.less` in app Less  
3. `import { designToken } from '@jaytam/antd-ms'` in JSX

Plus a full color/font/space/radius cheat sheet mapping Less ↔ JS.

---

## 3. `.ant-*` / `@ant-prefix` override patterns (~104 `src` less files)

### 3.1 Inventory categories

Of **104** `src/**/*.less` files:

| Category | Approx. size | Pattern |
| --- | --- | --- |
| **A. Pierce antd via `@{ant-prefix}`** | **58 files**, ~389 selectors | `@ant-prefix: ant;` then `.@{ant-prefix}-table-…` etc. |
| **B. Declare `@ant-prefix` unused** | **7 files** | Dead preamble only (Table column modal/sort/title, UserPopover root) |
| **C. Ms-* only (no antd class pierce)** | **~39 files** | Layout shells, page chrome, sortable, rules config chrome, etc. |
| **D. Hardcoded `.ant-*`** | **2 files** | Bypass the variable entirely |

**No** component Less `@import`s antd theme/mixins (`fade()`, `colorPalette`, `antd/es/style/...`). Overrides are almost entirely **classname piercing** + hardcoded hex (often duplicating design tokens instead of importing `global/index.less`).

### 3.2 `@ant-prefix` usage pattern

Nearly every piercing file starts with a **local hardcode**:

```less
@ant-prefix: ant;
```

That means:

- Less will only match prefix `ant` even if a consumer sets antd `ConfigProvider` `prefixCls` to something else.  
- Runtime TS that uses `getPrefixCls()` (Menu, Digit, Ip, RichText, Table editable, …) can diverge from Less.  
- Migration to cssinjs hashed classes will not be helped by this variable — it still compiles to literal `.ant-*`.

### 3.3 Sample: important components

#### MsLayout Menu — `src/components/MsLayout/components/menu.less`

- **Overrides:** Menu item height (36px), selected bg `#e8f6ff`, weight, remove `::after` border, collapsed width 56px, breadcrumb link color, scrollbar hide, transitions.  
- **`@ant-prefix`:** yes.  
- **antd Less deps:** none (pierce only).  
- **Fragility:** High for Menu DOM/class renames; also **TS** queries `.${prefixCls}-menu-submenu…` in `Menu.tsx` for inline indent animation — dual Less+DOM coupling.  
- **Scope:** mostly under `.ms-slider` / `.ms-menu` (somewhat contained).

#### MsDevopsLayout Menu — `src/components/MsDevopsLayout/components/Menu/index.less` (+ `index.sub.less`)

- **Overrides:** Full sidebar Menu restyle (bg `#f7f8fa`, indent helpers, collapsed icon+short-title animation, dividers). Heaviest `!important` usage (18). Also pierces `.anticon` next to menu titles.  
- **Fragility:** Very high — structure + animation + icon sibling selectors.

#### MsTabs — `src/components/MsTabs/index.less`

- **Overrides:** Non-card top/left padding & colors; left ink-bar geometry (`height: 14px !important`, `left: 16px`); card tab bg/radius/font stack; add/remove spacing.  
- **`@ant-prefix`:** yes.  
- **Fragility:** High — depends on `.ant-tabs-nav` / ink-bar / card DOM that changed across antd majors.  
- **Related:** `CustomizeTabs/index.less` hardcodes `.ant-radio-button-wrapper` (category D).

#### MsModal — `src/components/MsModal/index.less`

- **Overrides:** Dual-column modal geometry (viewport sizing), close button repositioned as circular chip, content/body height, spin nested height.  
- **`@ant-prefix`:** yes (`.ant-modal-close`, `-content`, `-body`, `-spin-*`).  
- **Fragility:** High for Modal wrap/panel split in v5 (`rootClassName` / panel DOM). DualColumn layout less under `components/DualColumn` is ms-only.

#### MsTable — `src/components/MsTable/index.less` (+ nested filter/column/editable less)

- **Overrides:** thead weight/bg; expandable loading icon layout; **deep** bordered table `> .ant-table-container > … > td/th` border-right transparency and fixed-column `::after` — ~95 `@{ant-prefix}` hits, many `>` chains.  
- **`@ant-prefix`:** yes.  
- **Fragility:** **Highest in repo** for CSS-in-JS / v5–v6 Table DOM. Nested views (ViewForm, ColumnSelect, EditableCell) also pierce Form/Popover/Checkbox/Collapse.  
- **Runtime:** `getPrefixCls('table')` used to strip ellipsis class; `Checkbox.Group prefixCls="_no"` to **disable** antd checkbox styling in column picker.

#### MsForm — `MsBaseForm`, `MsQueryForm`, `MsAggrForm`, …

- **Overrides:** label color `#464f5c`, `label::after` margins; query form zero item margin; aggr select/picker borderless composite control.  
- **`@ant-prefix`:** yes.  
- **Fragility:** Medium — Form item label/control class names are relatively stable but still not token-based; AggrForm depends on Select/Picker inner structure.

#### MsStatus — `src/components/MsStatus/index.less`

- **Overrides:** Tag padding/sizes when `.ms-status-tag`; hide default close; custom blink animation for processing; ellipsis + `.ant-tag-hidden`.  
- **`@ant-prefix`:** yes (`.ant-tag`).  
- **Fragility:** Medium — Tag margin/visible API changes in v5/v6; custom animation is local (safe).

#### MsDropdown — `src/components/MsDropdown/components/Wrapper/index.less`

- **Overrides:** Overlay chrome (border/shadow/radius); menu item padding/hover/active; disabled color; nested btn-text hover; Popconfirm message icon color `#006eff`.  
- **`@ant-prefix`:** yes.  
- **Fragility:** High — Dropdown/overlay class names and popup structure shift (`overlay` → `popup` APIs; cssinjs popup wrappers).

#### Fields (Select, Collapse, Upload, Radio, ClickEditWrap, UserPopover, …)

| Field / wrap | What overridden | Prefix var | Fragility |
| --- | --- | --- | --- |
| `MsSelect` / `MsCascader` | Hide selection item while `initial-loading`; hide selected check icon | yes | Medium (selection-item / option-state) |
| `MsCollapse` | Header weight/size/padding; ghost content pad; expand icon height | yes | Medium–high (nested collapse header path) |
| `MsUpload` | Picture-card padding; list spacing; block select; progress inner align; drag bg | yes | High (Upload list DOM called out in v5 migration docs) |
| `MsRadio` | Button style → flat chips, no divider `::before` | yes | Medium |
| `ClickEditWrap` | Input/Select padding & borderless edit chrome with many `!important` | yes | High |
| `UserDetailPopover` | Avatar group, popover placements padding, hide arrow, title/content pad (~20 hits) | yes | High (placement class names) |
| `MsDigit` / `MsIp` / `MsRichText` | Less + **TS** applies `*-input-affix-wrapper*` classes / queries handlers | yes | High — class name cosplay of Input |

### 3.4 Cross-cutting override types

| Concern | How done today |
| --- | --- |
| **Colors** | Hardcoded hex (often `#006EFF` / `#e8f6ff` / gray scale) in component Less; rarely `@import` global tokens; product antd colors rely on consumer `modifyVars` |
| **Spacing / size** | Direct px on antd internals (tab padding, menu 36px, form label gaps) |
| **Structure** | Deep child combinators (Table bordered); display:none of antd subnodes; reposition Modal close |
| **Animations** | Local (`MsStatus` blink; layout menu transitions; collapsed title delay) — not antd motion mixins |
| **Icons** | Mix of `@{ant-prefix}-…` and raw `.anticon` / `.anticon-close` |

### 3.5 Fragility for CSS-in-JS (hash / DOM)

| Risk | Why it bites this codebase |
| --- | --- |
| **Stable global `.ant-*` → hashed / `:where` cssinjs** | All 389 `@{ant-prefix}` rules assume global unhashed class names and cascade order vs antd.less |
| **Compile-time `@ant-prefix: ant`** | Ignores runtime `prefixCls`; false sense of configurability |
| **Deep Table/Menu/Tabs/Upload DOM** | Official v5/v6 notes call out list/table/overlay DOM refactors |
| **`!important` (87)** | Fights cssinjs specificity / `@layer`; harder to replace with tokens |
| **TS classname cosplay** | Digit/Ip/RichText attach Input affix classes; breaks if Input styles move to cssinjs tokens only |
| **Dual theme sources** | modifyVars vs hard hex vs dumi `#106FFB` vs designToken — token migration has no single source of truth |
| **Lower risk** | Pure `.ms-*` layout less (~39 files); ms-flow/ms-gantt local less without `.ant-*` |

---

## 4. How styles are imported

### 4.1 Component side-effect imports

Canonical pattern (~101 `import './index.less'` / `./style.less` under components & fields):

```ts
import './index.less';
```

Styles ship with the JS module graph; there is **no** separate `style/index.ts` antd-style entry convention.

### 4.2 `package.json` `sideEffects`

```31:34:package.json
  "sideEffects": [
    "*.less",
    "*.css"
  ],
```

Keeps Less/CSS imports from being dropped when consumers tree-shake ESM.

### 4.3 Father build

```4:12:.fatherrc.ts
export default defineConfig({
  esm: {
    output: 'es',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  cjs: {
    output: 'lib',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
```

Father 4 **bundless** ESM/CJS: TS → JS; **non-JS assets (including `.less`) are copied** next to compiled files unchanged ([father build-mode docs](https://github.com/umijs/father/blob/master/docs/guide/build-mode.md)). Consumers’ bundlers compile those Less files. No UMD/extractCSS path is configured for the root package.

### 4.4 Dumi theme / doc site

1. `.dumi/global.less` pulls full antd Less: `@import '~antd/dist/antd.less';` then overrides dumi chrome.  
2. `.dumirc.ts` `theme: { '@primary-color': '#106FFB', '@font-size-base': '12px', … }` injects Less variables for the **doc build only**.  
3. Component demos load component Less via the same `import './index.less'` side effects under dumi’s webpack.  
4. Extra `.dumi/theme/**/*.less` style the custom doc layout (mostly no antd piercing; IconSearch has minor hits).

Library itself does **not** import `antd/dist/antd.less` in component Less — apps (and the doc site) must load antd styles separately.

---

## 5. Subpackages

| Package | antd Less / CSS? | prefixCls? | Isolation today |
| --- | --- | --- | --- |
| **`packages/ms-flow`** | 5 local `.less` files under `.ms-flow*`; **no** `.ant-*` / `@ant-prefix`. Uses antd `Button`/`Collapse`/`Space`/… and `@jaytam/antd-ms` `MsForm` in TS. Peer `antd@4.24.16`. | Not set; inherits host antd | Visual isolation via own BEM-like `.ms-flow` wrappers; antd look comes from host theme |
| **`packages/ms-gantt`** | Container + ContextMenu less only (`.ms-gantt-container`); VisActor table, **no antd style coupling** | n/a | Strong isolation |
| **`packages/ms-icons` (`@jaytam/icons`)** | No component Less shipped for antd; runtime injects icon CSS via `rc-util` / `updateCSS`. `sideEffects: ["*.less"]`. | **Yes** — `IconContext.prefixCls` default `'anticon'`; replaces `anticon` in injected CSS string | Follows antd icons model; independent of antd-ms Less pierce |
| **`packages/ms-request`** | **Deprecated (product decision 2026-12-07): do not upgrade.** Historically no styles; hard-dep `antd` for `notification` only. Out of antd6 onion path. | n/a | No CSS surface; remove with package |
| **`packages/schema-render`** | **No styles.** `sideEffects: false`. Docs/examples import antd components; `@umijs/plugin-antd` in **devDeps** for its own doc app | n/a | Style-agnostic renderer |

Subpackage dumi configs (`packages/ms-flow/.dumirc.ts`, `ms-gantt/.dumirc.ts`) are empty stubs — they do not apply `modifyVars`.

---

## 6. `MsConfigProvider` — prefixCls / theme?

**Does not pass `prefixCls` or `theme` to antd.**

Implementation wraps:

1. `MsConfigContext` — store, sentry, `resourceApiVersion`, `pageAutoBack`, `iconScriptUrl`, …  
2. `LocaleContext` — antd-ms locale pack  
3. `NiceModalProvider` — modal host  

```42:61:src/components/MsConfigProvider/provider.tsx
const MsConfigProvider = (props: MsConfigProviderProps) => {
  const { sentryInfo = {}, storeNameSpace = 'ms-space', children, locale, ...restProps } = props;
  // ...
  return (
    <MsConfigContext.Provider value={{ ...restProps, store, storeNameSpace, sentryInfo }}>
      <LocaleContext.Provider value={locale || defaultLocaleData}>
        <NiceModalProvider>{children}</NiceModalProvider>
      </LocaleContext.Provider>
    </MsConfigContext.Provider>
  );
};
```

Types (`types.ts`) have **no** `prefixCls`, `theme`, or antd `ConfigProvider` props. Static APIs: `useConfig` / `setConfig` for business defaults. On unmount it destroys antd `message` / `notification` instances — the only direct antd runtime touch.

**Implication for migration:** there is no existing library-level theme injection point; v5 Design Token theming would be a **new** responsibility (likely extend `MsConfigProvider` to wrap antd `ConfigProvider`, or document that apps must wrap both).

---

## 7. Concrete paths & snippets for a migration plan

### 7.1 Theme / token sources of truth (replace modifyVars)

| Path | Action in v5+ plan |
| --- | --- |
| `src/design/modifyVars/index.ts` | Map keys → `theme.token` / component tokens ([less→token map](https://5x.ant.design/docs/react/migrate-less-variables/)) |
| `src/design/global/index.ts` | Align or generate from same token object; feed `ConfigProvider` |
| `src/design/global/index.less` | Keep for app Less **or** deprecate once apps use CSS vars / tokens |
| `src/docs/guide/design.md` | Rewrite consumer instructions (no less-loader modifyVars) |
| `.dumirc.ts` `theme` + `.dumi/global.less` | Drop `antd.less` import; use `antd/dist/reset.css` + ConfigProvider; unify primary with product `#006EFF` |

### 7.2 Highest-priority pierce rewrites

| Path | Why first |
| --- | --- |
| `src/components/MsTable/index.less` | Deepest DOM; 95 prefix selectors |
| `src/components/MsDevopsLayout/components/Menu/index.less` | 53 selectors + `!important` + `.anticon` |
| `src/components/MsLayout/components/menu.less` + `Menu.tsx` | Less + `querySelector` dual coupling |
| `src/components/MsTabs/index.less` | Ink-bar / card structure |
| `src/components/MsDropdown/components/Wrapper/index.less` | Overlay/menu item chrome |
| `src/components/MsModal/index.less` | Modal panel/close DOM |
| `src/fields/MsUpload/index.less` | Upload list DOM (called out upstream) |
| `src/fields/components/ClickEditWrap/index.less` | Heavy `!important` on Input/Select |
| `src/fields/MsUserPopover/components/UserDetailPopover/index.less` | Placement class matrix |

### 7.3 Runtime prefixCls call sites (keep consistent with theme provider)

- `src/components/MsLayout/components/Menu.tsx` — `getPrefixCls()` + DOM query  
- `src/components/MsTable/hooks/useExpandable.tsx`  
- `src/components/MsTable/components/MsTableColumnTitle/index.tsx`  
- `src/components/MsTable/components/MsTableEditable/MsTableEditableCell/index.tsx`  
- `src/fields/MsDigit/digit.tsx`, `MsIp/ip.tsx`, `MsRichText/RichText/index.tsx`  
- `src/fields/MsFormTabs/components/BoxTabs/BoxTabpanel.tsx`  
- `packages/ms-icons` `IconContext.prefixCls`

### 7.4 Build / packaging checklist

- Keep `sideEffects: ["*.less","*.css"]` until Less is gone; then retarget to any remaining CSS.  
- Father continues to copy Less until replaced with cssinjs or static CSS.  
- Remove doc `babel-plugin-import` / antd less style:true if present in consumer templates (schema-render docs historically mention antd plugin).  
- Decide whether `MsConfigProvider` gains `theme` + wraps antd `ConfigProvider` (recommended single chokepoint).

### 7.5 Representative snippets (current state)

**Local prefix hardcode + pierce (Tabs):**

```1:11:src/components/MsTabs/index.less
@ant-prefix: ant;

//非卡片布局
.ms-tabs:not(.@{ant-prefix}-tabs-card) {
  // 水平布局
  &.@{ant-prefix}-tabs-top {
    .@{ant-prefix}-tabs-tab {
      padding: 9px 0;
      color: #78858f;
```

**Hardcoded `.ant-*` (Drawer):**

```26:32:src/components/MsDrawer/components/DualColumn/index.less
.ms-drawer-no-padding .ant-drawer-content .ant-drawer-body {
  padding: 0;
  .ant-spin-nested-loading,
  .ant-spin-container {
    height: 100%;
  }
}
```

**Doc site antd Less entry (not modifyVars):**

```1:1:.dumi/global.less
@import '~antd/dist/antd.less';
```

**MsConfigProvider: no theme:**

```55:59:src/components/MsConfigProvider/provider.tsx
  return (
    <MsConfigContext.Provider value={{ ...restProps, store, storeNameSpace, sentryInfo }}>
      <LocaleContext.Provider value={locale || defaultLocaleData}>
        <NiceModalProvider>{children}</NiceModalProvider>
      </LocaleContext.Provider>
```

---

## 8. Summary judgment

antd-ms customizes antd styles through **three disconnected channels**:

1. **Compile-time** `modifyVars` (colors only) — opt-in by apps; unused by the library/doc site’s actual primary (`#106FFB`).  
2. **Parallel design tokens** (JS + Less) — documented for apps; barely used inside the library.  
3. **Mass classname piercing** — the real visual system: 58 files / ~389 `@{ant-prefix}` selectors, hardcoded hex, `!important`, plus a few raw `.ant-*` / `.anticon` hits.

There is **no** central antd `ConfigProvider` theme/`prefixCls` ownership today. For a CSS-in-JS migration, the pierce layer (especially Table / Devops Menu / Tabs / Upload / Dropdown / Modal) is the dominant cost; `modifyVars` alone is a small, mechanical token map.
