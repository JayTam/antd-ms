import type { UploadProps as AntUploadProps, UploadFile } from 'antd';
import type { ReactNode, Ref } from 'react';
import type { MsFieldBaseProps } from '../../components/MsField/types';

export type UploadProps = AntUploadProps & {
  uploadRender?: UploadRenderType;
  value?: UploadFile | UploadFile[];
  uploadType?: 'profile' | 'dragger' | 'draggerPaste';
  postRes?: (res: any) => Record<string, any>;
  // 文件变动的方法
  onFileChange?: (info: UploadChangeParam<UploadFile<any>>) => void;
  /* 上传按钮后缀 */
  uploadSuffixRender?: ReactNode;
};

export interface UploadChangeParam<T = UploadFile> {
  file: T;
  fileList: T[];
  event?: {
    percent: number;
  };
}

export type MsUploadProps = MsFieldBaseProps<UploadProps>;

export type MsUploadRef = Ref<any>;

export type UploadEditProps = {
  uploadConfig: AntUploadProps & { uploadSuffixRender?: ReactNode };
  loading?: boolean;
  uploadRender?: UploadRenderType;
};

type UploadRenderType = React.ReactNode | ((loading?: boolean) => React.ReactNode);

/** antd5: ShowUploadListInterface renamed conceptually; keep local alias for itemRender */
export type ShowUploadListProps = NonNullable<
  Exclude<AntUploadProps['showUploadList'], boolean | undefined>
>;

export type PreviewType = {
  open?: boolean;
  url?: string;
  title?: string;
  fileType?: string;
};
