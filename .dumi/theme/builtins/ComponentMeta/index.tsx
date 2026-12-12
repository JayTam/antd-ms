import { GithubOutlined } from '@ant-design/icons';
import { MsCopy } from '@jaytam/antd-ms';
import { Tooltip } from 'antd';
import { useMatchedRoute, useRouteMeta } from 'dumi';

import { resolveCatalogMeta } from '../../components/SpecimenArtwork';
import './index.less';

function ComponentMeta() {
  const meta = useRouteMeta();
  const route = useMatchedRoute();

  if (!meta._atom_route) return null;

  const atom = meta.frontmatter.atomId ?? route.id.split('/')[1];

  const type: 'component' | 'field' | undefined = route.path?.startsWith('components')
    ? 'component'
    : route.path?.startsWith('fields')
    ? 'field'
    : undefined;

  const atomUrlName =
    type === 'component' ? `components/${atom}` : type === 'field' ? `fields/${atom}` : undefined;

  const githubAtomUrl = `https://github.com/JayTam/antd-neo/tree/main/src/${atomUrlName}`;

  const neoAtom = atom?.startsWith('Ms') ? `Neo${atom.slice(2)}` : atom;
  const importStatement = meta.frontmatter.import ?? `import { ${neoAtom} } from 'antd-neo';`;

  const catalogMeta = resolveCatalogMeta(atom);
  const fieldValueType =
    catalogMeta?.valueType ||
    (typeof meta.frontmatter?.title === 'string'
      ? meta.frontmatter.title.split(/\s+/)[0]
      : undefined);

  return (
    <div className="component-meta" aria-label="组件信息">
      {type === 'component' && !meta.frontmatter.hideImport && (
        <div className="component-meta-item">
          <span className="component-meta-item-label">引用</span>
          <MsCopy text={importStatement}>
            <Tooltip title="点击复制" placement="right">
              <code className="component-meta-item-value is-code">{importStatement}</code>
            </Tooltip>
          </MsCopy>
        </div>
      )}

      {type === 'field' && fieldValueType && (
        <div className="component-meta-item">
          <span className="component-meta-item-label">类型</span>
          <MsCopy text={`valueType: '${fieldValueType}'`}>
            <Tooltip title="点击复制 valueType 配置" placement="right">
              <code className="component-meta-item-value is-code">
                {`valueType: '${fieldValueType}'`}
              </code>
            </Tooltip>
          </MsCopy>
        </div>
      )}

      {atomUrlName && (
        <div className="component-meta-item">
          <span className="component-meta-item-label">源码</span>
          <a
            className="component-meta-item-value is-link"
            href={githubAtomUrl}
            target="_blank"
            rel="noreferrer"
          >
            <GithubOutlined aria-hidden />
            <code>{atomUrlName}</code>
          </a>
        </div>
      )}

      {meta.frontmatter.version && (
        <div className="component-meta-item">
          <span className="component-meta-item-label">版本</span>
          <span className="component-meta-item-value is-note">
            自 <em>{meta.frontmatter.version}</em> 起支持
          </span>
        </div>
      )}
    </div>
  );
}

export default ComponentMeta;
