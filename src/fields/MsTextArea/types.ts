import type { GetProps, GetRef } from 'antd';
import type { Input } from 'antd';
import type { Ref } from 'react';
import type { MsFieldBaseProps } from '../../components/MsField/types';

type TextAreaProps = GetProps<typeof Input.TextArea>;
type TextAreaRef = GetRef<typeof Input.TextArea>;

export type MsTextAreaProps = MsFieldBaseProps<TextAreaProps>;

export type MsTextAreaRef = Ref<TextAreaRef>;
