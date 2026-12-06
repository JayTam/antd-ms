import { SearchOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import { Link, useIntl, useSidebarData } from 'dumi';
import React, { memo, useMemo, useState } from 'react';

import './index.less';

const Overview: React.FC = () => {
  const data = useSidebarData();
  const { locale } = useIntl();
  const [search, setSearch] = useState<string>('');
  const sectionRef = React.useRef<HTMLElement>(null);

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.keyCode === 13 && search.trim().length) {
      sectionRef.current?.querySelector<HTMLElement>('.ams-overview-card')?.click();
    }
  };

  const groups = useMemo<{ title: string; children: any[] }[]>(
    () =>
      data
        .filter((item) => item?.title && item?.title != '组件总览')
        .map<{ title: string; children: any[] }>((item) => ({
          title: item?.title as string,
          children: item.children.map((child: any) => ({
            title: child.frontmatter?.title,
            subtitle: child.frontmatter.subtitle,
            link: child.link,
          })),
        })),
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
          autoFocus // eslint-disable-line jsx-a11y/no-autofocus
          suffix={<SearchOutlined />}
          allowClear
        />
      </div>

      {groups
        .filter((i) => i?.title)
        .map((group) => {
          const components = group?.children?.filter(
            (component) =>
              !search.trim() ||
              component?.title?.toLowerCase()?.includes(search.trim().toLowerCase()) ||
              (component?.subtitle || '').toLowerCase().includes(search.trim().toLowerCase()),
          );
          if (!components?.length) return null;

          return (
            <div className="ams-overview-group" key={group?.title}>
              <p className="ams-overview-group-title">
                <strong>{group?.title}</strong>
                <span>{components.length} items</span>
              </p>
              <div className="ams-overview-grid">
                {components.map((component) => {
                  const url = `${component.link}/`;
                  const ComponentLink = !url.startsWith('http') ? Link : 'a';

                  return (
                    <ComponentLink
                      className="ams-overview-card"
                      key={component?.title}
                      to={url}
                      href={url}
                    >
                      <span className="ams-overview-mark">Component</span>
                      <p className="ams-overview-name">{component?.title}</p>
                      {component.subtitle ? (
                        <p className="ams-overview-sub">{component.subtitle}</p>
                      ) : null}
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
