import React, { memo } from 'react';

export interface CatalogMetaItem {
  id: string;
  cn: string;
  group: string;
  desc: string;
  tags: string[];
  link: string;
  valueType?: string;
}

export const COMPONENT_CATALOG: CatalogMetaItem[] = [
  {
    id: 'MsLayout',
    cn: '应用外壳',
    group: '布局',
    desc: '整合左侧多级菜单与顶部面包屑导航栏的 L 型控制台布局外壳',
    tags: ['Sidebar + Nav', 'extraRender'],
    link: '/components/ms-layout',
  },
  {
    id: 'MsPage',
    cn: '页面容器',
    group: '布局',
    desc: '统一承载页头标题、状态徽标、Tabs 页签与子区块间距',
    tags: ['SubPage', 'Tabs'],
    link: '/components/ms-page',
  },
  {
    id: 'MsTitle',
    cn: '区块标题',
    group: '布局',
    desc: '提供渐变、旗帜、色块与常规四种标准化区块标题',
    tags: ['gradient', 'flag'],
    link: '/components/ms-title',
  },
  {
    id: 'MsForm',
    cn: '多态表单',
    group: '数据录入',
    desc: 'Schema 驱动表单引擎，一键切换普通、弹窗与抽屉形态',
    tags: ['ModalForm', 'StepsForm'],
    link: '/components/ms-form',
  },
  {
    id: 'MsField',
    cn: '原子字段',
    group: '数据录入',
    desc: '按 valueType 独立渲染任意字段控件，内置读写双态',
    tags: ['edit / read', 'setField'],
    link: '/components/ms-field',
  },
  {
    id: 'MsTable',
    cn: '查询表格',
    group: '数据展示',
    desc: '一份列配置同步生成筛选栏与表格，自动同步 URL 参数',
    tags: ['query', 'syncToUrl'],
    link: '/components/ms-table',
  },
  {
    id: 'MsDescriptions',
    cn: '详情描述',
    group: '数据展示',
    desc: '复用表单列配置的详情视图，内置字段级弹窗行内编辑',
    tags: ['editable', 'copyable'],
    link: '/components/ms-descriptions',
  },
  {
    id: 'MsSearch',
    cn: '独立检索',
    group: '数据展示',
    desc: '解耦自表格的纯查询过滤栏，适配卡片流与图表视图',
    tags: ['query', 'filter'],
    link: '/components/ms-search',
  },
  {
    id: 'MsStatus',
    cn: '状态指示',
    group: '数据展示',
    desc: '五种语义色彩的状态圆点与标签，强化列表运行态辨识',
    tags: ['success', 'processing'],
    link: '/components/ms-status',
  },
  {
    id: 'MsModal',
    cn: '模态弹窗',
    group: '反馈',
    desc: '内置异步确认加载态与显隐解耦的企业级标准弹窗',
    tags: ['Promise', 'onOk'],
    link: '/components/ms-modal',
  },
  {
    id: 'MsDrawer',
    cn: '侧滑抽屉',
    group: '反馈',
    desc: '对齐弹窗底部交互契约的抽屉容器，支持双栏详情布局',
    tags: ['DualColumn', 'footer'],
    link: '/components/ms-drawer',
  },
  {
    id: 'MsConfirm',
    cn: '二次确认',
    group: '反馈',
    desc: '面向销毁、停用等高危动作的标准化二次确认对话框',
    tags: ['danger', 'async'],
    link: '/components/ms-confirm',
  },
  {
    id: 'MsEmpty',
    cn: '空态引导',
    group: '反馈',
    desc: '在缺省插画基础上集成主次操作按钮，构建业务闭环',
    tags: ['actions', 'fallback'],
    link: '/components/ms-empty',
  },
  {
    id: 'MsActions',
    cn: '操作收纳',
    group: '操作',
    desc: '表格末列操作区，按阈值折叠多余按钮并内置确认提示',
    tags: ['limit', 'confirmProps'],
    link: '/components/ms-actions',
  },
  {
    id: 'MsCopy',
    cn: '剪贴复制',
    group: '操作',
    desc: '轻量行内文本一键复制触发器，内置即时悬浮状态反馈',
    tags: ['clipboard', 'tooltip'],
    link: '/components/ms-copy',
  },
  {
    id: 'MsIcon',
    cn: '通用图标',
    group: '通用',
    desc: '提炼自高频中台操作场景的统一线性与面性矢量图标库',
    tags: ['@jaytam/icons'],
    link: '/components/ms-icon',
  },
  {
    id: 'MsIconFont',
    cn: '业务图标',
    group: '通用',
    desc: '对接外部 Iconfont 脚本的业务导航与专属菜单图标',
    tags: ['scriptUrl'],
    link: '/components/ms-icon-font',
  },
  {
    id: 'MsSvg',
    cn: '本地矢量',
    group: '通用',
    desc: '零运行时开销的本地 SVG 包装器，自动对齐字号基线',
    tags: ['inline-svg'],
    link: '/components/ms-svg',
  },
  {
    id: 'MsConfigProvider',
    cn: '全局配置',
    group: '通用',
    desc: '统一注入 Antd 6 主题 Token、国际化与接口解包契约',
    tags: ['getAntdTheme', 'postRes'],
    link: '/components/ms-config-provider',
  },
];

