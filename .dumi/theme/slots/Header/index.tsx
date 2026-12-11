import { Link, useLocation } from 'dumi';
import DumiSearchBar from 'dumi/theme-default/slots/SearchBar';
import SiteContext from 'dumi/theme/slots/SiteContext';
import React, { useCallback, useContext, useEffect, useState, type FC } from 'react';

import { COMPONENT_CATALOG, FIELD_CATALOG } from '../../components/SpecimenArtwork';
import { useLocale as useDemoLocale } from '../../context/locale';
import './index.less';

type AppearanceMode = 'auto' | 'light' | 'dark';

const APPEARANCE_STORAGE_KEY = 'ams-appearance-mode';

interface NavEntry {
  key: string;
  label: string;
  to: string;
  count?: number;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: NavEntry[] = [
  {
    key: 'home',
    label: '首页',
    to: '/',
    match: (p) => p === '' || p === '/' || p.startsWith('/index'),
  },
  {
    key: 'guide',
    label: '指南',
    to: '/guide/introduce',
    match: (p) => p.startsWith('/guide'),
  },
  {
    key: 'components',
    label: '组件',
    to: '/components',
    count: COMPONENT_CATALOG.length,
    match: (p) => p.startsWith('/components'),
  },
  {
    key: 'fields',
    label: '字段',
    to: '/fields',
    count: FIELD_CATALOG.length,
    match: (p) => p.startsWith('/fields'),
  },
  {
    key: 'spec',
    label: '设计系统',
    to: '/spec/intro',
    match: (p) => p.startsWith('/spec'),
  },
];

const Header: FC = () => {
  const { pathname } = useLocation();
  const { updateSiteConfig } = useContext(SiteContext);
  const { locale: demoLocale, toggleLocale } = useDemoLocale();
  const [mode, setMode] = useState<AppearanceMode>('light');

  const applyAppearance = useCallback(
    (nextMode: AppearanceMode) => {
      let resolved: 'light' | 'dark' = 'light';
      if (nextMode === 'auto') {
        const prefersDark =
          typeof window !== 'undefined' &&
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches;
        resolved = prefersDark ? 'dark' : 'light';
      } else {
        resolved = nextMode;
      }
      updateSiteConfig({ theme: [resolved] });
    },
    [updateSiteConfig],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved =
      (window.localStorage.getItem(APPEARANCE_STORAGE_KEY) as AppearanceMode) || 'light';
    setMode(saved);
    applyAppearance(saved);
  }, [applyAppearance]);

  useEffect(() => {
    if (typeof window === 'undefined' || mode !== 'auto' || !window.matchMedia) {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyAppearance('auto');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [mode, applyAppearance]);

  const handleSelectMode = (next: AppearanceMode) => {
    setMode(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, next);
    }
    applyAppearance(next);
  };

  return (
    <header className="ams-header" id="header">
      <div className="ams-header-inner">
        {/* Left: Brand Emblem + Wordmark + v3.0 Badge */}
        <div className="ams-header-left">
          <Link to="/" className="ams-brand-link" aria-label="Antd-MS 首页">
            <svg width="26" height="18" viewBox="0 0 56 36" fill="none" aria-hidden="true">
              <rect
                x="5"
                y="9"
                width="14"
                height="24"
                rx="7"
                transform="rotate(-45 5 9)"
                fill="#0066FF"
              />
              <rect
                x="31"
                y="9"
                width="14"
                height="24"
                rx="7"
                transform="rotate(45 31 9)"
                fill="#0066FF"
                fillOpacity="0.82"
              />
              <path d="M27 8L37 18L27 28L17 18L27 8Z" fill="#06B6D4" />
            </svg>
            <span className="ams-brand-wordmark">Antd-MS</span>
          </Link>
          <span className="ams-version-badge" title="@jaytam/antd-ms v3.0.0 · Ant Design 6">
            v3.0
          </span>
        </div>

        {/* Center: Primary Navigation Tabs */}
        <nav className="ams-header-nav" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`ams-nav-tab ${active ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' ? (
                  <span className="ams-nav-count">{item.count}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search + Appearance Switcher + Demo Locale + GitHub */}
        <div className="ams-header-right">
          <div className="ams-search-slot">
            <DumiSearchBar />
          </div>

          <div className="ams-theme-group" role="group" aria-label="主题外观切换">
            <button
              type="button"
              className={`ams-theme-btn ${mode === 'auto' ? 'is-active' : ''}`}
              onClick={() => handleSelectMode('auto')}
              title="跟随系统亮暗主题"
            >
              自动
            </button>
            <button
              type="button"
              className={`ams-theme-btn ${mode === 'light' ? 'is-active' : ''}`}
              onClick={() => handleSelectMode('light')}
              title="瓷白亮色模式"
              aria-label="亮色模式"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2m-7.07-14.93 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </button>
            <button
              type="button"
              className={`ams-theme-btn ${mode === 'dark' ? 'is-active' : ''}`}
              onClick={() => handleSelectMode('dark')}
              title="曜石暗色模式"
              aria-label="暗色模式"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="ams-icon-pill ams-locale-btn"
            onClick={toggleLocale}
            title="切换组件示例国际化语言 (MsConfigProvider locale)"
          >
            {demoLocale === 'zh' ? 'zh-CN' : 'en-US'}
          </button>

          <a
            href="https://github.com/JayTam/antd-ms"
            target="_blank"
            rel="noreferrer"
            className="ams-icon-pill is-square"
            aria-label="GitHub 仓库"
            title="JayTam/antd-ms"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Mobile Compact Sub-Nav Strip (<720px) */}
      <nav className="ams-mobile-subnav" aria-label="移动端主导航">
        {NAV_ITEMS.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.key}
              to={item.to}
              className={`ams-nav-tab ${active ? 'is-active' : ''}`}
            >
              <span>{item.label}</span>
              {typeof item.count === 'number' ? (
                <span className="ams-nav-count">{item.count}</span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;
