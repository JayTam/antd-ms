declare module 'dumi/theme/slots/SiteContext' {
  import type { Context } from 'react';

  export interface SiteContextProps {
    isMobile: boolean;
    direction?: 'ltr' | 'rtl';
    theme: string[];
    updateSiteConfig: (props: Partial<SiteContextProps>) => void;
  }

  const SiteContext: Context<SiteContextProps>;
  export default SiteContext;
}
