import { GithubOutlined } from '@ant-design/icons';
import { Link } from 'dumi';
import useLocaleValue from 'dumi-theme-antd/dist/hooks/useLocaleValue';

import './index.less';

type NavItem = {
  title: string;
  link: string;
};

const DOC_LINKS: NavItem[] = [
  { title: '设计规范', link: '/spec/intro' },
  { title: '快速上手', link: '/guide/install' },
  { title: 'Components', link: '/components' },
  { title: 'Fields', link: '/fields' },
];

const RESOURCE_LINKS: NavItem[] = [
  { title: 'Changelog', link: '/guide/changelog' },
  { title: '贡献指南', link: '/guide/contributing' },
  { title: '开发规范', link: '/guide/standard' },
];

function isExternal(link: string) {
  return /^(\w+:)\/\/|^(mailto|tel):/.test(link);
}

function FooterLink({ item }: { item: NavItem }) {
  if (isExternal(item.link)) {
    return (
      <a href={item.link} target="_blank" rel="noreferrer">
        {item.title}
      </a>
    );
  }
  return <Link to={item.link}>{item.title}</Link>;
}

/**
 * 覆盖主题 Footer：白底 ink 字色，与整站文档视觉对齐。
 */
export default function Footer() {
  const footerText =
    (useLocaleValue('footer') as string) || `Copyright © ${new Date().getFullYear()} JayTam`;
  const github =
    (useLocaleValue('github') as string) || 'https://github.com/JayTam/antd-ms';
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
            <Link className="ams-footer-logo" to="/" aria-label="Antd-MS 首页">
              <img src="/svgs/logo.svg" alt="Antd-MS" width={148} height={26} />
            </Link>
            <p className="ams-footer-lead">
              配置驱动的 React 业务组件库，让中台开发更简单。
            </p>
            <a className="ams-footer-github" href={github} target="_blank" rel="noreferrer">
              <GithubOutlined aria-hidden />
              <span>GitHub</span>
            </a>
          </div>

          <nav className="ams-footer-nav" aria-label="文档">
            <p className="ams-footer-nav-title">文档</p>
            <ul>
              {DOC_LINKS.map((item) => (
                <li key={item.link}>
                  <FooterLink item={item} />
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ams-footer-nav" aria-label="资源">
            <p className="ams-footer-nav-title">资源</p>
            <ul>
              {RESOURCE_LINKS.map((item) => (
                <li key={item.link}>
                  <FooterLink item={item} />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="ams-footer-bottom">
          <span>{copyright}</span>
          <span className="ams-footer-meta">Based on Ant Design</span>
        </div>
      </div>
    </footer>
  );
}
