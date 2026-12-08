# @jaytam/request-ms（已废弃）

> **Deprecated.** 本包已拍板废弃，**不**随 Ant Design v6 / `@jaytam/antd-ms@3.0.0` 升级或发布。请勿在新代码中引入；现有消费者请迁移到业务侧请求封装。`@jaytam/antd-ms` 2.x 仍再导出本包以兼容，**3.0.0 将移除**依赖与再导出。权威计划见 `docs/research/antd-v4-to-v6-upgrade-plan.md`。

---

`MsRequest` 基于 `axios` 封装，集成以下功能：

- data 与 params 的兼容设置，将 post=>data 与 get=>params 封装在内部调用
- 响应节流，短时间内只会有一个错误提示展示
- 提供接口请求即时取消方法
- 接口错误自动提示
- 使用 TypeScript 提供响应泛型
- 提供 openApi 对接方法，快速生成 service 文件与 TypeScript 类型文件

## 请求初始化

在业务工程 `src/utils/request` 目录下新建 index.ts 文件，

```ts
// src/utils/request/index.ts

import { MsRequest } from '@jaytam/request-ms';

const request = new MsRequest({});

export default request;
```

## API

### MsRequest 实例化 Api

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| interceptors | 接受请求前后四个阶段的拦截器,比如添加请求头信息 | RequestInterceptors | - |
| controlledInterceptors | 受控的 interceptors，请求前后四个阶段完全受控 | RequestInterceptors | - |
| loginStatus | 需要登录的状态码集合 | `number[]` | [401] |
| envsToLoginAddress | 登录路径集，在 MSCLOUD_ENV 配置后生效 | `Record<string, string>` | - |
| response401handle | 自定义 loginStatus 状态下的登录回调 | `(config: AxiosResponse) => any` | - |
| apiVerify | API 安全信息 -- 参数仅开发环境生效 | `boolean` / ApiVerifyType | - |
| ...axiosConfig | axios 自身 Api | axios config | - |

其余 API 与历史文档一致；本包不再新增能力。
