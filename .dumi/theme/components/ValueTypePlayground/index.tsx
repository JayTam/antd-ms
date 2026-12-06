import type { MsFormColumns, MsFormColumnType } from '../../../../src/components/MsForm';
import MsForm from '../../../../src/components/MsForm';
import MsTable from '../../../../src/components/MsTable';
import type { MsTableColumnType, MsTableColumns } from '../../../../src/components/MsTable';
import MsDescriptions from '../../../../src/components/MsDescriptions';
import type { MsDescriptionsColumns } from '../../../../src/components/MsDescriptions';
import moment from 'moment';
import { useCallback, useMemo, useState } from 'react';
import './index.less';

/**
 * 交互原则（必须可预期）：
 * 1. 左侧只改一个 valueType
 * 2. 右侧三端始终渲染「同一个字段」
 * 3. 切类型时，字段标题 / 控件形态 / 读展示一起变，并有高亮提示
 */

export type DemoValueType = 'select' | 'digit' | 'date' | 'radio' | 'text';

type ExtraKind = 'valueEnum' | 'suffix';

type TypeMeta = {
  type: DemoValueType;
  label: string;
  /** 一句话告诉用户：这次右侧会变成什么 */
  expect: string;
  extra?: ExtraKind;
};

const STATUS_ENUM = {
  running: { text: '运行中', status: 'success' },
  starting: { text: '启动中', status: 'processing' },
  fail: { text: '启动失败', status: 'error' },
};

const VALUE_TYPE_OPTIONS: TypeMeta[] = [
  {
    type: 'select',
    label: 'select',
    expect: '表单变下拉；表格 / 描述出现状态色点',
    extra: 'valueEnum',
  },
  {
    type: 'digit',
    label: 'digit',
    expect: '表单变数字步进（带 GB）；描述显示 100 GB',
    extra: 'suffix',
  },
  {
    type: 'date',
    label: 'date',
    expect: '表单变日期选择；表格 / 描述显示日期',
  },
  {
    type: 'radio',
    label: 'radio',
    expect: '表单变单选按钮；表格 / 描述仍显示状态文案',
    extra: 'valueEnum',
  },
  {
    type: 'text',
    label: 'text',
    expect: '表单变单行输入；描述可复制',
  },
];

function buildField(valueType: DemoValueType): MsFormColumnType {
  switch (valueType) {
    case 'select':
      return {
        title: '运行状态',
        dataIndex: 'status',
        valueType: 'select',
        valueEnum: STATUS_ENUM,
        initialValue: 'running',
      };
    case 'radio':
      return {
        title: '运行状态',
        dataIndex: 'status',
        valueType: 'radio',
        valueEnum: STATUS_ENUM,
        initialValue: 'running',
      };
    case 'digit':
      return {
        title: '存储容量',
        dataIndex: 'storage',
        valueType: 'digit',
        initialValue: 100,
        fieldProps: { min: 0, suffixRender: 'GB' },
      };
    case 'date':
      return {
        title: '到期日',
        dataIndex: 'expireAt',
        valueType: 'date',
        initialValue: moment('2026-12-31'),
      };
    case 'text':
    default:
      return {
        title: '业务标签',
        dataIndex: 'label',
        valueType: 'text',
        initialValue: '星云中台',
        copyable: true,
      };
  }
}

/** 表格也只渲染热字段，与 Form / Descriptions 对齐 */
const TABLE_ROWS = [
  {
    id: 1,
    status: 'running',
    storage: 100,
    expireAt: '2026-12-31',
    label: '星云中台',
  },
  {
    id: 2,
    status: 'starting',
    storage: 200,
    expireAt: '2027-03-15',
    label: '运营看板',
  },
  {
    id: 3,
    status: 'fail',
    storage: 40,
    expireAt: '2026-06-01',
    label: '财务对账',
  },
];

function ExtraLine({ kind }: { kind: ExtraKind }) {
  if (kind === 'valueEnum') {
    return (
      <>
        <span className="ams-p">valueEnum</span>: statusEnum,
      </>
    );
  }
  return (
    <>
      <span className="ams-p">fieldProps</span>: {'{'} suffixRender: <span className="ams-s">'GB'</span> {'}'},
    </>
  );
}

type Props = {
  embedded?: boolean;
};

