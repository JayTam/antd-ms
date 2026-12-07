/**
 * 本地 Sidebar 覆盖：直接复用主题侧栏。
 * 选中项滚动进视野由 `.dumi/app.tsx` 的 rootContainer 负责
 *（比再包一层 ThemeSidebar 更稳，避免 alias/tmp 竞态）。
 */
export { default } from 'dumi-theme-antd/dist/slots/Sidebar';