export const FIELD_CATALOG: CatalogMetaItem[] = [
  {
    id: 'MsText',
    valueType: 'text',
    cn: '单行文本',
    group: '输入',
    desc: '标准单行文本录入，只读态自动支持省略与一键复制',
    tags: ["'text'", 'edit / read'],
    link: '/fields/ms-text',
  },
  {
    id: 'MsTextArea',
    valueType: 'textArea',
    cn: '多行文本',
    group: '输入',
    desc: '多行文本域录入控件，内置自适应高度与字数统计',
    tags: ["'textArea'", 'edit / read'],
    link: '/fields/ms-text-area',
  },
  {
    id: 'MsDigit',
    valueType: 'digit',
    cn: '纯数字',
    group: '输入',
    desc: '支持前后缀单位槽（如 GB / Mbps）的纯数值字段',
    tags: ["'digit'", 'suffixRender'],
    link: '/fields/ms-digit',
  },
  {
    id: 'MsInputNumber',
    valueType: 'number',
    cn: '步进数字',
    group: '输入',
    desc: '带步进器、精度控制与极值范围校验的数值输入框',
    tags: ["'number'", 'precision'],
    link: '/fields/ms-input-number',
  },
  {
    id: 'MsPassword',
    valueType: 'password',
    cn: '密码密钥',
    group: '输入',
    desc: '支持明暗文切换展示的密码与 AccessKey 密钥字段',
    tags: ["'password'", 'masked'],
    link: '/fields/ms-password',
  },
  {
    id: 'MsIp',
    valueType: 'ip',
    cn: 'IP / CIDR',
    group: '输入',
    desc: '四段式 IPv4 与子网掩码输入，内置跳段与网段校验',
    tags: ["'ip'", 'CIDR 校验'],
    link: '/fields/ms-ip',
  },
  {
    id: 'MsCodeEditor',
    valueType: 'codeEditor',
    cn: '代码编辑',
    group: '输入',
    desc: '基于 Monaco 内核的代码编辑器，支持 YAML 与 JSON',
    tags: ["'codeEditor'", 'Monaco'],
    link: '/fields/ms-code-editor',
  },
  {
    id: 'MsDiffEditor',
    valueType: 'diffEditor',
    cn: '差异对比',
    group: '输入',
    desc: '双栏配置版本 Diff 对比视图，直观高亮增删改配置',
    tags: ["'diffEditor'", 'Diff 审计'],
    link: '/fields/ms-diff-editor',
  },
  {
    id: 'MsRichText',
    valueType: 'richText',
    cn: '富文本',
    group: '输入',
    desc: '集成富文本编辑工具栏与安全消毒的只读 HTML 渲染',
    tags: ["'richText'", 'HTML'],
    link: '/fields/ms-rich-text',
  },
  {
    id: 'MsSelect',
    valueType: 'select',
    cn: '下拉选择',
    group: '选择',
    desc: '支持 valueEnum 状态色点映射与远程异步数据源加载',
    tags: ["'select'", 'request'],
    link: '/fields/ms-select',
  },
  {
    id: 'MsPaginationSelect',
    valueType: 'paginationSelect',
    cn: '分页下拉',
    group: '选择',
    desc: '面向海量资源列表的远程搜索与分页加载下拉选择器',
    tags: ["'paginationSelect'", 'request'],
    link: '/fields/ms-pagination-select',
  },
  {
    id: 'MsRadio',
    valueType: 'radio',
    cn: '单选按钮',
    group: '选择',
    desc: '支持常规单选与分段按钮形态，共享枚举与远程数据',
    tags: ["'radio'", 'valueEnum'],
    link: '/fields/ms-radio',
  },
  {
    id: 'MsCheckbox',
    valueType: 'checkbox',
    cn: '多选组合',
    group: '选择',
    desc: '支持多选、全选联动，只读态自动还原枚举标签文案',
    tags: ["'checkbox'", 'valueEnum'],
    link: '/fields/ms-checkbox',
  },
  {
    id: 'MsSwitch',
    valueType: 'switch',
    cn: '布尔开关',
    group: '选择',
    desc: '轻量布尔状态切换，只读态自动映射为开启或关闭文案',
    tags: ["'switch'", 'boolean'],
    link: '/fields/ms-switch',
  },
  {
    id: 'MsCascader',
    valueType: 'cascader',
    cn: '级联选择',
    group: '选择',
    desc: '多层级路径联动选择控件，支持按需异步加载子节点',
    tags: ["'cascader'", 'request'],
    link: '/fields/ms-cascader',
  },
  {
    id: 'MsTreeSelect',
    valueType: 'treeSelect',
    cn: '树形选择',
    group: '选择',
    desc: '适配组织架构与资源目录树的单选及多选下拉选择器',
    tags: ["'treeSelect'", 'treeData'],
    link: '/fields/ms-tree-select',
  },
  {
    id: 'MsAutoComplete',
    valueType: 'autoComplete',
    cn: '自动补全',
    group: '选择',
    desc: '兼具自由文本输入与远程候选词联想的智能补全控件',
    tags: ["'autoComplete'", 'request'],
    link: '/fields/ms-auto-complete',
  },
  {
    id: 'MsUpload',
    valueType: 'upload',
    cn: '文件上传',
    group: '选择',
    desc: '支持点击与拖拽上传，内置多格式文档图标与体积校验',
    tags: ["'upload'", 'dragger'],
    link: '/fields/ms-upload',
  },
  {
    id: 'MsDate',
    valueType: 'date',
    cn: '日期选择',
    group: '时间',
    desc: '标准化日期选择与格式转换，兼容时间戳与日期文本',
    tags: ["'date'", 'YYYY-MM-DD'],
    link: '/fields/ms-date',
  },
  {
    id: 'MsDateRange',
    valueType: 'dateRange',
    cn: '日期区间',
    group: '时间',
    desc: '起止日期范围选择，查询时可自动拆解为起止双字段',
    tags: ["'dateRange'", 'range'],
    link: '/fields/ms-date-range',
  },
  {
    id: 'MsTime',
    valueType: 'time',
    cn: '时间选择',
    group: '时间',
    desc: '时分秒时间点录入控件，统一编辑态与只读展示格式',
    tags: ["'time'", 'HH:mm:ss'],
    link: '/fields/ms-time',
  },
  {
    id: 'MsTimeRange',
    valueType: 'timeRange',
    cn: '时间区间',
    group: '时间',
    desc: '起止时间窗口选择，适用于备份窗口与运维变更时段',
    tags: ["'timeRange'", 'range'],
    link: '/fields/ms-time-range',
  },
  {
    id: 'MsGroup',
    valueType: 'group',
    cn: '水平分组',
    group: '分组',
    desc: '将关联字段横向归组排版，统一管理区块标题与间距',
    tags: ["'group'", 'columns'],
    link: '/fields/ms-group',
  },
  {
    id: 'MsCollapse',
    valueType: 'collapse',
    cn: '折叠分组',
    group: '分组',
    desc: '支持默认收起低频高级参数的可折叠面板式表单容器',
    tags: ["'collapse'", 'panel'],
    link: '/fields/ms-collapse',
  },
  {
    id: 'MsFormList',
    valueType: 'formList',
    cn: '动态列表',
    group: '列表',
    desc: '支持动态增删改排与跨行字段联动的数组型表单容器',
    tags: ["'formList'", 'array'],
    link: '/fields/ms-form-list',
  },
  {
    id: 'MsFormTable',
    valueType: 'formTable',
    cn: '内嵌编辑表',
    group: '列表',
    desc: '表单内嵌二维可编辑数据表格，支持单元格实时校验',
    tags: ["'formTable'", 'editable'],
    link: '/fields/ms-form-table',
  },
  {
    id: 'MsFormTabs',
    valueType: 'formTabs',
    cn: '页签表单组',
    group: '列表',
    desc: '以可增删 Tabs 页签承载多套同构子表单（如多环境）',
    tags: ["'formTabs'", 'tabs'],
    link: '/fields/ms-form-tabs',
  },
  {
    id: 'MsRulesConfig',
    valueType: 'rulesConfig',
    cn: '规则编排器',
    group: '列表',
    desc: '可视化与/或逻辑树编排器，面向告警与策略路由场景',
    tags: ["'rulesConfig'", 'AND / OR'],
    link: '/fields/ms-rules-config',
  },
];

