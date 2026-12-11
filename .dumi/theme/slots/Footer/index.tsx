import { Link } from 'dumi';
import useLocaleValue from 'dumi-theme-antd/dist/hooks/useLocaleValue';
import React from 'react';

import './index.less';

export default function Footer() {
  const footerText =
    (useLocaleValue('footer') as string) || `Copyright © ${new Date().getFullYear()} JayTam`;
  const github = (useLocaleValue('github') as string) || 'https://github.com/JayTam/antd-ms';

  return (
    <footer className="ams-footer" aria-label="页脚">
      <div className="ams-footer-shell">
        <div className="ams-footer-grid">
          <div>
            <div className="ams-footer-brand-head">
              <Link to="/" className="ams-footer-brand-link" aria-label="Antd-MS 首页">
                <svg width="24" height="17" viewBox="0 0 56 36" fill="none" aria-hidden="true">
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
                <span>Antd-MS</span>
              </Link>
              <span className="ams-footer-pkg-tag">@jaytam/antd-ms@3.0.0</span>
            </div>
            <p className="ams-footer-lead">
              面向中后台与云原生控制台的 Schema 驱动 React 业务组件系统。基于 Ant Design 6 CSS-in-JS
              构建，让表单、表格与详情在同一份字段契约下演进。
            </p>
          </div>

          <nav aria-label="核心导览">
            <p className="ams-footer-col-title">核心导览</p>
            <ul className="ams-footer-list">
              <li>
                <Link to="/guide/install">快速上手与迁移</Link>
              </li>
              <li>
                <Link to="/components">业务组件总览 (19)</Link>
              </li>
              <li>
                <Link to="/fields">字段原语图谱 (28)</Link>
              </li>
              <li>
                <Link to="/spec/intro">设计系统与 Tokens</Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="ams-footer-col-title">Workspace 子包</p>
            <ul className="ams-footer-list is-mono">
              <li>@jaytam/antd-ms</li>
              <li>@jaytam/schema-render</li>
              <li>@jaytam/icons</li>
              <li>@jaytam/request-ms</li>
            </ul>
          </div>

          <div>
            <p className="ams-footer-col-title">技术标准</p>
            <div className="ams-footer-pills">
              <span>React 18+</span>
              <span>Ant Design 6</span>
              <span>TypeScript 5</span>
              <span>ES Modules</span>
            </div>
          </div>
        </div>

        <div className="ams-footer-bottom">
          <span>{footerText} · MIT License</span>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/guide/changelog">更新日志</Link>
            <a href={github} target="_blank" rel="noreferrer">
              GitHub 仓库 ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
