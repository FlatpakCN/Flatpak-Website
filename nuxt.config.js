import { readFileSync, readdirSync } from 'node:fs'
import { renderArticle } from './scripts/markdown.js'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const docs = readdirSync(new URL('./docs/', import.meta.url))
  .filter(file => file.endsWith('.md')).sort().map(file => {
    const source = read('./docs/' + file)
    const title = source.match(/^#\s+(.+)/m)?.[1].trim().replace(/^\d+(?:\.\d+)*[.\s]*/, '')
    return { id: file.slice(0, -3), title, source }
  })
const index = docs.map(({ id, title }) => ({ id, title }))
const articles = Object.fromEntries(docs.map(({ id, source }) => [id, renderArticle(source)]))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'src/',
  ssr: true,
  devtools: { enabled: false },
  telemetry: false,
  watch: ['docs/*.md'],
  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    'bootstrap-icons/font/bootstrap-icons.css',
    '~/styles/theme.css',
    '~/styles/base.css'
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { name: 'color-scheme', content: 'light dark' },
        { name: 'baidu-site-verification', content: 'codeva-yYDearZW9i' }
      ],
      link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
      script: [
        { innerHTML: read('./src/assets/theme-init.js') },
        { innerHTML: read('./src/assets/browser-check.js'), tagPosition: 'bodyClose' },
        { id: 'LA_COLLECT', src: '//sdk.51.la/js-sdk-pro.min.js', async: true },
        { innerHTML: read('./src/assets/analytics.js') }
      ]
    }
  },
  vite: {
    plugins: [{
      name: 'flatpak-docs-index',
      resolveId(id) { if (id === 'virtual:docs-meta') return '\0' + id },
      load(id) { if (id === '\0virtual:docs-meta') return 'export default ' + JSON.stringify(index) }
    }]
  },
  nitro: {
    virtual: {
      '#articles': 'export default ' + JSON.stringify(articles),
      '#license': 'export default ' + JSON.stringify(read('./scripts/license.html'))
    },
    prerender: { routes: ['/sitemap.xml'] }
  }
})
