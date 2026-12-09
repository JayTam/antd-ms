import type { MsFiledRequestFieldPropsType } from '@jaytam/antd-ms/hooks/useFieldRequest/types';
import type { GetProps } from 'antd';
import type { Checkbox } from 'antd';
import type { DefaultOptionType } from 'antd/es/select';
import type { MsFieldBasePropsWithRequest } from '../../components/MsField/types';

type AntCheckboxGroupProps = GetProps<typeof Checkbox.Group>;

export type CheckboxProps = Omit<AntCheckboxGroupProps, 'value' | 'defaultValue' | 'onChange'> & {
  value?: any[];
  defaultValue?: any[];
  onChange?: (value: any[], selectOptions: DefaultOptionType[]) => void;
  loading?: boolean;
} & MsFiledRequestFieldPropsType;

export type MsCheckboxProps = MsFieldBasePropsWithRequest<CheckboxProps>;

export type MsCheckboxRef = React.Ref<HTMLDivElement>;
