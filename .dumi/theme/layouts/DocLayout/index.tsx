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
import Homepage from 'dumi-theme-antd/dist/layouts/HomePageLayout';
import SidebarLayout from 'dumi-theme-antd/dist/layouts/SidebarLayout';
import Footer from 'dumi/theme/slots/Footer';
import Header from 'dumi/theme/slots/Header';
import SiteContext from 'dumi/theme/slots/SiteContext';
import 'dumi-theme-antd/dist/static/style';

import ValueTypePlayground from '../../components/ValueTypePlayground';

/**
 * 覆盖主题 DocLayout：首页强制渲染 HomePageLayout（忽略 index.md outlet），
 * 否则 themeConfig.features / actions 不会出现。
 * 在主题首页下方追加真实 MsForm 的 valueType 交互演示。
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
      return (
        <>
          <Homepage />
          <ValueTypePlayground />
          <Footer />
        </>
      );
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
    </div>
  );
};

export default DocLayout;
