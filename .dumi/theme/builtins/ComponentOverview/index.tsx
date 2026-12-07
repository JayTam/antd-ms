import { SearchOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import { Link, useIntl, useSidebarData } from 'dumi';
import React, { memo, useMemo, useState } from 'react';

import PreviewPlaceholder from './PreviewPlaceholder';
import './index.less';

type OverviewChild = {
  title?: string;
  subtitle?: string;
  description?: string;
  link: string;
};

type OverviewGroup = {
  title: string;
  children: OverviewChild[];
};

function slugify(title: string) {
  return `overview-${title.replace(/\s+/g, '-').toLowerCase()}`;
}

function shortName(name: string) {
  if (name.includes(' - ')) return name.split(' - ')[0];
  return name.replace(/\s+[\u4e00-\u9fff].*$/, '');
}

const Overview: React.FC = () => {
  const data = useSidebarData();
  const { locale } = useIntl();
  const [search, setSearch] = useState('');
  const sectionRef = React.useRef<HTMLElement>(null);

  const groups = useMemo<OverviewGroup[]>(
    () =>
      data
        .filter((item) => item?.title && item.title !== '组件总览' && item.title !== '总览')
        .map((item) => ({
          title: item.title as string,
          children: item.children
            .filter((child: any) => {
              const link = child.link || '';
              return !/\/components\/?$/.test(link) && !/\/fields\/?$/.test(link);
            })
            .map(
              (child: any): OverviewChild => ({
                title: child.frontmatter?.title,
                subtitle: child.frontmatter?.subtitle,
                description: child.frontmatter?.description,
                link: child.link,
              }),
            ),
        }))
        .filter((g) => g.children.length > 0),
    [data, locale],
  );

  const total = useMemo(
    () => groups.reduce((sum, group) => sum + group.children.length, 0),
    [groups],
  );

  const query = search.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    return groups
      .map((group) => ({
        ...group,
        children: group.children.filter((component) => {
          if (!query) return true;
          const name = (component.title || '').toLowerCase();
          const sub = (component.subtitle || '').toLowerCase();
          const desc = (component.description || '').toLowerCase();
          return name.includes(query) || sub.includes(query) || desc.includes(query);
        }),
      }))
      .filter((group) => group.children.length > 0);
  }, [groups, query]);

  const visibleCount = useMemo(
    () => visibleGroups.reduce((sum, group) => sum + group.children.length, 0),
    [visibleGroups],
  );

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter' && query) {
      sectionRef.current?.querySelector<HTMLElement>('.ams-overview-item')?.click();
    }
  };

  return (
    <section className="ams-overview" ref={sectionRef}>
      <div className="ams-overview-toolbar">
        <label className="ams-overview-search">
          <span className="ams-overview-search-label">搜索</span>
          <Input
            value={search}
            placeholder="组件名或中文说明"
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={onKeyDown}
            prefix={<SearchOutlined />}
            allowClear
          />
        </label>
        <p className="ams-overview-meta">
          {query ? (
            <>
              匹配 <strong>{visibleCount}</strong> / {total}
            </>
          ) : (
            <>
              共 <strong>{total}</strong> 个组件
            </>
          )}
        </p>
      </div>

      {!query ? (
        <nav className="ams-overview-toc" aria-label="分组导航">
          {groups.map((group) => (
            <a key={group.title} href={`#${slugify(group.title)}`}>
              {group.title}
            </a>
          ))}
        </nav>
      ) : null}

      {visibleGroups.length === 0 ? (
        <p className="ams-overview-empty">没有找到匹配的组件，试试更短的关键词。</p>
      ) : (
        visibleGroups.map((group, index) => (
          <section className="ams-overview-group" key={group.title} id={slugify(group.title)}>
            <header className="ams-overview-group-head">
              <span className="ams-overview-group-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="ams-overview-group-copy">
                <h2 className="ams-overview-group-title">{group.title}</h2>
                <p className="ams-overview-group-count">{group.children.length} 个组件</p>
              </div>
            </header>

            <div className="ams-overview-list">
              {group.children.map((component) => {
                const url = `${component.link}/`;
                const ComponentLink = !url.startsWith('http') ? Link : 'a';
                const name = shortName(component.title || component.link);
                const lead = (component.subtitle || '').trim();

                return (
                  <ComponentLink
                    className="ams-overview-item"
                    key={component.link}
                    to={url}
                    href={url}
                  >
                    <span className="ams-overview-preview" aria-hidden="true">
                      <PreviewPlaceholder />
                    </span>
                    <span className="ams-overview-item-body">
                      <span className="ams-overview-item-name">{name}</span>
                      {lead ? <span className="ams-overview-item-sub">{lead}</span> : null}
                    </span>
                  </ComponentLink>
                );
              })}
            </div>
          </section>
        ))
      )}
    </section>
  );
};

export default memo(Overview);
