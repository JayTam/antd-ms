/**
 * @deprecated 将在 `@jaytam/antd-ms@3.0.0` 移除。请改用 `getAntdTheme()` / `antdMsTheme` + `MsConfigProvider.theme`。
 * @see docs/research/antd-v4-to-v6-upgrade-plan.md §6.2
 */
const modifyVarsConfig = {
  // -------- Colors -----------
  'link-color': '#006EFF',// 链接色

  // >>> Primary
  'primary-color': '#006EFF',// 全局主色
  'primary-color-hover': '#2e90ff',
  'primary-color-active': '#0054ad',
  'primary-color-outline': '#bae1ff',
  'primary-color-deprecated-bg': '#e8f6ff',

  // >>> Success
  'success-color': '#12b02c', // 成功色
  'success-color-hover': '#46cb6f',
  'success-color-active': '#009d1f',
  'success-color-outline': '#aff1b1',
  'success-color-deprecated-bg': '#e8fce8',

  // >>> Warning
  'warning-color': '#ff8800', // 警告色
  'warning-color-hover': '#ffa52e',
  'warning-color-active': '#e07000',
  'warning-color-outline': '#ffe8ba',
  'warning-color-deprecated-bg': '#fff8e8',

  // >>> Error
  'error-color': '#f54545', // 错误色
  'error-color-hover': '#f55953',
  'error-color-active': '#c1363b',
  'error-color-outline': '#fccdca',
  'error-color-deprecated-bg': '#ffeded',
};

export default modifyVarsConfig;
