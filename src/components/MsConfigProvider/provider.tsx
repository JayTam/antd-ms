import { useUnmount } from 'ahooks';
import { App, ConfigProvider, message, notification } from 'antd';
import LocalForage from 'localforage';
import { forOwn } from 'lodash-es';
import { createContext, useContext } from 'react';

import { antdMsTheme } from '../../design/antdTheme';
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
  if (withApp) {
    content = <App>{content}</App>;
  }

  return (
    <MsConfigContext.Provider value={contextValue}>
      <LocaleContext.Provider value={locale || defaultLocaleData}>
        <ConfigProvider
          prefixCls={prefixCls}
          theme={theme as any}
          // antd6 去掉 Tag 默认 marginInlineEnd；保留 2.x 间距以免业务布局塌陷
          tag={{ styles: { root: { marginInlineEnd: 8 } } }}
        >
          {content}
        </ConfigProvider>
      </LocaleContext.Provider>
    </MsConfigContext.Provider>
  );
};

export default MsConfigProvider;
