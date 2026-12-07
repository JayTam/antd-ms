import { SearchOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import { Link, useIntl, useSidebarData } from 'dumi';
import React, { memo, useMemo, useState } from 'react';

import './index.less';

type OverviewChild = {
  title?: string;
  subtitle?: string;
  description?: string;
  link: string;
};

const Overview: React.FC = () => {
  const data = useSidebarData();
  const { locale } = useIntl();
  const [search, setSearch] = useState('');
  const sectionRef = React.useRef<HTMLElement>(null);

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter' && search.trim().length) {
      sectionRef.current?.querySelector<HTMLElement>('.ams-overview-card')?.click();
    }
  };

  const groups = useMemo(
    () =>
      data
        .filter((item) => item?.title && item.title !== '组件总览' && item.title !== '总览')
        .map((item) => ({
          title: item.title as string,
          children: item.children
            .filter((child: any) => {
              const link = child.link || '';
              // 跳过总览页自己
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

  return (
    <section className="ams-overview" ref={sectionRef}>
      <div className="ams-overview-search">
        <Input
          value={search}
          placeholder="搜索组件"
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={onKeyDown}
          suffix={<SearchOutlined />}
          allowClear
        />
      </div>

      {groups.map((group) => {
        const q = search.trim().toLowerCase();
        const components = group.children.filter((component) => {
          if (!q) return true;
          return (
            component.title?.toLowerCase().includes(q) ||
            (component.subtitle || '').toLowerCase().includes(q) ||
            (component.description || '').toLowerCase().includes(q)
          );
        });
        if (!components.length) return null;

        return (
          <div className="ams-overview-group" key={group.title}>
            <p className="ams-overview-group-title">
              <strong>{group.title}</strong>
              <span>{components.length} 个</span>
            </p>
            <div className="ams-overview-grid">
              {components.map((component) => {
                const url = `${component.link}/`;
                const ComponentLink = !url.startsWith('http') ? Link : 'a';
                const name = component.title || component.link;
                // 卡片只展示短副标题；description 常被正文摘录污染，仅用于搜索
                const lead = (component.subtitle || '').trim();
                // title 已统一为组件名；兼容旧的「MsX - 中文 / MsX 中文」写法
                const shortName = name.includes(' - ')
                  ? name.split(' - ')[0]
                  : name.replace(/\s+[\u4e00-\u9fff].*$/, '');

                return (
                  <ComponentLink
                    className="ams-overview-card"
                    key={component.link}
                    to={url}
                    href={url}
                  >
                    <div className="ams-overview-card-main">
                      <p className="ams-overview-name">{shortName}</p>
                      {lead ? <p className="ams-overview-sub">{lead}</p> : null}
                    </div>
                    <span className="ams-overview-go" aria-hidden="true">
                      查看
                    </span>
                  </ComponentLink>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default memo(Overview);
