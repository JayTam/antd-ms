import { Tabs } from 'antd';
import type { BoxTabsProps } from '../BoxTabs';
import BoxTabs from '../BoxTabs';

export type TabsWrapperProps = BoxTabsProps;

function TabsCompose(props: TabsWrapperProps) {
  const { editType = 'box', fields, listProps, ...rest } = props;

  if (editType === 'box') {
    return <BoxTabs {...props} type="editable-box" />;
  }

  return <Tabs {...rest} type="editable-card" />;
}

export default TabsCompose;
