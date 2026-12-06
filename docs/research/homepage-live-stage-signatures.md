# Homepage Live Stage: MsForm / MsTable / MsDescriptions signatures

Primary-source research for what makes these components visually and behaviorally distinct from plain antd `Form` / `Table` / `Descriptions`, and what a compact homepage Live Stage should showcase.

**Sources:** component demos under `src/components/{MsForm,MsTable,MsDescriptions}/__demo__/`, component docs (`index.md`), `MsTitle` / `MsStatus` / `MsField` / `enhanceField` / `valueEnum` implementations, and current homepage stage at `.dumi/theme/components/ValueTypePlayground/index.tsx`.

---

## Executive finding

The current Live Stage proves **valueType → SchemaRender** well, but **actively erases** mid-platform chrome that visitors would otherwise notice in 1–2 seconds:

| Surface | Current homepage | What demos actually look like |
| --- | --- | --- |
| MsForm | `noCard` + `submitter={{ render: null }}` | Card + title + 重置/提交 |
| MsTable | `noCard` + `search={false}` + `pagination={false}` + all toolbar icons off | Card + title + query filter + 创建 + reload/size/setting + pagination |
| MsDescriptions | `noCard` + `column={1}` | Card + title (often `titleColumn`) + 3-col read layout + copy/edit icons |

**Recommendation:** keep the valueType picker, but stop stripping chrome; feed richer shared columns (status badges, digit suffix, copyable/editable) so Form / Table / Descriptions look like antd-ms, not stripped antd.

---

## Shared visual language (not plain antd)

### `titleType` via `MsTitle`

Implemented in `src/components/MsTitle/index.less` / `index.tsx`. Four styles:

| Type | Look | Typical when |
| --- | --- | --- |
| `common` | Bold typography only | Default **with Card** (`noCard` falsy) |
| `gradient` | 3px blue left border + `#e5f0ff → white` horizontal wash | Default **as sub-container** (`noCard`) |
| `flag` | 3px `#106ffb` vertical bar before title text | Explicit brand accent; demos often pick this |
| `block` | Full-width `#f7f8fa` bar + left blue tick (DevOps-ish) | Page/group sections |

Default rule (Form / Table / Descriptions titles):

```ts
titleType={props.titleType ?? (props.noCard ? 'gradient' : 'common')}
```

**Homepage takeaway:** either keep Card + `common` title, or `noCard` + `titleType="flag"` / `"gradient"`. Never bare content with no title and no Card — that reads as plain antd.

### Card chrome

All three wrap children in antd `Card` with `bodyStyle={{ padding: 20 }}` unless `noCard`. On docs pages with gray backgrounds (`#f0f3f4`), the white Card is the mid-platform “panel” signature.

### Schema / columns / valueType

`MsField` is a thin `SchemaRender` over `valueType`. Columns are the shared contract across Form / Table / Descriptions — this is the library’s core story and the homepage already highlights it correctly.

### `valueEnum` + `MsStatus` (critical visual)

`valueEnumToOptions` (`src/utils/valueEnum/enum.ts`) maps:

```ts
{ text: '运行中', status: 'success' }  // → option { label, text, value, status }
```

Read-mode / table cell label resolution (`src/components/MsField/tools/valueInOptions.tsx`):

- If option has `status` or `icon` → render `<MsStatus color={status}>{label}</MsStatus>`
- Else plain text label

`MsStatus` default type is a **colored status dot** (success green / processing blue pulse / error red), not antd Badge/Tag unless `type="tag"|"lightTag"`.

Canonical demo enum (`MsTable/__demo__/utils/constants.ts`, `MsStatus/__demo__/ms-table.tsx`):

```ts
const STATUS_ENUM = {
  running: { text: '运行中', status: 'success' },
  starting: { text: '启动中', status: 'processing' },
  fail: { text: '启动失败', status: 'error' },
};
```

Current homepage `STATUS_ENUM` is **flat strings** (`doing: '进行中'`) — **no dots**. That is a missed signature.

### Digit + `suffixRender`

`enhanceField` wraps edit/read content with `fieldProps.suffixRender` (gap 8px). Demo motif everywhere: storage `100` + `GB`, count + `个`.

