import {DefaultTheme, defineConfig, UserConfig} from 'vitepress'
import {VitePressSidebarOptions} from "vitepress-sidebar/types";
import {withSidebar} from "vitepress-sidebar";
import {MCPPlugin} from "vitepress-plugin-mcp";

const name = 'LearnSomething'

const PATHS = {
  HTML: {
    scanStartPath: '01.HTML',
    resolvePath: '/HTML/'
  },
  CSS: {
    scanStartPath: '02.CSS',
    resolvePath: '/CSS/'
  },
  JS: {
    scanStartPath: '03.JS',
    resolvePath: '/JS/'
  },
  WebAPIs: {
    scanStartPath: '04.WebAPIs',
    resolvePath: '/WebAPIs/'
  },
}

function genNav(Paths: Record<string, {scanStartPath: string, resolvePath: string}>): DefaultTheme.NavItem[] {
  return Object.entries(Paths).map(([key, value]) => ({
    text: key,
    link: value.resolvePath
  }))
}
const user_config: UserConfig<DefaultTheme.Config> = {
  // 站点配置
  title: name,
  description: "Learn Something for personal!",
  lastUpdated: true,
  cleanUrls: true,
  // 主题配置
  themeConfig: {
    // 导航区配置
    logo: '/logo.png',
    siteTitle: name,
    search: {
      provider: 'local',
      options: {},
    },
    nav: genNav(PATHS),
    lightModeSwitchTitle: '切换为浅色模式',
    darkModeSwitchTitle: '切换为深色模式',
    darkModeSwitchLabel: '切换模式',
    socialLinks: [
      {
        link: 'https://github.com/ssydx/LearnSomething',
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
        },
      },
    ],
    // 侧边区配置
    sidebarMenuLabel: '菜单',
    // 大纲区配置
    outline: {
      level: [2, 4],
      label: '页面导航',
    },
    returnToTopLabel: '回到顶部',
    // 页脚区配置
    footer: {
      message: '基于 MIT 许可发布',
      copyright: '版权所有 © 2019-2025 SSYDX'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    lastUpdated: {
      text: '最后更新于',
    },
    editLink: {
      text: '在 GitHub 上编辑此页面',
      pattern: 'https://github.com/ssydx/LearnSomething/edit/master/docs/:path'
    },
    // 外部链接
    externalLinkIcon: true,
  },
  // 底层配置
  vite: {
    plugins: [MCPPlugin({ port: 4000 })], // 默认端口 4000
  },
};




const comm_sidebar_config: VitePressSidebarOptions = {
  documentRootPath: '/docs',
  // debugPrint: true,
  
  includeEmptyFolder: false,
  includeDotFiles: false,
  includeRootIndexFile: true,
  includeFolderIndexFile: true,
  
  prefixSeparator: '.',
  removePrefixAfterOrdering: true,
  removePrefixFromLink: true,
  
  hyphenToSpace: true,
  manualSortFileNameByPriority: [
    'index.md',
  ],
  useTitleFromFileHeading: true,
}
function genSidebar(Paths: Record<string, {scanStartPath: string, resolvePath: string}>): VitePressSidebarOptions[] {
  return Object.entries(Paths).map(([_, value]) => ({
    scanStartPath: value.scanStartPath,
    resolvePath: value.resolvePath,
    ...comm_sidebar_config,
  }))
}

export default defineConfig(withSidebar(user_config, genSidebar(PATHS)))
