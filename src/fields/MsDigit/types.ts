import type { GetRef, InputNumber, InputNumberProps } from 'antd';
import type { MsFieldBaseProps } from '../../components/MsField/types';

export type DigitProps = InputNumberProps<any> & { onSearch?: (value: any) => void };

export type MsDigitProps = MsFieldBaseProps<DigitProps>;

export interface MsDigitRef extends GetRef<typeof InputNumber> {}
