import { Link } from 'dumi';
import React, { useCallback, useState } from 'react';

import SpecimenArtwork, { COMPONENT_CATALOG } from '../../components/SpecimenArtwork';
import './index.less';

type HeroScene = 'table' | 'form' | 'desc';
type HeroField = 'status' | 'cidr' | 'storage';
type PrimitiveKey = 'ip' | 'rulesConfig' | 'diff' | 'formTable' | 'paginationSelect';
type BlueprintKey = 'layout' | 'page' | 'table' | 'actions';

const HERO_SWATCHES = [
  { name: '钴蓝', hex: '#0066FF' },
  { name: '青碧', hex: '#0D9488' },
  { name: '天青', hex: '#0284C7' },
  { name: '琥珀', hex: '#D97706' },
];

const IP_PRESETS = [
  {
    cidr: '10.24.128.0/24',
    label: '生产私网 /24',
    hosts: '254 个可用地址',
    range: '10.24.128.1 ~ 10.24.128.254',
  },
  {
    cidr: '172.16.0.0/16',
    label: '容器网段 /16',
    hosts: '65,534 个可用地址',
    range: '172.16.0.1 ~ 172.16.255.254',
  },
  {
    cidr: '192.168.10.8/32',
    label: '单机网关 /32',
    hosts: '1 个固定主机地址',
    range: '192.168.10.8 (精确匹配)',
  },
];

const HOST_PAGES: Record<number, { id: string; spec: string; zone: string; load: string }[]> = {
  1: [
    { id: 'node-sh-01', spec: '32 vCPU · 64 GiB', zone: '华东一区 B', load: '24%' },
    { id: 'node-sh-02', spec: '64 vCPU · 128 GiB', zone: '华东一区 C', load: '41%' },
    { id: 'node-sh-03', spec: '32 vCPU · 64 GiB', zone: '华东一区 B', load: '18%' },
  ],
  2: [
    { id: 'node-bj-07', spec: '64 vCPU · 256 GiB', zone: '华北二区 A', load: '35%' },
    { id: 'node-bj-08', spec: '32 vCPU · 64 GiB', zone: '华北二区 C', load: '12%' },
    { id: 'node-gz-04', spec: '16 vCPU · 32 GiB', zone: '华南一区 A', load: '29%' },
  ],
};

const PRIMITIVE_META: Record<
  PrimitiveKey,
  { id: string; cn: string; scene: string; tags: string[]; schemaCode: (mode: string) => string }
> = {
  ip: {
    id: 'MsIp',
    cn: 'IPv4 / CIDR 网段原语',
    scene: 'VPC 子网与白名单规划',
    tags: ['四段自动跳格', 'CIDR 掩码范围校验', '只读态一键复制'],
    schemaCode: (mode) => `<MsField
  valueType="ip"
  mode="${mode}"
  fieldProps={{
    cidr: true,
    allowCopy: true,
  }}
/>`,
  },
  rulesConfig: {
    id: 'MsRulesConfig',
    cn: '可视化逻辑规则树',
    scene: '告警引擎与流量路由编排',
    tags: ['AND / OR 嵌套组合', '字段操作符联动', '结构化 AST 输出'],
    schemaCode: (mode) => `<MsField
  valueType="rulesConfig"
  mode="${mode}"
  fieldProps={{
    maxDepth: 2,
    fields: METRIC_FIELDS,
  }}
/>`,
  },
  diff: {
    id: 'MsDiffEditor',
    cn: '配置版本差异比对',
    scene: '配置中心发布与变更审计',
    tags: ['双栏 / 行内 Diff', '增删行语义高亮', 'YAML / JSON 语法支持'],
    schemaCode: (mode) => `<MsField
  valueType="diffEditor"
  mode="${mode}"
  fieldProps={{
    language: 'yaml',
    original: baselineYaml,
  }}
/>`,
  },
  formTable: {
    id: 'MsFormTable',
    cn: '表单内嵌可编辑子表',
    scene: '环境变量与端口映射录入',
    tags: ['表单内二维明细录入', '行级实时校验', '动态增删行联动'],
    schemaCode: (mode) => `<MsField
  valueType="formTable"
  mode="${mode}"
  fieldProps={{
    rowKey: 'key',
    columns: envColumns,
  }}
/>`,
  },
  paginationSelect: {
    id: 'MsPaginationSelect',
    cn: '远程分页搜索选择器',
    scene: '万级云主机与租户资源绑定',
    tags: ['远程关键字防抖检索', '下拉内嵌分页器', '已选项跨页回显'],
    schemaCode: (mode) => `<MsField
  valueType="paginationSelect"
  mode="${mode}"
  request={fetchHostNodes}
  fieldProps={{ pageSize: 20 }}
/>`,
  },
};

const BLUEPRINT_LAYERS: Record<
  BlueprintKey,
  { num: string; compId: string; name: string; desc: string; link: string; code: string }
> = {
  layout: {
    num: '01',
    compId: 'MsLayout',
    name: 'MsLayout · 侧栏菜单 + 顶部导航外壳',
    desc: 'L 型应用级骨架：同时接管左侧多级可折叠菜单（支持 childShow 二级导航）与顶部面包屑导航栏（含 extraRender 插槽）。',
    link: '/components/ms-layout',
    code: `<MsLayout
  title="云原生控制台"
  routes={routes}
  extraRender={<RegionSelect />}
>
  <MsPage ... />
</MsLayout>`,
  },
  page: {
    num: '02',
    compId: 'MsPage',
    name: 'MsPage · 标准页面容器',
    desc: '嵌于 MsLayout 主内容区内，统一管理页头（标题、状态徽标、返回箭头、extra）及页面级 Tabs 页签与子区块间距。',
    link: '/components/ms-page',
    code: `<MsPage
  title="集群实例管理"
  backButton
  tabs={[
    { key: 'list', label: '实例列表', children: <MsTable /> },
  ]}
/>`,
  },
  table: {
    num: '03',
    compId: 'MsTable',
    name: 'MsTable · 查询筛选与表格主体',
    desc: '由同一份 columns 自动渲染顶部 Query 搜索栏、新建按钮、工具栏及数据行，并支持筛选参数自动同步至 URL。',
    link: '/components/ms-table',
    code: `<MsTable
  columns={columns}
  creatorRender={<Button type="primary">新建实例</Button>}
  request={fetchClusterList}
  syncToUrl
/>`,
  },
  actions: {
    num: '04',
    compId: 'MsActions',
    name: 'MsActions · 表格末列操作区',
    desc: '位于 MsTable 最后一列「操作」单元格中，通过 limit={2} 控制外露按钮数，多余项自动折叠至“更多”下拉并集成二次确认。',
    link: '/components/ms-actions',
    code: `// MsTable columns 最后一列
{
  title: '操作',
  render: (_, row) => (
    <MsActions
      limit={2}
      items={[
        { label: '编辑', onClick: () => edit(row) },
        { label: '扩容', onClick: () => scale(row) },
        { label: '销毁', confirmProps: { title: '确认销毁？' } },
      ]}
    />
  ),
}`,
  },
};

const SPOTLIGHT_IDS = ['MsLayout', 'MsTable', 'MsForm', 'MsDescriptions', 'MsActions', 'MsModal'];

