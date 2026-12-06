import { ConfigProvider } from 'antd';
import zh from 'antd/es/locale/zh_CN';
import en from 'antd/es/locale/en_US';
import moment from 'moment';
import { useEffect, useMemo, useState, type ReactNode } from 'react';

import { MsConfigProvider } from '../src/components';
import en_US from '../src/locale/en_US';
import zh_CN from '../src/locale/zh_CN';
import { LocaleContext } from './theme/context/locale';

//@ts-ignore
import 'moment/locale/zh-cn';

/**
 * 外层包 MsConfigProvider + antd@4 ConfigProvider（组件 demo 仍用库内 antd4）。
 * 站点壳层的 antd@5 ConfigProvider 由 dumi-theme-antd 的 GlobalLayout 提供。
 */
export function rootContainer(container: ReactNode) {
  return <DocsProviders>{container}</DocsProviders>;
}

function DocsProviders({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<'zh' | 'en'>('zh');

  const contextValue = useMemo(
    () => ({
      locale,
      toggleLocale: () => setLocale((prev) => (prev === 'zh' ? 'en' : 'zh')),
    }),
    [locale],
  );

  useEffect(() => {
    moment.locale(locale === 'zh' ? 'zh-cn' : 'en');
  }, [locale]);

  return (
    <LocaleContext.Provider value={contextValue}>
      <MsConfigProvider locale={locale === 'zh' ? zh_CN : en_US}>
        <ConfigProvider locale={locale === 'zh' ? zh : en}>{children}</ConfigProvider>
      </MsConfigProvider>
    </LocaleContext.Provider>
  );
}
