import { SearchOutlined } from '@ant-design/icons';
import { Input, message } from 'antd';
import { Link, useLocation, useSidebarData } from 'dumi';
import React, { memo, useMemo, useState } from 'react';

import SpecimenArtwork, {
  COMPONENT_CATALOG,
  FIELD_CATALOG,
  resolveCatalogMeta,
} from '../../components/SpecimenArtwork';
import './index.less';

type OverviewChild = {
  id: string;
  cn: string;
  desc: string;
  tags: string[];
  valueType?: string;
  link: string;
};

type OverviewGroup = {
  title: string;
  children: OverviewChild[];
};

function parseFrontmatterName(rawTitle: string): { id: string; cn: string } {
  const cleaned = rawTitle.trim();
  if (cleaned.includes(' - ')) {
    const [left, right] = cleaned.split(' - ');
    return { id: left.trim(), cn: right.trim() };
  }
  const match = cleaned.match(/^([A-Za-z0-9_-]+)\s+(.+)$/);
  if (match) {
    return { id: match[1], cn: match[2].trim() };
  }
  return { id: cleaned, cn: '' };
}

const Overview: React.FC = () => {
  const sidebarData = useSidebarData();
  const { pathname } = useLocation();
  const [search, setSearch] = useState('');
  const [activeGroup, setActiveGroup] = useState('全部');

  const isFieldsPage = pathname.startsWith('/fields');

  const groups = useMemo<OverviewGroup[]>(() => {
    const fromSidebar = sidebarData
      .filter((item) => item?.title && item.title !== '组件总览' && item.title !== '总览')
      .map((item) => {
        const groupTitle = item.title as string;
        const children = (item.children || [])
          .filter((child: any) => {
            const link = child.link || '';
            return (
              !/\/components\/?$/.test(link) &&
              !/\/fields\/?$/.test(link) &&
              !link.includes('$tab-')
            );
          })
          .map((child: any): OverviewChild => {
            const meta = resolveCatalogMeta(child.link || child.frontmatter?.title || '');
            const parsed = parseFrontmatterName(child.frontmatter?.title || '');
            const id = meta?.id || parsed.id || child.link;
            const cn = meta?.cn || child.frontmatter?.subtitle || parsed.cn || '';
            const desc =
              meta?.desc ||
              child.frontmatter?.description ||
              `面向企业中台场景封装的 ${id} 标准能力模块`;
            const valueType = meta?.valueType || (isFieldsPage ? parsed.id : undefined);
            const tags =
              meta?.tags || (valueType ? [`'${valueType}'`, 'edit / read'] : [groupTitle]);
            return {
              id,
              cn,
              desc,
              tags,
              valueType,
              link: child.link,
            };
          });
        return { title: groupTitle, children };
      })
      .filter((g) => g.children.length > 0);

    if (fromSidebar.length > 0) return fromSidebar;

    // Fallback grouping from curated catalog
    const fallbackItems = isFieldsPage ? FIELD_CATALOG : COMPONENT_CATALOG;
    const map = new Map<string, OverviewChild[]>();
    fallbackItems.forEach((item) => {
      const arr = map.get(item.group) || [];
      arr.push({
        id: item.id,
        cn: item.cn,
        desc: item.desc,
        tags: item.tags,
        valueType: item.valueType,
        link: item.link,
      });
      map.set(item.group, arr);
    });
    return Array.from(map.entries()).map(([title, children]) => ({ title, children }));
  }, [sidebarData, isFieldsPage]);

  const totalCount = useMemo(() => groups.reduce((acc, g) => acc + g.children.length, 0), [groups]);

  const query = search.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return groups
      .filter((g) => activeGroup === '全部' || g.title === activeGroup)
      .map((g) => ({
        ...g,
        children: g.children.filter((item) => {
          if (!query) return true;
          return (
            item.id.toLowerCase().includes(query) ||
            item.cn.toLowerCase().includes(query) ||
            item.desc.toLowerCase().includes(query) ||
            (item.valueType && item.valueType.toLowerCase().includes(query))
          );
        }),
      }))
      .filter((g) => g.children.length > 0);
  }, [groups, activeGroup, query]);

  const visibleCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.children.length, 0),
    [filteredGroups],
  );

  const handleCopyValueType = (e: React.MouseEvent, vt: string) => {
    e.preventDefault();
    e.stopPropagation();
    const snippet = `valueType: '${vt}'`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    message.success(`已复制 ${snippet}`);
  };

  return (
    <section className="ams-overview-v3">
      <div className="ams-ov-header">
        <div>
          <div className="ams-ov-eyebrow">
            {isFieldsPage
              ? `FIELDS & VALUETYPES · ${visibleCount} / ${totalCount}`
              : `COMPONENTS · ${visibleCount} / ${totalCount}`}
          </div>
          <p className="ams-ov-summary">
            {isFieldsPage
              ? '与业务组件同构的 28 种强语义字段卡片；点击卡片查阅文档与交互示例，或点击左下角徽标直接复制 valueType。'
              : '面向中台高频页面结构与交互闭环的 19 个高阶业务组件，点击任意卡片查阅 API 与交互演示。'}
          </p>
        </div>

        <div className="ams-ov-search-wrap">
          <Input
            value={search}
            placeholder={
              isFieldsPage ? '搜索字段名、中文或 valueType...' : '搜索组件名称或场景说明...'
            }
            onChange={(e) => setSearch(e.target.value)}
            prefix={<SearchOutlined />}
            allowClear
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="ams-ov-filters" role="tablist" aria-label="分类筛选">
        <button
          type="button"
          className={`ams-ov-filter-pill ${activeGroup === '全部' ? 'is-active' : ''}`}
          onClick={() => setActiveGroup('全部')}
        >
          <span>全部</span>
          <span className="ams-ov-filter-count">{totalCount}</span>
        </button>
        {groups.map((g) => (
          <button
            key={g.title}
            type="button"
            className={`ams-ov-filter-pill ${activeGroup === g.title ? 'is-active' : ''}`}
            onClick={() => setActiveGroup(g.title)}
          >
            <span>{g.title}</span>
            <span className="ams-ov-filter-count">{g.children.length}</span>
          </button>
        ))}
      </div>

      {filteredGroups.length === 0 ? (
        <div className="ams-ov-empty">
          未找到匹配的{isFieldsPage ? '字段原语' : '业务组件'}，请尝试其他关键词。
        </div>
      ) : (
        filteredGroups.map((group, idx) => (
          <div key={group.title} className="ams-ov-group">
            <div className="ams-ov-group-head">
              <span className="ams-ov-group-idx">{String(idx + 1).padStart(2, '0')}</span>
              <h2 className="ams-ov-group-title">{group.title}</h2>
              <span className="ams-ov-group-total">{group.children.length}</span>
            </div>

            <div className="ams-ov-grid">
              {group.children.map((item) => {
                const displayTags = isFieldsPage
                  ? item.tags.filter((t) => t !== `'${item.valueType}'`)
                  : item.tags;

                return (
                  <Link key={item.link} to={item.link} className="ams-ov-card">
                    <div className="ams-ov-thumb">
                      <SpecimenArtwork id={item.valueType || item.id} />
                    </div>
                    <div className="ams-ov-body">
                      <div>
                        <div className="ams-ov-title-row">
                          <span className="ams-ov-card-id">{item.id}</span>
                          {item.cn ? <span className="ams-ov-card-cn">{item.cn}</span> : null}
                        </div>
                        <p className="ams-ov-desc">{item.desc}</p>
                      </div>

                      <div className="ams-ov-tags">
                        {isFieldsPage && item.valueType ? (
                          <span
                            role="button"
                            tabIndex={0}
                            className="ams-ov-tag is-copyable"
                            title={`点击复制 valueType: '${item.valueType}'`}
                            onClick={(e) => handleCopyValueType(e, item.valueType!)}
                          >
                            &apos;{item.valueType}&apos; 复制
                          </span>
                        ) : null}
                        {displayTags.map((tag) => (
                          <span key={tag} className="ams-ov-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))
      )}
    </section>
  );
};

export default memo(Overview);
