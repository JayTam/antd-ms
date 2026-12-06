# Ant Design v4 → latest migration brief

**Date:** 2026-12-06  
**Context:** `@jaytam/antd-ms` wraps `antd@4.24.16`, React 18, moment + dayjs, less, `@ant-design/icons@^4`, dumi, father.  
**Sources:** Official ant.design docs / npm (cited inline). Secondary community notes are marked as such.

---

## 1. Latest stable major (as of Dec 2026)

| Line | Status | Evidence |
| --- | --- | --- |
| **antd 6.x** | **Current stable / npm `latest`** | `6.0.0` released **2025-11-22**; npm latest **`6.7.2`** (**2026-11-23**) |
| antd 5.x | Still documented on `5x.ant.design`; latest known **5.29.3** on that site | Maintenance / migration baseline before v6 |
| antd 4.x | Legacy (`4x.ant.design`) | This repo pins `4.24.16` |

**Verdict for this codebase:** Latest knowable stable major is **v6** (`antd@6.7.2`). Do **not** jump 4 → 6 in one shot; official v6 guide requires latest v5 first.

- Changelog: https://ant.design/changelog/
- npm: https://www.npmjs.com/package/antd
- v5 docs mirror: https://5x.ant.design/

---

## 2. Official migration highlights

### 2.1 v4 → v5

**Guide:** https://5x.ant.design/docs/react/migration-v5/  
**Codemod:** https://github.com/ant-design/codemod-v5 (`npx -p @ant-design/codemod-v5 antd5-codemod src`)  
**Less → Token map:** https://5x.ant.design/docs/react/migrate-less-variables/  
**Theme API:** https://5x.ant.design/docs/react/customize-theme/

**Prep**

1. Stay on latest 4.x; clear console deprecation warnings first.

**Tech stack (biggest cost for this repo)**

| Change | Detail |
| --- | --- |
| **CSS-in-JS** | Less removed; styles via `@ant-design/cssinjs`. No `antd/dist/antd.css`; use `antd/dist/reset.css` or wrap with `App` for native element reset. |
| **Design Token** | Theme via `ConfigProvider` `theme={{ token, components, algorithm }}` — not less `modifyVars`. |
| **Less removal** | All less files / exported less variables gone. Migrating custom less that `@import` antd themes is mandatory. |
| **moment → dayjs** | Built-in date lib is dayjs. Locales: `dayjs/locale/...`. Escape hatch: `@ant-design/moment-webpack-plugin` (app webpack only; awkward for a published lib). |
| **`babel-plugin-import`** | Unsupported / unnecessary (CSS-in-JS is tree-shaken). Remove from dumi/father/babel configs. |
| **IE** | Dropped. |

**API renames (codemod covers many)**

- Popup visibility: `visible` → `open` (Modal, Drawer, Dropdown, Tooltip, …).
- Table: `filterDropdownVisible` → `filterDropdownOpen`.
- Tag: `visible` **removed** (conditional render).
- Slider: tooltip props → `tooltip={{ open }}`.
- Popup class: `dropdownClassName` → `popupClassName` (Select, Cascader, DatePicker, …).
- Drawer: `style`/`className` move to panel; use `rootStyle`/`rootClassName` for wrapper.
- Notification: static `close` → `destroy`; static config singleton constraints; prefer hooks.
- `message.warn` removed → `message.warning`.
- `getPopupContainer` must return a **unique** DOM node (React 18 concurrent).

**Removed / relocated components**

| Was in antd 4 | v5 home |
| --- | --- |
| `Comment` | `@ant-design/compatible` |
| `PageHeader` | `@ant-design/pro-components` |
| `LocaleProvider` dir | Already ConfigProvider-only; folders removed |
| `BackTop` | Deprecated → `FloatButton.BackTop` |

**Visual / design**

- Primary `#1890ff` → `#1677ff`; radius layers 2/4/6/8; shadow layers reduced.
- Optional visual freeze: `@ant-design/compatible` `defaultTheme` / `darkTheme` on `ConfigProvider`.

**Form / Table (v4→v5)**

- No wholesale Form rewrite; still rc-field-form based. Focus on API renames consumers pass through wrappers.
- Table filter dropdown visibility rename; Upload list DOM structure change may break custom less targeting list nodes.

### 2.2 v5 → v6

**Guide:** https://ant.design/docs/react/migration-v6/  
**CLI assist:** Ant Design CLI (see guide) for deprecated API scanning.

**Prep**

1. Upgrade to **latest v5**, fix deprecation warnings.
2. React **≥ 18** (v6 drops React 17).
3. Modern browsers; **CSS variables on by default**.

**Breaking / important**

