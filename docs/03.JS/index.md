# 概览

```shell
简称 JS, 是前端开发的三大件之一(另外两者是 HTML, CSS)

JS 是一种比较奇怪的脚本语言(这和它早期的仓促开发以及语言定位有关)
深度绑定浏览器的环境(尽管如今可以运行在 Node/Bun 等运行环境)
基于原型链继承的机制(尽管如今通过语法糖模拟传统的类继承机制)
原生的异步行为(这和高频的网络 IO 有关)
```

## 语言标准

```shell
Dart 是一种独立的语言，拥有自己的引擎，可以转译为 Javascipt
Kotlin 是一种简洁安全的语言, 他可以被转译为 Javascript、Java 等
```

### 🔥🔥🔥🔥🔥Javascript

```shell
ES(ECMAScript) 是 JS 的标准规范
ES1/ES2/ES3/ES4/ES5/ES5.1/ES2015(ES6)/ES2016/ES2017/ES2018/ES2019/....
ES2015(ES6) 之前的版本采用 ESx 版本形式, 不定期发布
ES2015(ES6) 及之后的版本采用 ES20xx 版本形式, 每年定期发布

ES6 是 JS 历史上最重要的版本
引入 let/const/arrow function/class/module/promise/unpackage 等重要功能
现代开发不应低于该版本
```

### 🔥🔥🔥Typescript

```shell
Typescript 不是一种独立的语言, 它为 JS 提供渐进式的类型检查系统
```

## 运行环境

```shell
执行引擎是 JS 代码的执行者，也是 JS 的运行环境的核心
无论浏览器还是其他运行环境都基于内置的执行引擎运行
```

### 🔥🔥🔥🔥🔥Browser

```shell
# Chrome
# Safari
# Firefox
# IE
```

### 🔥🔥🔥🔥🔥Node

```shell
基于 V8
```

### Bun

```shell
基于 JavaScriptCore
一体化平台, 作为一个自带包管理器/构建工具等的运行环境
```

### Deno

```shell
Node 作者主导开发, 主打安全标准
同样提供类似 bun (没有构建工具)的一体化方案
兼容 Node/Npm
# 似乎要终止开发维护
```

### 🔥🔥🔥Edge

```shell
# 无服务计算/函数即服务
```

## 包管理器

```shell
包管理器用于管理其他包, 同时也是运行环境内最基础的包
```

### 🔥🔥🔥🔥🔥Npm

```shell
npm 拥有全球最大的包市场
```

### 🔥🔥🔥Pnpm

```shell
以节省磁盘空间闻名
```

### Yarn

### Bun

## 构建工具

```shell
构建工具的核心能力是转译/分析/打包

Rsbuild(自带开发服务器) # 现代推荐, 适合 Webpack 项目迁移(要完全掌控则应直接使用 Rspack)
  Rspack(通过独立包引入开发服务器) # 高度兼容 Webpack, 基于 Rust

Turbopack # Next.js 专用(Webpack 作者主导开发)

Parcel(自带开发服务器) # 生态孱弱
```

### 🔥🔥🔥🔥🔥Vite

```shell
Vite(自带开发服务器) # 现代推荐, 生态庞大且增长迅速
  Rolldown # Vite >= 8 的底层(统一开发和生产), 基于 Rust
  Rollup # Vite < 8 的生产环境
  esbuild(自带开发服务器, 比较简陋) # Vite < 8 的开发环境, 基于 Go

# 支持 模块热插拔 HMR
```

### 🔥🔥🔥🔥🔥Webpack

```shell
Webpack(通过独立包引入开发服务器) # 存量最大
```

## 第三方库

## 前端框架

```shell
React # VDOM 使用 JSX
Vue # VDOM 支持 JSX
Angular # ALL
Svelte # SIGNAL 明日之星
Preact # VDOM 精简版 react
Lit # Web Components
Solid # SIGNAL
HTMX # Other
Alpine # Other

# 响应系统: 变量追踪粒度和渲染更新粒度
```

## 后端框架

```shell
Next # pages SSR / app RSC
Astro # Island
Nuxt # SSR
Sveltekit # 明日之星
Remix/react router # 此处 remix 指基于 react 的旧版 / 注意 remix 如今是同名的 preact 元框架
```

## 全栈框架

```shell
Express # node 线性模型
Nestjs # node 自身不负责路由(借助 express/fastify或node:http)
Fastify # node 钩子模型
Hono # 跨平台 洋葱模型
Nitro/H3 # nitro v2/h3 v1 node / nitro v3/h3 v2 跨平台
Elysia # bun 派生模型
Koa # node 洋葱模型
```

