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
};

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
  };
}

/** 默认主题（与 modifyVars / designToken 主色对齐） */
export const antdMsTheme = getAntdTheme();
