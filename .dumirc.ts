import { defineConfig } from 'dumi';
import { defineThemeConfig } from 'dumi-theme-antd/dist/defineThemeConfig';
import MonacoWebpackPlugin from 'monaco-editor-webpack-plugin';

import remarkMeta from './.dumi/remarkMeta';

export default defineConfig({
  favicons: ['/favicon.ico'],
  outputPath: 'dist',
  hash: true,
  title: 'Antd-MS 让中台开发更简单的组件库',
  themeConfig: defineThemeConfig({
    // logo.svg 已含「Antd-MS」字标，不再重复 name，避免顶栏双品牌
    name: '',
    logo: '/svgs/logo.svg',
    title: 'Antd-MS',
    description: '改一行 valueType，真实 MsForm 立刻长出对应控件',
    github: 'https://github.com/JayTam/antd-ms',
    footer: 'Copyright © 2025 JayTam',
    socialLinks: { github: 'https://github.com/JayTam/antd-ms' },
    // 组件侧栏分组默认展开，避免全部折叠
    sidebarGroupModePath: true,
    nav: [
      {
        title: '设计',
        link: '/spec/intro',
      },
      {
        title: '开发',
        link: '/guide/introduce',
      },
      {
        title: 'Components',
        link: '/components',
      },
      {
        title: 'Fields',
        link: '/fields',
      },
    ],
    actions: [
      { type: 'primary', text: '立即上手', link: '/guide/install' },
      { text: 'GitHub', link: 'https://github.com/JayTam/antd-ms' },
    ],
    features: [
      {
        title: '配置驱动',
        details: '用 columns / valueType 描述字段，少写样板代码',
      },
      {
        title: '中台场景',
        details: '表格、筛选、表单、字段从真实中后台场景提炼',
      },
      {
        title: 'Ant Design 同源',
        details: '基于 Ant Design 二次封装，可无缝接入现有 antd 项目',
      },
      {
        title: '体验一致',
        details: '预设样式和行为，保证产品体验的一致性',
      },
      {
        title: '内置全文搜索',
        details: '无需 Algolia，内网环境也能流畅搜索文档',
      },
      {
        title: 'TypeScript',
        details: '使用 TypeScript 开发，提供完整的类型定义',
      },
    ],
    docVersions: {
      '2.25.0': '',
    },
    rtl: false,
    showLineNum: true,
    // 组件库 demo 仍基于 antd4，关闭站点暗色切换避免 demo 观感错乱
    prefersColor: {
      default: 'light',
      switch: false,
    },
    bannerConfig: {
      showBanner: false,
    },
    theme: {
      token: {
        colorPrimary: '#006EFF',
        fontSize: 14,
      },
    },
  }),
  routes: [
    {
      path: '/guide/changelog',
      component: '../../CHANGELOG.md',
    },
  ],
  resolve: {
    codeBlockMode: 'passive',
    docDirs: ['src/docs', './CHANGELOG.md'],
    atomDirs: [
      { type: 'component', dir: 'src/components' },
      { type: 'component', dir: 'src/utils' },
      { type: 'component', dir: 'src/icons' },
      { type: 'component', dir: 'src/hooks' },
      { type: 'field', dir: 'src/fields' },
    ],
  },
  define: {
    'process.env.MSCLOUD_ENV_FE': 'sit',
  },
  chainWebpack: (memo: any) => {
    // dumi 编译期把子包名直接解析到各自源码 src/，不依赖子包 lib/ 构建产物。
    // 这样 Vercel 干净环境无需先 pnpm -r build 子包即可 build:docs。
    // 仅对 dumi 生效，father build 走自己的解析、不受影响。
    const path = require('path');
    memo.resolve.alias
      .set('@jaytam/icons', path.resolve(__dirname, 'packages/ms-icons/src'))
      .set('@jaytam/request-ms', path.resolve(__dirname, 'packages/ms-request/src'))
      .set('@jaytam/schema-render', path.resolve(__dirname, 'packages/schema-render/src'))
      .set('@jaytam/ms-flow', path.resolve(__dirname, 'packages/ms-flow/src'))
      .set('@jaytam/ms-gantt', path.resolve(__dirname, 'packages/ms-gantt/src'));

    // dumi-theme-antd 需要 antd@5，库与 demo 仍用 antd@4。
    // 按 issuer/context 把主题相关的 `antd` 解析到 devDependency `antd5`（npm:antd@5）。
    const themeAntdIssuers =
      /dumi-theme-antd|antd-token-previewer|@ant-design\/cssinjs|@emotion\/(react|css|server)/;
    memo.plugin('antd5-for-dumi-theme').use(
      class Antd5ForDumiThemePlugin {
        apply(compiler: any) {
          compiler.hooks.normalModuleFactory.tap('Antd5ForDumiThemePlugin', (nmf: any) => {
            nmf.hooks.beforeResolve.tap('Antd5ForDumiThemePlugin', (resolveData: any) => {
              if (!resolveData?.request) return;
              const req: string = resolveData.request;
              if (req !== 'antd' && !req.startsWith('antd/')) return;
              const issuer = resolveData.contextInfo?.issuer || '';
              const context = resolveData.context || '';
              if (themeAntdIssuers.test(issuer) || themeAntdIssuers.test(context)) {
                resolveData.request = req.replace(/^antd(?=\/|$)/, 'antd5');
              }
            });
          });
        }
      },
    );

    memo.plugin('monaco-editor-webpack-plugin').use(new MonacoWebpackPlugin());
    return memo;
  },
  // @visactor/vdataset（ms-gantt 的 vtable 传递依赖）产物含 BigInt 字面量。
  // umi 默认 Terser target 含 es2015，esbuild 在压缩阶段拒转 BigInt 字面量。
  // 改用 swc 压缩器绕开 Terser 的 target 兼容性检查。
  jsMinifier: 'swc',
  // 浏览器 target 提到 chrome87（BigInt 起支持）。
  targets: { chrome: 87 },
  extraRemarkPlugins: [remarkMeta],
  analytics: {
    baidu: 'c142383941f0739d8e20e13e26b03bb2',
  },
  // more config: https://d.umijs.org/config
});