| Topic | Detail |
| --- | --- |
| React 19 | Native; **remove** `@ant-design/v5-patch-for-react-19`. |
| Icons | `@ant-design/icons@6` **required** with antd 6; icons@6 **incompatible** with antd 5 — bump together. |
| DOM | Many internal DOM structure changes → custom CSS that targets internals will break (high risk for wrapper libs). |
| APIs | Large set of **deprecations** (still work in v6, removed in v7): `popupClassName` → `classNames.popup.*`, `destroyOnClose` → `destroyOnHidden`, `bodyStyle` → `styles.body`, Overlay `onOpenChange` consolidations, `items` instead of children for Breadcrumb/Tabs/Anchor, etc. |
| Form.List | `onFinish` **no longer** includes unregistered Form.List child data (v5 quirk removed). |
| `size` enum | Unify toward `'large' \| 'medium' \| 'small'` (`middle`/`default` deprecated). Table: `middle` → `medium`. |
| Overlay mask | ConfigProvider can set Modal/Drawer mask blur; verify product look. |
| Tag | Trailing default margin removed. |

v6 is framed as a **technical** upgrade (most APIs still work with warnings). For a library, treat deprecations as **hard** work items before consumers hit v7.

---

## 3. Compatibility / ecosystem packages

| Package | Role | When |
| --- | --- | --- |
| [`@ant-design/compatible`](https://www.npmjs.com/package/@ant-design/compatible) tag `v5-compatible-v4` | Comment; `convertLegacyToken`; v4 `defaultTheme`/`darkTheme` | Soften v4→v5 |
| [`@ant-design/pro-components`](https://procomponents.ant.design/) | PageHeader and more | If PageHeader used |
| [`@ant-design/cssinjs`](https://github.com/ant-design/cssinjs) | `StyleProvider`, `:where` / logical props / `@layer` / Shadow DOM | Style priority & legacy browsers; **keep version aligned with antd** (or import re-exports from `antd` when available) |
| [`@ant-design/v5-patch-for-react-19`](https://5x.ant.design/docs/react/v5-for-19/) | Fixes static Modal/message/notification + wave under React 19 on **antd v5** | Only while staying on v5 + React 19; **delete on v6** |
| [`@ant-design/codemod-v5`](https://github.com/ant-design/codemod-v5) | Automate visible→open, class renames, etc. | v4→v5 |
| [`@ant-design/moment-webpack-plugin`](https://5x.ant.design/docs/react/migration-v5/) | Keep moment in app builds | Prefer dayjs for a library |
| Style compat docs | https://5x.ant.design/docs/react/compatible-style/ | `:where`, logical props, `@layer` |

**Install examples (official)**

```bash
# v5
npm install --save antd@5
npm install --save @ant-design/compatible@v5-compatible-v4
# optional
npm install --save @ant-design/pro-components

# React 19 + antd 5 only
npm install @ant-design/v5-patch-for-react-19 --save
# entry: import '@ant-design/v5-patch-for-react-19';

# v6
npm install --save antd@6 @ant-design/icons@6
```

---

## 4. Phased vs big-bang (component library, not an app)

**Recommendation: phased, with a library major bump at each antd major.** Big-bang 4→6 is high risk (style system + APIs + icons + Form semantics).

### Suggested phases for antd-ms

| Phase | Goal | Notes |
| --- | --- | --- |
| **0** | Inventory | Grep `visible`/`dropdownClassName`/`antd/es/style`/`moment`/`Comment`/`PageHeader`/`babel-plugin-import`/less `@import` of antd. |
| **1** | Latest 4.x hygiene | Clear 4.x warnings; already on 4.24.16. |
| **2** | Internal migrate to **latest 5.x** | Codemod; less → tokens; dayjs only; drop babel-plugin-import; icons ^5; dumi/father build green. |
| **3** | **Peer dependency cut** | Move `antd` (and ideally `@ant-design/icons`) from `dependencies` → `peerDependencies` + `devDependencies`; exclude from father bundle. Ship as **antd-ms major** (e.g. 3.x) requiring antd 5. |
| **4** | Consumer migration window | Document peer range, breaking prop renames on *your* public APIs if you re-exported `visible`. |
| **5** | Optional **v6** | After consumers stable on 5: latest 5 → 6 + icons 6; another major (4.x). Fix DOM/CSS and Form.List semantics; clear v6 deprecations early. |

**Why not alias coexistence long-term?** Official docs discourage multi-version antd in one app (ConfigProvider / style clash). Alias (`antd-v5@npm:antd@5`) is an app escape hatch, not a good default for a published wrapper.

**Why not dual-support antd 4 + 5 in one package?** Different style engines (less vs cssinjs) and React context — practically two codepaths. Prefer a clean major.

---

## 5. Peer dependency best practices (libs upgrading antd)

**Current antd-ms:** `antd` is a **direct dependency** (`4.24.16`); only `react` / `react-dom` / `react-router-dom` are peers. That forces a private antd copy → duplicate instances, broken `ConfigProvider` theme, and cssinjs cache splits.

**Practice (aligned with antd team / pro-components discussion [#43331](https://github.com/ant-design/ant-design/discussions/43331)):**

1. **`antd` as `peerDependencies`**, mirrored in `devDependencies` for local build/docs/tests.
2. **Do not bundle antd** in father/webpack externals (same for `react`, `react-dom`, `@ant-design/icons` if peer’d).
3. Prefer **open ranges** that match what you actually test, e.g.:
   - After v5 migration: `"antd": "^5.0.0"` or `"antd": ">=5.0.0 <6"` until v6 is intentional.
   - After v6: `"antd": "^6.0.0"` (icons `"^6.0.0"`).
   - Avoid over-wide `>=5` across 5+6 until both are verified (v6 DOM + Form.List differ).
4. Peer **`@ant-design/icons`** in lockstep with antd major.
5. Prefer importing `StyleProvider` / `extractStyle` from **`antd` re-exports** when available so cssinjs version cannot drift ([antd PR #53667](https://github.com/ant-design/ant-design/pull/53667)).
6. Document: consumers provide **one** antd; run `pnpm why antd` / Ant Design CLI `antd doctor` (duplicate-install / cssinjs-duplicate checks).

---

## 6. Common pitfalls for secondary (wrapper) component libraries

1. **Bundling antd** → two React contexts / two cssinjs caches; themes and `prefixCls` fail mysteriously.
2. **Less that targets `.ant-*` internals** → breaks on v5 cssinjs hashing and again on v6 DOM refactors. Prefer Design Tokens / semantic `classNames`/`styles` APIs.
3. **Re-exporting deprecated props** (`visible`, `dropdownClassName`) without mapping → your public API freezes consumers on old names; map at the boundary or major-break.
4. **moment in public DatePicker value types** while antd 5+ uses dayjs → type and runtime mismatch; standardize on dayjs (repo already has both).
5. **Duplicate `@ant-design/cssinjs`** (lib pins one, app pins another) → SSR flicker, StyleProvider no-ops, theme not applied (classic Next/pro-components footgun).
6. **Icons major mismatch** (antd 6 + icons 4/5) → build/runtime failures; upgrade in one commit.
7. **Static `message`/`Modal` in React 19 + antd 5** without patch → silent no-ops; prefer hooks/`App` component; on v6 drop patch.
8. **dumi / father / babel-plugin-import** leftover → broken or empty styles under v5+.
9. **Visual snapshot / chrome tests** needed: v5 design tokens change look even when APIs compile.
10. **Form.List `onFinish` data shape** changes at v6 — wrapper form helpers that assumed “all list values always present” will regress.
11. **Reset CSS / `@layer` / Tailwind** interactions if docs site or consumers mix stacks — see compatible-style guide.
12. **Semver:** antd major upgrade of a wrapper lib is a **major** of the wrapper; peer range communicates that.

---

## 7. Repo-specific implications (antd-ms)

| Current | Migration impact |
| --- | --- |
| `antd: 4.24.16` in `dependencies` | Move to peer after v5; bump library major |
| `moment` + `dayjs` both present | Drop moment from public paths; dayjs-only |
| `*.less` sideEffects | Replace antd less imports with tokens / local less without antd theme imports |
| `@ant-design/icons ^4` in devDependencies | ^5 with antd 5; ^6 with antd 6 |
| dumi 2 + father 4 | Remove babel-plugin-import; ensure cssinjs works in doc SSR if any |
| React 18 peers `>=16.9` | Fine for antd 5; for antd 6 raise peer to `>=18` |

**Pragmatic target sequence:** **4.24 → latest 5.x (library major) → later 6.x (another major).** Landing directly on 6 is possible only after completing the entire v5 checklist first in the same effort — still two logical migrations.

---

## 8. Link index

| Resource | URL |
| --- | --- |
| Changelog (v6 line) | https://ant.design/changelog/ |
| v4 → v5 migration | https://5x.ant.design/docs/react/migration-v5/ |
| v5 → v6 migration | https://ant.design/docs/react/migration-v6/ |
| Less → Component Token | https://5x.ant.design/docs/react/migrate-less-variables/ |
| Customize Theme / Design Token | https://5x.ant.design/docs/react/customize-theme/ |
| CSS Compatible (`StyleProvider`) | https://5x.ant.design/docs/react/compatible-style/ |
| React 19 + antd 5 patch | https://5x.ant.design/docs/react/v5-for-19/ |
| Codemod v5 | https://github.com/ant-design/codemod-v5 |
| `@ant-design/compatible` | https://www.npmjs.com/package/@ant-design/compatible |
| npm antd | https://www.npmjs.com/package/antd |

---

*Primary-source claims above are drawn from ant.design migration/changelog pages and npm package metadata retrieved 2026-12-06. Community GitHub discussions are used only for peer-dependency / duplicate-install pitfalls.*
