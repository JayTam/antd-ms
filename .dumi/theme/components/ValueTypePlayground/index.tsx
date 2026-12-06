import type { MsFormColumns, MsFormColumnType } from '../../../../src/components/MsForm';
import MsForm from '../../../../src/components/MsForm';
import MsTable from '../../../../src/components/MsTable';
import type { MsTableColumns } from '../../../../src/components/MsTable';
import MsDescriptions from '../../../../src/components/MsDescriptions';
import type { MsDescriptionsColumns } from '../../../../src/components/MsDescriptions';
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

type ExtraKind = 'valueEnum' | 'rows' | 'min';

type TypeMeta = {
  type: DemoValueType;
  label: string;
  note: string;
  extra?: ExtraKind;
};

const VALUE_TYPE_OPTIONS: TypeMeta[] = [
  {
    type: 'select',
    label: 'select',
    note: '同一份 columns：表单可编辑，表格与描述按枚举展示文案。',
    extra: 'valueEnum',
  },
  {
    type: 'text',
    label: 'text',
    note: '单行文本：表单输入、表格单元格、描述只读共用同一字段。',
  },
  {
    type: 'textArea',
    label: 'textArea',
    note: '多行文本：编辑态用 TextArea，读态在表格 / 描述里展开。',
    extra: 'rows',
  },
  {
    type: 'digit',
    label: 'digit',
    note: '数字：表单带步进，表格与描述展示数值。',
    extra: 'min',
  },
  {
    type: 'date',
    label: 'date',
    note: '日期：表单是 DatePicker，表格 / 描述格式化展示。',
  },
  {
    type: 'switch',
    label: 'switch',
    note: '开关：表单可切换，表格与描述显示开 / 关语义。',
  },
  {
    type: 'radio',
    label: 'radio',
    note: '单选：表单外露选项，表格 / 描述映射成枚举文案。',
    extra: 'valueEnum',
  },
  {
    type: 'checkbox',
    label: 'checkbox',
    note: '多选：表单勾选多项，表格 / 描述展示选中标签。',
    extra: 'valueEnum',
  },
];

const STATUS_ENUM = {
  doing: '进行中',
  pending: '待审核',
  done: '已完成',
};

function buildColumn(valueType: DemoValueType): MsFormColumnType {
  switch (valueType) {
    case 'select':
      return {
        title: '状态',
        dataIndex: 'status',
        valueType: 'select',
        valueEnum: STATUS_ENUM,
        initialValue: 'doing',
      };
    case 'radio':
      return {
        title: '状态',
        dataIndex: 'status',
        valueType: 'radio',
        valueEnum: STATUS_ENUM,
        initialValue: 'doing',
      };
    case 'checkbox':
      return {
        title: '状态',
        dataIndex: 'status',
        valueType: 'checkbox',
        valueEnum: STATUS_ENUM,
        initialValue: ['doing', 'pending'],
      };
    case 'digit':
      return {
        title: '数量',
        dataIndex: 'amount',
        valueType: 'digit',
        initialValue: 100,
        fieldProps: { min: 0 },
      };
    case 'date':
      return {
        title: '日期',
        dataIndex: 'date',
        valueType: 'date',
        initialValue: moment('2024-02-28'),
      };
    case 'switch':
      return {
        title: '启用',
        dataIndex: 'enabled',
        valueType: 'switch',
        initialValue: true,
      };
    case 'textArea':
      return {
        title: '备注',
        dataIndex: 'remark',
        valueType: 'textArea',
        initialValue: '配置驱动，三端同步。',
        fieldProps: { rows: 2, placeholder: '请输入备注' },
      };
    case 'text':
    default:
      return {
        title: '标签',
        dataIndex: 'label',
        valueType: 'text',
        initialValue: '星云科技',
        fieldProps: { placeholder: '请输入标签' },
      };
  }
}

