# 概览

## 发展历史

```shell
Level 不代表支持程度
标准级别(不代表支持程度)
  草案标准: 剧烈变化(可能存在破坏性变化)
  候选标准: 基本锁定(视反馈可能微调内容)
  推荐标准: 高度稳定(推荐用户广泛的使用)
实际支持度和以上定义并不一致, 因浏览器而定(建议参考 MDN)
```

### CSS1

```shell
CSS1 是单体规范, 习惯上称其为 Level 1
```

### CSS2

```shell
CSS2 是单体规范, 习惯上称其为 Level 2

🔥🔥🔥CSS2.1(推荐标准) -> CSS2.2(草案标准)
```

### CSS3

```shell
CSS3 是模块规范, 习惯上称其为 Level 3
各个模块独立演进, 实际上每个模块都有独立的 Level

# CSS Font Module
Level 3(推荐标准) -> Level 4(草案标准) -> Level 5(草案标准)
# CSS Color Modes
Level 3(推荐标准) -> Level 4(候选标准) -> Level 5(草案标准)
# 🔥CSS Box Model Module
Level 3(推荐标准) -> Level 4(草案标准)
# 🔥CSS Basic User Interface Module
Level 3(推荐标准) -> Level 4(草案标准)
# 🔥🔥Selectors
Level 3(推荐标准) -> Level 4(草案标准) -> Level 5(草案标准)
# 🔥🔥Media Queries
Level 3(推荐标准) -> Level 4(候选标准) -> Level 5(草案标准)
# 🔥🔥CSS Cascading and Inheritance
Level 3(推荐标准) -> Level 4(候选标准) -> Level 5(候选标准) -> Level 6(草案标准)
# CSS Namespaces Module
Level 3(推荐标准)
# CSS Writing Modes
Level 3(推荐标准) -> Level 4(候选标准)
# CSS Text Module
Level 3(候选标准) -> Level 4(草案标准)
# CSS Text Decoration Module
Level 3(候选标准) -> Level 4(草案标准)
# 🔥🔥CSS Display Module
Level 3(候选标准) -> Level 4(草案标准)
# 🔥🔥CSS Flexible Box Layout Module
Level 1(候选标准)
# 🔥🔥CSS Grid Layout Module
Level 1(候选标准) -> Level 2(候选标准) -> Level 3(草案标准)
# 🔥CSS Backgrounds and Borders Module
Level 3(候选标准)
# CSS Backgrounds Module
Level 4(草案标准)
# CSS Borders and Box Decorations Module
Level 4(草案标准)
# 🔥🔥CSS Values and Units Module
Level 3(候选标准) -> Level 4(草案标准) -> Level 5(草案标准)
# CSS Scrollbars Styling Module
Level 1(候选标准)
# CSS Box Sizing Module
Level 3(草案标准) -> Level 4(草案标准)
# CSS Box Alignment Module
Level 3(草案标准)
# CSS Gaps Module
Level 1(草案标准)
# CSS Positioned Layout Module
Level 3(草案标准) -> Level 4(草案标准)
# CSS Inline Layout Module
Level 3(草案标准)
# CSS Round Display
Level 1(草案标准)
# CSS Overflow Module
Level 3(草案标准) -> Level 4(草案标准) -> Level 5(草案标准)
```

## MDN

```shell
# 收录的特性和 CSS 标准没有直接关系
# 一个被任一基线浏览器使用但不属于 CSS 标准的特性可能会被收录(甚至列为广泛可用)
# 一个属于 CSS 标准但不被任何基线浏览器支持的特性可能不会被收录
```

### 基线浏览器

```shell
基线浏览器由 Chrome(桌面+Android) Edge(桌面) Firefox(桌面+Android) Safari(macOS+iOS) 组成
```

### 支持性评判

```shell
广泛可用(基线)
基线浏览器已支持至少 2.5 年
极少数的 -webkit-* 属性

新可用(基线)
基线浏览器最新版本均已支持

有限可用
至少一个基线浏览器最新版本支持

已弃用
至少一个浏览器支持，不应使用

弃用且即将移除
至少一个浏览器支持，不应使用

非标警告
未获所有基线浏览器支持的非标特性
大多数的 -webkit-* -moz-* 属性
所有的 -webkit-* -moz-* 伪元素，伪类，函数
```