export default function ValueTypePlayground({ embedded = false }: Props) {
  const [valueType, setValueType] = useState<DemoValueType>('select');
  const [pulse, setPulse] = useState(false);

  const meta = VALUE_TYPE_OPTIONS.find((item) => item.type === valueType) ?? VALUE_TYPE_OPTIONS[0];
  const field = useMemo(() => buildField(valueType), [valueType]);

  const formColumns = useMemo<MsFormColumns>(() => [field], [field]);
  /**
   * 与组件库一致：同一列配置驱动表格展示 + 筛选表单。
   * - filterType 走 MsTable 默认 query
   * - 选择类默认 onChange 即搜（不要关 submitInQueryWhenChange）
   * - 不把 Form 的 initialValue 带进表格筛选，否则一进页就被预筛成一行
   */
  const tableColumns = useMemo<MsTableColumns>(() => {
    const { initialValue: _omitInitial, ...columnField } = field;
    const hot: MsTableColumnType = {
      ...columnField,
      search: true,
    };
    return [hot];
  }, [field]);
  /** 同一热字段开 editable，露出 Descriptions 行内编辑 */
  const descColumns = useMemo<MsDescriptionsColumns>(
    () => [
      {
        ...field,
        editable: true,
        copyable: valueType === 'text',
      },
    ],
    [field, valueType],
  );

  /** 按 MsTable 约定吃筛选参数，客户端过滤演示数据 */
  const tableRequest = useCallback(
    async (params: Record<string, any> = {}) => {
      const key = String(field.dataIndex);
      const raw = params[key];
      const list = TABLE_ROWS.filter((row) => {
        if (raw === undefined || raw === null || raw === '') return true;
        const cell = (row as Record<string, unknown>)[key];
        if (valueType === 'text') {
          return String(cell ?? '')
            .toLowerCase()
            .includes(String(raw).toLowerCase());
        }
        if (valueType === 'digit') {
          return Number(cell) === Number(raw);
        }
        if (valueType === 'date') {
          const want = moment.isMoment(raw) ? raw.format('YYYY-MM-DD') : String(raw).slice(0, 10);
          return String(cell).slice(0, 10) === want;
        }
        return String(cell) === String(raw);
      });
      const pageSize = Number(params.pageSize) || 5;
      const pageNo = Number(params.pageNo) || 1;
      const start = (pageNo - 1) * pageSize;
      return {
        data: {
          list: list.slice(start, start + pageSize),
          pageNo,
          pageSize,
          total: list.length,
        },
      };
    },
    [field.dataIndex, valueType],
  );

  const title = String(field.title);
  const dataIndex = String(field.dataIndex);

  const handleSelect = (next: DemoValueType) => {
    if (next === valueType) return;
    setValueType(next);
    setPulse(false);
    // 用 rAF 触发一次轻提示，避免连续切换时 class 抖动叠加
    requestAnimationFrame(() => {
      setPulse(true);
      window.setTimeout(() => setPulse(false), 420);
    });
  };

  return (
    <section
      className={embedded ? 'ams-playground-section is-embedded' : 'ams-playground-section'}
      aria-label="valueType 交互演示"
    >
      {!embedded ? (
        <div className="ams-playground-intro">
          <h2>试试 valueType</h2>
          <p>左侧改一行，右侧 Form / Table / Descriptions 渲染同一个字段。</p>
        </div>
      ) : (
        <div className="ams-stage-label">
          <span>Live Stage</span>
          <span className="ams-stage-divider" aria-hidden="true" />
          <span>改 valueType → 三端同一字段变</span>
        </div>
      )}

      <div className="ams-playground">
        <div className="ams-dual">
          <section className="ams-pane ams-source" aria-label="配置侧">
            <div className="ams-pane-bar">
              <span className="ams-traffic" aria-hidden="true" />
              <span className="ams-traffic" aria-hidden="true" />
              <span className="ams-traffic" aria-hidden="true" />
              <em>columns.ts · 只改这一列</em>
            </div>

            <div className="ams-code" aria-label="columns 配置">
              <div className="ams-line">
                <span className="ams-n">1</span>
                <code>
                  <span className="ams-k">const</span> columns = [
                </code>
              </div>
              <div className="ams-line">
                <span className="ams-n">2</span>
                <code>{'  {'}</code>
              </div>
              <div className="ams-line">
                <span className="ams-n">3</span>
                <code>
                  {'    '}
                  <span className="ams-p">title</span>: <span className="ams-s">'{title}'</span>,
                </code>
              </div>
              <div className="ams-line">
                <span className="ams-n">4</span>
                <code>
                  {'    '}
                  <span className="ams-p">dataIndex</span>: <span className="ams-s">'{dataIndex}'</span>,
                </code>
              </div>
              <div className="ams-line ams-hot">
                <span className="ams-n">5</span>
                <code>
                  {'    '}
                  <span className="ams-p">valueType</span>: <span className="ams-s">'</span>
                  <button
                    type="button"
                    className="ams-type-btn"
                    aria-controls="ams-type-list"
                    aria-label={`当前 valueType 为 ${valueType}，点击切换到下一类型`}
                    onClick={() => {
                      const idx = VALUE_TYPE_OPTIONS.findIndex((item) => item.type === valueType);
                      const next = VALUE_TYPE_OPTIONS[(idx + 1) % VALUE_TYPE_OPTIONS.length];
                      handleSelect(next.type);
                    }}
                  >
                    {valueType}
                  </button>
                  <span className="ams-s">'</span>,
                </code>
              </div>
              {/* 第 6 行恒定：有 extra 显示配置，否则显示真实的 search */}
              <div className="ams-line">
                <span className="ams-n">6</span>
                <code>
                  {'    '}
                  {meta.extra ? (
                    <ExtraLine kind={meta.extra} />
                  ) : (
                    <>
                      <span className="ams-p">search</span>: <span className="ams-k">true</span>,
                    </>
                  )}
                </code>
              </div>
              <div className="ams-line">
                <span className="ams-n">7</span>
                <code>
                  {'    '}
                  {meta.extra ? (
                    <>
                      <span className="ams-p">search</span>: <span className="ams-k">true</span>,
                    </>
                  ) : (
                    <>
                      <span className="ams-p">ellipsis</span>: <span className="ams-k">true</span>,
                    </>
                  )}
                </code>
              </div>
              <div className="ams-line">
                <span className="ams-n">8</span>
                <code>{'  },'}</code>
              </div>
              <div className="ams-line">
                <span className="ams-n">9</span>
                <code>]</code>
              </div>
            </div>

            <div className="ams-source-fill" aria-label="配置说明">
              <p className="ams-source-fill-label">这一列会同步到</p>
              <ul className="ams-source-ports">
                <li>
                  <span>Form</span>
                  <em>编辑录入</em>
                </li>
                <li>
                  <span>Table</span>
                  <em>展示 + query 筛选</em>
                </li>
                <li>
                  <span>Descriptions</span>
                  <em>详情读写</em>
                </li>
              </ul>
              <div className="ams-source-field">
                <span className="ams-source-field-k">当前字段</span>
                <code>
                  {title}
                  <span className="ams-source-field-sep">·</span>
                  {dataIndex}
                  <span className="ams-source-field-sep">·</span>
                  {valueType}
                </code>
              </div>
            </div>

            <div className="ams-type-dock">
              <p className="ams-type-dock-label">切换 valueType</p>
              <div className="ams-picker" id="ams-type-list" role="listbox" aria-label="选择 valueType">
                {VALUE_TYPE_OPTIONS.map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    role="option"
                    aria-selected={item.type === valueType}
                    className={item.type === valueType ? 'ams-opt is-active' : 'ams-opt'}
                    onClick={() => handleSelect(item.type)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="ams-type-dock-hint">{meta.expect}</p>
            </div>
          </section>

          <div className="ams-bridge" aria-hidden="true">
            <span className="ams-rail" />
            <span className={`ams-orb${pulse ? ' is-pulse' : ''}`} />
          </div>

          <section
            className={`ams-pane ams-runtime${pulse ? ' is-pulse' : ''}`}
            aria-label="运行侧：同一字段三端渲染"
          >
            <div className={`ams-sync-banner${pulse ? ' is-pulse' : ''}`}>
              <div className="ams-sync-main">
                <span className="ams-sync-kicker">右侧正在渲染同一字段</span>
                <strong>
                  {title}
                  <span className="ams-sync-sep">·</span>
                  <code>valueType = {valueType}</code>
                </strong>
              </div>
              <p className="ams-sync-expect">{meta.expect}</p>
            </div>

            <div className="ams-surfaces ams-surfaces-stack">
              <article className="ams-surface">
                <header className="ams-surface-head">
                  <span>Form</span>
                  <em>可编辑</em>
                </header>
                <div className={`ams-surface-body ams-surface-form-body ams-hot-target${pulse ? ' is-pulse' : ''}`}>
                  <MsForm
                    key={`form-${valueType}`}
                    noCard
                    valuesNormal
                    columns={formColumns}
                    submitter={{ render: null }}
                  />
                </div>
              </article>

              <article className="ams-surface">
                <header className="ams-surface-head">
                  <span>Table</span>
                  <em>columns.search → query 筛选（组件库默认）</em>
                </header>
                <div className={`ams-surface-body ams-surface-table-body ams-hot-target${pulse ? ' is-pulse' : ''}`}>
                  <MsTable
                    key={`table-${valueType}`}
                    noCard
                    syncToUrl={false}
                    request={tableRequest}
                    columns={tableColumns}
                    // 不覆盖 filterType，走 MsTable 默认 query（选择类 onChange 即搜）
                    pagination={{ pageSize: 5 }}
                    toolbar={{
                      reload: true,
                      size: false,
                      setting: false,
                      fullScreen: false,
                      exporting: false,
                    }}
                    rowKey="id"
                  />
                </div>
              </article>

              <article className="ams-surface">
                <header className="ams-surface-head">
                  <span>Descriptions</span>
                  <em>editable → 编辑弹窗</em>
                </header>
                <div className={`ams-surface-body ams-surface-desc-body ams-hot-target${pulse ? ' is-pulse' : ''}`}>
                  <MsDescriptions
                    key={`desc-${valueType}`}
                    noCard
                    column={1}
                    columns={descColumns}
                    initialValues={TABLE_ROWS[0]}
                    valuesNormal
                    onFinish={async () => undefined}
                  />
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
