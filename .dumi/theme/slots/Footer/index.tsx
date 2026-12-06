import { Link } from 'dumi';
import useLocaleValue from 'dumi-theme-antd/dist/hooks/useLocaleValue';
import './index.less';

type NavItem = {
  title: string;
  link: string;
};

const DEFAULT_LINKS: NavItem[] = [
  { title: '设计', link: '/spec/intro' },
  { title: '开发', link: '/guide/introduce' },
  { title: 'Components', link: '/components' },
  { title: 'Fields', link: '/fields' },
];

function isExternal(link: string) {
  return /^(\w+:)\/\/|^(mailto|tel):/.test(link);
}

/**
 * 覆盖主题 Footer：与首页视觉对齐的轻量页脚。
 */
export default function Footer() {
  const footerText =
    (useLocaleValue('footer') as string) || `Copyright © ${new Date().getFullYear()} JayTam`;
  const github =
    (useLocaleValue('github') as string) || 'https://github.com/JayTam/antd-ms';
  const nav = ((useLocaleValue('nav') as NavItem[]) || DEFAULT_LINKS).slice(0, 4);
  const year = new Date().getFullYear();
  const copyright = footerText.includes('2025')
    ? footerText.replace('2025', String(year))
    : footerText;

  return (
    <footer className="ams-footer" aria-label="页脚">
      <div className="ams-footer-wash" aria-hidden="true" />
      <div className="ams-footer-shell">
        <div className="ams-footer-main">
          <div className="ams-footer-brand">
            <p className="ams-footer-eyebrow">Antd-MS</p>
            <strong>让中台开发更简单</strong>
            <p>配置驱动的 React 业务组件库，基于 Ant Design 二次封装。</p>
          </div>

          <nav className="ams-footer-nav" aria-label="页脚导航">
            <p className="ams-footer-nav-title">文档</p>
            <ul>
              {nav.map((item) => (
                <li key={item.link}>
                  {isExternal(item.link) ? (
                    <a href={item.link} target="_blank" rel="noreferrer">
                      {item.title}
                    </a>
                  ) : (
                    <Link to={item.link}>{item.title}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ams-footer-nav" aria-label="社区">
            <p className="ams-footer-nav-title">社区</p>
            <ul>
              <li>
                <a href={github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <Link to="/guide/changelog">Changelog</Link>
              </li>
              <li>
                <Link to="/guide/install">快速上手</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="ams-footer-bottom">
          <span>{copyright}</span>
          <span className="ams-footer-meta">Built for mid-platform</span>
        </div>
      </div>
    </footer>
  );
}
