import { Button, ConfigProvider, Input, Select, Space, Tag, message } from 'antd';
import React, { memo, useState } from 'react';

import './index.less';

const PRESETS = [
  { name: '钴蓝科技 (默认)', color: '#0066FF', radius: 8 },
  { name: '云原生青碧', color: '#0D9488', radius: 6 },
  { name: '深海天青蓝', color: '#0284C7', radius: 10 },
  { name: '金融琥珀金', color: '#D97706', radius: 4 },
];

const SEMANTIC_TOKENS = [
  { token: 'colorPrimary', label: '品牌主色', hex: '#0066FF' },
  { token: 'colorSuccess', label: '运行正常 / 成功', hex: '#10B981' },
  { token: 'colorWarning', label: '配额预警 / 告警', hex: '#F59E0B' },
  { token: 'colorError', label: '高危销毁 / 异常', hex: '#EF4444' },
];

const TokenStudio: React.FC = () => {
  const [primary, setPrimary] = useState('#0066FF');
  const [radius, setRadius] = useState(8);

  const jsxSnippet = `<NeoConfigProvider
  theme={{
    ...getAntdTheme(),
    token: {
      colorPrimary: '${primary}',
      borderRadius: ${radius},
    },
  }}
/>`;

  const copyRaw = (text: string, tip: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    message.success(tip);
  };

  return (
    <section className="ams-token-studio">
      <div className="ams-ts-grid">
        <div className="ams-ts-panel">
          <div>
            <div
              style={{
                fontFamily: 'var(--ams-mono)',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--site-accent)',
                marginBottom: 6,
              }}
            >
              ANTD 6 RUNTIME TOKENS
            </div>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 750 }}>实时主题实验室</h3>
            <p style={{ margin: '6px 0 16px', fontSize: 13, color: 'var(--site-muted)' }}>
              Antd Neo 彻底告别 webpack less-loader，通过 <code>NeoConfigProvider</code> 与{' '}
              <code>getAntdTheme()</code> 纯运行时注入品牌色与圆角。
            </p>

            <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}>预设企业品牌色</div>
            <div className="ams-ts-presets">
              {PRESETS.map((p) => (
                <button
                  key={p.color}
                  type="button"
                  className={`ams-ts-preset-btn ${primary === p.color ? 'is-active' : ''}`}
                  onClick={() => {
                    setPrimary(p.color);
                    setRadius(p.radius);
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 99,
                      background: p.color,
                      flexShrink: 0,
                    }}
                  />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>

            <div style={{ fontSize: 12.5, fontWeight: 600, margin: '16px 0 8px' }}>
              控件圆角 (borderRadius)
            </div>
            <div className="ams-ts-radii">
              {[4, 6, 8, 10, 12].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={radius === r ? 'is-active' : ''}
                  onClick={() => setRadius(r)}
                >
                  {r}px
                </button>
              ))}
            </div>
          </div>

          <div>
            <pre
              style={{
                margin: 0,
                padding: 12,
                borderRadius: 10,
                background: 'var(--site-code-bg)',
                color: '#bae6fd',
                fontFamily: 'var(--ams-mono)',
                fontSize: 12,
                lineHeight: 1.55,
                overflowX: 'auto',
              }}
            >
              <code>{jsxSnippet}</code>
            </pre>
            <button
              type="button"
              onClick={() => copyRaw(jsxSnippet, '已复制 MsConfigProvider 主题配置')}
              style={{
                marginTop: 10,
                width: '100%',
                height: 36,
                borderRadius: 9,
                border: '1px solid var(--site-border)',
                background: 'var(--site-well)',
                color: 'var(--site-fg)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              复制 MsConfigProvider 配置代码
            </button>
          </div>
        </div>

        {/* Live Ant Design 6 Runtime Component Preview */}
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: primary,
              colorInfo: primary,
              colorLink: primary,
              borderRadius: radius,
            },
          }}
        >
          <div className="ams-ts-panel">
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 12,
                  marginBottom: 16,
                  borderBottom: '1px solid var(--site-border)',
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700 }}>
                  真实 Ant Design 6 组件实时渲染预览
                </span>
                <span
                  style={{
                    fontFamily: 'var(--ams-mono)',
                    fontSize: 12,
                    color: primary,
                    fontWeight: 600,
                  }}
                >
                  {primary} · {radius}px
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Space wrap>
                  <Button type="primary">新建计算集群</Button>
                  <Button>批量弹性扩容</Button>
                  <Button type="dashed">+ 添加筛选条件</Button>
                </Space>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                  }}
                >
                  <Input defaultValue="prod-core-01" />
                  <Select
                    defaultValue="running"
                    options={[
                      { value: 'running', label: '运行中 (16 实例)' },
                      { value: 'scaling', label: '弹性扩容中' },
                    ]}
                  />
                </div>

                <div
                  style={{
                    padding: 14,
                    borderRadius: radius,
                    border: '1px solid var(--site-border)',
                    background: 'var(--site-well)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    fontSize: 12.5,
                  }}
                >
                  <span>
                    <Tag color={primary}>MsConfigProvider</Tag>
                    所有子组件自动继承当前动态 Token，无需重新编译样式
                  </span>
                  <span style={{ fontFamily: 'var(--ams-mono)', color: primary, fontWeight: 600 }}>
                    CSS-in-JS Active
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                paddingTop: 12,
                borderTop: '1px solid var(--site-border)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12,
                color: 'var(--site-muted)',
              }}
            >
              <span>点击下方语义色卡可直接复制对应 Token 色值</span>
              <span style={{ fontFamily: 'var(--ams-mono)' }}>antd ^6.0.0</span>
            </div>
          </div>
        </ConfigProvider>
      </div>

      <div className="ams-ts-swatches">
        {SEMANTIC_TOKENS.map((s) => {
          const hex = s.token === 'colorPrimary' ? primary : s.hex;
          return (
            <button
              key={s.token}
              type="button"
              className="ams-ts-swatch-card"
              onClick={() => copyRaw(hex, `已复制 ${s.token}: ${hex}`)}
            >
              <div
                style={{
                  height: 36,
                  borderRadius: 8,
                  background: hex,
                  marginBottom: 10,
                }}
              />
              <div style={{ fontFamily: 'var(--ams-mono)', fontSize: 12.5, fontWeight: 700 }}>
                {s.token}
              </div>
              <div
                style={{
                  marginTop: 3,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12,
                  color: 'var(--site-muted)',
                }}
              >
                <span>{s.label}</span>
                <span style={{ fontFamily: 'var(--ams-mono)' }}>{hex}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default memo(TokenStudio);
