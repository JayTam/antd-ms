import modifyVars from './modifyVars';

/**
 * 将历史 less `modifyVars` 映射为 antd v5+ Design Token。
 * Phase A 导出供宿主预览；Phase B+ 由 `MsConfigProvider` 注入 `ConfigProvider.theme`。
 *
 * @see docs/research/antd-v4-to-v6-upgrade-plan.md §6.2
 */
export type AntdMsTheme = {
  token: {
    colorPrimary: string;
    colorPrimaryHover: string;
    colorPrimaryActive: string;
    colorPrimaryBg: string;
    colorLink: string;
    colorSuccess: string;
    colorSuccessHover: string;
    colorSuccessActive: string;
    colorSuccessBg: string;
    colorWarning: string;
    colorWarningHover: string;
    colorWarningActive: string;
    colorWarningBg: string;
    colorError: string;
    colorErrorHover: string;
    colorErrorActive: string;
    colorErrorBg: string;
  };
  /** L2 Component Token（可选；MsConfigProvider 以 `theme as any` 注入） */
  components?: Record<string, any>;
};

/** 产品色：Tabs 等 L2 与历史 Tabs Less 对齐的轻量映射 */
const PRODUCT_TAB_ITEM = '#78858F';
const PRODUCT_TAB_HOVER = '#20242E';

export function getAntdTheme(): AntdMsTheme {
  return {
    token: {
      colorPrimary: modifyVars['primary-color'],
      colorPrimaryHover: modifyVars['primary-color-hover'],
      colorPrimaryActive: modifyVars['primary-color-active'],
      colorPrimaryBg: modifyVars['primary-color-deprecated-bg'],
      colorLink: modifyVars['link-color'],
      colorSuccess: modifyVars['success-color'],
      colorSuccessHover: modifyVars['success-color-hover'],
      colorSuccessActive: modifyVars['success-color-active'],
      colorSuccessBg: modifyVars['success-color-deprecated-bg'],
      colorWarning: modifyVars['warning-color'],
      colorWarningHover: modifyVars['warning-color-hover'],
      colorWarningActive: modifyVars['warning-color-active'],
      colorWarningBg: modifyVars['warning-color-deprecated-bg'],
      colorError: modifyVars['error-color'],
      colorErrorHover: modifyVars['error-color-hover'],
      colorErrorActive: modifyVars['error-color-active'],
      colorErrorBg: modifyVars['error-color-deprecated-bg'],
    },
    components: {
      Tabs: {
        itemColor: PRODUCT_TAB_ITEM,
        itemHoverColor: PRODUCT_TAB_HOVER,
        itemSelectedColor: modifyVars['primary-color'],
      },
    },
  };
}

/** 默认主题（与 modifyVars / designToken 主色对齐） */
export const antdMsTheme = getAntdTheme();
