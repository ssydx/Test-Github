# Shadcn

```shell
# shadcn 不是组件库, 而是用于创建组件库的工具
# 基于无头库: Radix/Base/React Aria/UI SDK
# 基于原子库: Tailwind
# 预设: 不同风格的方案
```

## 安装配置

```shell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"

pnpm create vite@latest
pnpm add tailwindcss @tailwindcss/vite
# src/index.css
@import "tailwindcss";
# tsconfig.json
{
  // ...
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
  // ...
}
# tsconfig.app.json
{
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
    // ...
  }
}
pnpm add -D @types/node
# vite.config.ts
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
export default defineConfig({
  plugins: [
    // ...
    tailwindcss()
    // ...
  ],
  resolve: {
    alias: {
      "@": path.resolve(import path from "path", "./src"),
    },
  },
})
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button
```

## components.json

```shell
# style: Radix|Base - Nova|Vega|Maia|Lyra|Mira 无头库和预设样式
# baseColor: Neutral|Stone|Zinc|Mauve|OIive|MiSt|Taupe 配色方案
# iconLibrary: Lucide|TabIer lcons|Hugelcons|Phosphor lcons|Remix lcon 图标库
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "radix-nova",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": false,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "menuColor": "default",
  "menuAccent": "subtle",
  "registries": {}
}
```

