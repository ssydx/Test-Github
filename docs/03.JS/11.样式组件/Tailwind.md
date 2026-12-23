# 🔥Tailwind CSS

```shell
# 现今最流行的原子 UI 库
```
## 安装配置

### CDN

```shell
<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>learn-tailwind-cdn</title>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  </head>
  <body>
    <h1 class="text-3xl font-bold underline">
      Hello world!
    </h1>
  </body>
</html>
```

### Cli

```shell
pnpm install tailwindcss @tailwindcss/cli
# src/input.css
@import "tailwindcss";
pnpx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
# src/index.html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>learn-tailwind-cli</title>
  <link href="./output.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</body>
</html>
```

### Vite

```shell
pnpm create vite
pnpm install tailwindcss @tailwindcss/vite
# vite.config.ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
# src/style.css
@import "tailwindcss";
# index.html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>learn-tailwind-vite</title>
  <link href="/src/style.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</body>
</html>
```
### PostCSS

```shell
# 配合非 Vite 构建工具使用时走的是 PostCSS(例如 Next 在不使用 @tailwindcss/turbopack 时)
pnpm install tailwindcss @tailwindcss/postcss postcss
# postcss.config.js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
# index.css
@import "tailwindcss";
# index.html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="/dist/styles.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</body>
</html>
```

### Next

```shell
# 创建时选择开启即可, 或后续通过 PostCSS 引入
```

### Nuxt

```shell
pnpm create nuxt
pnpm install tailwindcss @tailwindcss/vite
# app/assets/css/main.css
@import "tailwindcss";
# nuxt.config.ts
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
});
# app.vue
<template>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</template>
```

## 层和指令(learn-tailwind-vite)

### import

```shell
@import "tailwindcss";
# 等价于
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

### theme | @theme

```shell
# @import "tailwindcss/theme.css" layer(theme);
# theme 层存放变量, 用于后续工具类使用或直接使用

# 通过 @layer theme 添加的变量是普通变量, 不会按需自动生成工具类
@layer theme {
  :root, :host { # 全局变量
    --color-layer-c: red;
  }
}

# 通过 @theme 添加的变量是主题令牌(自动放入 theme 层且作为全局变量), 可以按需自动生成工具类
# NONE = 0(默认), INLINE = 1, REFERENCE = 2, DEFAULT = 4, STATIC = 8, USED = 16
# 注意: @theme 添加的变量未使用(未直接使用变量或未通过工具类使用)时会被摇树优化(static 例外)
@theme {
  --color-theme-c: red;
}
.bg-theme-c {
  background-color: var(--color-theme-c);
}
# 等价
@theme none {
    --color-theme-none-c: red;
}
.bg-theme-none-c {
  background-color: var(--color-theme-none-c);
}

# NONE 不能被 DEFAULT 覆盖, DEFAULT 可以被 NONE 覆盖
@theme default {
  --color-theme-default-c: red;
}
.bg-theme-default-c {
  background-color: var(--color-theme-default-c);
}

# @theme inline 会使组件绕过变量名直接使用变量值
@theme inline {
    --color-theme-inline-c: red;
}
.bg-theme-inline-c {
    background-color: red;
}

# @theme reference 用于 fallback, 其变量值仅在同名变量名不存在时生效
@theme reference {
    --color-theme-reference-c: red;
}
.bg-theme-reference-c {
    background-color: var(--color-theme-reference-c, red);
}

# @theme static 会强行避免摇树优化
@theme static {
    --color-theme-static-c: red;
}
@layer theme {
  :root, :host {
    --color-theme-static-c: red;
  }
}
```

### base

```shell
# @import "tailwindcss/preflight.css" layer(base);
# base 层存放预设样式, 用于统一样式保证跨浏览器的一致性
```

### components

```shell
# components 存放手动编写的工具类
# 在 V3 版本该层会被劫持, 自动支持变体
# 在 V4 版本该层不被劫持, 因此不再支持变体

# 在 V3 版本 @layer components 和 @layer utilities 的唯一区别是前者处于更靠前的层, 具有更低优先级
```

### utilities | @utility

```shell
# @import "tailwindcss/utilities.css" layer(utilities);

# utilities 层存放自动生成的工具类(通过一个特化的有限状态机(类似正则引擎)扫描文档并按既定规则生成) 或 手动编写的工具类

