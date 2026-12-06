import ThemeContent from 'dumi-theme-antd/dist/slots/Content';
import { type FC, type ReactNode } from 'react';

import ComponentMeta from '../../builtins/ComponentMeta';

/**
 * 复用 dumi-theme-antd 的 Content 布局，并保留组件页的引用/源码 meta 条。
 */
const Content: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <ThemeContent>
      <ComponentMeta />
      {children}
    </ThemeContent>
  );
};

export default Content;
