import { Link } from 'dumi';
import useLocaleValue from 'dumi-theme-antd/dist/hooks/useLocaleValue';
import ValueTypePlayground from '../../components/ValueTypePlayground';
import './index.less';

type ActionItem = {
  text: string;
  link: string;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
};

type FeatureItem = {
  title: string;
  details: string;
  mark?: string;
};

const FALLBACK_FEATURES: FeatureItem[] = [
  {
    title: '配置驱动',
    details: 'columns / valueType 描述字段，少写样板代码',
    mark: 'valueType',
  },
  {
    title: '中台场景',
    details: '表格、筛选、表单从真实业务提炼',
    mark: 'mid-platform',
  },
  {
    title: 'Ant Design 同源',
    details: '无缝接入现有 antd 项目与主题',
    mark: 'antd',
  },
  {
    title: 'TypeScript',
    details: '完整类型定义与智能提示',
    mark: 'TS',
  },
];

const FEATURE_MARKS = ['valueType', 'mid-platform', 'antd', 'TS'];

function isExternal(link: string) {
  return /^(\w+:)\/\/|^(mailto|tel):/.test(link);
}

/**
 * 自定义首页：用一整页构图替换主题默认 HomePageLayout。
 * 首屏 = 品牌 + 一句说明 + CTA + 真实组件双屏舞台。
 */
export default function CustomHomePage() {
  const title = (useLocaleValue('title') as string) || 'Antd-MS';
  const description =
    (useLocaleValue('description') as string) ||
    '改一行 valueType，同一字段在表单 / 表格 / 描述里一起变';
  const actions = (useLocaleValue('actions') as ActionItem[]) || [];
  const features = ((useLocaleValue('features') as FeatureItem[]) || FALLBACK_FEATURES)
    .slice(0, 4)
    .map((item, index) => ({
      ...item,
      mark: item.mark || FEATURE_MARKS[index] || `0${index + 1}`,
    }));

  return (
    <div className="ams-home">
      <section className="ams-home-hero" aria-label="首页首屏">
        <div className="ams-home-atmosphere" aria-hidden="true">
          <span className="ams-blob ams-blob-a" />
          <span className="ams-blob ams-blob-b" />
          <span className="ams-grid" />
        </div>

        <div className="ams-home-shell">
          <div className="ams-home-copy">
            <p className="ams-home-eyebrow">React Mid-platform Components</p>
            <h1 className="ams-home-brand">{title}</h1>
            <p className="ams-home-lead">{description}</p>
            {actions.length > 0 ? (
              <div className="ams-home-actions">
                {actions.map((action, index) => {
                  const className =
                    index === 0 || action.type === 'primary'
                      ? 'ams-home-btn ams-home-btn-primary'
                      : 'ams-home-btn ams-home-btn-ghost';

                  if (isExternal(action.link)) {
                    return (
                      <a
                        key={action.link}
                        className={className}
                        href={action.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {action.text}
                      </a>
                    );
                  }

                  return (
                    <Link key={action.link} className={className} to={action.link}>
                      {action.text}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>

          <ValueTypePlayground embedded />
        </div>
      </section>

      <section className="ams-home-features" aria-label="产品特性">
        <div className="ams-home-features-wash" aria-hidden="true" />
        <div className="ams-home-shell">
          <header className="ams-home-features-head">
            <p className="ams-home-features-eyebrow">Capability</p>
            <h2>为中台裁好的能力面</h2>
            <p>同一份 columns，筛选、表单、描述共用；少写样板，观感一致。</p>
          </header>

          <ol className="ams-home-features-list">
            {features.map((item, index) => (
              <li key={item.title} className="ams-home-feature">
                <span className="ams-home-feature-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="ams-home-feature-body">
                  <h3>{item.title}</h3>
                  <p>{item.details}</p>
                </div>
                <code className="ams-home-feature-mark">{item.mark}</code>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