In edit mode: custom Digit steppers (`MsDigit`) + suffix. In read mode: typography `100GB` (suffix adjacent). Plain antd InputNumber has no this pattern.

### Read-mode actions (`copyable` / `editable`)

`enhanceField` in `mode === 'read'`: if `copyable` / `editable` / `actions`, shows link buttons (`CopyOutlined` ↔ check, edit pencil/text) beside the value. Descriptions demos lean on this heavily; Form supports the same column props in read mode.

---

## 1. MsForm signatures

### Defaults on homepage path

`MsForm` with default `formType="Form"` → **`MsNormalForm`** (not `MsAdvanceForm`).

`MsAdvanceForm` is the **search/filter** form used inside table filters (collapse, `allowClear`, responsive columns). Homepage should **not** use AdvanceForm as the Form surface — NormalForm is the product face.

`MsNormalForm` defaults:

- Card on
- `titleType`: `common` (with Card) / `gradient` (noCard)
- `titleSize`: `large` with Card / `middle` noCard
- `column`: **1** (via MsBaseForm)
- Submitter: **重置** + **提交** (`MsFormResetButton` + primary Button)
- `mode`: `'edit'`
- Placeholders auto-filled from locale (`请输入…` / `请选择…`)

### Visual / behavioral checklist vs plain Form

1. **Card panel** around title + fields + footer
2. **Title** (common / gradient / flag / block)
3. **Submitter row** (reset + submit; optional `type: 'fixed'` sticky footer Card)
4. **valueType fields** via SchemaRender — digit with ± controls + `suffixRender: 'GB'`
5. **valueEnum selects** (object / Map / array); async `request` + `refreshButton` / `defaultSelectFirst`
6. **Multi-column** `column={2}` grid (`__demo__/grid.tsx`)
7. **Groups** with nested `titleType` (`__demo__/sub-form-group.tsx`)
8. **Read mode** (`mode="read"`) with copyable/editable icons on fields

### What homepage Form should KEEP visible

- Card **or** titled noCard with `titleType="flag"|"gradient"`
- At least one real submitter (do not `render: null`); compact is fine: `submitter={{ submitText: '提交', resetText: '重置' }}`
- Prefer sample columns that include **digit+suffix** and **select+valueEnum** (status shape if also used by Table)

### What to avoid on Form stage

- Hiding submitter entirely
- Empty noCard untitled form (looks like Form.Item stack)
- `MsAdvanceForm` / search form as the “Form” pane (that’s Table’s job)

---

## 2. MsTable signatures

### Defaults (code)

From `MsTableTools` + docs:

```ts
toolbar = {
  reload: true,   // only renders when `request` is set
  size: true,     // density: compact / middle / large
  setting: true,  // column setting modal
  fullScreen: false, // code default; index.md toolbar summary incorrectly says true
  exporting: false,
}
```

Other defaults:

- Card on
- `search` default `{ filterType: 'query' }` — columns with `search: true` become the filter form
- `titleType`: common with Card / gradient noCard
- `syncToUrl: true` (disable on homepage embed: `syncToUrl={false}`)
- Pagination on (unless `pagination={false}`); demos commonly return `pageSize: 20`
- Column resize on by default (`columnsResizable: true`)

### Query filter signature (`filterType: 'query'`)

From `__demo__/query.tsx` description + layout:

- Text columns with `search: true` merge into a compact query selector
- Select search columns auto-submit on change
- Toolbar row: **`creatorRender`** (e.g. primary「创建实例」) + tool icons (reload / density / setting)

This filter+toolbar row is the strongest “not plain Table” signal.

### Status badges in cells

Same `STATUS_ENUM` `{ text, status }` → `MsStatus` dots in cells. Without `status` keys, cells show plain enum text — loses the mid-platform look.

### What homepage Table should KEEP visible

Minimum chrome set:

```tsx
<MsTable
  title="实例列表"
  // keep Card OR noCard + titleType="flag"
  syncToUrl={false}
  creatorRender={<Button type="primary">创建实例</Button>}
  toolbar={{ reload: true, size: true, setting: true, fullScreen: false }}
  search={{ filterType: 'query' }} // default; ensure ≥1 search:true column
  pagination={{ pageSize: 5, showSizeChanger: false }}
  // request OR dataSource; reload icon needs request
/>
```