const ALL_CATALOG = [...COMPONENT_CATALOG, ...FIELD_CATALOG];

export function resolveCatalogMeta(keyOrLink: string): CatalogMetaItem | undefined {
  const clean = keyOrLink.replace(/\/+$/, '').trim();
  const lower = clean.toLowerCase();
  const baseSlug = lower.split('/').pop() || lower;

  return ALL_CATALOG.find((item) => {
    if (item.id.toLowerCase() === lower) return true;
    if (item.valueType && item.valueType.toLowerCase() === lower) return true;
    if (item.link.toLowerCase() === lower) return true;
    if (item.link.toLowerCase().endsWith(`/${baseSlug}`)) return true;
    return false;
  });
}

function normalizeArtworkKey(raw: string): string {
  const meta = resolveCatalogMeta(raw);
  if (meta) {
    return meta.valueType || meta.id;
  }
  const token = raw.split(/\s+/)[0].replace(/\/+$/, '');
  const map: Record<string, string> = {
    textarea: 'textArea',
    inputnumber: 'number',
    code: 'codeEditor',
    diff: 'diffEditor',
  };
  return map[token.toLowerCase()] || token;
}

function getArtworkInnerSvg(rawId: string): string {
  const key = normalizeArtworkKey(rawId);
  const stroke = 'stroke="currentColor" stroke-opacity="0.17" stroke-width="1.2"';
  const fillMuted = 'fill="currentColor" fill-opacity="0.14"';
  const fillPlate = 'fill="var(--site-surface)"';
  const blue = 'var(--site-accent)';

  switch (key) {
    case 'MsTable':
      return `
        <rect x="14" y="10" width="152" height="76" rx="7" ${fillPlate} ${stroke}/>
        <rect x="22" y="18" width="42" height="9" rx="2.5" ${fillMuted}/>
        <rect x="68" y="18" width="36" height="9" rx="2.5" ${fillMuted}/>
        <rect x="132" y="18" width="26" height="9" rx="2.5" fill="${blue}"/>
        <line x1="14" y1="33" x2="166" y2="33" ${stroke}/>
        <rect x="22" y="40" width="32" height="4.5" rx="2.25" ${fillMuted}/>
        <circle cx="72" cy="42.2" r="2.8" fill="#10B981"/><rect x="79" y="40" width="26" height="4.5" rx="2.25" ${fillMuted}/>
        <rect x="134" y="40" width="22" height="4.5" rx="2.25" fill="${blue}" fill-opacity="0.55"/>
        <rect x="22" y="53" width="38" height="4.5" rx="2.25" ${fillMuted}/>
        <circle cx="72" cy="55.2" r="2.8" fill="${blue}"/><rect x="79" y="53" width="22" height="4.5" rx="2.25" ${fillMuted}/>
        <rect x="134" y="53" width="22" height="4.5" rx="2.25" fill="${blue}" fill-opacity="0.55"/>
        <rect x="22" y="66" width="34" height="4.5" rx="2.25" ${fillMuted}/>
        <circle cx="72" cy="68.2" r="2.8" fill="#EF4444"/><rect x="79" y="66" width="28" height="4.5" rx="2.25" ${fillMuted}/>
        <rect x="134" y="66" width="22" height="4.5" rx="2.25" fill="${blue}" fill-opacity="0.55"/>
      `;
    case 'MsForm':
      return `
        <rect x="24" y="10" width="132" height="76" rx="7" ${fillPlate} ${stroke}/>
        <rect x="36" y="20" width="24" height="4" rx="2" ${fillMuted}/>
        <rect x="36" y="27" width="108" height="12" rx="3.5" ${stroke}/>
        <rect x="36" y="45" width="30" height="4" rx="2" ${fillMuted}/>
        <rect x="36" y="52" width="108" height="12" rx="3.5" stroke="${blue}" stroke-width="1.3" fill="${blue}" fill-opacity="0.06"/>
        <rect x="114" y="70" width="30" height="9" rx="3" fill="${blue}"/>
        <rect x="84" y="70" width="24" height="9" rx="3" ${fillMuted}/>
      `;
    case 'MsDescriptions':
      return `
        <rect x="16" y="14" width="148" height="68" rx="7" ${fillPlate} ${stroke}/>
        <line x1="16" y1="37" x2="164" y2="37" ${stroke}/><line x1="16" y1="59" x2="164" y2="59" ${stroke}/>
        <line x1="70" y1="14" x2="70" y2="82" ${stroke}/>
        <rect x="24" y="23" width="34" height="5" rx="2.5" ${fillMuted}/><rect x="80" y="23" width="56" height="5" rx="2.5" ${fillMuted}/>
        <rect x="24" y="45" width="28" height="5" rx="2.5" ${fillMuted}/><circle cx="84" cy="47.5" r="3" fill="#10B981"/><rect x="91" y="45" width="34" height="5" rx="2.5" ${fillMuted}/>
        <rect x="142" y="43" width="14" height="9" rx="2.5" fill="${blue}" fill-opacity="0.2"/>
        <rect x="24" y="68" width="36" height="5" rx="2.5" ${fillMuted}/><rect x="80" y="68" width="64" height="5" rx="2.5" ${fillMuted}/>
      `;
    case 'MsLayout':
      return `
        <rect x="14" y="12" width="152" height="72" rx="7" ${fillPlate} ${stroke}/>
        <path d="M14 19C14 15.134 17.134 12 21 12H52V84H21C17.134 84 14 80.866 14 77V19Z" fill="${blue}" fill-opacity="0.1"/>
        <path d="M52 12H159C162.866 12 166 15.134 166 19V28H52V12Z" fill="${blue}" fill-opacity="0.06"/>
        <line x1="52" y1="12" x2="52" y2="84" ${stroke}/>
        <line x1="52" y1="28" x2="166" y2="28" ${stroke}/>
        <rect x="20" y="21" width="24" height="6" rx="2" fill="${blue}"/>
        <rect x="20" y="33" width="20" height="4" rx="2" ${fillMuted}/>
        <rect x="20" y="42" width="24" height="4" rx="2" ${fillMuted}/>
        <rect x="20" y="51" width="18" height="4" rx="2" ${fillMuted}/>
        <rect x="60" y="18" width="46" height="4.5" rx="2.25" fill="${blue}" fill-opacity="0.65"/>
        <rect x="134" y="17" width="24" height="6" rx="2" ${fillMuted}/>
        <rect x="60" y="36" width="96" height="40" rx="4" ${stroke}/>
      `;
    case 'MsPage':
      return `
        <rect x="16" y="12" width="148" height="72" rx="7" ${fillPlate} ${stroke}/>
        <rect x="24" y="19" width="46" height="6" rx="3" fill="${blue}" fill-opacity="0.8"/>
        <circle cx="78" cy="22" r="3" fill="#10B981"/>
        <line x1="24" y1="31" x2="156" y2="31" ${stroke}/>
        <rect x="24" y="37" width="132" height="18" rx="4" fill="currentColor" fill-opacity="0.04" ${stroke}/>
        <rect x="24" y="59" width="63" height="18" rx="4" fill="currentColor" fill-opacity="0.04" ${stroke}/>
        <rect x="93" y="59" width="63" height="18" rx="4" fill="currentColor" fill-opacity="0.04" ${stroke}/>
      `;
    case 'MsTitle':
      return `
        <rect x="20" y="16" width="140" height="64" rx="7" ${fillPlate} ${stroke}/>
        <rect x="30" y="26" width="4" height="13" rx="2" fill="${blue}"/>
        <rect x="40" y="29" width="54" height="7" rx="3.5" ${fillMuted}/>
        <rect x="30" y="50" width="76" height="16" rx="4" fill="${blue}" fill-opacity="0.1"/>
        <rect x="36" y="55" width="48" height="6" rx="3" fill="${blue}"/>
      `;
    case 'MsActions':
      return `
        <rect x="18" y="24" width="144" height="48" rx="8" ${fillPlate} ${stroke}/>
        <rect x="28" y="39" width="28" height="18" rx="4" fill="${blue}" fill-opacity="0.12"/>
        <rect x="35" y="46" width="14" height="4" rx="2" fill="${blue}"/>
        <rect x="62" y="39" width="28" height="18" rx="4" fill="${blue}" fill-opacity="0.12"/>
        <rect x="69" y="46" width="14" height="4" rx="2" fill="${blue}"/>
        <rect x="96" y="39" width="54" height="18" rx="4" ${stroke}/>
        <circle cx="115" cy="48" r="2" fill="currentColor" fill-opacity="0.5"/>
        <circle cx="123" cy="48" r="2" fill="currentColor" fill-opacity="0.5"/>
        <circle cx="131" cy="48" r="2" fill="currentColor" fill-opacity="0.5"/>
      `;
    case 'MsModal':
    case 'MsConfirm':
      return `
        <rect x="14" y="12" width="152" height="72" rx="7" fill="currentColor" fill-opacity="0.05"/>
        <rect x="34" y="20" width="112" height="56" rx="7" ${fillPlate} stroke="${blue}" stroke-opacity="0.45" stroke-width="1.3"/>
        <circle cx="48" cy="32" r="4.5" fill="${key === 'MsConfirm' ? '#F59E0B' : blue}"/>
        <rect x="58" y="29.5" width="48" height="5" rx="2.5" ${fillMuted}/>
        <rect x="44" y="44" width="84" height="4.5" rx="2.25" ${fillMuted}/>
        <rect x="108" y="59" width="28" height="9" rx="3" fill="${
          key === 'MsConfirm' ? '#EF4444' : blue
        }"/>
        <rect x="76" y="59" width="26" height="9" rx="3" ${fillMuted}/>
      `;
    case 'MsDrawer':
      return `
        <rect x="14" y="12" width="152" height="72" rx="7" fill="currentColor" fill-opacity="0.05" ${stroke}/>
        <path d="M92 12H159C162.866 12 166 15.134 166 19V77C166 80.866 162.866 84 159 84H92V12Z" ${fillPlate} stroke="${blue}" stroke-opacity="0.45" stroke-width="1.3"/>
        <rect x="102" y="22" width="38" height="5" rx="2.5" ${fillMuted}/>
        <rect x="102" y="36" width="52" height="10" rx="3" ${stroke}/>
        <rect x="102" y="51" width="52" height="10" rx="3" ${stroke}/>
        <rect x="130" y="68" width="24" height="8" rx="2.5" fill="${blue}"/>
      `;
    case 'MsSearch':
      return `
        <rect x="16" y="26" width="148" height="44" rx="8" ${fillPlate} ${stroke}/>
        <rect x="26" y="39" width="42" height="18" rx="4" ${stroke}/>
        <rect x="74" y="39" width="42" height="18" rx="4" ${stroke}/>
        <rect x="124" y="39" width="30" height="18" rx="4" fill="${blue}"/>
      `;
    case 'MsStatus':
      return `
        <rect x="26" y="20" width="128" height="56" rx="8" ${fillPlate} ${stroke}/>
        <circle cx="46" cy="36" r="4" fill="#10B981"/><rect x="56" y="33.5" width="32" height="5" rx="2.5" ${fillMuted}/>
        <circle cx="104" cy="36" r="4" fill="${blue}"/><rect x="114" y="33.5" width="28" height="5" rx="2.5" ${fillMuted}/>
        <circle cx="46" cy="58" r="4" fill="#F59E0B"/><rect x="56" y="55.5" width="32" height="5" rx="2.5" ${fillMuted}/>
        <circle cx="104" cy="58" r="4" fill="#EF4444"/><rect x="114" y="55.5" width="28" height="5" rx="2.5" ${fillMuted}/>
      `;
    case 'MsField':
      return `
        <rect x="22" y="18" width="136" height="26" rx="6" ${fillPlate} stroke="${blue}" stroke-width="1.3"/>
        <rect x="32" y="28.5" width="60" height="5" rx="2.5" fill="${blue}" fill-opacity="0.65"/>
        <rect x="22" y="52" width="136" height="26" rx="6" ${fillPlate} ${stroke}/>
        <circle cx="35" cy="65" r="3.5" fill="#10B981"/>
        <rect x="44" y="62.5" width="54" height="5" rx="2.5" ${fillMuted}/>
      `;
    case 'MsCopy':
      return `
        <rect x="26" y="28" width="128" height="40" rx="8" ${fillPlate} ${stroke}/>
        <rect x="38" y="45" width="68" height="6" rx="3" ${fillMuted}/>
        <rect x="120" y="38" width="20" height="20" rx="5" fill="${blue}" fill-opacity="0.14" stroke="${blue}" stroke-width="1.2"/>
        <path d="M126 48.5L129 51.5L134.5 45.5" stroke="${blue}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    case 'MsEmpty':
      return `
        <rect x="24" y="14" width="132" height="68" rx="8" ${fillPlate} ${stroke}/>
        <circle cx="90" cy="36" r="11" fill="${blue}" fill-opacity="0.12" stroke="${blue}" stroke-width="1.2"/>
        <rect x="66" y="53" width="48" height="4.5" rx="2.25" ${fillMuted}/>
        <rect x="74" y="64" width="32" height="9" rx="3" fill="${blue}"/>
      `;
    case 'MsIcon':
      return `
        <rect x="28" y="18" width="56" height="26" rx="6" ${fillPlate} ${stroke}/>
        <circle cx="56" cy="31" r="6" stroke="${blue}" stroke-width="1.6"/>
        <rect x="96" y="18" width="56" height="26" rx="6" ${fillPlate} stroke="${blue}" stroke-opacity="0.45" stroke-width="1.2"/>
        <path d="M124 24L130 31L124 38L118 31L124 24Z" fill="${blue}"/>
        <rect x="28" y="52" width="56" height="26" rx="6" ${fillPlate} ${stroke}/>
        <rect x="50" y="59" width="12" height="12" rx="3" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
        <rect x="96" y="52" width="56" height="26" rx="6" ${fillPlate} ${stroke}/>
        <path d="M118 65H130M124 59V71" stroke="${blue}" stroke-width="1.8" stroke-linecap="round"/>
      `;
    case 'MsIconFont':
      return `
        <rect x="24" y="18" width="132" height="60" rx="8" ${fillPlate} ${stroke}/>
        <rect x="36" y="30" width="36" height="36" rx="8" fill="${blue}" fill-opacity="0.12" stroke="${blue}" stroke-width="1.3"/>
        <path d="M49 54L54 40L59 54M50.8 50H57.2" stroke="${blue}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="84" y="34" width="56" height="6" rx="3" ${fillMuted}/>
        <rect x="84" y="46" width="42" height="5" rx="2.5" fill="${blue}" fill-opacity="0.55"/>
        <rect x="84" y="57" width="48" height="4" rx="2" ${fillMuted}/>
      `;
    case 'MsSvg':
      return `
        <rect x="24" y="16" width="132" height="64" rx="8" ${fillPlate} ${stroke}/>
        <path d="M52 58C52 38 128 38 128 58" stroke="${blue}" stroke-width="1.6" stroke-dasharray="3 3"/>
        <line x1="52" y1="38" x2="128" y2="38" stroke="${blue}" stroke-opacity="0.45" stroke-width="1.2"/>
        <circle cx="52" cy="38" r="3.5" fill="${blue}"/>
        <circle cx="128" cy="38" r="3.5" fill="${blue}"/>
        <rect x="86" y="39" width="8" height="8" rx="2" ${fillPlate} stroke="${blue}" stroke-width="1.5"/>
        <circle cx="52" cy="58" r="4" ${fillPlate} stroke="${blue}" stroke-width="1.6"/>
        <circle cx="128" cy="58" r="4" ${fillPlate} stroke="${blue}" stroke-width="1.6"/>
      `;
    case 'MsConfigProvider':
      return `
        <rect x="22" y="16" width="136" height="64" rx="8" ${fillPlate} ${stroke}/>
        <circle cx="44" cy="36" r="7" fill="${blue}"/>
        <circle cx="64" cy="36" r="7" fill="#06B6D4"/>
        <circle cx="84" cy="36" r="7" fill="#10B981"/>
        <rect x="104" y="31" width="40" height="10" rx="5" fill="${blue}" fill-opacity="0.14" stroke="${blue}" stroke-width="1.2"/>
        <line x1="36" y1="58" x2="144" y2="58" ${stroke}/>
        <circle cx="96" cy="58" r="5.5" ${fillPlate} stroke="${blue}" stroke-width="1.8"/>
      `;
    case 'text':
    case 'password':
      return `
        <rect x="22" y="30" width="136" height="36" rx="7" ${fillPlate} stroke="${blue}" stroke-opacity="0.5" stroke-width="1.3"/>
        ${
          key === 'password'
            ? `<circle cx="40" cy="48" r="3" fill="${blue}"/><circle cx="52" cy="48" r="3" fill="${blue}"/><circle cx="64" cy="48" r="3" fill="${blue}"/><circle cx="76" cy="48" r="3" fill="${blue}"/><circle cx="140" cy="48" r="4.5" ${stroke}/>`
            : `<rect x="34" y="45" width="68" height="6" rx="3" ${fillMuted}/><line x1="108" y1="39" x2="108" y2="57" stroke="${blue}" stroke-width="1.6"/>`
        }
      `;
    case 'textArea':
    case 'richText':
      return `
        <rect x="22" y="16" width="136" height="64" rx="7" ${fillPlate} ${stroke}/>
        ${
          key === 'richText'
            ? `<line x1="22" y1="31" x2="158" y2="31" ${stroke}/><rect x="30" y="21" width="10" height="5" rx="2" fill="${blue}"/><rect x="44" y="21" width="10" height="5" rx="2" ${fillMuted}/><rect x="58" y="21" width="10" height="5" rx="2" ${fillMuted}/>`
            : ''
        }
        <rect x="32" y="${
          key === 'richText' ? 40 : 28
        }" width="96" height="5" rx="2.5" ${fillMuted}/>
        <rect x="32" y="${
          key === 'richText' ? 51 : 40
        }" width="74" height="5" rx="2.5" ${fillMuted}/>
        <rect x="32" y="${
          key === 'richText' ? 62 : 52
        }" width="52" height="5" rx="2.5" fill="${blue}" fill-opacity="0.45"/>
      `;
    case 'digit':
    case 'number':
      return `
        <rect x="24" y="30" width="132" height="36" rx="7" ${fillPlate} ${stroke}/>
        <rect x="36" y="45" width="38" height="6" rx="3" fill="${blue}" fill-opacity="0.7"/>
        ${
          key === 'number'
            ? `<line x1="130" y1="30" x2="130" y2="66" ${stroke}/><line x1="130" y1="48" x2="156" y2="48" ${stroke}/><path d="M140 41L143 38L146 41" stroke="${blue}" stroke-width="1.5" stroke-linecap="round"/><path d="M140 55L143 58L146 55" stroke="${blue}" stroke-width="1.5" stroke-linecap="round"/>`
            : `<path d="M122 30H149C152.866 30 156 33.134 156 37V59C156 62.866 152.866 66 149 66H122V30Z" fill="${blue}" fill-opacity="0.1"/><rect x="131" y="45" width="16" height="6" rx="2" fill="${blue}"/>`
        }
      `;
    case 'ip':
      return `
        <rect x="16" y="32" width="28" height="32" rx="6" ${fillPlate} stroke="${blue}" stroke-opacity="0.5" stroke-width="1.3"/>
        <rect x="24" y="45" width="12" height="6" rx="2" fill="${blue}"/>
        <circle cx="49" cy="56" r="1.8" fill="currentColor" fill-opacity="0.5"/>
        <rect x="54" y="32" width="28" height="32" rx="6" ${fillPlate} ${stroke}/>
        <rect x="62" y="45" width="12" height="6" rx="2" ${fillMuted}/>
        <circle cx="87" cy="56" r="1.8" fill="currentColor" fill-opacity="0.5"/>
        <rect x="92" y="32" width="28" height="32" rx="6" ${fillPlate} ${stroke}/>
        <rect x="100" y="45" width="12" height="6" rx="2" ${fillMuted}/>
        <path d="M125 58L131 38" stroke="${blue}" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="136" y="32" width="28" height="32" rx="6" fill="${blue}" fill-opacity="0.12" stroke="${blue}" stroke-width="1.3"/>
        <rect x="144" y="45" width="12" height="6" rx="2" fill="${blue}"/>
      `;
    case 'codeEditor':
    case 'diffEditor':
      return key === 'diffEditor'
        ? `
          <rect x="16" y="16" width="148" height="64" rx="7" fill="#0B111E"/>
          <line x1="90" y1="16" x2="90" y2="80" stroke="#FFFFFF" stroke-opacity="0.12"/>
          <rect x="22" y="28" width="62" height="11" rx="3" fill="#EF4444" fill-opacity="0.22"/>
          <rect x="28" y="31.5" width="38" height="4" rx="2" fill="#FCA5A5"/>
          <rect x="96" y="28" width="62" height="11" rx="3" fill="#10B981" fill-opacity="0.22"/>
          <rect x="102" y="31.5" width="44" height="4" rx="2" fill="#6EE7B7"/>
          <rect x="28" y="49" width="46" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.22"/>
          <rect x="102" y="49" width="46" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.22"/>
          <rect x="28" y="61" width="34" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.22"/>
          <rect x="102" y="61" width="50" height="4" rx="2" fill="#38BDF8" fill-opacity="0.7"/>
        `
        : `
          <rect x="20" y="16" width="140" height="64" rx="7" fill="#0B111E"/>
          <circle cx="31" cy="26" r="2.5" fill="#FFFFFF" fill-opacity="0.28"/>
          <circle cx="39" cy="26" r="2.5" fill="#FFFFFF" fill-opacity="0.28"/>
          <rect x="30" y="38" width="34" height="4.5" rx="2.25" fill="#38BDF8"/>
          <rect x="70" y="38" width="52" height="4.5" rx="2.25" fill="#FFFFFF" fill-opacity="0.25"/>
          <rect x="40" y="50" width="64" height="4.5" rx="2.25" fill="#34D399"/>
          <rect x="30" y="62" width="42" height="4.5" rx="2.25" fill="#FFFFFF" fill-opacity="0.25"/>
        `;
    case 'select':
    case 'paginationSelect':
    case 'autoComplete':
      return `
        <rect x="24" y="16" width="132" height="24" rx="6" ${fillPlate} stroke="${blue}" stroke-width="1.3"/>
        <rect x="34" y="25.5" width="54" height="5" rx="2.5" ${fillMuted}/>
        <path d="M138 26L142 30L146 26" stroke="${blue}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="24" y="44" width="132" height="38" rx="6" ${fillPlate} ${stroke}/>
        <rect x="30" y="49" width="120" height="12" rx="3.5" fill="${blue}" fill-opacity="0.12"/>
        <rect x="36" y="53" width="48" height="4" rx="2" fill="${blue}"/>
        <rect x="36" y="67" width="60" height="4" rx="2" ${fillMuted}/>
        ${
          key === 'paginationSelect'
            ? `<circle cx="132" cy="69" r="2.5" fill="${blue}"/><circle cx="141" cy="69" r="2.5" fill="currentColor" fill-opacity="0.25"/>`
            : ''
        }
      `;
    case 'radio':
    case 'checkbox':
      return `
        <rect x="20" y="26" width="140" height="44" rx="8" ${fillPlate} ${stroke}/>
        ${
          key === 'radio'
            ? `<circle cx="42" cy="48" r="7" stroke="${blue}" stroke-width="1.6"/><circle cx="42" cy="48" r="3.5" fill="${blue}"/><rect x="55" y="45.5" width="28" height="5" rx="2.5" ${fillMuted}/><circle cx="104" cy="48" r="7" ${stroke}/><rect x="117" y="45.5" width="28" height="5" rx="2.5" ${fillMuted}/>`
            : `<rect x="35" y="41" width="14" height="14" rx="3.5" fill="${blue}"/><path d="M39 48L41.5 50.5L45.5 45.5" stroke="#FFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="55" y="45.5" width="28" height="5" rx="2.5" ${fillMuted}/><rect x="97" y="41" width="14" height="14" rx="3.5" ${stroke}/><rect x="117" y="45.5" width="28" height="5" rx="2.5" ${fillMuted}/>`
        }
      `;
    case 'switch':
      return `
        <rect x="44" y="24" width="52" height="24" rx="12" fill="${blue}"/>
        <circle cx="84" cy="36" r="8.5" fill="#FFFFFF"/>
        <rect x="84" y="54" width="52" height="20" rx="10" ${fillPlate} ${stroke}/>
        <circle cx="95" cy="64" r="6.5" fill="currentColor" fill-opacity="0.28"/>
      `;
    case 'cascader':
    case 'treeSelect':
      return `
        <rect x="20" y="18" width="64" height="60" rx="6" ${fillPlate} ${stroke}/>
        <rect x="26" y="26" width="52" height="11" rx="3" fill="${blue}" fill-opacity="0.12"/>
        <rect x="32" y="29.5" width="32" height="4" rx="2" fill="${blue}"/>
        <rect x="32" y="45" width="38" height="4" rx="2" ${fillMuted}/>
        <rect x="32" y="58" width="30" height="4" rx="2" ${fillMuted}/>
        <path d="M84 32H96" stroke="${blue}" stroke-width="1.5"/>
        <rect x="96" y="18" width="64" height="60" rx="6" ${fillPlate} stroke="${blue}" stroke-opacity="0.45" stroke-width="1.2"/>
        <rect x="106" y="29.5" width="38" height="4" rx="2" ${fillMuted}/>
        <rect x="102" y="42" width="52" height="11" rx="3" fill="${blue}" fill-opacity="0.14"/>
        <rect x="108" y="45.5" width="34" height="4" rx="2" fill="${blue}"/>
      `;
    case 'upload':
      return `
        <rect x="24" y="18" width="132" height="60" rx="8" ${fillPlate} stroke="${blue}" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M90 54V34M90 34L83 41M90 34L97 41" stroke="${blue}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="66" y="61" width="48" height="4.5" rx="2.25" ${fillMuted}/>
      `;
    case 'date':
    case 'dateRange':
      return `
        <rect x="24" y="16" width="132" height="64" rx="7" ${fillPlate} ${stroke}/>
        <line x1="24" y1="32" x2="156" y2="32" ${stroke}/>
        <rect x="36" y="22" width="36" height="4.5" rx="2.25" fill="${blue}"/>
        ${
          key === 'dateRange'
            ? `<rect x="36" y="44" width="108" height="14" rx="4" fill="${blue}" fill-opacity="0.12"/><rect x="36" y="44" width="18" height="14" rx="4" fill="${blue}"/><rect x="126" y="44" width="18" height="14" rx="4" fill="${blue}"/>`
            : `<rect x="38" y="41" width="14" height="10" rx="2.5" ${fillMuted}/><rect x="62" y="41" width="16" height="12" rx="3" fill="${blue}"/><rect x="88" y="41" width="14" height="10" rx="2.5" ${fillMuted}/><rect x="112" y="41" width="14" height="10" rx="2.5" ${fillMuted}/><rect x="38" y="58" width="14" height="10" rx="2.5" ${fillMuted}/><rect x="62" y="58" width="14" height="10" rx="2.5" ${fillMuted}/>`
        }
      `;
    case 'time':
    case 'timeRange':
      return key === 'time'
        ? `
          <rect x="26" y="20" width="128" height="56" rx="8" ${fillPlate} ${stroke}/>
          <circle cx="56" cy="48" r="16" fill="${blue}" fill-opacity="0.1" stroke="${blue}" stroke-width="1.5"/>
          <path d="M56 39V48L63 52" stroke="${blue}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="86" y="38" width="52" height="8" rx="3" fill="${blue}" fill-opacity="0.16"/>
          <rect x="92" y="40.5" width="34" height="3" rx="1.5" fill="${blue}"/>
          <rect x="86" y="52" width="42" height="6" rx="3" ${fillMuted}/>
        `
        : `
          <circle cx="52" cy="48" r="19" ${fillPlate} stroke="${blue}" stroke-opacity="0.5" stroke-width="1.5"/>
          <path d="M52 38V48L59 51" stroke="${blue}" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M78 48H102M97 43L102 48L97 53" stroke="${blue}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="128" cy="48" r="19" ${fillPlate} stroke="${blue}" stroke-opacity="0.5" stroke-width="1.5"/>
          <path d="M128 38V48L135 51" stroke="${blue}" stroke-width="1.8" stroke-linecap="round"/>
        `;
    case 'group':
      return `
        <rect x="16" y="16" width="148" height="64" rx="7" ${fillPlate} ${stroke}/>
        <rect x="26" y="25" width="4" height="10" rx="2" fill="${blue}"/>
        <rect x="35" y="27" width="48" height="6" rx="3" ${fillMuted}/>
        <rect x="26" y="44" width="60" height="24" rx="4" fill="currentColor" fill-opacity="0.04" ${stroke}/>
        <rect x="94" y="44" width="60" height="24" rx="4" fill="currentColor" fill-opacity="0.04" ${stroke}/>
      `;
    case 'collapse':
      return `
        <rect x="20" y="16" width="140" height="36" rx="7" ${fillPlate} stroke="${blue}" stroke-opacity="0.45" stroke-width="1.3"/>
        <path d="M32 28L36 32L40 28" stroke="${blue}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="46" y="27" width="54" height="5" rx="2.5" fill="${blue}"/>
        <rect x="32" y="40" width="96" height="4" rx="2" ${fillMuted}/>
        <rect x="20" y="58" width="140" height="22" rx="6" ${fillPlate} ${stroke}/>
        <path d="M34 65L38 69L34 73" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="46" y="66.5" width="48" height="5" rx="2.5" ${fillMuted}/>
      `;
    case 'formList':
      return `
        <rect x="20" y="16" width="114" height="16" rx="4" ${fillPlate} ${stroke}/>
        <circle cx="148" cy="24" r="7" fill="#EF4444" fill-opacity="0.16"/>
        <rect x="144" y="23" width="8" height="2" rx="1" fill="#EF4444"/>
        <rect x="20" y="38" width="114" height="16" rx="4" ${fillPlate} ${stroke}/>
        <circle cx="148" cy="46" r="7" fill="#EF4444" fill-opacity="0.16"/>
        <rect x="144" y="45" width="8" height="2" rx="1" fill="#EF4444"/>
        <rect x="20" y="62" width="140" height="18" rx="4" fill="${blue}" fill-opacity="0.06" stroke="${blue}" stroke-opacity="0.55" stroke-dasharray="4 3"/>
        <rect x="85" y="70" width="10" height="2" rx="1" fill="${blue}"/>
        <rect x="89" y="66" width="2" height="10" rx="1" fill="${blue}"/>
      `;
    case 'formTable':
      return `
        <rect x="16" y="14" width="148" height="68" rx="7" ${fillPlate} ${stroke}/>
        <line x1="16" y1="30" x2="164" y2="30" ${stroke}/>
        <rect x="24" y="20" width="28" height="4" rx="2" ${fillMuted}/>
        <rect x="74" y="20" width="28" height="4" rx="2" ${fillMuted}/>
        <rect x="128" y="20" width="22" height="4" rx="2" ${fillMuted}/>
        <rect x="24" y="37" width="40" height="14" rx="3" fill="currentColor" fill-opacity="0.04" ${stroke}/>
        <rect x="72" y="37" width="44" height="14" rx="3" fill="${blue}" fill-opacity="0.08" stroke="${blue}" stroke-width="1.3"/>
        <rect x="130" y="41" width="18" height="6" rx="2" fill="#EF4444" fill-opacity="0.55"/>
        <rect x="24" y="58" width="40" height="14" rx="3" fill="currentColor" fill-opacity="0.04" ${stroke}/>
        <rect x="72" y="58" width="44" height="14" rx="3" fill="currentColor" fill-opacity="0.04" ${stroke}/>
        <rect x="130" y="62" width="18" height="6" rx="2" fill="#EF4444" fill-opacity="0.55"/>
      `;
    case 'formTabs':
      return `
        <path d="M18 20C18 17.7909 19.7909 16 22 16H56C58.2091 16 60 17.7909 60 20V34H18V20Z" fill="${blue}" fill-opacity="0.14" stroke="${blue}" stroke-width="1.3"/>
        <rect x="26" y="23" width="26" height="4" rx="2" fill="${blue}"/>
        <path d="M64 20C64 17.7909 65.7909 16 68 16H102C104.209 16 106 17.7909 106 20V34H64V20Z" ${fillPlate} ${stroke}/>
        <rect x="72" y="23" width="26" height="4" rx="2" ${fillMuted}/>
        <path d="M18 34H156C159.314 34 162 36.6863 162 40V74C162 77.3137 159.314 80 156 80H24C20.6863 80 18 77.3137 18 74V34Z" ${fillPlate} ${stroke}/>
        <rect x="28" y="46" width="84" height="7" rx="3.5" ${fillMuted}/>
        <rect x="28" y="60" width="112" height="7" rx="3.5" ${fillMuted}/>
      `;
    case 'rulesConfig':
      return `
        <rect x="20" y="34" width="24" height="28" rx="5" fill="${blue}" fill-opacity="0.15" stroke="${blue}" stroke-width="1.3"/>
        <circle cx="32" cy="48" r="3.5" fill="${blue}"/>
        <path d="M44 48H54M54 29V67M54 29H64M54 67H64" stroke="${blue}" stroke-width="1.5"/>
        <rect x="64" y="19" width="96" height="20" rx="5" ${fillPlate} ${stroke}/>
        <rect x="72" y="26" width="24" height="6" rx="2" ${fillMuted}/>
        <rect x="102" y="26" width="16" height="6" rx="2" fill="${blue}" fill-opacity="0.65"/>
        <rect x="124" y="26" width="28" height="6" rx="2" ${fillMuted}/>
        <rect x="64" y="57" width="96" height="20" rx="5" ${fillPlate} ${stroke}/>
        <rect x="72" y="64" width="24" height="6" rx="2" ${fillMuted}/>
        <rect x="102" y="64" width="16" height="6" rx="2" fill="${blue}" fill-opacity="0.65"/>
        <rect x="124" y="64" width="28" height="6" rx="2" ${fillMuted}/>
      `;
    default:
      return `<rect x="24" y="24" width="132" height="48" rx="8" ${fillPlate} ${stroke}/>`;
  }
}

const SpecimenArtwork: React.FC<{ id: string; className?: string }> = ({ id, className }) => {
  return (
    <svg
      viewBox="0 0 180 96"
      className={className || 'ams-specimen-svg'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: getArtworkInnerSvg(id) }}
    />
  );
};

export default memo(SpecimenArtwork);
