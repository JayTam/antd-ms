import type { MsFormColumns, MsFormColumnType } from '../../../../src/components/MsForm';
import MsForm from '../../../../src/components/MsForm';
import MsTable from '../../../../src/components/MsTable';
import type { MsTableColumns } from '../../../../src/components/MsTable';
import MsDescriptions from '../../../../src/components/MsDescriptions';
import type { MsDescriptionsColumns } from '../../../../src/components/MsDescriptions';
import MsActions from '../../../../src/components/MsActions';
import { Button } from 'antd';
import moment from 'moment';
import { useMemo, useState } from 'react';
import './index.less';

export type DemoValueType =
  | 'select'
  | 'text'
  | 'textArea'
  | 'digit'
  | 'date'
  | 'switch'
  | 'radio'
  | 'checkbox';

type ExtraKind = 'valueEnum' | 'rows' | 'min' | 'suffix';

type TypeMeta = {
  type: DemoValueType;
  label: string;
  note: string;
  extra?: ExtraKind;
};

/**
 * 带 status 的 valueEnum：表格 / 描述会渲染 MsStatus 色点，这是中台组件库的关键签名。
 */
const STATUS_ENUM = {
  running: { text: '运行中', status: 'success' },
  starting: { text: '启动中', status: 'processing' },
  fail: { text: '启动失败', status: 'error' },
};

const VALUE_TYPE_OPTIONS: TypeMeta[] = [
  {
    type: 'select',
    label: 'select',
    note: 'select + status 枚举：表格 / 描述出现 MsStatus 色点，不是纯文本。',
    extra: 'valueEnum',
  },
  {
    type: 'text',
    label: 'text',
    note: '文本字段可开 copyable；描述侧还能挂 editable 铅笔。',
  },
  {
    type: 'textArea',
    label: 'textArea',
    note: '多行备注：编辑态 TextArea，读态在表格 / 描述里展开。',
    extra: 'rows',
  },
  {
    type: 'digit',
    label: 'digit',
    note: 'digit + suffixRender：读写都会带上 GB 等业务单位。',
    extra: 'suffix',
  },
  {
    type: 'date',
    label: 'date',
    note: '日期字段：表单 DatePicker，表格 / 描述自动格式化。',
  },
  {
    type: 'switch',
    label: 'switch',
    note: '开关：表单可切换，表格与描述展示开 / 关语义。',
  },
  {
    type: 'radio',
    label: 'radio',
    note: '单选外露选项；读态仍走同一套 status 枚举色点。',
    extra: 'valueEnum',
  },
  {
    type: 'checkbox',
    label: 'checkbox',
    note: '多选勾选；读态展示多个选中项。',
    extra: 'valueEnum',
  },
];

function buildHotColumn(valueType: DemoValueType): MsFormColumnType {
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
    case 'checkbox':
      return {
        title: '标签',
        dataIndex: 'tags',
        valueType: 'checkbox',
        valueEnum: {
          mid: '中台',
          ops: '运营',
          finance: '财务',
        },
        initialValue: ['mid', 'ops'],
      };
    case 'digit':
      return {
        title: '存储',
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
    case 'switch':
      return {
        title: '自动续费',
        dataIndex: 'autoRenew',
        valueType: 'switch',
        initialValue: true,
      };
    case 'textArea':
      return {
        title: '备注',
        dataIndex: 'remark',
        valueType: 'textArea',
        initialValue: '配置驱动，中台三端同步。',
        fieldProps: { rows: 2, placeholder: '请输入备注' },
      };
    case 'text':
    default:
      return {
        title: '业务标签',
        dataIndex: 'label',
        valueType: 'text',
        initialValue: '星云中台',
        copyable: true,
        fieldProps: { placeholder: '请输入标签' },
      };
  }
}

function nameColumn(opts?: { search?: boolean; copyable?: boolean; editable?: boolean }) {
  return {
    title: '实例名称',
    dataIndex: 'name',
    valueType: 'text' as const,
    initialValue: 'ECS-星云-01',
    search: opts?.search,
    copyable: opts?.copyable,
    editable: opts?.editable,
  };
}

function statusColumn(opts?: { search?: boolean }) {
  return {
    title: '运行状态',
    dataIndex: 'status',
    valueType: 'select' as const,
    valueEnum: STATUS_ENUM,
    initialValue: 'running',
    search: opts?.search,
  };
}