### 非标特性

```shell
非标特性: 属性(最多)，伪元素(其次)，伪类，函数等

-moz-*
Firefox(Gecko SpiderMonkey)
唯一非 Webkit 系独苗, Webkit 系极少兼容其特性

-webkit-*
Safari(Webkit JavaScriptCore)
Chrome(Blink V8) Edge(Blink V8) Opera(Blink V8)
# Chrome Edge Opera 共用 Chromium(Blink V8等) Blink 继承自 Webkit
由于 Webkit 的主导地位, Firefox 也兼容部分特性

-ms-*
IE(Trident JScript→Chakra) 和早期的 Edge(EdgeHTML Chakra) 
已淘汰, 未被 MDN 收录

-o-*
早期的 Opera(Presto Carakan)
已淘汰, 未被 MDN 收录
```

## 预处理器

```shell
# 用于简化 CSS 代码编写
Sass(使用 Scss 语法), 功能完善, 生态成熟
Less, 受到 Sass 启发, 简单易用
Stylus, 极简自由
```

## 后处理器

```shell
# 用于修改现有 CSS 代码
PostCSS, 本质是插件平台(可以利用插件自动生成兼容代码, 进行代码检查, 进行代码压缩等)
```

## 注释方式

```shell
/* CSS 注释 */
可以跨行
```

## 主流框架

```shell
网页应用: 
  基于浏览器引擎(使用标记语言), 庞大的万维网网站, 技术要求低, 轻量简单但功能受限, 性能不佳
平台应用:
  借助浏览器引擎(使用标记语言), 如微信小程序等, 特定平台进行优化定制, 性能有时好于网页应用
套壳应用: 
  借助浏览器引擎(使用标记语言), 多数桌面应用的选择, 开发快速, 移植方便, 但安装包巨大, 内存占用高, 性能较差
原生应用: 
  基于系统专用引擎(系统平台控件), 多数移动应用的选择, 可以深度整合操作系统功能, 性能较好
  借助系统框架的内置 UI 控件, 技术要求中等, 单平台一致性最好, 自定义程度最低, 性能最好
自绘应用: 
  自行调用系统接口(自行绘制像素), 工业应用和游戏应用的选择
  借助现有框架或自行编写框架, 技术要求最高, 跨平台一致性最好, 自定义程度最高, 性能较好(启动慢, 渲染快)
  
很多应用也会采用套壳 + 原生的方案, 核心业务使用原生方案(速度和稳定优先), 其他业务使用套壳方案(更新和开发优先)

命令行界面: 简单可靠, 应用无需关心渲染, 每个字体的每个字符都有固定的渲染行为(由编码和字体负责)
BIOS/UEFI: 直接往显存写数据(此时无渲染引擎甚至无操作系统)

# UI 框架的核心是 事件响应 + 像素渲染

UI 的本质是 样式 + 逻辑
样式: margin padding 等
逻辑: 针对组件(行为 + 状态 + 无障碍), 例如: 面包屑, 手风琴等

整体趋势趋于解耦样式和逻辑
样式是千变万化的, 逻辑则是高度趋同的
```

### Bootstrap

```shell
早期最重要的 UI 框架(样式 + 逻辑), 因前端框架的兴起而逐渐没落
```

### Tailwind CSS

```shell
纯样式库, 以原子类闻名
```

### Headless

```shell
纯逻辑库
通常搭配 Tailwind CSS 使用(两者属于同一开发团队)
```

### WindiCSS

```shell
受到 Tailwind CSS 启发, 现已停止开发, UnoCSS 是其继任者
```

### UnoCSS

```shell
完全自定义的样式库(通过预设样式高度兼容 Tailwind CSS)
```

### Element Plus

```shell
Vue 生态的专用框架
```

### Ant Design Vue

```shell
Vue 生态的专用框架
```

### NaiveUI

```shell
Vue 生态的专用框架
```
