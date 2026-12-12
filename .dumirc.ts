import { defineConfig } from 'dumi';
import { defineThemeConfig } from 'dumi-theme-antd/dist/defineThemeConfig';
import MonacoWebpackPlugin from 'monaco-editor-webpack-plugin';

import remarkMeta from './.dumi/remarkMeta';

export default defineConfig({
  favicons: ['/favicon.svg', '/favicon.ico'],
  outputPath: 'dist',
  hash: true,
  title: 'Antd Neo — 基于 Ant Design 6 的 Schema 驱动中台组件库',
  themeConfig: defineThemeConfig({
    // logo.svg 已含「Antd Neo」字标，不再重复 name，避免顶栏双品牌
    name: '',
    logo: '/svgs/logo.svg',
    title: 'Antd Neo',
    description: '定义一次字段契约，同步驱动列表、表单与详情三端界面',
    github: 'https://github.com/JayTam/antd-neo',
    footer: 'Copyright © 2026 JayTam',
    socialLinks: { github: 'https://github.com/JayTam/antd-neo' },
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
      { text: 'GitHub', link: 'https://github.com/JayTam/antd-neo' },
    ],
    features: [
      {
        title: '配置驱动',
        details: 'columns / valueType 描述字段，少写样板代码',
      },
      {
        title: '中台场景',
        details: '表格、筛选、表单从真实业务提炼',
      },
      {
        title: 'Ant Design 同源',
        details: '无缝接入现有 antd 项目与主题',
      },
      {
        title: 'TypeScript',
        details: '完整类型定义与智能提示',
      },
    ],
    docVersions: {
      '2.25.0': '',
    },
    rtl: false,
    showLineNum: true,
    prefersColor: {
      default: 'light',
      switch: false,
    },
    bannerConfig: {
      showBanner: false,
    },
    theme: {
      token: {
        colorPrimary: '#0066FF',
        colorInfo: '#0066FF',
        colorLink: '#0066FF',
        borderRadius: 8,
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
      .set('antd-neo', path.resolve(__dirname, 'src'))
      .set('@jaytam/antd-ms', path.resolve(__dirname, 'src'))
      .set('@jaytam/icons', path.resolve(__dirname, 'packages/ms-icons/src'))
      .set('@jaytam/request-ms', path.resolve(__dirname, 'packages/ms-request/src'))
      .set('@jaytam/schema-render', path.resolve(__dirname, 'packages/schema-render/src'));

    // Phase C：库与 dumi-theme-antd 统一 antd@6，无需再按 issuer 拆 antd5 alias。

    memo.plugin('monaco-editor-webpack-plugin').use(new MonacoWebpackPlugin());
    return memo;
  },
  // 部分依赖产物含 BigInt 字面量；umi 默认 Terser target 含 es2015，esbuild 压缩会拒转。
  // 用 swc 压缩并提高浏览器 target，避免 docs 构建失败。
  jsMinifier: 'swc',
  targets: { chrome: 87 },
  extraRemarkPlugins: [remarkMeta],
  analytics: {
    baidu: 'c142383941f0739d8e20e13e26b03bb2',
  },
  // more config: https://d.umijs.org/config
});
