import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { distroConfigs } from './src/config/apps.js'
import { distroSlug } from './src/utils/distroSlug.js'
import { pageMeta } from './src/config/meta.js'

const SITE_ORIGIN = 'https://flatpak.cn'
const SITE_NAME = 'FlatpakCN - Linux 应用 - 扁平包'
/** 热门发行版快捷入口（与 views/Distro.vue 的 POPULAR_DISTROS 保持一致） */
const POPULAR_DISTROS = ['Ubuntu', 'Fedora', 'Debian', 'Arch', 'Linux Mint', 'Deepin']

/**
 * 虚拟模块 virtual:docs-meta
 * 构建时扫描 docs/*.md，提取文件 ID 与首个 H1 标题（去掉编号前缀），
 * 供文档页在正文懒加载（按需分包）的前提下直接渲染导航标题。
 */
function flatpakDocsMetaPlugin() {
  const virtualId = 'virtual:docs-meta'
  const resolvedId = '\0' + virtualId
  const docsDir = path.resolve(__dirname, 'docs')

  function readMeta() {
    const files = fs.readdirSync(docsDir)
      .filter((f) => f.endsWith('.md'))
      .sort()
    const meta = files.map((file) => {
      const id = file.replace(/\.md$/, '')
      let title = ''
      try {
        const content = fs.readFileSync(path.join(docsDir, file), 'utf8')
        const m = content.match(/^#\s+(.+)/m)
        // H1 形如 "01. Flatpak 简介"，去掉编号前缀避免与侧栏编号重复
        title = m ? m[1].trim().replace(/^\d+(?:\.\d+)*[.\s]*\s*/, '') : ''
      } catch {
        // 读取失败时回退为空标题（组件侧再回退为 slug）
      }
      return { id, title }
    })
    return `export default ${JSON.stringify(meta)}`
  }

  return {
    name: 'flatpak-docs-meta',
    resolveId(id) {
      return id === virtualId ? resolvedId : null
    },
    load(id) {
      return id === resolvedId ? readMeta() : null
    },
    // 开发时 docs 目录增删改文档后刷新虚拟模块，标题与新文档即时生效
    configureServer(server) {
      const invalidate = (file) => {
        if (!file.endsWith('.md') || !file.startsWith(docsDir)) return
        const mod = server.moduleGraph.getModuleById(resolvedId)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('change', invalidate)
      server.watcher.on('add', invalidate)
      server.watcher.on('unlink', invalidate)
    }
  }
}

/**
 * 构建期预渲染（SSG）+ sitemap 生成
 *
 * 纯 CSR 下爬虫只能拿到空 <div id="app">，这里在构建结束后把 dist/index.html 作为模板生成静态 HTML：
 *   dist/index.html                 → /（首页：hero 文案 + 发行版与文档入口链接）
 *   dist/docs/index.html            → /docs（默认文档）
 *   dist/docs/<id>/index.html       → /docs/<id>（正文 + TechArticle 结构化数据）
 *   dist/distro/index.html          → /distro
 *   dist/distro/<slug>/index.html   → /distro/<slug>（ASCII slug，如 endless-os / pisi-gnu-linux）
 *   dist/<about|privacy|terms|copyright|infringement>/index.html → 对应静态页（meta 正确，正文由 Vue 渲染）
 * 每个页面都按 src/config/meta.js 的口径写入 title / description / canonical / og / twitter，
 * 并生成 dist/sitemap.xml（不再手工维护 public/sitemap.xml）。
 * 静态文件优先于 SPA 回退，爬虫拿到完整内容；用户访问时 Vue 正常挂载接管页面。
 * 预渲染的 Markdown 用 html:false 渲染，内嵌 HTML 一律转义，与运行时 DOMPurify 双保险。
 */
function flatpakPrerenderPlugin() {
  const docsDir = path.resolve(__dirname, 'docs')

  const md = new MarkdownIt({ html: false, linkify: true, typographer: true })
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet('href') || ''
    if (/^https?:\/\//i.test(href) && !/\.md$/i.test(href)) {
      tokens[idx].attrSet('target', '_blank')
      tokens[idx].attrSet('rel', 'noopener noreferrer')
    }
    return self.renderToken(tokens, idx, options)
  }

  /** 从渲染 HTML 中提取首段纯文本作 description */
  function firstParagraph(html) {
    const m = String(html || '').match(/<p>([\s\S]*?)<\/p>/)
    return m ? m[1].replace(/<[^>]+>/g, '').trim().slice(0, 150) : ''
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
  }

  function escapeAttr(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  }

  const jsonForScript = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')

  /**
   * 用页面信息替换模板默认 meta（index.html 中的首页默认值），并注入预渲染内容与 JSON-LD
   */
  function buildPage(template, { title, description, canonical, ogType = 'website', jsonLd = null, contentHtml = '' }) {
    const desc = description || pageMeta.home.description
    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeAttr(desc)}">`)
      .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeAttr(canonical)}">`)
      .replace(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${escapeAttr(ogType)}">`)
      .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeAttr(title)}">`)
      .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeAttr(desc)}">`)
      .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeAttr(canonical)}">`)
      .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeAttr(title)}">`)
      .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeAttr(desc)}">`)
    if (jsonLd) {
      html = html.replace('</head>', `  <script type="application/ld+json">${jsonForScript(jsonLd)}</script>\n</head>`)
    }
    if (contentHtml) {
      if (!html.includes('<div id="app"></div>')) throw new Error('dist/index.html 缺少 <div id="app"></div> 占位')
      html = html.replace('<div id="app"></div>', `<div id="app"><div class="container py-5" data-prerendered>${contentHtml}</div></div>`)
    }
    return html
  }

  function buildSitemap(entries) {
    const urls = entries.map((e) => [
      '  <url>',
      `    <loc>${escapeHtml(e.loc)}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : '',
      e.priority ? `    <priority>${e.priority}</priority>` : '',
      '  </url>'
    ].filter(Boolean).join('\n'))
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  }

  const webSiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FlatpakCN',
    alternateName: '扁平包',
    url: `${SITE_ORIGIN}/`,
    inLanguage: 'zh-CN',
    description: pageMeta.home.description
  }

  function prerender() {
    const distDir = path.resolve(__dirname, 'dist')
    const templatePath = path.join(distDir, 'index.html')
    if (!fs.existsSync(templatePath)) return
    const template = fs.readFileSync(templatePath, 'utf8')
    let count = 0

    const writePage = (routePath, page) => {
      const file = path.join(distDir, routePath, 'index.html')
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, page)
      count++
    }

    // ===== 文档元数据 =====
    const docFiles = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort()
    const docs = docFiles.map((file) => {
      const id = file.replace(/\.md$/, '')
      const content = fs.readFileSync(path.join(docsDir, file), 'utf8')
      const h1 = content.match(/^#\s+(.+)/m)
      const title = h1 ? h1[1].trim().replace(/^\d+(?:\.\d+)*[.\s]*\s*/, '') : id
      return { id, title, content }
    })

    const docLd = (doc, desc, canonical) => ({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: doc.title,
      description: desc || undefined,
      inLanguage: 'zh-CN',
      url: canonical,
      isPartOf: { '@type': 'WebSite', name: 'FlatpakCN', url: `${SITE_ORIGIN}/` }
    })

    // ===== 文档页 =====
    if (docs.length) {
      // /docs 默认渲染第一篇（与 Docs 组件 onMounted 的默认选中一致）
      const first = docs[0]
      const html = md.render(first.content)
      const desc = firstParagraph(html)
      const canonical = `${SITE_ORIGIN}/docs`
      writePage('docs', buildPage(template, {
        title: `${first.title} - Flatpak 文档 - FlatpakCN`,
        description: desc,
        canonical,
        ogType: 'article',
        jsonLd: docLd(first, desc, canonical),
        contentHtml: html
      }))
    }
    for (const doc of docs) {
      const html = md.render(doc.content)
      const desc = firstParagraph(html)
      const canonical = `${SITE_ORIGIN}/docs/${doc.id}`
      writePage(path.join('docs', doc.id), buildPage(template, {
        title: `${doc.title} - Flatpak 文档 - FlatpakCN`,
        description: desc,
        canonical,
        ogType: 'article',
        jsonLd: docLd(doc, desc, canonical),
        contentHtml: html
      }))
    }

    // ===== 发行版指南页（ASCII slug，与 views/Distro.vue、utils/distroSlug.js 一致） =====
    writePage('distro', buildPage(template, {
      title: '选择您的 Linux 发行版 - FlatpakCN',
      description: 'Flatpak 在所有主流 Linux 发行版上均可使用，选择你的发行版获取特定的安装和配置说明。',
      canonical: `${SITE_ORIGIN}/distro`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: '选择您的 Linux 发行版',
        description: 'Flatpak 在所有主流 Linux 发行版上均可使用，选择你的发行版获取特定的安装和配置说明。',
        url: `${SITE_ORIGIN}/distro`,
        isPartOf: { '@type': 'WebSite', name: 'FlatpakCN', url: `${SITE_ORIGIN}/` }
      },
      contentHtml: '<h2>选择您的 Linux 发行版</h2><p>Flatpak 在所有主流 Linux 发行版上均可使用。请选择您正在使用的发行版以获取特定的安装和配置说明。</p><ul>' +
        distroConfigs.map((d) => `<li><a href="/distro/${distroSlug(d.name)}">${escapeHtml(d.name)}</a></li>`).join('') +
        '</ul>'
    }))
    for (const distro of distroConfigs) {
      const slug = distroSlug(distro.name)
      const canonical = `${SITE_ORIGIN}/distro/${slug}`
      const desc = firstParagraph(distro.guide) || pageMeta.distro.description
      writePage(path.join('distro', slug), buildPage(template, {
        title: `${distro.name} Flatpak 安装指南 - FlatpakCN`,
        description: desc,
        canonical,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${distro.name} Flatpak 安装指南`,
          description: desc,
          inLanguage: 'zh-CN',
          url: canonical,
          isPartOf: { '@type': 'WebSite', name: 'FlatpakCN', url: `${SITE_ORIGIN}/` }
        },
        contentHtml: `<h2>${escapeHtml(distro.name)}</h2>${distro.guide}`
      }))
    }

    // ===== 静态页（about / privacy / terms / copyright / infringement）=====
    const staticPageKeys = ['about', 'privacy', 'terms', 'copyright', 'infringement']
    for (const key of staticPageKeys) {
      const meta = pageMeta[key]
      if (!meta) continue
      writePage(key, buildPage(template, {
        title: meta.title,
        description: meta.description,
        canonical: meta.ogUrl || `${SITE_ORIGIN}/${key}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: meta.title.split(' - ')[0],
          description: meta.description,
          inLanguage: 'zh-CN',
          url: meta.ogUrl || `${SITE_ORIGIN}/${key}`,
          isPartOf: { '@type': 'WebSite', name: 'FlatpakCN', url: `${SITE_ORIGIN}/` }
        },
        contentHtml: `<h1>${escapeHtml(meta.title.split(' - ')[0])}</h1><p>${escapeHtml(meta.description)}</p>`
      }))
    }

    // ===== 首页（覆盖 dist/index.html：hero 文案 + 发行版/文档入口链接，便于收录与内链发现）=====
    const docLinks = docs
      .filter((d) => /^\d{2}-/.test(d.id))
      .map((d) => `<li><a href="/docs/${d.id}">${escapeHtml(d.title)}</a></li>`)
      .join('')
    const popular = POPULAR_DISTROS
      .map((name) => distroConfigs.find((d) => d.name === name))
      .filter(Boolean)
      .map((d) => `<li><a href="/distro/${distroSlug(d.name)}">${escapeHtml(d.name)} Flatpak 安装指南</a></li>`)
      .join('')
    const homeContent = [
      '<h1>FlatpakCN — 在 Linux 上轻松安装应用</h1>',
      `<p>${escapeHtml(pageMeta.home.description)} Flatpak 让应用跨发行版运行：一次打包，在 Ubuntu、Fedora、Debian、Arch 等主流 Linux 发行版上都能安装使用。</p>`,
      '<p><a href="/distro">选择你的 Linux 发行版并完成配置</a> · <a href="/docs">阅读 Flatpak 中文文档</a> · <a href="https://apps.flatpak.cn/">浏览 Flatpak 应用商店</a></p>',
      '<p><strong>还没安装 Linux？</strong>访问 <a href="https://getdesk.top" target="_blank" rel="noopener">getdesk.top</a> 挑选一款心仪的发行版。</p>',
      '<h2>热门 Linux 发行版 Flatpak 安装指南</h2>',
      `<ul>${popular}</ul>`,
      `<p><a href="/distro">查看全部 ${distroConfigs.length} 个发行版的配置指南</a></p>`,
      '<h2>Flatpak 中文文档</h2>',
      `<ul>${docLinks}</ul>`
    ].join('')
    fs.writeFileSync(path.join(distDir, 'index.html'), buildPage(template, {
      title: pageMeta.home.title,
      description: pageMeta.home.description,
      canonical: `${SITE_ORIGIN}/`,
      jsonLd: webSiteLd,
      contentHtml: homeContent
    }))
    count++

    // ===== sitemap.xml（构建期生成，替代手工维护的 public/sitemap.xml）=====
    const entries = [
      { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
      { loc: `${SITE_ORIGIN}/docs`, changefreq: 'weekly', priority: '0.9' },
      { loc: `${SITE_ORIGIN}/distro`, changefreq: 'weekly', priority: '0.9' },
      ...docs.map((doc) => ({ loc: `${SITE_ORIGIN}/docs/${doc.id}`, changefreq: 'weekly', priority: '0.8' })),
      ...distroConfigs.map((d) => ({ loc: `${SITE_ORIGIN}/distro/${distroSlug(d.name)}`, changefreq: 'monthly', priority: '0.8' })),
      ...staticPageKeys.map((key) => ({ loc: `${SITE_ORIGIN}/${key}`, changefreq: 'yearly', priority: '0.3' }))
    ]
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemap(entries))

    console.log(`[prerender] generated ${count} static pages (home + static + docs + distro), sitemap ${entries.length} urls`)
  }

  return {
    name: 'flatpak-prerender',
    apply: 'build',
    closeBundle() {
      try {
        prerender()
      } catch (err) {
        // 预渲染失败不影响构建产物，SPA 回退仍然可用
        console.error('[prerender] failed:', err)
      }
    }
  }
}

export default defineConfig({
  plugins: [vue(), flatpakDocsMetaPlugin(), flatpakPrerenderPlugin()],
  server: {
    open: true
  },
  css: {
    postcss: {
      plugins: [
        {
          // 统一 @font-face 的 font-display 为 swap（bootstrap-icons 默认 block，慢网下图标会隐形约 2s）
          postcssPlugin: 'force-font-display-swap',
          AtRule(rule) {
            if (rule.name !== 'font-face') return
            let decl = null
            for (const node of rule.nodes || []) {
              if (node.prop === 'font-display') {
                decl = node
                break
              }
            }
            if (decl) decl.value = 'swap'
            else rule.append({ prop: 'font-display', value: 'swap' })
          }
        }
      ]
    },
    preprocessorOptions: {
      scss: {
        additionalData: `@import "bootstrap/scss/bootstrap";`
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
