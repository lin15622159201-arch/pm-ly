import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

// 部署在子路径（如 GitHub Pages 项目站）时由 CI 注入 BASE_PATH；
// 本地默认走根路径，项目换目录或换仓库名都不用改这里。
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/')

export default withMermaid(defineConfig({
  base,
  lang: 'zh-CN',
  title: 'PM林盐',
  description: 'PM林盐的系统设计思路、架构札记与案例拆解',
  cleanUrls: true,
  lastUpdated: true,
  // 产物放到笔记库之外，避免 Obsidian 把 dist 和缓存一起索引
  outDir: '../dist',
  // internal/ 仅内部使用（Obsidian 写作、AI 检索），不进入公开站点
  srcExclude: ['internal/**'],

  vite: {
    build: {
      emptyOutDir: false
    }
  },

  head: [
    ['link', { rel: 'icon', href: `${base}logo-light.png` }],
    ['meta', { name: 'theme-color', content: '#F7F9FC' }]
  ],

  themeConfig: {
    logo: '/logo-dark.png',
    siteTitle: 'PM林盐',

    nav: [
      { text: '首页', link: '/' },
      { text: '方法论', link: '/methodology/' },
      { text: '项目集', link: '/projects/' },
      { text: '资料库', link: '/library/' }
    ],

    sidebar: {
      '/methodology/': [
        {
          text: '方法论',
          items: [
            { text: '概览', link: '/methodology/' },
            {
              text: '定位',
              collapsed: false,
              items: [
                { text: '产研价值定位', link: '/methodology/value-positioning' },
                { text: '产品经理的定位与职责', link: '/methodology/product-manager' }
              ]
            },
            {
              text: '过程',
              collapsed: false,
              items: [
                { text: '项目过程方法论', link: '/methodology/project-management' },
                { text: '需求管理方法论', link: '/methodology/requirements-analysis' }
              ]
            },
            {
              text: '拆解',
              collapsed: false,
              items: [
                { text: '如何拆解一个系统', link: '/methodology/01-break-down' },
                { text: '笔记写作模板', link: '/methodology/02-note-template' },
                { text: '模式库', link: '/methodology/patterns' }
              ]
            },
            {
              text: '基础能力',
              collapsed: true,
              items: [
                { text: 'UML', link: '/methodology/uml' }
              ]
            }
          ]
        }
      ],
      '/projects/': [
        {
          text: '服装 · 快时尚',
          items: [
            { text: '行业概览', link: '/projects/apparel/' },
            { text: '系统框架', link: '/projects/apparel/systems' },
            { text: '指标体系', link: '/projects/apparel/metrics' },
            { text: 'PLM · 产品生命周期管理', link: '/projects/apparel/plm/' },
            { text: 'SCM · 供应链管理', link: '/projects/apparel/scm/' },
            { text: 'PLM × SCM · 开发链/供应链协同框架', link: '/projects/apparel/plm-scm/' }
          ]
        },
        {
          text: '项目实战',
          items: [
            { text: '概览', link: '/projects/' },
            { text: '从项目隔离到实体级权限', link: '/projects/01-entity-permission' },
            { text: '案例拆解方法', link: '/projects/cases' },
            { text: '案例模板：一个系统问题的展开', link: '/projects/02-case-template' }
          ]
        }
      ],
      '/library/': [
        {
          text: '资料库',
          items: [
            { text: '概览', link: '/library/' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          ui: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          }
        }
      }
    },

    outline: [2, 3],
    outlineTitle: '本页目录',

    lastUpdatedText: '最后更新',

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    footer: {
      message: '以写促思 · 持续迭代',
      copyright: '© 2026 PM林盐'
    },

    socialLinks: []
  }
}))
