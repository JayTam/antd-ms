import { useLocation } from 'dumi';
import React, { type FC } from 'react';

import BrandLogo from '../../components/BrandLogo';
import './index.less';

type SkeletonVariant = 'home' | 'overview' | 'doc';

function detectVariant(pathname: string): SkeletonVariant {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/' || normalized.startsWith('/index')) {
    return 'home';
  }
  if (normalized === '/components' || normalized === '/fields') {
    return 'overview';
  }
  return 'doc';
}

const Loading: FC = () => {
  const { pathname } = useLocation();
  const variant = detectVariant(pathname);

  return (
    <div
      className={`ams-loading ams-loading--${variant}`}
      role="status"
      aria-live="polite"
      aria-label="页面加载中"
    >
      <div className="ams-loading-badge">
        <span className="ams-loading-logo-wrap">
          <BrandLogo size={18} />
        </span>
        <span className="ams-loading-status-text">Antd Neo 正在加载</span>
        <span className="ams-loading-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>

      {variant === 'home' && (
        <div className="ams-loading-home">
          <div className="ams-loading-hero-top">
            <div className="ams-loading-hero-left">
              <div className="ams-skel ams-skel--pill" style={{ width: 220, height: 28 }} />
              <div className="ams-skel ams-skel--title" style={{ width: '82%', height: 46 }} />
              <div className="ams-skel ams-skel--title" style={{ width: '64%', height: 46 }} />
              <div className="ams-skel" style={{ width: '88%', height: 18, marginTop: 6 }} />
              <div className="ams-skel" style={{ width: '70%', height: 18 }} />
              <div className="ams-loading-cta-row">
                <div className="ams-skel ams-skel--btn" style={{ width: 132, height: 42 }} />
                <div className="ams-skel ams-skel--btn" style={{ width: 120, height: 42 }} />
              </div>
            </div>
            <div className="ams-loading-bento">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="ams-loading-bento-cell">
                  <div className="ams-skel" style={{ width: 64, height: 28 }} />
                  <div className="ams-skel" style={{ width: '72%', height: 14 }} />
                </div>
              ))}
            </div>
          </div>

          <div className="ams-loading-stage">
            <div className="ams-loading-stage-bar">
              <span className="ams-loading-win-dots">
                <i />
                <i />
                <i />
              </span>
              <div className="ams-skel ams-skel--pill" style={{ width: 180, height: 18 }} />
            </div>
            <div className="ams-loading-stage-body">
              <div className="ams-loading-stage-pane">
                <div className="ams-skel" style={{ width: '68%', height: 14 }} />
                <div className="ams-skel" style={{ width: '88%', height: 14 }} />
                <div className="ams-skel" style={{ width: '76%', height: 14 }} />
                <div className="ams-skel" style={{ width: '92%', height: 14 }} />
                <div className="ams-skel" style={{ width: '54%', height: 14 }} />
              </div>
              <div className="ams-loading-stage-pane">
                <div className="ams-loading-table-head">
                  <div className="ams-skel" style={{ width: 140, height: 28 }} />
                  <div className="ams-skel" style={{ width: 96, height: 28 }} />
                </div>
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="ams-loading-table-row">
                    <div className="ams-skel" style={{ width: '28%', height: 14 }} />
                    <div className="ams-skel" style={{ width: '22%', height: 14 }} />
                    <div className="ams-skel ams-skel--pill" style={{ width: 64, height: 20 }} />
                    <div className="ams-skel" style={{ width: '16%', height: 14 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'overview' && (
        <div className="ams-loading-overview">
          <div className="ams-loading-doc-head">
            <div className="ams-skel ams-skel--title" style={{ width: 220, height: 36 }} />
            <div className="ams-skel" style={{ width: '52%', height: 16 }} />
          </div>
          <div className="ams-loading-filter-row">
            {[72, 86, 78, 92, 80, 68].map((w, idx) => (
              <div key={idx} className="ams-skel ams-skel--pill" style={{ width: w, height: 32 }} />
            ))}
          </div>
          <div className="ams-loading-card-grid">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
              <div key={idx} className="ams-loading-specimen-card">
                <div className="ams-loading-specimen-art">
                  <div
                    className="ams-skel"
                    style={{ width: '72%', height: 64, borderRadius: 10 }}
                  />
                </div>
                <div className="ams-loading-specimen-foot">
                  <div className="ams-skel" style={{ width: '56%', height: 16 }} />
                  <div className="ams-skel" style={{ width: '84%', height: 12 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === 'doc' && (
        <div className="ams-loading-doc">
          <div className="ams-loading-doc-head">
            <div className="ams-loading-title-line">
              <div className="ams-skel ams-skel--title" style={{ width: 200, height: 36 }} />
              <div className="ams-skel" style={{ width: 88, height: 22 }} />
            </div>
            <div className="ams-loading-meta-box">
              <div className="ams-skel" style={{ width: 280, height: 15 }} />
              <div className="ams-skel" style={{ width: 196, height: 15 }} />
            </div>
          </div>

          <div className="ams-loading-tabs">
            <div className="ams-skel" style={{ width: 52, height: 18 }} />
            <div className="ams-skel" style={{ width: 68, height: 18 }} />
            <div className="ams-skel" style={{ width: 60, height: 18 }} />
          </div>

          <div className="ams-loading-prose">
            <div className="ams-skel" style={{ width: '92%', height: 15 }} />
            <div className="ams-skel" style={{ width: '78%', height: 15 }} />
            <div className="ams-skel" style={{ width: '54%', height: 15 }} />
          </div>

          <div className="ams-loading-demo-card">
            <div className="ams-loading-demo-body">
              <div className="ams-loading-table-head">
                <div className="ams-skel ams-skel--btn" style={{ width: 96, height: 32 }} />
                <div className="ams-skel" style={{ width: 220, height: 32 }} />
                <div className="ams-loading-demo-actions">
                  <div className="ams-skel" style={{ width: 64, height: 32 }} />
                  <div className="ams-skel" style={{ width: 64, height: 32 }} />
                </div>
              </div>
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="ams-loading-table-row">
                  <div className="ams-skel" style={{ width: '26%', height: 14 }} />
                  <div className="ams-skel" style={{ width: '20%', height: 14 }} />
                  <div className="ams-skel ams-skel--pill" style={{ width: 68, height: 20 }} />
                  <div className="ams-skel" style={{ width: '18%', height: 14 }} />
                </div>
              ))}
            </div>
            <div className="ams-loading-demo-foot">
              <div className="ams-skel" style={{ width: 120, height: 14 }} />
              <div className="ams-loading-demo-icons">
                <div className="ams-skel" style={{ width: 18, height: 18, borderRadius: 4 }} />
                <div className="ams-skel" style={{ width: 18, height: 18, borderRadius: 4 }} />
                <div className="ams-skel" style={{ width: 18, height: 18, borderRadius: 4 }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Loading;
