import type { MsFieldBaseProps } from '@jaytam/antd-ms/components/MsField/types';
import type { GetRef, InputNumber, InputNumberProps } from 'antd';
import type { Ref } from 'react';

export type MsInputNumberProps = MsFieldBaseProps<
  InputNumberProps & { onSearch?: (value: number) => void }
>;

export interface InputNumberRef extends GetRef<typeof InputNumber> {}
export type MsInputNumberRef = Ref<InputNumberRef>;