# 在 V3 版本该层会被劫持, 自动支持变体
# 在 V4 版本该层不被劫持, 因此不再支持变体(V4 版本应该通过 @utility 手动编写工具类, 自动放入 utilities 层)

# V4 版本通过组件类使用的属性数量决定优先级, 属性越多优先级越低
# 这是合理的, 自动生成的工具类通常是单属性原子类, 手动编写工具类通常是多属性组件类, 后者优先级更高可以覆盖前者

@utility utility1 {
    @apply bg-red-500;
}
@utility utility2 {
    @apply bg-blue-500;
}
```

### @apply

```shell
# @apply 引用现有的工具类
```

### @variant

```shell
.cls1 {
    @apply bg-red-500;
    @variant hover {
        @apply bg-blue-500;
    }
}

.cls1 {
    background-color: var(--color-red-500);
}
.cls1 {
    &:hover {
        @media (hover: hover) {
            background-color: var(--color-blue-500);
        }
    }
}
```

### @custom-variant

```shell
@custom-variant dark (&:where(.dark, .dark *));

.bg-red-500 {
    background-color: var(--color-red-500);
}
.dark\:bg-blue-500:where(.dark, .dark *) {
    background-color: var(--color-blue-500);
}



@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));

# where 特异性为 0
# is 取其中最高特异性
```

### 其他指令

```shell
@source
@reference
@config
@plugin
```

## 定义使用(learn-tailwind-next)

### 主题(变量)

```shell
--spacing-*
--color-*

--text-* --text-*--line-height --tab-size-*

--font-* --font-weight-* --leading-*

--tracking-*
--radius-*
--shadow-*
--inset-shadow-*
--drop-shadow-*
--text-shadow-*
--blur-*
--perspective-*
--zoom-*
--aspect-*

--default-*

--ease-*
--animate-*

--breakpoint-*
--container-*
```

### 变体(条件)

```shell
# 默认基于媒体查询, 通常会通过 @custom-variant 自定义
dark

active/hover/focus
first/last/odd/even
...

# 媒体查询断点
sm	40rem (640px)	@media (width >= 40rem) { ... }
md	48rem (768px)	@media (width >= 48rem) { ... }
lg	64rem (1024px)	@media (width >= 64rem) { ... }
xl	80rem (1280px)	@media (width >= 80rem) { ... }
2xl	96rem (1536px)	@media (width >= 96rem) { ... }
max-sm	@media (width < 40rem) { ... }
max-md	@media (width < 48rem) { ... }
max-lg	@media (width < 64rem) { ... }
max-xl	@media (width < 80rem) { ... }
max-2xl	@media (width < 96rem) { ... }

# 容器查询断点
@3xs	16rem (256px)	@container (width >= 16rem) { … }
@2xs	18rem (288px)	@container (width >= 18rem) { … }
@xs		20rem (320px)	@container (width >= 20rem) { … }
@sm		24rem (384px)	@container (width >= 24rem) { … }
@md		28rem (448px)	@container (width >= 28rem) { … }
@lg		32rem (512px)	@container (width >= 32rem) { … }
@xl		36rem (576px)	@container (width >= 36rem) { … }
@2xl	42rem (672px)	@container (width >= 42rem) { … }
@3xl	48rem (768px)	@container (width >= 48rem) { … }
@4xl	56rem (896px)	@container (width >= 56rem) { … }
@5xl	64rem (1024px)	@container (width >= 64rem) { … }
@6xl	72rem (1152px)	@container (width >= 72rem) { … }
@7xl	80rem (1280px)	@container (width >= 80rem) { … }
```

### 映射规则

```shell
# 按需生成的工具类多数都是单属性的

xx-<name> -> xx: var(<name>)
xx-<number> -> xx: calc(var(--spacing) * <value>);
xx-[<value>] -> xx: <value>
xx-(<custom-property>) -> xx: var(<custom-property>)
```

## display

```shell
inline block
inline-block
flow-root
flex inline-flex
grid inline-grid
table inline-table
table-caption
table-header-group table-row-group table-footer-group
table-row table-cell
table-column-group table-column
list-item
contents hidden
sr-only
not-sr-only
```

## 框盒尺寸

### width

```shell
w-auto|px|<number>|[<value>]|(<custom-property>)
w-<fraction>|full|screen|dvw|dvh|lvw|lvh|svw|svh|min|max|fit
w-3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl

