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

function scrollSidebarSelectedIntoView() {
  const selected = document.querySelector(
    '.main-menu-inner .ant-menu-item-selected',
  ) as HTMLElement | null;
  const scroller = document.querySelector('.main-menu-inner') as HTMLElement | null;
  if (!selected || !scroller) return false;

  const selectedRect = selected.getBoundingClientRect();
  const scrollerRect = scroller.getBoundingClientRect();
  const selectedTop = selectedRect.top - scrollerRect.top + scroller.scrollTop;
  const viewHeight = scroller.clientHeight;
  const target = Math.max(0, selectedTop - viewHeight / 2 + selectedRect.height / 2);
  const maxScroll = Math.max(0, scroller.scrollHeight - viewHeight);
  const next = Math.min(target, maxScroll);

  if (Math.abs(scroller.scrollTop - next) > 4) {
    scroller.scrollTop = next;
  }
  return true;
}

function scheduleSidebarScroll() {
  let cancelled = false;
  let tries = 0;
  const run = () => {
    if (cancelled) return;
    const ok = scrollSidebarSelectedIntoView();
    tries += 1;
    if (!ok && tries < 16) {
      window.setTimeout(run, 40);
    } else if (ok) {
      window.setTimeout(() => {
        if (!cancelled) scrollSidebarSelectedIntoView();
      }, 100);
    }
  };
  const id = window.setTimeout(run, 0);
  return () => {
    cancelled = true;
    window.clearTimeout(id);
  };
}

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

  // 侧栏选中滚动：不可从 app.tsx import umi（循环依赖会白屏），改听 history API
  useEffect(() => {
    let stopSchedule = scheduleSidebarScroll();
    const reschedule = () => {
      stopSchedule();
      stopSchedule = scheduleSidebarScroll();
    };

    const onPopState = () => reschedule();
    window.addEventListener('popstate', onPopState);

    const wrap = (type: 'pushState' | 'replaceState') => {
      const raw = history[type];
      history[type] = function (this: History, ...args: Parameters<History['pushState']>) {
        const ret = raw.apply(this, args);
        reschedule();
        return ret;
      };
      return () => {
        history[type] = raw;
      };
    };
    const restorePush = wrap('pushState');
    const restoreReplace = wrap('replaceState');

    return () => {
      stopSchedule();
      window.removeEventListener('popstate', onPopState);
      restorePush();
      restoreReplace();
    };
  }, []);

  return (
    <LocaleContext.Provider value={contextValue}>
      <MsConfigProvider locale={locale === 'zh' ? zh_CN : en_US}>
        <ConfigProvider locale={locale === 'zh' ? zh : en}>{children}</ConfigProvider>
      </MsConfigProvider>
    </LocaleContext.Provider>
  );
}
