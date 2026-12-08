import type { LocaleType } from '@jaytam/antd-ms/locale';
import type { AntdMsTheme } from '../../design/antdTheme';
import type { BrowserOptions } from '@sentry/react';
import type { ReactNode } from 'react';

export type MsConfigContextType = {
  /**
   * 额外的icon资源
   */
  iconScriptUrl?: string | string[];

  /**
   * Sentry配置
   */
  sentryInfo?: SentryConfigType;

  /**
   * localforage 实例
   */
  store: LocalForage;

  /**
   * 持久化命名空间
   */
  storeNameSpace?: string;

  /**
   * 资源接口版本
   */
  resourceApiVersion?: 'v1' | 'v2';

  children?: React.ReactNode;
  /**
   * MsPage是否开启自动返回
   */
  pageAutoBack?: boolean;

  /** 国际化配置 */
  locale?: LocaleType;

  /**
   * 透传 antd ConfigProvider 的 class 前缀（默认 `ant`）。
   * Phase A 起支持；与库内 Less `@ant-prefix` 保持一致。
   */
  prefixCls?: string;

  /**
   * antd v5+ Design Token 主题（`ConfigProvider.theme`）。
   * Phase A：写入 context，并在 antd≥5 时注入 ConfigProvider；antd4 下仅透传存储，不生效。
   * 未传时默认使用 `getAntdTheme()`（由历史 modifyVars 映射）。
   */
  theme?: AntdMsTheme | Record<string, unknown>;

  /**
   * 是否用 antd `App` 包裹子树（静态 message/notification/modal 走 hooks 上下文）。
   * 仅 antd≥5 生效；antd4 忽略。默认 true（antd≥5）。
   */
  withApp?: boolean;
};

export type MsConfigProviderProps = Omit<MsConfigContextType, 'store'> & { children?: ReactNode };

export interface SentryConfigType extends BrowserOptions {
  /**
   * dev环境启用
   * @default false
   */
  devEnable?: boolean;
  /** 业务系统方式  */
  dsns?: {
    'online-sentry-dsn': string;
    'offline-sentry-dsn': string;
  } & Record<string, string>;
}