Keep **reload + size + setting**. Do not zero them out like the current stage.

### Compact column sample for Table

```ts
const STATUS_ENUM = {
  running: { text: '运行中', status: 'success' },
  starting: { text: '启动中', status: 'processing' },
  fail: { text: '启动失败', status: 'error' },
};

const columns = [
  { title: '实例名称', dataIndex: 'name', search: true, width: 'auto' },
  {
    title: '网络',
    dataIndex: 'networkType',
    valueType: 'select',
    valueEnum: { 1: '专有网络', 2: '私有网络' },
    search: true,
  },
  {
    title: '状态',
    dataIndex: 'status',
    valueType: 'select',
    valueEnum: STATUS_ENUM,
  },
  {
    title: '容量',
    dataIndex: 'storage',
    valueType: 'digit',
    fieldProps: { suffixRender: 'GB' },
  },
];
```

Sample rows: 2–3 instances with mixed `running` / `starting` / `fail` so green/blue/red dots are obvious.

---

## 3. MsDescriptions signatures

### What it actually is

`MsDescriptions` is **not** a wrapper of antd Descriptions. It is `MsBaseForm` forced to:

- `mode="read"`
- default `column={3}`
- `colon={false}`, `labelCol={{ flex: '90px' }}`
- Card chrome
- optional `request` + auto refresh action in title `extra`
- field-level `copyable` / `editable` (modal/drawer editors)

So vs plain Descriptions: form-label layout, mid-platform title styles, copy/edit affordances, Schema valueTypes, enum→MsStatus, digit suffixes.

### Title patterns

1. Static `title="ECS实例详情"` + Card → `common` title
2. `titleColumn={{ dataIndex: 'name', copyable: true, editable: true }}` → title is the instance name with copy + pencil (`__demo__/title.tsx`)
3. Inside `MsPage` / `noCard`: `titleType="gradient"|"flag"|"block"` (`__demo__/page.tsx`)

### Field patterns from `__demo__/basic.tsx`

```ts
columns = [
  { title: '实例名称', dataIndex: 'name', copyable: true },
  { title: '网络类型', dataIndex: 'network', valueType: 'select', request, copyable: true },
  { title: '存储空间', dataIndex: 'storage', valueType: 'digit', fieldProps: { suffixRender: 'GB' } },
  // ...
];
```

Editable pencil: `__demo__/editconfig.tsx` — `editable: true` or `{ type: 'modal' | 'drawer' }`.

### What homepage Descriptions should KEEP visible

- Card **or** `titleType="flag"` with visible title / `titleColumn`
- `column={2}` or `3` (not 1 — 1-col loses the Descriptions “detail panel” look)
- At least one `copyable: true` and one `editable: true` so icons appear
- Digit + `suffixRender`
- Prefer status enum field so MsStatus dots appear in read mode too

---

## Concrete Live Stage recommendation

### Goal

Visitor notices in &lt;2s:

1. **Blue-accent titles / Card panels** (not naked fields)
2. **Status dots** from valueEnum
3. **Table toolbar + query filter + 创建**
4. **Digit units (GB)** and **copy/edit** on Descriptions
5. Still: changing `valueType` reshapes all three surfaces

### Layout (compact)

Keep the existing dual-pane playground shell (code left / runtime right). Inside runtime, keep the three stacked surfaces, but **stop stripping chrome**.

Suggested surface props:

```tsx
// Shared
const STATUS_ENUM = {
  running: { text: '运行中', status: 'success' },
  starting: { text: '启动中', status: 'processing' },
  fail: { text: '启动失败', status: 'error' },
};

const NETWORK_ENUM = { 1: '专有网络', 2: '私有网络' };

// Base shared columns (always present) + dynamic valueType column from picker
const baseColumns = [
  { title: '实例名称', dataIndex: 'name', valueType: 'text', search: true, copyable: true },
  {
    title: '状态',
    dataIndex: 'status',
    valueType: 'select',
    valueEnum: STATUS_ENUM,
    // keep visible even when picker focuses another type — or swap only the "hot" column
  },
];

// --- Form ---
<MsForm
  title="新建实例"
  // KEEP Card (omit noCard) OR: noCard titleType="flag"
  valuesNormal
  column={1}
  columns={formColumns} // include digit+suffix when valueType=digit; select+STATUS_ENUM for select
  submitter={{
    // KEEP visible — do not render:null
    submitText: '提交',
    resetText: '重置',
  }}
  onFinish={async () => {}}
/>

// --- Table ---
<MsTable
  title="实例列表"
  syncToUrl={false}
  valuesNormal // if applicable via columns
  creatorRender={<Button type="primary" size="small">创建实例</Button>}
  toolbar={{ reload: true, size: true, setting: true, fullScreen: false }}
  search={{ filterType: 'query' }}
  pagination={{ pageSize: 5, showSizeChanger: false, showQuickJumper: false }}
  rowKey="id"
  request={async () => ({
    data: {
      list: [
        { id: '1', name: 'ECS-星云-01', status: 'running', networkType: 1, storage: 100 },
        { id: '2', name: 'ECS-星云-02', status: 'starting', networkType: 2, storage: 200 },
        { id: '3', name: 'ECS-星云-03', status: 'fail', networkType: 1, storage: 50 },
      ],
      pageNo: 1,
      pageSize: 5,
      total: 3,
    },
  })}
  columns={tableColumns} // name search:true; status STATUS_ENUM; optional digit suffix
/>

// --- Descriptions ---
<MsDescriptions
  titleType="flag" // or keep Card + title
  noCard // only if using flag/gradient title inside stage chrome
  column={2}
  valuesNormal
  titleColumn={{
    dataIndex: 'name',
    copyable: true,
    editable: { type: 'modal' },
  }}
  initialValues={{
    name: 'ECS-星云-01',
    status: 'running',
    networkType: 1,
    storage: 100,
    ip: '192.168.1.10',
  }}
  columns={[
    { title: '状态', dataIndex: 'status', valueType: 'select', valueEnum: STATUS_ENUM },
    { title: '网络', dataIndex: 'networkType', valueType: 'select', valueEnum: NETWORK_ENUM, copyable: true },
    {
      title: '容量',
      dataIndex: 'storage',
      valueType: 'digit',
      fieldProps: { suffixRender: 'GB' },
      editable: true,
    },
    { title: 'IP', dataIndex: 'ip', copyable: true },
  ]}
/>
```

### Chrome KEEP / DROP matrix

| Chrome | KEEP? | Why |
| --- | --- | --- |
| Form Card or titled flag | KEEP | Mid-platform panel |
| Form submitter | KEEP | Distinguishes NormalForm |
| Form `digit` steppers + `suffixRender` | KEEP when digit selected | MsDigit signature |
| Table query filter (`search:true`) | KEEP (≥1 field) | Columns→filter story |
| Table creator button | KEEP | Layout signature from demos |
| Table reload / size / setting | KEEP | Toolbar signature |
| Table pagination | KEEP compact (`pageSize: 5`) | Not a naked table |
| Table `syncToUrl` | DROP (`false`) | Avoid polluting docs URL |
| Table fullScreen / export | DROP | Clutter in hero |
| Descriptions 2–3 columns | KEEP | Detail panel look |
| Descriptions copy / edit icons | KEEP | vs plain Descriptions |
| Descriptions refresh (`request`) | OPTIONAL | Nice but async noise on hero |
| Groups / steps / modal forms | DROP | Too heavy for hero |
| `MsAdvanceForm` as Form pane | DROP | Belongs inside Table filter |

### valueType picker interaction

Two viable strategies:

**A. Dual-layer columns (recommended)**  
Always show a fixed “character row” (name + status with MsStatus). Picker only swaps a third “hot” column (text / digit+suffix / date / …). Status dots and table filter stay visible even when browsing `textArea`.

**B. Single hot column (current)**  
When picker is on `select`/`radio`/`checkbox`, force `valueEnum` to the `{ text, status }` shape (not flat strings). When on `digit`, always set `fieldProps.suffixRender: 'GB'`. Accept that status dots disappear on other types — compensate by keeping Table toolbar/filter chrome always on.

