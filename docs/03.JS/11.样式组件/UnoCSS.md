# 🔥uno css

```shell
# windi css 的精神继承者, 同样深受 tailwind css 影响

# 基于 vite
npm create vite
# Project name: vite-project
# Select a framework: Vanilla
# Select a variant: TypeScript
# Install with npm and start now? No

cd vite-project
npm install
npm install unocss

# 具体配置使用见后文

npm run dev
```

## vite.config.{js,mjs,cjs,ts,mts,cts}

```typescript
import { defineConfig } from 'vite'
import UnoCSS from 'unocss/vite'

export default defineConfig({
    plugins: [
        UnoCSS({/* options */}),
    ],
})
```

### UnoCSS()

```shell

```

## {uno,unocss}.config.{js,ts,mjs,mts}

```typescript
import { defineConfig } from 'unocss'

export default defineConfig({
    /* options */
})
```

### presets

#### 内置预设

```shell
# presetMini, // 最小预设, 推荐从此预设开始
# presetWind3, // 默认预设, 用于兼容 Tailwind CSS 和 Windi CSS(无法完全兼容)
# presetWind4, // 兼容wind3, 并进一步增强

# presetAttributify, // 属性化, 规则是按最后一个-分割, 之前作为属性名称, 之后作为属性取值
# presetTagify, // 标签化, 规则是按最后一个-分割, 之前作为属性名称, 之后作为属性取值

# presetRemToPx, // 单位转换, 把相对单位 rem 转换为绝对单位 px

# presetIcons, // 图标
# presetWebFonts, // 字体
# presetTypography, // 排版
```

#### 自定义预设

## main.{js,ts}

```typescript
import 'virtual:uno.css'
```

## index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>vite-project</title>
  </head>
  <body>
    <script type="module" src="/src/main.ts"></script>
    <div class="m-1 p-1 text-red bg-blue">基础示例</div>
  </body>
</html>
```