## 静态站点

```shell
# 生态已被全栈框架侵蚀
Docusaurus # 基于 React
Vitepress # 基于 Vue
Gatsby # 前途堪忧
Hugo
Jekyll
Eleventy
```

## 样式组件

```shell
```

## CMS

```shell
Strapi # 无头
Wordpress # 传统
```

## 编译工具

```shell
Babel # 存量最大
SWC # 现代推荐(Babel 替代品)
OXC # 现代推荐(全栈工具链, Vite >=8 高度整合)
  Oxlint # 替代 ESLint, 代码检查
  Oxfmt # 替代 Prettier, 代码格式化
```

## 脚手架工具

```shell
脚手架工具不是一种必须性的工具, 而是为简化项目创建而存在

Vue CLI # 基于 webpack, 特定 vue 的脚手架
create-nuxt # 基于 webpack, 特定 nuxt 的脚手架
Angular CLI # 基于 esbuild(构建) + vite(服务器)
create-next-app # 基于 Turbopack, 特定 Next.js 的脚手架
create-react-router # React 的框架
```

### create-vite

```shell
基于 vite, 通用脚手架
```

### create-vue

```shell
基于 vite, 特定 vue 的脚手架
```

## 主要术语

```shell
SEO: 搜索引擎优化(自然流量), 通过调整网站的内容使得网站权重增加排名靠前(站内优化), 被三方高权重网站大量引用(站外优化)
SEM: 搜索引擎营销(付费流量), 通过支付费用进行竞价排名增加曝光度

SEO 的站内优化具有很多方式, 例如 title/h1 等更常见的关键词等, 需要注意的是对于 Restful 而言还需考虑平衡前后端数据, 由于搜索引擎较少进行 JS 执行(爬虫代价的缘故, 虽然 Google 已经有部分支持, 但仍不建议), 后填充数据将无法被搜素引擎获取, 纯 Restful 的前端页面几乎不会被搜索引擎获取到有用信息, SEO 极差, 因此必须考虑部分数据预填充(可以不那么实时, 在用户实际访问时二次加载覆盖), 预填充还有改善首次访问的效果(否则用户可能首次访问看不到有意义的内容, 因为 Restful 是延后的, 这会极大影响用户体验)

关于 Restful 的预填充
SSG: 静态站点生成, 后端存储的是完整的HTML文件, 无需服务器渲染, 后续进行水合使其具备实时交互能力, Apache/Nginx 的静态网站服务就属此类
SSR: 服务端全量渲染, 加载速度慢, 服务器承担极大的渲染压力
同构 SSR: 服务端全量渲染, 后续进行水合使其具备实时交互能力(服务器渲染压力未得到改善)
CSR: 客户端全量渲染, 首屏体验不佳, SEO 极差(服务器渲染压力大大降低, 但只适合不需 SEO 的对内网站)
增强 CSR: 服务端仅渲染网页骨架和关键 SEO 字段, 多数数据通过后续 JS 请求获取在前端渲染(服务器渲染压力大大降低)

岛屿架构: 有选择的将页面重要内容进行预填充, 不重要内容则等待用户滚动到时通过 JS 加载填充(进一步降低服务器的数据查询压力)

Hydration: 水合, 在 SSG/SSR 基础上, 客户端重新绑定 JS 事件等, 使其成为动态可交互页面

MPA: 每次点击链接都重新请求 HTML 网页, 通常和 SSR 同时使用
SPA: 每次点击链接在当前网页上进行部分替换修改, 通常和 CSR 同时使用(尤其是增强 CSR)

BFF: Backend for Frontend, 可以辅助前端和后端, 尤其是安全方面


如果你的 SPA 页面 URL 里带有 #（Hash 模式），比如 xxx.com/#/product/1。
在很长一段时间里，搜索引擎爬虫遇到 # 会自动截断，认为 # 后面是页面内的锚点，不是一个新的页面路径。
因此，为了 SEO，必须使用 History 模式（去除 #），并配合 Nginx 做 404 重定向到 index.html。虽然现在谷歌能勉强解析 #，但百度对 Hash 路由的收录依然极差。你的笔记里如果加上这一条，就完美了。


# 全栈框架, 后端渲染出 HTML 后发送给前端, HTML 中会请求 JS, JS 下载完毕后进行水合(createSSRApp), 使其具备交互能力
# Nuxt 默认 SSR(后端模式), 但允许混合模式, 也允许CSR(前端模式)
# SSR 情况下很多生命周期钩子和 BOM API 不可用
```

