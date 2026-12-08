import { useUnmount } from 'ahooks';
import { ConfigProvider, message, notification } from 'antd';
import LocalForage from 'localforage';
import { forOwn } from 'lodash-es';
import { createContext, useContext, useMemo } from 'react';

import { antdMsTheme } from '../../design/antdTheme';
import type { LocaleType } from '../../locale';
import { defaultLocaleData, LocaleContext } from '../../locale';
import { Provider as NiceModalProvider } from '../NiceModal';
import useSentry from './hooks/useSentry';
import useStore, { DB_NAME } from './hooks/useStore';
import type { MsConfigContextType, MsConfigProviderProps } from './types';

/**
 * MsConfigProvider 默认值
 */
export const defaultContextValue: MsConfigContextType = {
  resourceApiVersion: 'v1',
  store: LocalForage.createInstance({ name: DB_NAME }),
  prefixCls: 'ant',
  theme: antdMsTheme,
  withApp: true,
};

export const MsConfigContext = createContext<MsConfigContextType>(defaultContextValue);

/**
 * 修改默认值
 */
export const setConfig = (config: Omit<MsConfigProviderProps, 'children'>) => {
  forOwn(config, (value, key) => {
    // @ts-ignore
    defaultContextValue[key] = value;
  });
};

/**
 * 通过 hooks 获取配置
 */
export const useConfig = () => {
  return useContext(MsConfigContext);
};

/** antd 主版本（用于 theme / App 能力探测，避免硬依赖 antd5 类型） */
function getAntdMajor(): number {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const ver = require('antd/package.json')?.version as string | undefined;
    return Number.parseInt(ver?.split('.')[0] ?? '4', 10) || 4;
  } catch {
    return 4;
  }
}

const MsConfigProvider = (props: MsConfigProviderProps) => {
  const {
    sentryInfo = {},
    storeNameSpace = 'ms-space',
    children,
    locale,
    prefixCls = 'ant',
    theme = antdMsTheme,
    withApp = true,
    ...restProps
  } = props;

  useSentry(sentryInfo);

  const store = useStore(storeNameSpace);
  const antdMajor = useMemo(() => getAntdMajor(), []);

  // 切换微应用，销毁提示组件
  useUnmount(() => {
    notification.destroy();
    message.destroy();
  });

  const contextValue: MsConfigContextType = {
    ...restProps,
    store,
    storeNameSpace,
    sentryInfo,
    prefixCls,
    theme,
    withApp,
  };

  let content = <NiceModalProvider>{children}</NiceModalProvider>;

  // antd5+：注入 Design Token；可选 App 包裹（静态方法走上下文）
  if (antdMajor >= 5) {
    const AntdApp = (require('antd') as typeof import('antd')).App;
    if (withApp && AntdApp) {
      content = <AntdApp>{content}</AntdApp>;
    }
  }

  const configProviderProps: Record<string, unknown> = { prefixCls };
  if (antdMajor >= 5 && theme) {
    configProviderProps.theme = theme;
  }

  return (
    <MsConfigContext.Provider value={contextValue}>
      <LocaleContext.Provider value={locale || defaultLocaleData}>
        <ConfigProvider {...configProviderProps}>{content}</ConfigProvider>
      </LocaleContext.Provider>
    </MsConfigContext.Provider>
  );
};

export default MsConfigProvider;