### TitleType choice for embedded stage

Because the stage already has pane chrome (traffic lights / surface headers), prefer:

- **Form / Table:** keep Card **off** (`noCard`) + `title="…"` + `titleType="flag"` (strongest blue accent, less nested Card-in-Card)
- **Descriptions:** same `titleType="flag"` + `titleColumn` for copy/edit next to name

Alternative: keep Cards if stage background is gray — matches component demos’ `#f0f3f4` look.

### Sample data shape (copy-paste)

```ts
type Row = {
  id: string;
  name: string;
  status: 'running' | 'starting' | 'fail';
  networkType: 1 | 2;
  storage: number;
  ip: string;
};

const rows: Row[] = [
  { id: '1', name: 'ECS-星云-01', status: 'running', networkType: 1, storage: 100, ip: '192.168.1.10' },
  { id: '2', name: 'ECS-星云-02', status: 'starting', networkType: 2, storage: 200, ip: '192.168.1.11' },
  { id: '3', name: 'ECS-星云-03', status: 'fail', networkType: 1, storage: 50, ip: '192.168.1.12' },
];
```

### MsNormalForm vs MsAdvanceForm on homepage

| | MsNormalForm (`formType="Form"`) | MsAdvanceForm |
| --- | --- | --- |
| Role | Page create/edit form | Table search form |
| Chrome | Card + title + 重置/提交 | Inline filter, collapse |
| Homepage Form pane | **Use this** | Do not |
| Homepage Table pane | N/A | Used internally when `search` enabled |

---

## Gap vs current `ValueTypePlayground`

File: `.dumi/theme/components/ValueTypePlayground/index.tsx`

| Issue | Fix |
| --- | --- |
| Flat `STATUS_ENUM` strings | Use `{ text, status }` |
| Digit without `suffixRender` | Add `fieldProps: { suffixRender: 'GB', min: 0 }` |
| Form `submitter.render: null` | Restore reset/submit |
| Table all toolbar false | Enable reload/size/setting; use `request` so reload shows |
| Table `search={false}` | Enable query + `search: true` on name |
| Table `pagination={false}` | Compact pagination |
| Descriptions no copy/edit | Add `copyable` / `editable` / `titleColumn` |
| Descriptions `column={1}` | Use `2` |
| All `noCard` untitled | Add titles + `titleType="flag"` (or restore Cards) |

---

## Priority “wow” list for implementers

If space forces cuts, keep in this order:

1. Table status dots (`valueEnum.status` → MsStatus)
2. Table toolbar icons (reload / size / setting) + creator
3. Descriptions copy + edit icons + digit `GB`
4. Form submitter + digit suffix
5. `titleType="flag"` accent titles
6. Query filter from `search: true`
7. valueType live switching (already done)

---

## File map (primary sources)

- Form: `src/components/MsForm/forms/MsNormalForm/index.tsx`, `MsFormCardContainer`, `MsFormSubmitterContainer`, `__demo__/basic.tsx`, `__demo__/grid.tsx`, `__demo__/sub-form-group.tsx`
- AdvanceForm: `src/components/MsForm/forms/MsAdvanceForm/index.tsx` (table filter only)
- Table: `src/components/MsTable/index.md`, `MsTableTools`, `__demo__/query.tsx`, `__demo__/search.tsx`, `__demo__/layout.tsx`, `__demo__/utils/constants.ts`
- Descriptions: `src/components/MsDescriptions/descriptions.tsx`, `__demo__/basic.tsx`, `__demo__/title.tsx`, `__demo__/editconfig.tsx`, `__demo__/page.tsx`
- Status path: `src/utils/valueEnum/enum.ts`, `src/components/MsField/tools/valueInOptions.tsx`, `src/components/MsStatus/status.tsx`
- Field chrome: `src/fields/enhanceField/index.tsx`, `CopyField.tsx`, `EditField.tsx`
- Title styles: `src/components/MsTitle/index.less`
- Current stage: `.dumi/theme/components/ValueTypePlayground/index.tsx`, `.dumi/theme/layouts/CustomHomePage/index.tsx`
