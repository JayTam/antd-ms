import { css } from '@emotion/react';
import classNames from 'classnames';
import {
  Helmet,
  Outlet,
  useLocale,
  useLocation,
  useRouteMeta,
  useSiteData,
} from 'dumi';
import React, { useContext, useEffect, useMemo, type FC } from 'react';

import GlobalStyles from 'dumi-theme-antd/dist/common/GlobalStyles';
import useLocaleValue from 'dumi-theme-antd/dist/hooks/useLocaleValue';
import SidebarLayout from 'dumi-theme-antd/dist/layouts/SidebarLayout';
import Footer from 'dumi/theme/slots/Footer';
import Header from 'dumi/theme/slots/Header';
import SiteContext from 'dumi/theme/slots/SiteContext';
import 'dumi-theme-antd/dist/static/style';

import CustomHomePage from '../CustomHomePage';

/**
 * 覆盖主题 DocLayout：
 * - 文档页仍用主题 SidebarLayout
 * - 首页用 CustomHomePage（品牌首屏 + 真实 MsForm 双屏），不再拼默认 HomePageLayout
 */
const DocLayout: FC = () => {
  const locale = useLocale();
  const { pathname, hash } = useLocation();
  const routeMeta = useRouteMeta();
  const title = useLocaleValue('title');
  const description = useLocaleValue('description');
  const { loading } = useSiteData();
  const { direction } = useContext(SiteContext);

  const isHome =
    ['', '/'].includes(pathname) || pathname.startsWith('/index');

  const content = useMemo(() => {
    if (isHome) {
      return <CustomHomePage />;
    }

    if (routeMeta.frontmatter?.sidebar === false) {
      return (
        <div>
          <Outlet />
        </div>
      );
    }

    return (
      <SidebarLayout>
        <Outlet />
      </SidebarLayout>
    );
  }, [isHome, routeMeta]);

  useEffect(() => {
    const id = hash.replace('#', '');
    if (id) {
      document.getElementById(decodeURIComponent(id))?.scrollIntoView();
    }
  }, [loading, hash]);

  // 保险：本地 DocLayout 生效时，路由变化后把侧栏选中项滚进视野
  useEffect(() => {
    if (isHome) return;
    let cancelled = false;
    let tries = 0;
    const run = () => {
      if (cancelled) return;
      const selected = document.querySelector(
        '.main-menu-inner .ant-menu-item-selected',
      ) as HTMLElement | null;
      const scroller = document.querySelector('.main-menu-inner') as HTMLElement | null;
      if (selected && scroller) {
        const selectedRect = selected.getBoundingClientRect();
        const scrollerRect = scroller.getBoundingClientRect();
        const selectedTop =
          selectedRect.top - scrollerRect.top + scroller.scrollTop;
        const viewHeight = scroller.clientHeight;
        const target = Math.max(
          0,
          selectedTop - viewHeight / 2 + selectedRect.height / 2,
        );
        const maxScroll = Math.max(0, scroller.scrollHeight - viewHeight);
        scroller.scrollTop = Math.min(target, maxScroll);
        return;
      }
      tries += 1;
      if (tries < 16) window.setTimeout(run, 40);
    };
    const id = window.setTimeout(run, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [pathname, isHome]);

  return (
    <div
      css={css`
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      `}
    >
      <Helmet encodeSpecialCharacters={false}>
        <html
          lang={locale.id}
          data-direction={direction}
          className={classNames(['dumi-theme-antd-root', { rtl: direction === 'rtl' }])}
        />
        <title>
          {`${title || 'Antd-MS'}${description ? `-${description}` : ''}`}
        </title>
        <meta name="description" content={description} />
      </Helmet>
      <GlobalStyles />
      <Header />
      {content}
      {/* 全站统一全宽 Footer；隐藏 Content 列内嵌的那一份，避免侧栏页裁切 */}
      <Footer />
    </div>
  );
};

export default DocLayout;
