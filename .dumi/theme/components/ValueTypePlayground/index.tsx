import type { MsFormColumns, MsFormColumnType } from '../../../../src/components/MsForm';
import MsForm from '../../../../src/components/MsForm';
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
    note: '下拉选择：适合枚举状态、类型等有限选项。',
    extra: 'valueEnum',
  },
  {
    type: 'text',
    label: 'text',
    note: '单行文本：最基础的输入，适合名称、编号、短备注。',
  },
  {
    type: 'textArea',
    label: 'textArea',
    note: '多行文本：适合说明、原因、长备注。',
    extra: 'rows',
  },
  {
    type: 'digit',
    label: 'digit',
    note: '数字：带步进的数值输入，适合金额、数量、配额。',
    extra: 'min',
  },
  {
    type: 'date',
    label: 'date',
    note: '日期：自动渲染日期选择器，省去手写 DatePicker 样板。',
  },
  {
    type: 'switch',
    label: 'switch',
    note: '开关：布尔状态一键切换，适合启用 / 停用。',
  },
  {
    type: 'radio',
    label: 'radio',
    note: '单选：选项更外露，适合 2–4 个互斥状态。',
    extra: 'valueEnum',
  },
  {
    type: 'checkbox',
    label: 'checkbox',
    note: '多选：一次勾选多个标签或权限项。',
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
        initialValue: ['doing'],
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
        fieldProps: { rows: 3, placeholder: '请输入备注' },
      };
    case 'text':
    default:
      return {
        title: '名称',
        dataIndex: 'name',
        valueType: 'text',
        initialValue: '星云科技',
        fieldProps: { placeholder: '请输入名称' },
      };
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
        <span className="ams-p">fieldProps</span>: {'{'} rows: 3 {'}'},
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
  const columns = useMemo<MsFormColumns>(
    () => [
      {
        title: '业务线',
        dataIndex: 'biz',
        valueType: 'select',
        valueEnum: { mid: '中台', ops: '运营', finance: '财务' },
        initialValue: 'mid',
      },
      buildColumn(valueType),
    ],
    [valueType],
  );
  const column = buildColumn(valueType);
  const title = String(column.title);
  const dataIndex = String(column.dataIndex);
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
            左侧改配置，右侧用真实 <code>MsForm</code> 立刻长出对应控件。
          </p>
        </div>
      ) : (
        <div className="ams-stage-label">
          <span>Live Stage</span>
          <span className="ams-stage-divider" aria-hidden="true" />
          <span>schema → MsForm</span>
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

          <section className="ams-pane ams-runtime" aria-label="运行侧">
            <div className="ams-pane-bar">
              <em>MsForm · runtime</em>
              <span className="ams-badge">valueType = {valueType}</span>
            </div>
            <div className="ams-form-stage">
              <MsForm
                key={valueType}
                noCard
                columns={columns}
                submitter={{ render: null }}
                valuesNormal
              />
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