min-w-auto|px|<number>|[<value>]|(<custom-property>)
min-w-<fraction>|full|screen|dvw|dvh|lvw|lvh|svw|svh|min|max|fit
min-w-3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl

max-w-auto|px|<number>|[<value>]|(<custom-property>)
max-w-<fraction>|full|screen|dvw|dvh|lvw|lvh|svw|svh|min|max|fit|none
max-w-3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl
```

### height

```shell
h-auto|px|<number>|[<value>]|(<custom-property>)
h-<fraction>|full|screen|dvw|dvh|lvw|lvh|svw|svh|min|max|fit|lh

min-h-auto|px|<number>|[<value>]|(<custom-property>)
min-h-<fraction>|full|screen|dvw|dvh|lvw|lvh|svw|svh|min|max|fit|lh

max-h-auto|px|<number>|[<value>]|(<custom-property>)
max-h-<fraction>|full|screen|dvw|dvh|lvw|lvh|svw|svh|min|max|fit|lh|none
```

### margin

```shell
m|ml|mr|mt|mb-auto|px|<number>|[<value>]|(<custom-property>)
mx|ms|me|my|mbs|mbe-auto|px|<number>|[<value>]|(<custom-property>)
-m|-ml|-mr|-mt|-mb-px|<number>
-mx|-ms|-me|-my|-mbs|-mbe-px|<number>
```

### padding

```shell
p|pl|pr|pt|pb-px|<number>|[<value>]|(<custom-property>)
px|ps|pe|py|pbs|pbe-px|<number>|[<value>]|(<custom-property>)
```

## 浮动、定位

### float

```shell
float-left|right|none
float-start|end
```

### clear

```shell
clear-left|right|both|none
clear-start|end
```

### position

```shell
static|relative|absolute|fixed|sticky
```

### inset

```shell
top|bottom|left|right-auto|px|<number>|[<value>]|(<custom-property>)
top|bottom|left|right-<fraction>|full
-top|bottom|left|right-px|<number>
-top|bottom|left|right-<fraction>|full



inset-auto|px|<number>|[<value>]|(<custom-property>)
inset-<fraction>|full
-inset-px|<number>
-inset-<fraction>|full

inset-x|s|e|y|bs|be-auto|px|<number>|[<value>]|(<custom-property>)
inset-x|s|e|y|bs|be-<fraction>|full
-inset-x|s|e|y|bs|be-px|<number>
-inset-x|s|e|y|bs|be-<fraction>|full
```

### z-index

```shell
z-auto|<number>|[<value>]|(<custom-property>)
```

## 弹性、网格、多列

### flex

```shell
flex-<number>|[<value>]|(<custom-property>)
flex-initial|auto|none|<fraction>

basis-auto|px|<number>|[<value>]|(<custom-property>)
basis-<fraction>|full
basis-3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl

grow
grow-<number>|[<value>]|(<custom-property>)

shrink
shrink-<number>|[<value>]|(<custom-property>)
```

### flex-flow

```shell
flex-row|col
flex-row|col-reverse

flex-wrap|nowrap
flex-wrap-reverse
```

### order

```shell
order-<number>|[<value>]|(<custom-property>)
-order-<number>
order-first|last
```

### gap

```shell
gap-px|<number>|[<value>]|(<custom-property>)
gap-x|y-px|<number>|[<value>]|(<custom-property>)
```

## 溢出、滚动

### overflow

```shell
overflow-auto|hidden|clip|visible|scroll
overflow-x|y-auto|hidden|clip|visible|scroll
```

## 字体设置

### font-size

```shell
text-xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl
text-[<value>]|(length:<custom-property>)
```

### line-height

```shell
text-<size>/<number>
text-<size>/[<value>]
text-<size>/(<custom-property>)

leading-none|<number>|[<value>]|(<custom-property>)
```

### font-family

```shell
font-sans|serif|mono
font-[<value>]|(family-name:<custom-property>)
```

### font-weight

```shell
font-thin|extralight|light|normal|medium|semibold|bold|extrabold|black
font-[<value>]|(<custom-property>)
```

## 文本常规

### vertical-align

```shell
align-baseline|sub|super|top|middle|bottom
align-text-top
align-text-bottom
align-[<value>]|(<custom-property>)
```

### text-align

```shell
text-left|right|center|justify
text-start|end
```

## 样式效果

### border

```shell
border
border-<number>|[<value>]|(length:<custom-property>)

