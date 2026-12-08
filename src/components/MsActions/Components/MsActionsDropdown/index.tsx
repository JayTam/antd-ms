import { Dropdown } from 'antd';
import cls from 'classnames';
import MsActionButton from '../MsActionButton';
import { MsArrowDownSmOutlined, MsMoreHorizontalOutlined } from '@jaytam/icons';
import type { MsActionsDropdownProps } from './types';
import { renderItemsToMenuItems } from '../../utils';
import { useMemo } from 'react';
import { isNil } from 'lodash-es';
import { MsActionsContext } from '../../contexts/action';

function MsActionsDropdown(props: MsActionsDropdownProps) {
  const {
    items = [],
    actionsType,
    moreType,
    size = 0,
    moreText,
    moreRender,
    moreDropDownProps,
  } = props;

  /** 下拉菜单的 items */
  const menuItems = useMemo(() => (isNil(items) ? [] : renderItemsToMenuItems(items)), [items]);

  // actionsType=button，moreType=ellipsis，按钮样式省略类型，更多和最后一个按钮需要靠近
  if (moreType == 'ellipsis' && actionsType === 'button') {
    return (
      <Dropdown
        menu={{ rootClassName: 'ms-actions-dropdown-menu', items: menuItems }}
        placement="bottomRight"
        // 保留原 MsDropdown 合并的 ms-dropdown-overlay，供滚动/内边距样式选择器命中
        overlayClassName="ms-dropdown-overlay"
      >
        <MsActionButton
          actionsType={actionsType}
          className="ms-action-button-ellipsis"
          style={{ marginLeft: -(Math.abs(size) + 1) }}
        >
          <MsMoreHorizontalOutlined style={{ marginLeft: 0 }} />
        </MsActionButton>
      </Dropdown>
    );
  }

  function triggerRender() {
    if (moreRender) return moreRender;

    if (moreType == 'ellipsis') {
      return <MsMoreHorizontalOutlined style={{ marginLeft: 0 }} />;
    }

    return (
      <>
        <span>{moreText}</span>
        <MsArrowDownSmOutlined />
      </>
    );
  }

  return (
    <MsActionsContext.Provider value={{ inMenu: true }}>
      <Dropdown
        placement="bottom"
        {...moreDropDownProps}
        overlayClassName={cls(
          'ms-dropdown-overlay',
          'ms-actions-dropdown-overlay',
          moreDropDownProps?.overlayClassName,
        )}
        menu={{ rootClassName: 'ms-actions-menu-root', items: menuItems }}
      >
        <MsActionButton actionsType={actionsType}>{triggerRender()}</MsActionButton>
      </Dropdown>
    </MsActionsContext.Provider>
  );
}

export default MsActionsDropdown;