export default function CustomHomePage() {
  const [heroScene, setHeroScene] = useState<HeroScene>('table');
  const [heroField, setHeroField] = useState<HeroField>('cidr');
  const [heroAccent, setHeroAccent] = useState<string>('#0066FF');

  const [primKey, setPrimKey] = useState<PrimitiveKey>('ip');
  const [primMode, setPrimMode] = useState<'edit' | 'read'>('edit');
  const [primIpIdx, setPrimIpIdx] = useState<number>(0);
  const [primRuleRel, setPrimRuleRel] = useState<'AND' | 'OR'>('AND');
  const [primRuleExtra, setPrimRuleExtra] = useState<boolean>(false);
  const [primDiffFold, setPrimDiffFold] = useState<boolean>(true);
  const [primEnvRows, setPrimEnvRows] = useState([
    { key: 'API_TIMEOUT_MS', val: '3000', secret: false },
    { key: 'MAX_CONN_POOL', val: '64', secret: false },
  ]);
  const [primSelectPage, setPrimSelectPage] = useState<number>(1);
  const [primSelectedNode, setPrimSelectedNode] = useState<string>('node-sh-01');

  const [bpKey, setBpKey] = useState<BlueprintKey>('layout');
  const [toastText, setToastText] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToastText(msg);
    window.clearTimeout((window as any).__amsToastTimer);
    (window as any).__amsToastTimer = window.setTimeout(() => setToastText(null), 2200);
  }, []);

  const copyText = useCallback(
    (raw: string, label?: string) => {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(raw).catch(() => {});
      }
      notify(label || `已复制: ${raw}`);
    },
    [notify],
  );

  const cycleHeroScene = () => {
    const order: HeroScene[] = ['table', 'form', 'desc'];
    setHeroScene(order[(order.indexOf(heroScene) + 1) % order.length]);
  };

  const scrollToPrimitives = () => {
    document.getElementById('primitivesSection')?.scrollIntoView({ behavior: 'smooth' });
  };

  const colHighlightStyle = (active: boolean): React.CSSProperties =>
    active
      ? {
          background: `color-mix(in srgb, ${heroAccent} 11%, transparent)`,
          color: heroAccent,
          fontWeight: 600,
        }
      : {};

  const inputRingStyle = (active: boolean): React.CSSProperties =>
    active
      ? {
          borderColor: heroAccent,
          boxShadow: `0 0 0 1px ${heroAccent}`,
        }
      : {};

  const codeItemStyle = (active: boolean): React.CSSProperties =>
    active
      ? {
          background: `color-mix(in srgb, ${heroAccent} 22%, transparent)`,
          borderColor: heroAccent,
          color: '#f8fafc',
        }
      : {};

  // Compute Domain Primitives Lab active payload
  const primMeta = PRIMITIVE_META[primKey];
  const isPrimRead = primMode === 'read';
  let primValueJson = '';
  if (primKey === 'ip') {
    primValueJson = JSON.stringify(IP_PRESETS[primIpIdx].cidr);
  } else if (primKey === 'rulesConfig') {
    const rules = [
      { field: 'cpu_usage', op: '>=', val: '85%' },
      { field: 'window_sec', op: '=', val: '5 min' },
      ...(primRuleExtra ? [{ field: 'error_5xx', op: '>', val: '1.5%' }] : []),
    ];
    const condLines = rules
      .map((r) => `    { "field": "${r.field}", "op": "${r.op}", "value": "${r.val}" }`)
      .join(',\n');
    primValueJson = `{\n  "relation": "${primRuleRel}",\n  "conditions": [\n${condLines}\n  ]\n}`;
  } else if (primKey === 'diff') {
    primValueJson = JSON.stringify(
      {
        baseline: 'v2.4.0-prod',
        modified: 'v1.0.0-beta.1',
        changedLines: 2,
        status: isPrimRead ? 'audit_locked' : 'editable_target',
      },
      null,
      2,
    );
  } else if (primKey === 'formTable') {
    const rowLines = primEnvRows
      .map((r) => `  { "key": "${r.key}", "val": "${r.val}", "secret": ${r.secret} }`)
      .join(',\n');
    primValueJson = `[\n${rowLines}\n]`;
  } else {
    const allNodes = [...HOST_PAGES[1], ...HOST_PAGES[2]];
    const curNode = allNodes.find((n) => n.id === primSelectedNode) || allNodes[0];
    primValueJson = JSON.stringify(
      { hostId: primSelectedNode, zone: curNode.zone, page: primSelectPage, totalRemote: 960 },
      null,
      2,
    );
  }

  const bp = BLUEPRINT_LAYERS[bpKey];
  const isLayout = bpKey === 'layout';
  const isPage = bpKey === 'page';
  const isTable = bpKey === 'table';
  const isActions = bpKey === 'actions';

  const badgeStyle = (active: boolean): React.CSSProperties => ({
    padding: '2px 6px',
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 700,
    background: active ? 'var(--site-accent)' : 'var(--site-well)',
    color: active ? '#ffffff' : 'var(--site-muted)',
    border: active ? 'none' : '1px solid var(--site-border)',
  });

  return (
    <div className="ams-home-v3">
      {/* Chapter 0: Balanced Brand Flagship Hero */}
      <section
        className="ams-hero-section"
        style={{ '--hero-accent': heroAccent } as React.CSSProperties}
      >
        <svg className="ams-hero-arcs" viewBox="0 0 560 380" fill="none" aria-hidden="true">
          <circle cx="470" cy="36" r="170" stroke={heroAccent} strokeOpacity="0.18" />
          <circle
            cx="470"
            cy="36"
            r="260"
            stroke={heroAccent}
            strokeOpacity="0.1"
            strokeDasharray="4 6"
          />
        </svg>

        <div className="ams-container ams-hero-stack">
          <div className="ams-hero-top">
            {/* Upper Left Editorial */}
            <div className="ams-hero-editorial">
              <div className="ams-release-pill">
                <span className="ams-mono" style={{ color: heroAccent, fontWeight: 700 }}>
                  antd-neo v1.0-beta
                </span>
                <span>·</span>
                <span>Ant Design 6 原生 CSS-in-JS 架构</span>
                <Link to="/guide/migration" style={{ color: heroAccent }}>
                  迁移指南 →
                </Link>
              </div>

              <h1 className="ams-hero-title">
                定义一次字段契约，
                <br />
                驱动整座中台界面。
              </h1>

              <p className="ams-hero-subtitle">
                面向企业级中后台与云原生控制台的 Schema 业务组件系统。用一份 <code>columns</code>{' '}
                声明，同步驱动 <strong>19 个高阶业务容器</strong> 与{' '}
                <strong>28 种强语义字段原语</strong>。
              </p>

              <div className="ams-hero-actions">
                <Link
                  to="/guide/install"
                  className="ams-cta-primary"
                  style={{
                    background: heroAccent,
                    boxShadow: `0 8px 20px -4px color-mix(in srgb, ${heroAccent} 42%, transparent)`,
                  }}
                >
                  快速开始 Beta
                </Link>
                <Link to="/components" className="ams-cta-secondary">
                  浏览组件与字段
                </Link>
                <button
                  type="button"
                  className="ams-cli-pill"
                  onClick={() => copyText('pnpm add antd-neo@beta')}
                >
                  <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                    $
                  </span>
                  <code>pnpm add antd-neo@beta</code>
                  <span className="ams-cli-copy">复制</span>
                </button>
              </div>
            </div>

            {/* Upper Right Open 2x2 Hairline Metrics */}
            <div className="ams-metrics-grid">
              <Link to="/components" className="ams-metric-cell">
                <div className="ams-metric-head">
                  <span className="ams-metric-val">19</span>
                  <span className="ams-metric-arrow" style={{ color: heroAccent }}>
                    ↗
                  </span>
                </div>
                <div className="ams-metric-title">中台高阶组件</div>
                <div className="ams-metric-sub">Layout · Page · Table</div>
              </Link>

              <button type="button" className="ams-metric-cell" onClick={scrollToPrimitives}>
                <div className="ams-metric-head">
                  <span className="ams-metric-val">28</span>
                  <span className="ams-metric-arrow" style={{ color: heroAccent }}>
                    ↗
                  </span>
                </div>
                <div className="ams-metric-title">强语义字段原语</div>
                <div className="ams-metric-sub">ip · rulesConfig · diff</div>
              </button>

              <button type="button" className="ams-metric-cell" onClick={cycleHeroScene}>
                <div className="ams-metric-head">
                  <span className="ams-metric-val">3 端</span>
                  <span className="ams-metric-arrow" style={{ color: heroAccent }}>
                    ⇄
                  </span>
                </div>
                <div className="ams-metric-title">表 / 单 / 详同源</div>
                <div className="ams-metric-sub">一份 columns 零重复</div>
              </button>

              <Link to="/spec/intro" className="ams-metric-cell">
                <div className="ams-metric-head">
                  <span className="ams-metric-val">Antd 6</span>
                  <span className="ams-metric-arrow" style={{ color: heroAccent }}>
                    ↗
                  </span>
                </div>
                <div className="ams-metric-title">纯运行时动态换肤</div>
                <div className="ams-metric-sub">零 Less 动态 Token</div>
              </Link>
            </div>
          </div>

          {/* Lower Row: Single Unified Flagship Console Frame */}
          <div className="ams-frame-card">
            <div className="ams-console-chrome">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="ams-window-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="ams-mono" style={{ color: 'var(--site-muted)', fontWeight: 500 }}>
                  ClusterConsole.tsx
                </span>
              </div>

              <div className="ams-segmented">
                {(
                  [
                    { k: 'table', label: 'MsTable 列表' },
                    { k: 'form', label: 'MsForm 表单' },
                    { k: 'desc', label: 'MsDescriptions 详情' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.k}
                    type="button"
                    className={`ams-seg-btn ${heroScene === tab.k ? 'is-active' : ''}`}
                    style={heroScene === tab.k ? { color: heroAccent } : undefined}
                    onClick={() => setHeroScene(tab.k)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="ams-swatches">
                <span style={{ color: 'var(--site-muted)', marginRight: 2 }}>主题色</span>
                {HERO_SWATCHES.map((s) => (
                  <button
                    key={s.hex}
                    type="button"
                    title={`切换主题色: ${s.name}`}
                    className={`ams-swatch-dot ${heroAccent === s.hex ? 'is-active' : ''}`}
                    style={{ background: s.hex }}
                    onClick={() => setHeroAccent(s.hex)}
                  />
                ))}
              </div>
            </div>

            <div className="ams-console-body">
              {/* Mini MsLayout Sidebar Rail */}
              <div className="ams-console-rail">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div
                    className="ams-rail-item is-active"
                    style={{
                      background: `color-mix(in srgb, ${heroAccent} 12%, transparent)`,
                      color: heroAccent,
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 99,
                        background: heroAccent,
                      }}
                    />
                    计算集群
                  </div>
                  <div className="ams-rail-item">私有网络</div>
                  <div className="ams-rail-item">告警策略</div>
                  <div className="ams-rail-item">访问控制</div>
                </div>
                <div
                  className="ams-mono"
                  style={{
                    paddingTop: 8,
                    borderTop: '1px solid var(--site-border)',
                    color: 'var(--site-muted)',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>MsLayout</span>
                  <span>v1-beta</span>
                </div>
              </div>

              {/* Center Live Workspace */}
              <div className="ams-console-stage">
                {heroScene === 'table' && (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 14, fontWeight: 700 }}>生产集群列表</span>
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: 99,
                              fontSize: 12,
                              background: 'rgba(16, 185, 129, 0.15)',
                              color: '#059669',
                              fontWeight: 600,
                            }}
                          >
                            16 在线
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span
                            className="ams-mono"
                            style={{
                              padding: '4px 10px',
                              borderRadius: 8,
                              background: 'var(--site-well)',
                              border: '1px solid var(--site-border)',
                              color: 'var(--site-muted)',
                              fontSize: 12,
                            }}
                          >
                            网段: 10.24.0.0/16
                          </span>
                          <button
                            type="button"
                            onClick={() => setHeroScene('form')}
                            style={{
                              padding: '6px 12px',
                              borderRadius: 8,
                              border: 0,
                              background: heroAccent,
                              color: '#fff',
                              fontSize: 12,
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            + 新建集群
                          </button>
                        </div>
                      </div>

                      <div className="ams-data-table-wrap">
                        <table>
                          <thead>
                            <tr>
                              <th>集群实例</th>
                              <th
                                style={{
                                  cursor: 'pointer',
                                  ...colHighlightStyle(heroField === 'status'),
                                }}
                                onClick={() => setHeroField('status')}
                              >
                                运行状态
                              </th>
                              <th
                                style={{
                                  cursor: 'pointer',
                                  ...colHighlightStyle(heroField === 'cidr'),
                                }}
                                onClick={() => setHeroField('cidr')}
                              >
                                私网 CIDR
                              </th>
                              <th
                                style={{
                                  cursor: 'pointer',
                                  ...colHighlightStyle(heroField === 'storage'),
                                }}
                                onClick={() => setHeroField('storage')}
                              >
                                存储配额
                              </th>
                              <th style={{ textAlign: 'right' }}>操作 (MsActions)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              {
                                name: 'prod-core-01',
                                status: '运行中',
                                dot: '#10b981',
                                cidr: '10.24.128.0/24',
                                storage: '500 GB',
                              },
                              {
                                name: 'prod-edge-02',
                                status: '扩容中',
                                dot: '#0ea5e9',
                                cidr: '10.24.129.0/24',
                                storage: '800 GB',
                              },
                              {
                                name: 'prod-ai-03',
                                status: '配额预警',
                                dot: '#f59e0b',
                                cidr: '10.24.130.0/24',
                                storage: '2048 GB',
                              },
                            ].map((row) => (
                              <tr key={row.name}>
                                <td className="ams-mono" style={{ fontWeight: 600 }}>
                                  {row.name}
                                </td>
                                <td
                                  style={{
                                    cursor: 'pointer',
                                    ...colHighlightStyle(heroField === 'status'),
                                  }}
                                  onClick={() => setHeroField('status')}
                                >
                                  <span
                                    className="ams-status-dot"
                                    style={{ background: row.dot }}
                                  />
                                  {row.status}
                                </td>
                                <td
                                  className="ams-mono"
                                  style={{
                                    cursor: 'pointer',
                                    color: 'var(--site-muted)',
                                    ...colHighlightStyle(heroField === 'cidr'),
                                  }}
                                  onClick={() => setHeroField('cidr')}
                                >
                                  {row.cidr}
                                </td>
                                <td
                                  className="ams-mono"
                                  style={{
                                    cursor: 'pointer',
                                    ...colHighlightStyle(heroField === 'storage'),
                                  }}
                                  onClick={() => setHeroField('storage')}
                                >
                                  {row.storage}
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                  <button
                                    type="button"
                                    onClick={() => setHeroScene('desc')}
                                    style={{
                                      background: 'transparent',
                                      border: 0,
                                      color: heroAccent,
                                      fontSize: 12,
                                      fontWeight: 500,
                                      cursor: 'pointer',
                                      marginRight: 10,
                                    }}
                                  >
                                    详情
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setHeroScene('form')}
                                    style={{
                                      background: 'transparent',
                                      border: 0,
                                      color: heroAccent,
                                      fontSize: 12,
                                      fontWeight: 500,
                                      cursor: 'pointer',
                                    }}
                                  >
                                    编辑
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12,
                        color: 'var(--site-muted)',
                      }}
                    >
                      <span>
                        点击表头列或右侧 columns.ts 查看字段联动，点击「详情 / 编辑」切换同源视图
                      </span>
                      <span className="ams-mono">共 16 条 · 1 / 2 页</span>
                    </div>
                  </>
                )}

                {heroScene === 'form' && (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 14, fontWeight: 700 }}>
                            新建 / 编辑集群 · MsForm
                          </span>
                          <span
                            className="ams-mono"
                            style={{
                              padding: '2px 8px',
                              borderRadius: 6,
                              fontSize: 12,
                              background: `color-mix(in srgb, ${heroAccent} 12%, transparent)`,
                              color: heroAccent,
                              fontWeight: 600,
                            }}
                          >
                            ModalForm · DrawerForm
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setHeroScene('table')}
                          style={{
                            background: 'transparent',
                            border: 0,
                            color: 'var(--site-muted)',
                            fontSize: 12,
                            cursor: 'pointer',
                          }}
                        >
                          ← 返回列表
                        </button>
                      </div>

                      <div className="ams-form-grid-2">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <span style={{ fontWeight: 500 }}>
                            集群实例名称{' '}
                            <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                              (&apos;text&apos;)
                            </span>
                          </span>
                          <div className="ams-mock-input ams-mono" style={{ fontWeight: 600 }}>
                            prod-core-01
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            cursor: 'pointer',
                          }}
                          onClick={() => setHeroField('status')}
                        >
                          <span style={{ fontWeight: 500 }}>
                            运行状态{' '}
                            <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                              (&apos;select&apos;)
                            </span>
                          </span>
                          <div
                            className="ams-mock-input"
                            style={inputRingStyle(heroField === 'status')}
                          >
                            <span>
                              <span className="ams-status-dot" style={{ background: '#10b981' }} />
                              运行中
                            </span>
                            <span style={{ color: 'var(--site-muted)' }}>▾</span>
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            cursor: 'pointer',
                          }}
                          onClick={() => setHeroField('cidr')}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontWeight: 500 }}>
                              私网 CIDR{' '}
                              <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                                (&apos;ip&apos;)
                              </span>
                            </span>
                            <span className="ams-mono" style={{ color: heroAccent }}>
                              4 段掩码校验
                            </span>
                          </div>
                          <div
                            className="ams-mock-input ams-mono"
                            style={{ gap: 4, ...inputRingStyle(heroField === 'cidr') }}
                          >
                            <span style={{ flex: 1, textAlign: 'center', fontWeight: 600 }}>
                              10
                            </span>
                            .
                            <span style={{ flex: 1, textAlign: 'center', fontWeight: 600 }}>
                              24
                            </span>
                            .
                            <span style={{ flex: 1, textAlign: 'center', fontWeight: 600 }}>
                              128
                            </span>
                            .
                            <span style={{ flex: 1, textAlign: 'center', fontWeight: 600 }}>0</span>
                            /
                            <span
                              style={{
                                padding: '2px 6px',
                                borderRadius: 4,
                                background: `color-mix(in srgb, ${heroAccent} 14%, transparent)`,
                                color: heroAccent,
                                fontWeight: 700,
                              }}
                            >
                              24
                            </span>
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            cursor: 'pointer',
                          }}
                          onClick={() => setHeroField('storage')}
                        >
                          <span style={{ fontWeight: 500 }}>
                            存储配额{' '}
                            <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                              (&apos;digit&apos;)
                            </span>
                          </span>
                          <div
                            className="ams-mock-input ams-mono"
                            style={inputRingStyle(heroField === 'storage')}
                          >
                            <span style={{ fontWeight: 600 }}>500</span>
                            <span style={{ color: 'var(--site-muted)' }}>GB</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      <span style={{ color: 'var(--site-muted)' }}>
                        无需重复手写 Form.Item，直接复用右侧{' '}
                        <code className="ams-mono">columns.ts</code>
                      </span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="ams-pill-btn"
                          onClick={() => setHeroScene('table')}
                        >
                          取消
                        </button>
                        <button
                          type="button"
                          onClick={() => notify('MsForm 校验通过，已提交集群配置')}
                          style={{
                            padding: '6px 14px',
                            borderRadius: 8,
                            border: 0,
                            background: heroAccent,
                            color: '#fff',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          保存配置
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {heroScene === 'desc' && (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="ams-mono" style={{ fontSize: 14, fontWeight: 700 }}>
                            prod-core-01
                          </span>
                          <span
                            className="ams-mono"
                            style={{
                              padding: '2px 8px',
                              borderRadius: 6,
                              fontSize: 12,
                              background: `color-mix(in srgb, ${heroAccent} 12%, transparent)`,
                              color: heroAccent,
                              fontWeight: 600,
                            }}
                          >
                            MsDescriptions · editable
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setHeroScene('table')}
                          style={{
                            background: 'transparent',
                            border: 0,
                            color: 'var(--site-muted)',
                            fontSize: 12,
                            cursor: 'pointer',
                          }}
                        >
                          ← 返回列表
                        </button>
                      </div>

                      <div className="ams-desc-grid">
                        <div className="ams-desc-row">
                          <div className="ams-desc-cell">
                            <span style={{ color: 'var(--site-muted)' }}>集群实例</span>
                            <span className="ams-mono" style={{ fontWeight: 600 }}>
                              prod-core-01
                            </span>
                          </div>
                          <div
                            className="ams-desc-cell"
                            style={{
                              cursor: 'pointer',
                              ...colHighlightStyle(heroField === 'status'),
                            }}
                            onClick={() => setHeroField('status')}
                          >
                            <span style={{ color: 'var(--site-muted)' }}>运行状态</span>
                            <span>
                              <span className="ams-status-dot" style={{ background: '#10b981' }} />
                              运行中
                            </span>
                          </div>
                        </div>
                        <div className="ams-desc-row">
                          <div
                            className="ams-desc-cell"
                            style={{
                              cursor: 'pointer',
                              ...colHighlightStyle(heroField === 'cidr'),
                            }}
                            onClick={() => setHeroField('cidr')}
                          >
                            <span style={{ color: 'var(--site-muted)' }}>私网 CIDR</span>
                            <span className="ams-mono" style={{ fontWeight: 600 }}>
                              10.24.128.0/24{' '}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyText('10.24.128.0/24');
                                }}
                                style={{
                                  background: 'transparent',
                                  border: 0,
                                  color: heroAccent,
                                  fontSize: 12,
                                  cursor: 'pointer',
                                  marginLeft: 6,
                                }}
                              >
                                复制
                              </button>
                            </span>
                          </div>
                          <div
                            className="ams-desc-cell"
                            style={{
                              cursor: 'pointer',
                              ...colHighlightStyle(heroField === 'storage'),
                            }}
                            onClick={() => setHeroField('storage')}
                          >
                            <span style={{ color: 'var(--site-muted)' }}>存储配额</span>
                            <span className="ams-mono" style={{ fontWeight: 600 }}>
                              500 GB{' '}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setHeroScene('form');
                                }}
                                style={{
                                  background: 'transparent',
                                  border: 0,
                                  color: heroAccent,
                                  fontSize: 12,
                                  cursor: 'pointer',
                                  marginLeft: 6,
                                }}
                              >
                                修改
                              </button>
                            </span>
                          </div>
                        </div>
                        <div className="ams-desc-row">
                          <div className="ams-desc-cell">
                            <span style={{ color: 'var(--site-muted)' }}>可用区</span>
                            <span className="ams-mono">cn-shanghai-b</span>
                          </div>
                          <div className="ams-desc-cell">
                            <span style={{ color: 'var(--site-muted)' }}>弹性策略</span>
                            <span className="ams-mono">CPU &gt;= 85% 自动扩容</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12,
                        color: 'var(--site-muted)',
                      }}
                    >
                      <span>自动复用 valueEnum 状态映射、MsCopy 一键复制与行内编辑</span>
                      <Link
                        to="/components/ms-descriptions"
                        style={{ color: heroAccent, fontWeight: 600, textDecoration: 'none' }}
                      >
                        查看组件文档 →
                      </Link>
                    </div>
                  </>
                )}
              </div>

              {/* Seamlessly Docked columns.ts Contract Pane */}
              <div className="ams-code-dock">
                <div>
                  <div className="ams-code-bar">
                    <span className="ams-mono" style={{ color: '#e2e8f0', fontWeight: 600 }}>
                      columns.ts
                    </span>
                    <span className="ams-mono" style={{ color: '#38bdf8' }}>
                      同源字段契约
                    </span>
                  </div>
                  <div
                    className="ams-mono"
                    style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}
                  >
                    <div style={{ color: '#64748b' }}>export const columns = [</div>
                    <button
                      type="button"
                      className="ams-code-item"
                      style={codeItemStyle(heroField === 'status')}
                      onClick={() => setHeroField('status')}
                    >
                      <div>
                        {'{ dataIndex: '}
                        <span style={{ color: '#fcd34d' }}>&apos;status&apos;</span>,
                      </div>
                      <div style={{ paddingLeft: 12 }}>
                        {'valueType: '}
                        <span style={{ color: '#7dd3fc' }}>&apos;select&apos;</span> {'},'}
                      </div>
                    </button>
                    <button
                      type="button"
                      className="ams-code-item"
                      style={codeItemStyle(heroField === 'cidr')}
                      onClick={() => setHeroField('cidr')}
                    >
                      <div>
                        {'{ dataIndex: '}
                        <span style={{ color: '#fcd34d' }}>&apos;cidr&apos;</span>,
                      </div>
                      <div style={{ paddingLeft: 12 }}>
                        {'valueType: '}
                        <span style={{ color: '#7dd3fc' }}>&apos;ip&apos;</span> {'},'}
                      </div>
                    </button>
                    <button
                      type="button"
                      className="ams-code-item"
                      style={codeItemStyle(heroField === 'storage')}
                      onClick={() => setHeroField('storage')}
                    >
                      <div>
                        {'{ dataIndex: '}
                        <span style={{ color: '#fcd34d' }}>&apos;storage&apos;</span>,
                      </div>
                      <div style={{ paddingLeft: 12 }}>
                        {'valueType: '}
                        <span style={{ color: '#7dd3fc' }}>&apos;digit&apos;</span> {'},'}
                      </div>
                    </button>
                    <div style={{ color: '#64748b' }}>];</div>
                  </div>
                </div>
                <div className="ams-code-footer">
                  <span>1 份声明 → 3 端共享</span>
                  <span className="ams-mono" style={{ color: '#34d399' }}>
                    TS Strict
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 1: 28 Domain Field Primitives Interactive Lab */}
      <section id="primitivesSection" className="ams-section">
        <div className="ams-container">
          <div className="ams-section-head">
            <div>
              <div className="ams-eyebrow">DOMAIN FIELD PRIMITIVES · 28 VALUETYPES</div>
              <h2 className="ams-section-title">内置 28 种中台强语义业务原语</h2>
              <p className="ams-section-desc">
                针对云原生网段、策略规则树、配置 Diff
                审计与内嵌子表深度定制，原生自带编辑校验与只读格式化。
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <div className="ams-segmented">
                {(Object.keys(PRIMITIVE_META) as PrimitiveKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`ams-seg-btn ams-mono ${primKey === k ? 'is-active' : ''}`}
                    onClick={() => setPrimKey(k)}
                  >
                    &apos;{k}&apos;
                  </button>
                ))}
              </div>
              <div className="ams-segmented">
                <button
                  type="button"
                  className={`ams-seg-btn ${primMode === 'edit' ? 'is-active' : ''}`}
                  onClick={() => setPrimMode('edit')}
                >
                  编辑态
                </button>
                <button
                  type="button"
                  className={`ams-seg-btn ${primMode === 'read' ? 'is-active' : ''}`}
                  onClick={() => setPrimMode('read')}
                >
                  只读态
                </button>
              </div>
            </div>
          </div>

          <div className="ams-frame-card ams-prim-grid">
            {/* Left 7 Cols: Live Interactive Domain Widget */}
            <div className="ams-prim-stage">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingBottom: 12,
                    borderBottom: '1px solid var(--site-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="ams-mono" style={{ fontSize: 16, fontWeight: 800 }}>
                      {primMeta.id}
                    </span>
                    <span
                      style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--site-fg-secondary)' }}
                    >
                      · {primMeta.cn}
                    </span>
                  </div>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 99,
                      fontSize: 12,
                      fontWeight: 500,
                      background: 'var(--site-accent-soft)',
                      color: 'var(--site-accent)',
                    }}
                  >
                    {primMeta.scene}
                  </span>
                </div>

                {primKey === 'ip' &&
                  (() => {
                    const cur = IP_PRESETS[primIpIdx];
                    const [ipPart, maskPart] = cur.cidr.split('/');
                    const octets = ipPart.split('.');
                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            fontSize: 12,
                          }}
                        >
                          <span style={{ color: 'var(--site-muted)' }}>
                            切换常用云网络网段预设:
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {IP_PRESETS.map((p, idx) => (
                              <button
                                key={p.cidr}
                                type="button"
                                className={`ams-pill-btn ${primIpIdx === idx ? 'is-active' : ''}`}
                                onClick={() => setPrimIpIdx(idx)}
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {isPrimRead ? (
                          <div
                            className="ams-prim-well"
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 12,
                            }}
                          >
                            <div>
                              <div style={{ fontSize: 12, color: 'var(--site-muted)' }}>
                                只读态格式化输出 (MsIp · mode=&quot;read&quot;)
                              </div>
                              <div
                                className="ams-mono"
                                style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}
                              >
                                {cur.cidr}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="ams-pill-btn is-active"
                              onClick={() => copyText(cur.cidr)}
                            >
                              一键复制网段
                            </button>
                          </div>
                        ) : (
                          <div className="ams-prim-well">
                            <div
                              style={{ fontSize: 12, color: 'var(--site-muted)', marginBottom: 10 }}
                            >
                              四段式 IPv4 录入槽 + CIDR 子网掩码位（输入满 3 位或按 . 自动跳格）
                            </div>
                            <div className="ams-ip-octets">
                              <span className="ams-octet">{octets[0]}</span>
                              <span>.</span>
                              <span className="ams-octet">{octets[1]}</span>
                              <span>.</span>
                              <span className="ams-octet">{octets[2]}</span>
                              <span>.</span>
                              <span className="ams-octet">{octets[3]}</span>
                              <span>/</span>
                              <span className="ams-mask">{maskPart}</span>
                            </div>
                          </div>
                        )}

                        <div className="ams-form-grid-2">
                          <div
                            className="ams-mock-input"
                            style={{ background: 'var(--site-surface)' }}
                          >
                            <span style={{ color: 'var(--site-muted)' }}>掩码容量推算</span>
                            <span className="ams-mono" style={{ fontWeight: 600 }}>
                              {cur.hosts}
                            </span>
                          </div>
                          <div
                            className="ams-mock-input"
                            style={{ background: 'var(--site-surface)' }}
                          >
                            <span style={{ color: 'var(--site-muted)' }}>可用地址区间</span>
                            <span className="ams-mono" style={{ fontWeight: 600 }}>
                              {cur.range}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                {primKey === 'rulesConfig' &&
                  (() => {
                    const rules = [
                      { label: 'CPU 负载率', op: '>=', val: '85%' },
                      { label: '持续观测窗口', op: '=', val: '5 min' },
                      ...(primRuleExtra ? [{ label: '5xx 错误率', op: '>', val: '1.5%' }] : []),
                    ];
                    return isPrimRead ? (
                      <div className="ams-prim-well">
                        <div style={{ fontSize: 12, color: 'var(--site-muted)', marginBottom: 10 }}>
                          只读态语义规则摘要 (mode=&quot;read&quot;)
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: 12,
                          }}
                        >
                          {rules.map((r, i) => (
                            <React.Fragment key={r.label}>
                              {i > 0 && (
                                <span
                                  className="ams-mono"
                                  style={{
                                    padding: '2px 8px',
                                    borderRadius: 6,
                                    background: 'var(--site-accent-soft)',
                                    color: 'var(--site-accent)',
                                    fontWeight: 700,
                                  }}
                                >
                                  {primRuleRel}
                                </span>
                              )}
                              <span
                                className="ams-mono"
                                style={{
                                  padding: '6px 12px',
                                  borderRadius: 8,
                                  background: 'var(--site-surface)',
                                  border: '1px solid var(--site-border)',
                                }}
                              >
                                {r.label}{' '}
                                <strong style={{ color: 'var(--site-accent)' }}>{r.op}</strong>{' '}
                                {r.val}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            fontSize: 12,
                          }}
                        >
                          <span style={{ color: 'var(--site-muted)' }}>
                            点击左侧逻辑连接符切换 <strong>且 / 或</strong>，支持动态增删条件节点:
                          </span>
                          <button
                            type="button"
                            className="ams-pill-btn is-active"
                            onClick={() => setPrimRuleExtra((v) => !v)}
                          >
                            {primRuleExtra ? '− 移除第 3 条规则' : '+ 添加第 3 条规则'}
                          </button>
                        </div>

                        <div
                          className="ams-prim-well"
                          style={{ display: 'flex', alignItems: 'center', gap: 14 }}
                        >
                          <button
                            type="button"
                            onClick={() => setPrimRuleRel((r) => (r === 'AND' ? 'OR' : 'AND'))}
                            style={{
                              padding: '8px 12px',
                              borderRadius: 10,
                              border: 0,
                              background: 'var(--site-accent)',
                              color: '#fff',
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {primRuleRel === 'AND' ? '且 (AND) ⇄' : '或 (OR) ⇄'}
                          </button>
                          <div
                            style={{
                              flex: 1,
                              paddingLeft: 12,
                              borderLeft: '2px solid var(--site-accent)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 8,
                            }}
                          >
                            {rules.map((r) => (
                              <div
                                key={r.label}
                                style={{
                                  padding: '8px 12px',
                                  borderRadius: 10,
                                  background: 'var(--site-surface)',
                                  border: '1px solid var(--site-border)',
                                  display: 'grid',
                                  gridTemplateColumns: '5fr 3fr 4fr',
                                  gap: 8,
                                  alignItems: 'center',
                                  fontSize: 12,
                                }}
                              >
                                <span style={{ fontWeight: 500 }}>{r.label}</span>
                                <span
                                  className="ams-mono"
                                  style={{
                                    padding: '3px 8px',
                                    borderRadius: 6,
                                    background: 'var(--site-well)',
                                    color: 'var(--site-accent)',
                                    textAlign: 'center',
                                    fontWeight: 700,
                                  }}
                                >
                                  {r.op}
                                </span>
                                <span
                                  className="ams-mono"
                                  style={{
                                    padding: '3px 10px',
                                    borderRadius: 6,
                                    background: 'var(--site-well)',
                                    textAlign: 'right',
                                    fontWeight: 600,
                                  }}
                                >
                                  {r.val}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                {primKey === 'diff' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      <div style={{ display: 'flex', gap: 8 }}>
                        <span
                          className="ams-mono"
                          style={{
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: 'rgba(244, 63, 94, 0.14)',
                            color: '#f43f5e',
                          }}
                        >
                          − v2.4 线上基线
                        </span>
                        <span
                          className="ams-mono"
                          style={{
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: 'rgba(16, 185, 129, 0.14)',
                            color: '#059669',
                          }}
                        >
                          + v1.0-beta 待发布变更
                        </span>
                      </div>
                      <button
                        type="button"
                        className="ams-pill-btn"
                        onClick={() => setPrimDiffFold((v) => !v)}
                      >
                        {primDiffFold ? '展开未变更上下文' : '折叠未变更上下文'}
                      </button>
                    </div>

                    <div
                      className="ams-mono"
                      style={{
                        borderRadius: 12,
                        overflow: 'hidden',
                        border: '1px solid var(--site-border)',
                        background: 'var(--site-code-bg)',
                        color: 'var(--site-code-fg)',
                        fontSize: 12,
                      }}
                    >
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          borderBottom: '1px solid var(--site-code-border)',
                          background: 'var(--site-code-well)',
                          color: '#94a3b8',
                        }}
                      >
                        <div
                          style={{
                            padding: '7px 12px',
                            borderRight: '1px solid var(--site-code-border)',
                          }}
                        >
                          deployment.baseline.yaml
                        </div>
                        <div
                          style={{
                            padding: '7px 12px',
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>deployment.next.yaml</span>
                          <span style={{ color: '#38bdf8' }}>
                            {isPrimRead ? '只读审计' : '右侧可编辑'}
                          </span>
                        </div>
                      </div>
                      {!primDiffFold && (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            color: '#64748b',
                          }}
                        >
                          <div
                            style={{
                              padding: '6px 12px',
                              borderRight: '1px solid var(--site-code-border)',
                            }}
                          >
                            1 apiVersion: apps/v1
                          </div>
                          <div style={{ padding: '6px 12px' }}>1 apiVersion: apps/v1</div>
                        </div>
                      )}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div
                          style={{
                            padding: '7px 12px',
                            borderRight: '1px solid var(--site-code-border)',
                            background: 'rgba(244, 63, 94, 0.16)',
                            color: '#fda4af',
                          }}
                        >
                          - replicas: 2
                        </div>
                        <div
                          style={{
                            padding: '7px 12px',
                            background: 'rgba(16, 185, 129, 0.16)',
                            color: '#6ee7b7',
                          }}
                        >
                          + replicas: 6
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div
                          style={{
                            padding: '7px 12px',
                            borderRight: '1px solid var(--site-code-border)',
                            background: 'rgba(244, 63, 94, 0.16)',
                            color: '#fda4af',
                          }}
                        >
                          - memoryLimit: &quot;4Gi&quot;
                        </div>
                        <div
                          style={{
                            padding: '7px 12px',
                            background: 'rgba(16, 185, 129, 0.16)',
                            color: '#6ee7b7',
                          }}
                        >
                          + memoryLimit: &quot;8Gi&quot;
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          color: '#94a3b8',
                        }}
                      >
                        <div
                          style={{
                            padding: '7px 12px',
                            borderRight: '1px solid var(--site-code-border)',
                          }}
                        >
                          strategy: RollingUpdate
                        </div>
                        <div style={{ padding: '7px 12px' }}>strategy: RollingUpdate</div>
                      </div>
                    </div>
                  </div>
                )}

                {primKey === 'formTable' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      <span style={{ color: 'var(--site-muted)' }}>
                        在表单字段内部直接维护二维结构化数组，实时联动外层 Form 校验:
                      </span>
                      {!isPrimRead && (
                        <button
                          type="button"
                          className="ams-pill-btn is-active"
                          onClick={() => {
                            if (primEnvRows.length >= 3) {
                              setPrimEnvRows([
                                { key: 'API_TIMEOUT_MS', val: '3000', secret: false },
                                { key: 'MAX_CONN_POOL', val: '64', secret: false },
                              ]);
                            } else {
                              setPrimEnvRows([
                                ...primEnvRows,
                                { key: 'ACCESS_SECRET_KEY', val: 'sk_prod_92a8f', secret: true },
                              ]);
                            }
                          }}
                        >
                          {primEnvRows.length >= 3 ? '重置默认行' : '+ 新增环境变量'}
                        </button>
                      )}
                    </div>

                    <div className="ams-data-table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>变量名 (Key)</th>
                            <th>配置值 (Value)</th>
                            <th>类型</th>
                            <th style={{ textAlign: 'right' }}>{isPrimRead ? '状态' : '行操作'}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {primEnvRows.map((r, idx) => (
                            <tr key={`${r.key}-${idx}`}>
                              <td className="ams-mono" style={{ fontWeight: 600 }}>
                                {r.key}
                              </td>
                              <td className="ams-mono">{r.secret ? '••••••••' : r.val}</td>
                              <td>
                                <span
                                  style={{
                                    padding: '2px 8px',
                                    borderRadius: 6,
                                    background: r.secret
                                      ? 'rgba(245, 158, 11, 0.15)'
                                      : 'var(--site-well)',
                                    color: r.secret ? '#d97706' : 'var(--site-muted)',
                                  }}
                                >
                                  {r.secret ? 'Secret' : 'Plain'}
                                </span>
                              </td>
                              <td style={{ textAlign: 'right' }}>
                                {isPrimRead ? (
                                  <span style={{ color: '#10b981' }}>已挂载</span>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={primEnvRows.length <= 1}
                                    onClick={() =>
                                      setPrimEnvRows((prev) => prev.filter((_, i) => i !== idx))
                                    }
                                    style={{
                                      background: 'transparent',
                                      border: 0,
                                      color: '#f43f5e',
                                      fontSize: 12,
                                      cursor: primEnvRows.length <= 1 ? 'not-allowed' : 'pointer',
                                      opacity: primEnvRows.length <= 1 ? 0.4 : 1,
                                    }}
                                  >
                                    删除
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {primKey === 'paginationSelect' &&
                  (() => {
                    const list = HOST_PAGES[primSelectPage] || HOST_PAGES[1];
                    const allNodes = [...HOST_PAGES[1], ...HOST_PAGES[2]];
                    const curNode = allNodes.find((n) => n.id === primSelectedNode) || allNodes[0];
                    return isPrimRead ? (
                      <div
                        className="ams-prim-well"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--site-muted)' }}>
                            已绑定宿主机实例 (远程跨页回显)
                          </div>
                          <div
                            className="ams-mono"
                            style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}
                          >
                            {primSelectedNode}{' '}
                            <span style={{ fontWeight: 400, color: 'var(--site-muted)' }}>
                              · {curNode.zone} ({curNode.spec})
                            </span>
                          </div>
                        </div>
                        <span
                          style={{
                            padding: '4px 10px',
                            borderRadius: 99,
                            fontSize: 12,
                            background: 'rgba(16, 185, 129, 0.15)',
                            color: '#059669',
                            fontWeight: 600,
                          }}
                        >
                          在线调度中
                        </span>
                      </div>
                    ) : (
                      <div
                        style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12 }}
                      >
                        <div
                          className="ams-mock-input"
                          style={{ background: 'var(--site-surface)' }}
                        >
                          <span className="ams-mono" style={{ fontWeight: 600 }}>
                            已选节点: {primSelectedNode}
                          </span>
                          <span style={{ color: 'var(--site-muted)' }}>
                            远程检索: 960 台宿主机 ▾
                          </span>
                        </div>

                        <div
                          style={{
                            borderRadius: 12,
                            border: '1px solid var(--site-border)',
                            overflow: 'hidden',
                          }}
                        >
                          {list.map((item) => {
                            const active = item.id === primSelectedNode;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setPrimSelectedNode(item.id)}
                                style={{
                                  width: '100%',
                                  padding: '9px 14px',
                                  border: 0,
                                  borderBottom: '1px solid var(--site-border)',
                                  background: active
                                    ? 'var(--site-accent-soft)'
                                    : 'var(--site-surface)',
                                  color: 'var(--site-fg)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  cursor: 'pointer',
                                  fontSize: 12,
                                }}
                              >
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <span
                                    className="ams-status-dot"
                                    style={{
                                      marginRight: 0,
                                      background: active ? 'var(--site-accent)' : '#10b981',
                                    }}
                                  />
                                  <span
                                    className="ams-mono"
                                    style={{
                                      fontWeight: 600,
                                      color: active ? 'var(--site-accent)' : 'var(--site-fg)',
                                    }}
                                  >
                                    {item.id}
                                  </span>
                                  <span style={{ color: 'var(--site-muted)' }}>{item.zone}</span>
                                </span>
                                <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                                  {item.spec} · 负载 {item.load}
                                </span>
                              </button>
                            );
                          })}
                          <div
                            style={{
                              padding: '8px 14px',
                              background: 'var(--site-well)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              color: 'var(--site-muted)',
                            }}
                          >
                            <span>远程分页拉取 · 共 48 页 (960 条)</span>
                            <div style={{ display: 'flex', gap: 6 }}>
                              {[1, 2].map((p) => (
                                <button
                                  key={p}
                                  type="button"
                                  className={`ams-pill-btn ams-mono ${
                                    primSelectPage === p ? 'is-active' : ''
                                  }`}
                                  style={{ padding: '2px 8px' }}
                                  onClick={() => setPrimSelectPage(p)}
                                >
                                  {p}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
              </div>

              <div
                style={{
                  paddingTop: 12,
                  borderTop: '1px solid var(--site-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  fontSize: 12,
                }}
              >
                <div className="ams-specimen-tags">
                  {primMeta.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Link
                  to="/fields"
                  style={{ color: 'var(--site-accent)', fontWeight: 600, textDecoration: 'none' }}
                >
                  查看全部 28 种字段原语 →
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: MsField Code + Live Structured JSON */}
            <div className="ams-code-dock">
              <div style={{ borderBottom: '1px solid var(--site-code-border)' }}>
                <div className="ams-code-bar">
                  <span className="ams-mono" style={{ color: '#cbd5e1' }}>
                    原子原语调用 · MsField
                  </span>
                  <span className="ams-mono" style={{ color: '#38bdf8' }}>
                    valueType=&quot;{primKey}&quot;
                  </span>
                </div>
                <pre
                  className="ams-mono"
                  style={{
                    margin: 0,
                    padding: 16,
                    fontSize: 12,
                    lineHeight: 1.65,
                    color: '#bae6fd',
                    overflowX: 'auto',
                  }}
                >
                  <code>{primMeta.schemaCode(primMode)}</code>
                </pre>
              </div>

              <div style={{ flex: 1 }}>
                <div className="ams-code-bar">
                  <span className="ams-mono" style={{ color: '#94a3b8' }}>
                    实时结构化数据模型 (onChange Value)
                  </span>
                  <span className="ams-mono" style={{ color: '#34d399' }}>
                    Typed Output
                  </span>
                </div>
                <pre
                  className="ams-mono"
                  style={{
                    margin: 0,
                    padding: 16,
                    fontSize: 12,
                    lineHeight: 1.55,
                    color: '#6ee7b7',
                    overflowX: 'auto',
                  }}
                >
                  <code>{primValueJson}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Exploded Console Anatomy (Accurate L-shaped MsLayout + Last-Column MsActions) */}
      <section className="ams-section is-well">
        <div className="ams-container">
          <div className="ams-section-head">
            <div>
              <div className="ams-eyebrow">CONSOLE ARCHITECTURE ANATOMY</div>
              <h2 className="ams-section-title">中台标准页面拼装解剖</h2>
              <p className="ams-section-desc">
                从 L 型应用外壳到表格末列操作收纳，点击任意层级聚光检视组件的真实职责边界。
              </p>
            </div>
          </div>

          <div className="ams-anatomy-grid">
            {/* Left Interactive Spotlight Console Window */}
            <div className="ams-frame-card">
              <div className="ams-console-chrome">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="ams-window-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="ams-mono" style={{ color: 'var(--site-muted)' }}>
                    https://console.cloud.internal/clusters
                  </span>
                </div>
                <span className="ams-mono" style={{ color: 'var(--site-accent)', fontWeight: 600 }}>
                  当前聚光: {bp.compId}
                </span>
              </div>

              <div style={{ padding: 12, background: 'var(--site-well)' }}>
                {/* 01 MsLayout Outer L-Frame */}
                <div
                  className={`ams-anatomy-shell ${isLayout ? 'ams-zone-ring' : ''}`}
                  onClick={() => setBpKey('layout')}
                >
                  {/* 01 MsLayout Left Menu Rail */}
                  <div
                    className={isLayout ? '' : 'ams-zone-dim'}
                    style={{
                      padding: 14,
                      background: isLayout ? 'var(--site-accent-soft)' : 'var(--site-well)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      fontSize: 12,
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontWeight: 800 }}>云原生平台</span>
                        <span className="ams-mono" style={badgeStyle(isLayout)}>
                          01
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <div
                          style={{
                            padding: '6px 10px',
                            borderRadius: 6,
                            background: 'var(--site-accent)',
                            color: '#fff',
                            fontWeight: 600,
                          }}
                        >
                          集群实例
                        </div>
                        <div style={{ padding: '6px 10px', color: 'var(--site-muted)' }}>
                          虚拟专有网
                        </div>
                        <div style={{ padding: '6px 10px', color: 'var(--site-muted)' }}>
                          访问控制
                        </div>
                      </div>
                    </div>
                    <div
                      className="ams-mono"
                      style={{
                        paddingTop: 10,
                        borderTop: '1px solid var(--site-border)',
                        color: 'var(--site-muted)',
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>Menu</span>
                      <span>«</span>
                    </div>
                  </div>

                  {/* Right Side: 01 Top Breadcrumb Nav + Children Content Slot */}
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    {/* 01 MsLayout Top Breadcrumb & extraRender Nav */}
                    <div
                      className={isLayout ? '' : 'ams-zone-dim'}
                      style={{
                        padding: '10px 16px',
                        background: isLayout ? 'var(--site-accent-soft)' : 'var(--site-well)',
                        borderLeft: isLayout ? 'none' : '1px solid var(--site-border)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="ams-mono" style={badgeStyle(isLayout)}>
                          01 · Nav
                        </span>
                        <span style={{ color: 'var(--site-muted)' }}>首页 / 计算引擎 /</span>
                        <span style={{ fontWeight: 600 }}>集群实例</span>
                      </div>
                      <span
                        className="ams-mono"
                        style={{
                          padding: '2px 8px',
                          borderRadius: 6,
                          border: '1px solid var(--site-border)',
                          background: 'var(--site-surface)',
                          color: 'var(--site-muted)',
                        }}
                      >
                        extraRender: 华东一区 ▾
                      </span>
                    </div>

                    {/* MsLayout Inner L-Seam Content Slot */}
                    <div
                      style={{
                        padding: 14,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--site-surface)',
                        borderTop: `1px solid ${
                          isLayout ? 'var(--site-accent)' : 'var(--site-border)'
                        }`,
                        borderLeft: `1px solid ${
                          isLayout ? 'var(--site-accent)' : 'var(--site-border)'
                        }`,
                      }}
                    >
                      {/* 02 MsPage Container */}
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          setBpKey('page');
                        }}
                        className={isPage ? 'ams-zone-ring' : isLayout ? 'ams-zone-dim' : ''}
                        style={{
                          borderRadius: 12,
                          border: '1px solid var(--site-border)',
                          padding: 12,
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12,
                          background: isPage ? 'var(--site-accent-soft)' : 'var(--site-surface)',
                        }}
                      >
                        <div style={{ opacity: isPage ? 1 : 0.68 }}>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span className="ams-mono" style={badgeStyle(isPage)}>
                                02
                              </span>
                              <span style={{ fontSize: 13.5, fontWeight: 700 }}>
                                ← 集群实例管理
                              </span>
                              <span
                                style={{
                                  padding: '2px 8px',
                                  borderRadius: 99,
                                  fontSize: 12,
                                  background: 'rgba(16, 185, 129, 0.15)',
                                  color: '#059669',
                                  fontWeight: 600,
                                }}
                              >
                                运行正常
                              </span>
                            </div>
                            <span
                              className="ams-mono"
                              style={{ fontSize: 12, color: 'var(--site-muted)' }}
                            >
                              MsPage
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: 16,
                              paddingTop: 8,
                              marginTop: 8,
                              borderTop: '1px solid var(--site-border)',
                              fontSize: 12,
                            }}
                          >
                            <span style={{ fontWeight: 600, color: 'var(--site-accent)' }}>
                              实例列表
                            </span>
                            <span style={{ color: 'var(--site-muted)' }}>监控视图</span>
                            <span style={{ color: 'var(--site-muted)' }}>审计日志</span>
                          </div>
                        </div>

                        {/* 03 MsTable Container */}
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            setBpKey('table');
                          }}
                          className={isTable ? 'ams-zone-ring' : isActions ? '' : 'ams-zone-dim'}
                          style={{
                            borderRadius: 12,
                            border: '1px solid var(--site-border)',
                            background: 'var(--site-surface)',
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                          }}
                        >
                          <div
                            style={{
                              padding: '10px 14px',
                              borderBottom: '1px solid var(--site-border)',
                              borderTopLeftRadius: 11,
                              borderTopRightRadius: 11,
                              background: isTable ? 'var(--site-accent-soft)' : 'var(--site-well)',
                              opacity: isActions ? 0.5 : 1,
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                              fontSize: 12,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span className="ams-mono" style={badgeStyle(isTable)}>
                                03
                              </span>
                              <span className="ams-mono" style={{ fontWeight: 600 }}>
                                MsTable
                              </span>
                              <span
                                style={{
                                  padding: '2px 8px',
                                  borderRadius: 6,
                                  border: '1px solid var(--site-border)',
                                  background: 'var(--site-surface)',
                                  color: 'var(--site-muted)',
                                }}
                              >
                                筛选: 实例名 / 状态
                              </span>
                            </div>
                            <span
                              style={{
                                padding: '4px 10px',
                                borderRadius: 6,
                                background: 'var(--site-accent)',
                                color: '#fff',
                                fontWeight: 600,
                              }}
                            >
                              + 新建实例
                            </span>
                          </div>

                          {/* Data Columns + 04 MsActions Last Column */}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: '7fr 5fr',
                              flex: 1,
                              fontSize: 12,
                            }}
                          >
                            <div
                              style={{
                                padding: 12,
                                borderRight: '1px solid var(--site-border)',
                                opacity: isActions ? 0.45 : 1,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                gap: 10,
                              }}
                            >
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: '5fr 3fr 4fr',
                                  paddingBottom: 6,
                                  borderBottom: '1px solid var(--site-border)',
                                  color: 'var(--site-muted)',
                                  fontWeight: 500,
                                }}
                              >
                                <span>实例名称</span>
                                <span>状态</span>
                                <span>私网 IP</span>
                              </div>
                              <div
                                className="ams-mono"
                                style={{ display: 'grid', gridTemplateColumns: '5fr 3fr 4fr' }}
                              >
                                <span style={{ fontWeight: 600 }}>k8s-prod-01</span>
                                <span style={{ color: '#10b981', fontFamily: 'var(--ams-sans)' }}>
                                  ● 运行
                                </span>
                                <span style={{ color: 'var(--site-muted)' }}>10.0.1.12</span>
                              </div>
                              <div
                                className="ams-mono"
                                style={{ display: 'grid', gridTemplateColumns: '5fr 3fr 4fr' }}
                              >
                                <span style={{ fontWeight: 600 }}>k8s-prod-02</span>
                                <span style={{ color: '#0ea5e9', fontFamily: 'var(--ams-sans)' }}>
                                  ● 启动
                                </span>
                                <span style={{ color: 'var(--site-muted)' }}>10.0.1.18</span>
                              </div>
                            </div>

                            {/* 04 MsActions Inset in Last Column */}
                            <div
                              style={{ padding: 6, display: 'flex' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setBpKey('actions');
                              }}
                            >
                              <div
                                className={isActions ? 'ams-zone-ring' : ''}
                                style={{
                                  width: '100%',
                                  padding: 8,
                                  borderRadius: 8,
                                  border: '1px solid transparent',
                                  background: isActions ? 'var(--site-accent-soft)' : 'transparent',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  justifyContent: 'space-between',
                                  gap: 8,
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    paddingBottom: 6,
                                    borderBottom: '1px solid var(--site-border)',
                                  }}
                                >
                                  <span style={{ color: 'var(--site-muted)', fontWeight: 600 }}>
                                    操作
                                  </span>
                                  <span className="ams-mono" style={badgeStyle(isActions)}>
                                    04
                                  </span>
                                </div>
                                <div style={{ color: 'var(--site-accent)', fontWeight: 500 }}>
                                  编辑 · 扩容 ·{' '}
                                  <span style={{ color: 'var(--site-muted)' }}>更多 ▾</span>
                                </div>
                                <div style={{ color: 'var(--site-accent)', fontWeight: 500 }}>
                                  编辑 · 扩容 ·{' '}
                                  <span style={{ color: 'var(--site-muted)' }}>更多 ▾</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Step Selector + Code Inspector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="ams-bp-selector-grid">
                {(Object.entries(BLUEPRINT_LAYERS) as [BlueprintKey, typeof bp][]).map(
                  ([key, item]) => {
                    const active = bpKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`ams-bp-card ${active ? 'is-active' : ''}`}
                        onClick={() => setBpKey(key)}
                      >
                        <div
                          className="ams-mono"
                          style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}
                        >
                          <span
                            style={{
                              fontWeight: 700,
                              color: active ? 'var(--site-accent)' : 'var(--site-muted)',
                            }}
                          >
                            {item.num}
                          </span>
                          <span style={{ fontWeight: 700 }}>{item.compId}</span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--site-muted)', marginTop: 4 }}>
                          {item.name.split('·')[1].trim()}
                        </div>
                      </button>
                    );
                  },
                )}
              </div>

              <div
                style={{
                  borderRadius: 16,
                  padding: 20,
                  background: 'var(--site-surface)',
                  border: '1px solid var(--site-border)',
                  boxShadow: 'var(--site-shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{bp.name}</h3>
                  <p
                    style={{
                      margin: '6px 0 0',
                      fontSize: 13.5,
                      lineHeight: 1.6,
                      color: 'var(--site-muted)',
                    }}
                  >
                    {bp.desc}
                  </p>
                </div>

                <pre
                  className="ams-mono"
                  style={{
                    margin: 0,
                    padding: 16,
                    borderRadius: 12,
                    background: 'var(--site-code-bg)',
                    color: 'var(--site-code-fg)',
                    fontSize: 12,
                    lineHeight: 1.6,
                    overflowX: 'auto',
                  }}
                >
                  <code>{bp.code}</code>
                </pre>

                <div
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <Link
                    to={bp.link}
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: 'var(--site-accent)',
                      textDecoration: 'none',
                    }}
                  >
                    查阅 {bp.compId} 完整文档 →
                  </Link>
                  <button
                    type="button"
                    className="ams-pill-btn"
                    onClick={() => copyText(bp.code, '已复制代码片段')}
                  >
                    复制代码
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Curated Flagship Component Gallery */}
      <section className="ams-section">
        <div className="ams-container">
          <div className="ams-section-head">
            <div>
              <div className="ams-eyebrow">FLAGSHIP SPECIMENS</div>
              <h2 className="ams-section-title">核心业务组件矩阵</h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link
                to="/components"
                className="ams-cta-secondary"
                style={{ height: 36, fontSize: 12.5 }}
              >
                全部 19 个业务组件 →
              </Link>
              <Link
                to="/fields"
                className="ams-cta-secondary"
                style={{ height: 36, fontSize: 12.5 }}
              >
                全部 28 个字段原语 →
              </Link>
            </div>
          </div>

          <div className="ams-specimens-grid">
            {SPOTLIGHT_IDS.map((id) => {
              const item = COMPONENT_CATALOG.find((c) => c.id === id);
              if (!item) return null;
              return (
                <Link key={item.id} to={item.link} className="ams-specimen-card">
                  <div className="ams-thumb-stage">
                    <SpecimenArtwork id={item.id} />
                  </div>
                  <div className="ams-specimen-body">
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <span
                          className="ams-mono ams-specimen-id"
                          style={{ fontSize: 16, fontWeight: 700, transition: 'color 0.16s ease' }}
                        >
                          {item.id}
                        </span>
                        <span style={{ fontSize: 12, color: 'var(--site-muted)' }}>
                          {item.cn} ↗
                        </span>
                      </div>
                      <p
                        style={{
                          margin: '8px 0 0',
                          fontSize: 13.5,
                          lineHeight: 1.6,
                          color: 'var(--site-muted)',
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                    <div className="ams-specimen-tags">
                      {item.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 4: Closing High-Contrast Brand Callout */}
      <section className="ams-closing-cta">
        <div className="ams-container ams-closing-inner">
          <div style={{ maxWidth: 640 }}>
            <div
              className="ams-mono"
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#38bdf8',
                marginBottom: 10,
              }}
            >
              READY FOR ANTD 6
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(24px, 2.5vw, 36px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.35,
                color: 'var(--site-cta-fg)',
              }}
            >
              把样板代码交给契约，把精力留给业务创新。
            </h2>
            <p
              style={{
                margin: '12px 0 0',
                fontSize: 15,
                lineHeight: 1.65,
                color: 'var(--site-cta-muted)',
              }}
            >
              当前处于 Beta 预览阶段{' '}
              <code className="ams-mono" style={{ color: '#7dd3fc' }}>
                antd-neo@1.0.0-beta.1
              </code>
              ，全面拥抱 Ant Design 6 Token 体系与完整 TypeScript 类型推导。
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link
              to="/guide/install"
              className="ams-cta-primary"
              style={{
                height: 44,
                padding: '0 24px',
                background: 'var(--site-accent)',
                boxShadow: '0 8px 20px -4px rgba(0, 102, 255, 0.45)',
              }}
            >
              阅读快速上手指南
            </Link>
            <Link
              to="/spec/intro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 44,
                padding: '0 20px',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.34)',
                background: 'rgba(255, 255, 255, 0.06)',
                color: 'var(--site-cta-fg)',
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              体验实时换肤
            </Link>
          </div>
        </div>
      </section>

      {toastText ? (
        <div className="ams-toast" role="status">
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 99,
              background: 'var(--site-accent)',
            }}
          />
          <span>{toastText}</span>
        </div>
      ) : null}
    </div>
  );
}