border-x|s|e|y|bs|be
border-x|s|e|y|bs|be-<number>|[<value>]|(length:<custom-property>)

border-t|b|l|r
border-t|b|l|r-<number>|[<value>]|(length:<custom-property>)



border-inherit|current|transparent|black|white|[<value>]|(<custom-property>)
border-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950

border-t|b|l|r-inherit|current|transparent|black|white|[<value>]|(<custom-property>)
border-t|b|l|r-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950

border-x|s|e|y|bs|be-inherit|current|transparent|black|white|[<value>]|(<custom-property>)
border-x|s|e|y|bs|be-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950



border-solid|dashed|dotted|double|hidden|none
```

### outline

```shell
outline
outline-<number>|[<value>]|(length:<custom-property>)

outline-inherit|current|transparent|black|white|[<value>]|(<custom-property>)
outline-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950

outline-solid|dashed|dotted|double|hidden|none

outline-offset-<number>|[<value>]|(<custom-property>)
-outline-offset-<number>
```

### color

```shell
text-inherit|current|transparent|black|white
text-[<value>]|(<custom-property>)
text-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe
```

### background-color

```shell
bg-inherit|current|transparent|black|white|[<value>]|(<custom-property>)
bg-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950
```

### border-radius

```shell
rounded-rounded-none|full|[<value>]|(<custom-property>)
rounded-xs|sm|md|lg|xl|2xl|3xl|4xl

rounded-t|b|l|r|tl|tr|bl|br-none|full|[<value>]|(<custom-property>)
rounded-t|b|l|r|tl|tr|bl|br-xs|sm|md|lg|xl|2xl|3xl|4xl

rounded-s|e|ss|se|ee|es-none|full|[<value>]|(<custom-property>)
rounded-s|e|ss|se|ee|es-xs|sm|md|lg|xl|2xl|3xl|4xl
```

### box-shadow

```shell
shadow-2xs|xs|sm|md|lg|xl|2xl
shadow-none|[<value>]|(<custom-property>)

shadow-inherit|current|transparent|black|white|(color:<custom-property>)
shadow-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950

inset-shadow-2xs|xs|sm
inset-shadow-none|[<value>]|(<custom-property>)

inset-shadow-inherit|current|transparent|black|white
inset-shadow-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950



ring
ring-<number>|[<value>]|(<custom-property>)
ring-inherit|current|transparent|black|white
ring-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950

inset-ring
inset-ring-<number>|[<value>]|(<custom-property>)
inset-ring-inherit|current|transparent|black|white
inset-ring-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950
```

### text-shadow

```shell
text-shadow-2xs|xs|sm|md|lg
text-shadow-none|[<value>]|(<custom-property>)

text-shadow-inherit|current|transparent|black|white|(color:<custom-property>)
text-shadow-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950
```

## 特殊

### size

```shell
size-auto|px|<number>|[<value>]|(<custom-property>)
size-<fraction>|full|dvw|dvh|lvw|lvh|svw|svh|min|max|fit
```

### container

```shell
width: 100%;
@media (width >= 40rem) { max-width: 40rem; }
@media (width >= 48rem) { max-width: 48rem; }
@media (width >= 64rem) { max-width: 64rem; }
@media (width >= 80rem) { max-width: 80rem; }
@media (width >= 96rem) { max-width: 96rem; }
```

### spacing

```shell
space-x|y-px|<number>|[<value>]|(<custom-property>)
-space-x|y-px|<number>
space-x|y-reverse # 必须配合 flex + flex-row-reverse|flex-col-reverse 使用
```

### divide

```shell
divide-x|y
divide-x|y-<number>|[<value>]|(length:<custom-property>)
divide-x|y-reverse # 必须配合 flex + flex-row-reverse|flex-col-reverse 使用

divide-inherit|current|transparent|black|white|[<value>]|(<custom-property>)
divide-red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe-50|100|200|300|400|500|600|700|800|900|950

divide-solid|dashed|dotted|double|hidden|none
```
