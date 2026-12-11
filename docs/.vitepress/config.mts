import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'humanFilter',
  description: '无需后端的浏览器原生算力人机验证库',
  cleanUrls: true,
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/quick-start' },
      { text: '配置与 API', link: '/guide/configuration' },
      { text: '开发指南', link: '/guide/development' },
      { text: 'GitHub', link: 'https://github.com/BOOMDEE/humanFilter' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '使用指南',
          items: [
            { text: '快速开始', link: '/guide/quick-start' },
            { text: '配置与 API', link: '/guide/configuration' },
            { text: '实现原理与限制', link: '/guide/behavior' },
            { text: '开发与发布', link: '/guide/development' }
          ]
        }
      ]
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/BOOMDEE/humanFilter' }],
    footer: {
      message: 'CC BY-NC-SA 4.0',
      copyright: 'Copyright © BOOMDEE'
    },
    outline: { level: [2, 3] },
    lastUpdated: true
  }
})