const BASE_ROWS = [
  {
    id: 1,
    name: 'ECS-星云-01',
    status: 'running',
    storage: 100,
    label: '星云中台',
    tags: ['mid', 'ops'],
    expireAt: '2026-12-31',
    autoRenew: true,
    remark: '配置驱动，中台三端同步。',
  },
  {
    id: 2,
    name: 'ECS-星云-02',
    status: 'starting',
    storage: 200,
    label: '运营看板',
    tags: ['ops'],
    expireAt: '2027-03-15',
    autoRenew: false,
    remark: '表格行备注',
  },
  {
    id: 3,
    name: 'ECS-星云-03',
    status: 'fail',
    storage: 40,
    label: '财务对账',
    tags: ['finance'],
    expireAt: '2026-06-01',
    autoRenew: true,
    remark: '启动失败待排查',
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
  if (kind === 'rows') {
    return (
      <>
        <span className="ams-p">fieldProps</span>: {'{'} rows: 2 {'}'},
      </>
    );
  }
  if (kind === 'suffix') {
    return (
      <>
        <span className="ams-p">fieldProps</span>: {'{'} suffixRender: <span className="ams-s">'GB'</span> {'}'},
      </>
    );
  }
  return (
    <>
      <span className="ams-p">fieldProps</span>: {'{'} min: 0 {'}'},
    </>
  );
}

type Props = {
  embedded?: boolean;
};

type SurfaceKey = 'form' | 'table' | 'desc';

export default function ValueTypePlayground({ embedded = false }: Props) {
  const [valueType, setValueType] = useState<DemoValueType>('select');
  const [surface, setSurface] = useState<SurfaceKey>('table');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pulse, setPulse] = useState(false);

  const meta = VALUE_TYPE_OPTIONS.find((item) => item.type === valueType) ?? VALUE_TYPE_OPTIONS[0];
  const hotColumn = useMemo(() => buildHotColumn(valueType), [valueType]);

  /** Form：标题条 + 提交区 + MsField（digit 带 GB） */
  const formColumns = useMemo<MsFormColumns>(() => {
    if (valueType === 'select' || valueType === 'radio') {
      return [nameColumn(), hotColumn];
    }
    return [nameColumn(), statusColumn(), hotColumn];
  }, [hotColumn, valueType]);

  /** Table：筛选、创建、工具栏、MsStatus、操作列 */
  const tableColumns = useMemo<MsTableColumns>(() => {
    const cols: MsTableColumns = [
      { ...nameColumn({ search: true }), width: 150 },
    ];
    if (valueType !== 'select' && valueType !== 'radio') {
      cols.push({ ...statusColumn({ search: true }), width: 120 });
    }
    cols.push({
      ...hotColumn,
      // 仅枚举类进筛选，避免 digit 步进器挤进 query 工具栏
      search: valueType === 'select' || valueType === 'radio',
      width: 140,
    } as any);
    cols.push({
      title: '操作',
      dataIndex: 'action',
      valueType: 'action',
      width: 120,
      render: () => <MsActions items={[{ label: '编辑' }, { label: '更多' }]} />,
    });
    return cols;
  }, [hotColumn, valueType]);

  /** Descriptions：titleColumn + copyable + editable + 单位后缀 */
  const descColumns = useMemo<MsDescriptionsColumns>(() => {
    if (valueType === 'select' || valueType === 'radio') {
      return [
        { ...hotColumn, copyable: true },
        { title: '存储', dataIndex: 'storage', valueType: 'digit', fieldProps: { suffixRender: 'GB' } },
      ];
    }
    return [
      statusColumn(),
      {
        ...hotColumn,
        copyable: valueType === 'text',
        editable: valueType === 'digit' || valueType === 'text',
        fieldProps:
          valueType === 'digit'
            ? { min: 0, suffixRender: 'GB' }
            : (hotColumn as any).fieldProps,
      },
    ];
  }, [hotColumn, valueType]);

  const title = String(hotColumn.title);
  const dataIndex = String(hotColumn.dataIndex);
  const closeLine = meta.extra ? 7 : 6;
  const endLine = meta.extra ? 8 : 7;

  const handleSelect = (next: DemoValueType) => {
    setValueType(next);
    setPickerOpen(false);
    setPulse(false);
    requestAnimationFrame(() => setPulse(true));
  };

  const tableRequest = async () => ({
    data: {
      list: BASE_ROWS,
      pageNo: 1,
      pageSize: 5,
      total: BASE_ROWS.length,
    },
  });

  return (
    <section
      className={embedded ? 'ams-playground-section is-embedded' : 'ams-playground-section'}
      aria-label="valueType 交互演示"
    >
      {!embedded ? (
        <div className="ams-playground-intro">
          <h2>试试 valueType</h2>
          <p>
            同一份 columns 驱动 <code>MsForm</code> / <code>MsTable</code> /{' '}
            <code>MsDescriptions</code>，并保留中台组件默认能力。
          </p>
        </div>
      ) : (
        <div className="ams-stage-label">
          <span>Live Stage</span>
          <span className="ams-stage-divider" aria-hidden="true" />
          <span>schema → 中台三端真实组件</span>
        </div>
      )}

      <div className="ams-playground">
        <div className="ams-dual">
          <section className="ams-pane ams-source" aria-label="配置侧">
            <div className="ams-pane-bar">
              <span className="ams-traffic" aria-hidden="true" />
              <span className="ams-traffic" aria-hidden="true" />
              <span className="ams-traffic" aria-hidden="true" />
              <em>columns.ts</em>
            </div>

            <div className="ams-code">
              <div className="ams-line">
                <span className="ams-n">1</span>
                <span>
                  <span className="ams-k">export const</span> columns = [
                </span>
              </div>
              <div className="ams-line">
                <span className="ams-n">2</span>
                <span>{'  {'}</span>
              </div>
              <div className="ams-line">
                <span className="ams-n">3</span>
                <span>
                  {'    '}
                  <span className="ams-p">title</span>: <span className="ams-s">'{title}'</span>,
                </span>
              </div>
              <div className="ams-line">
                <span className="ams-n">4</span>
                <span>
                  {'    '}
                  <span className="ams-p">dataIndex</span>: <span className="ams-s">'{dataIndex}'</span>,
                </span>
              </div>
              <div className="ams-line ams-hot">
                <span className="ams-n">5</span>
                <span className="ams-hot-row">
                  {'    '}
                  <span className="ams-p">valueType</span>:{' '}
                  <span className="ams-token">
                    <span className="ams-s">'</span>
                    <button
                      type="button"
                      className="ams-type-btn"
                      aria-haspopup="listbox"
                      aria-expanded={pickerOpen}
                      aria-controls="ams-type-list"
                      onClick={() => setPickerOpen((open) => !open)}
                    >
                      {valueType}
                    </button>
                    <span className="ams-s">'</span>
                  </span>
                  ,
                </span>
              </div>
              {meta.extra ? (
                <div className="ams-line">
                  <span className="ams-n">6</span>
                  <span>
                    {'    '}
                    <ExtraLine kind={meta.extra} />
                  </span>
                </div>
              ) : null}
              <div className="ams-line">
                <span className="ams-n">{closeLine}</span>
                <span>{'  },'}</span>
              </div>
              <div className="ams-line">
                <span className="ams-n">{endLine}</span>
                <span>]</span>
              </div>
            </div>

            <p className="ams-code-foot">
              右侧保留：标题条 / 提交区 / 筛选工具栏 / MsStatus / copyable
            </p>

            {pickerOpen ? (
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
            ) : null}
          </section>

          <div className="ams-bridge" aria-hidden="true">
            <span className="ams-rail" />
            <span className={`ams-orb${pulse ? ' is-pulse' : ''}`} />
          </div>

          <section
            className={`ams-pane ams-runtime${pulse ? ' is-pulse' : ''}`}
            aria-label="运行侧：表单 / 表格 / 描述"
          >
            <div className="ams-pane-bar">
              <em>runtime · 中台组件特征</em>
              <span className="ams-badge">valueType = {valueType}</span>
            </div>

            <div className="ams-surface-tabs" role="tablist" aria-label="切换展示组件">
              {(
                [
                  { key: 'form', label: 'MsForm', hint: '标题条 · 提交区' },
                  { key: 'table', label: 'MsTable', hint: '筛选 · MsStatus' },
                  { key: 'desc', label: 'MsDescriptions', hint: 'copy · edit' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={surface === item.key}
                  className={surface === item.key ? 'ams-surface-tab is-active' : 'ams-surface-tab'}
                  onClick={() => setSurface(item.key)}
                >
                  <strong>{item.label}</strong>
                  <span>{item.hint}</span>
                </button>
              ))}
            </div>

            <div className="ams-surfaces">
              <article
                className="ams-surface ams-surface-form"
                hidden={surface !== 'form'}
                aria-hidden={surface !== 'form'}
              >
                <div className="ams-surface-body">
                  <MsForm
                    key={`form-${valueType}`}
                    title="新建实例"
                    titleType="flag"
                    valuesNormal
                    columns={formColumns}
                    onFinish={async () => undefined}
                  />
                </div>
              </article>

              <article
                className="ams-surface ams-surface-table"
                hidden={surface !== 'table'}
                aria-hidden={surface !== 'table'}
              >
                <div className="ams-surface-body ams-surface-table-body">
                  <MsTable
                    key={`table-${valueType}`}
                    title="实例列表"
                    titleType="flag"
                    syncToUrl={false}
                    request={tableRequest}
                    columns={tableColumns}
                    creatorRender={
                      <Button type="primary" size="small">
                        创建实例
                      </Button>
                    }
                    pagination={{ pageSize: 3 }}
                    toolbar={{
                      reload: true,
                      size: true,
                      setting: true,
                      fullScreen: false,
                      exporting: false,
                    }}
                  />
                </div>
              </article>

              <article
                className="ams-surface ams-surface-desc"
                hidden={surface !== 'desc'}
                aria-hidden={surface !== 'desc'}
              >
                <div className="ams-surface-body">
                  <MsDescriptions
                    key={`desc-${valueType}`}
                    titleType="flag"
                    column={2}
                    titleColumn={{
                      title: '实例名称',
                      dataIndex: 'name',
                      copyable: true,
                      editable: true,
                    }}
                    columns={descColumns}
                    initialValues={BASE_ROWS[0]}
                    valuesNormal
                  />
                </div>
              </article>
            </div>

            <p className="ams-note">{meta.note}</p>
          </section>
        </div>

        <div className="ams-quick" role="group" aria-label="快捷切换 valueType">
          <span className="ams-quick-label">valueType</span>
          {VALUE_TYPE_OPTIONS.map((item) => (
            <button
              key={item.type}
              type="button"
              className={item.type === valueType ? 'ams-chip is-active' : 'ams-chip'}
              onClick={() => handleSelect(item.type)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
