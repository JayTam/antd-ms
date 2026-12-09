import { CloseOutlined } from '@ant-design/icons';

import type { MsFormColumns, MsFormColumnType, MsTableColumnType } from '@jaytam/antd-ms';
import type { FormInstance } from 'antd';
import { Col, Tooltip } from 'antd';
import { get, isFunction, isNil, omit } from 'lodash-es';

import MsField from '../../../MsField';
import { clearValues } from './utils';
import { useLocale } from '@jaytam/antd-ms/locale';

type TagsFieldProps = Omit<MsFormColumnType, 'columns' | 'valueType'> &
  Pick<MsTableColumnType, 'splitFilterTags'> & {
    valueType?: any;
    value?: any;
    onChange?: any;
    query?: Record<string, any>;
    form: FormInstance;
    columns: MsFormColumns;
    hideCloseIcon?: boolean;
    // 视图组件需要,勿删
    onDelete?: () => void;
  };

const OMIT_KEYS = [
  '_colProps',
  '_formItemProps',
  '_fieldProps',
  'query',
  'columns',
  'form',
  'ellipsis',
  'editable',
  'copyable',
  'actions',
];

/**
 * 筛选项在筛选标签中的展示效果
 * @param props
 * @returns
 */
function TagsField(props: TagsFieldProps) {
  const { query, dataIndex } = props;

  const value = get(query, dataIndex ?? []);

  if (isNil(value)) return null;

  return <CommonTagsField {...props} />;
}

/**
 * 普通筛选项在筛选标签中的展示效果
 * @param props
 * @returns
 */
function CommonTagsField(props: TagsFieldProps) {
  const {
    title,
    query,
    dataIndex,
    form,
    params,
    fieldProps,
    columns,
    hideCloseIcon,
    splitFilterTags,
    onDelete,
  } = props;

  const msFieldProps = isFunction(fieldProps) ? fieldProps(form) : fieldProps;

  const { currentLocale } = useLocale('MsForm');

  /** 当前字段值 */
  const value = get(query, dataIndex ?? []);

  // 分割标签
  if (splitFilterTags) {
    const list = value?.split(/[,，]/).filter((item: string) => !isNil(item) && item !== '');

    const handleClearItem = (index: number) => {
      list.splice(index, 1);
      const listValue = list.join(',');
      form.setFieldValue(dataIndex, listValue);
      form.submit();
    };

    return list?.map((item: any, index: number) => (
      <Col key={index}>
        <div className="ms-tags-form-item">
          <span className="ms-tags-form-item-label">{title}</span>
          <div className="ms-tags-form-item-value">
            <MsField
              {...omit(props, OMIT_KEYS)}
              value={item}
              // @ts-ignore
              params={isFunction(params) ? params(form) : params}
              fieldProps={msFieldProps}
              _disableStatus={true}
            />
          </div>
          {hideCloseIcon ? (
            <Tooltip title={currentLocale.requireNoDel}>
              <CloseOutlined disabled className="ms-tags-form-item-icon disabled" />
            </Tooltip>
          ) : (
            <CloseOutlined
              onClick={() => {
                handleClearItem(index);
                onDelete?.();
              }}
              className="ms-tags-form-item-icon"
            />
          )}
        </div>
      </Col>
    ));
  }

  return (
    <div className="ms-tags-form-item">
      <span className="ms-tags-form-item-label">{title}</span>
      <div className="ms-tags-form-item-value">
        <MsField
          {...omit(props, OMIT_KEYS)}
          value={value}
          // @ts-ignore
          params={isFunction(params) ? params(form) : params}
          fieldProps={msFieldProps}
          _disableStatus={true}
        />
      </div>
      {hideCloseIcon ? null : (
        <CloseOutlined
          onClick={() => {
            clearValues(dataIndex, columns, form);
            onDelete?.();
          }}
          className="ms-tags-form-item-icon"
        />
      )}
    </div>
  );
}

export default TagsField;