function sampleRecord(valueType: DemoValueType, suffix = '') {
  const base = { id: suffix || '1', name: `星云${suffix || '-01'}` };
  switch (valueType) {
    case 'select':
    case 'radio':
      return { ...base, status: suffix === '-02' ? 'pending' : 'doing' };
    case 'checkbox':
      return { ...base, status: suffix === '-02' ? ['done'] : ['doing', 'pending'] };
    case 'digit':
      return { ...base, amount: suffix === '-02' ? 42 : 100 };
    case 'date':
      // 表格 / 描述读字符串更稳；表单编辑态用 column.initialValue 的 moment
      return {
        ...base,
        date: suffix === '-02' ? '2024-03-15' : '2024-02-28',
      };
    case 'switch':
      return { ...base, enabled: suffix !== '-02' };
    case 'textArea':
      return {
        ...base,
        remark: suffix === '-02' ? '表格行备注' : '配置驱动，三端同步。',
      };
    case 'text':
    default:
      return { ...base, label: suffix === '-02' ? '运营中台' : '星云科技' };
  }
}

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
  return (
    <>
      <span className="ams-p">fieldProps</span>: {'{'} min: 0 {'}'},
    </>
  );
}

type Props = {
  /** 嵌入首屏时隐藏独立标题，避免与品牌文案抢戏 */
  embedded?: boolean;
};

export default function ValueTypePlayground({ embedded = false }: Props) {
  const [valueType, setValueType] = useState<DemoValueType>('select');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pulse, setPulse] = useState(false);

  const meta = VALUE_TYPE_OPTIONS.find((item) => item.type === valueType) ?? VALUE_TYPE_OPTIONS[0];
  const dynamicColumn = useMemo(() => buildColumn(valueType), [valueType]);
  const formColumns = useMemo<MsFormColumns>(() => [dynamicColumn], [dynamicColumn]);
  const sharedColumns = useMemo(
    () => [
      { title: '名称', dataIndex: 'name', valueType: 'text' as const },
      dynamicColumn,
    ],
    [dynamicColumn],
  );
  const tableColumns = sharedColumns as MsTableColumns;
  const descColumns = sharedColumns as MsDescriptionsColumns;
  const tableData = useMemo(
    () => [sampleRecord(valueType), sampleRecord(valueType, '-02')],
    [valueType],
  );
  const descValues = useMemo(() => sampleRecord(valueType), [valueType]);

  const title = String(dynamicColumn.title);
  const dataIndex = String(dynamicColumn.dataIndex);
  const closeLine = meta.extra ? 7 : 6;
  const endLine = meta.extra ? 8 : 7;

  const handleSelect = (next: DemoValueType) => {
    setValueType(next);
    setPickerOpen(false);
    setPulse(false);
    requestAnimationFrame(() => setPulse(true));
  };

  return (
    <section
      className={embedded ? 'ams-playground-section is-embedded' : 'ams-playground-section'}
      aria-label="valueType 交互演示"
    >
      {!embedded ? (
        <div className="ams-playground-intro">
          <h2>试试 valueType</h2>
          <p>
            改一行配置，<code>MsForm</code> / <code>MsTable</code> / <code>MsDescriptions</code>{' '}
            一起变。
          </p>
        </div>
      ) : (
        <div className="ams-stage-label">
          <span>Live Stage</span>
          <span className="ams-stage-divider" aria-hidden="true" />
          <span>schema → Form · Table · Descriptions</span>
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
              同一份 <code>columns</code> 喂给 Form / Table / Descriptions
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
              <em>runtime · 三端同步</em>
              <span className="ams-badge">valueType = {valueType}</span>
            </div>

            <div className="ams-surfaces">
              <article className="ams-surface">
                <header className="ams-surface-head">
                  <span>Form</span>
                  <em>MsForm</em>
                </header>
                <div className="ams-surface-body">
                  <MsForm
                    key={`form-${valueType}`}
                    noCard
                    columns={formColumns}
                    submitter={{ render: null }}
                    valuesNormal
                  />
                </div>
              </article>

              <article className="ams-surface">
                <header className="ams-surface-head">
                  <span>Table</span>
                  <em>MsTable</em>
                </header>
                <div className="ams-surface-body ams-surface-table">
                  <MsTable
                    key={`table-${valueType}`}
                    noCard
                    search={false}
                    pagination={false}
                    toolbar={{
                      reload: false,
                      size: false,
                      setting: false,
                      fullScreen: false,
                      exporting: false,
                    }}
                    rowKey="id"
                    dataSource={tableData}
                    columns={tableColumns}
                  />
                </div>
              </article>

              <article className="ams-surface">
                <header className="ams-surface-head">
                  <span>Descriptions</span>
                  <em>MsDescriptions</em>
                </header>
                <div className="ams-surface-body">
                  <MsDescriptions
                    key={`desc-${valueType}`}
                    noCard
                    column={1}
                    columns={descColumns}
                    initialValues={descValues}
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
