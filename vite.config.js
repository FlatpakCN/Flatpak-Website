import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { distroConfigs } from './src/config/apps.js'
import { distroSlug } from './src/utils/distroSlug.js'
import { pageMeta } from './src/config/meta.js'
import { homeHeading, homeIntro, homeQuestions } from './src/config/home.js'

const SITE_ORIGIN = 'https://flatpak.cn'
const POPULAR_DISTROS = ['Ubuntu', 'Fedora', 'Debian', 'Arch', 'Linux Mint', 'Deepin']

/** 构建时扫描 docs/*.md，提供文档 id 与 H1 标题（去掉编号前缀） */
function docsMetaPlugin() {
  const virtualId = 'virtual:docs-meta'
  const resolvedId = '\0' + virtualId
  const docsDir = path.resolve(__dirname, 'docs')

  function readMeta() {
    const files = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort()
    const meta = files.map((file) => {
      const id = file.replace(/\.md$/, '')
      let title = ''
      try {
        const content = fs.readFileSync(path.join(docsDir, file), 'utf8')
        const m = content.match(/^#\s+(.+)/m)
        title = m ? m[1].trim().replace(/^\d+(?:\.\d+)*[.\s]*\s*/, '') : ''
      } catch {
        title = ''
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

/** 构建期预渲染静态页 + 生成 sitemap.xml */
function prerenderPlugin() {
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

  const escapeHtml = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
  const escapeAttr = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  const jsonForScript = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')
  const firstParagraph = (html) => {
    const m = String(html || '').match(/<p>([\s\S]*?)<\/p>/)
    return m ? m[1].replace(/<[^>]+>/g, '').trim().slice(0, 150) : ''
  }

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
    if (jsonLd) html = html.replace('</head>', `  <script type="application/ld+json">${jsonForScript(jsonLd)}</script>\n</head>`)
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

    const docs = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort().map((file) => {
      const id = file.replace(/\.md$/, '')
      const content = fs.readFileSync(path.join(docsDir, file), 'utf8')
      const h1 = content.match(/^#\s+(.+)/m)
      const title = h1 ? h1[1].trim().replace(/^\d+(?:\.\d+)*[.\s]*\s*/, '') : id
      return { id, title, content }
    })

    const siteLd = { '@type': 'WebSite', name: 'FlatpakCN', url: `${SITE_ORIGIN}/` }
    const docLd = (doc, desc, canonical) => ({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: doc.title,
      description: desc || undefined,
      inLanguage: 'zh-CN',
      url: canonical,
      isPartOf: siteLd
    })

    if (docs.length) {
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
        isPartOf: siteLd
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
          isPartOf: siteLd
        },
        contentHtml: `<h2>${escapeHtml(distro.name)}</h2>${distro.guide}`
      }))
    }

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
          isPartOf: siteLd
        },
        contentHtml: `<h1>${escapeHtml(meta.title.split(' - ')[0])}</h1><p>${escapeHtml(meta.description)}</p>`
      }))
    }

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
      `<h1>${escapeHtml(homeHeading.join(' '))}</h1>`,
      `<p>${escapeHtml(homeIntro)}</p>`,
      '<p><a href="/distro">选择你的 Linux 发行版并完成配置</a> · <a href="/docs">阅读 Flatpak 中文文档</a> · <a href="https://apps.flatpak.cn/">浏览 Flatpak 应用商店</a></p>',
      '<p><strong>还没安装 Linux？</strong>访问 <a href="https://getdesk.top" target="_blank" rel="noopener">getdesk.top</a> 挑选一款心仪的发行版。</p>',
      '<h2 id="quick-start">热门 Linux 发行版 Flatpak 安装指南</h2>',
      `<ul>${popular}</ul>`,
      `<p><a href="/distro">查看全部 ${distroConfigs.length} 个发行版的配置指南</a></p>`,
      '<h2>Flatpak 常见问题</h2>',
      ...homeQuestions.map(({ question, answer, path, label }) =>
        `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p><a href="${escapeAttr(path)}">${escapeHtml(label)}</a></details>`
      ),
      '<h2>Flatpak 中文文档</h2>',
      `<ul>${docLinks}</ul>`
    ].join('')
    fs.writeFileSync(path.join(distDir, 'index.html'), buildPage(template, {
      title: pageMeta.home.title,
      description: pageMeta.home.description,
      canonical: `${SITE_ORIGIN}/`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'FlatpakCN',
        alternateName: '扁平包',
        url: `${SITE_ORIGIN}/`,
        inLanguage: 'zh-CN',
        description: pageMeta.home.description
      },
      contentHtml: homeContent
    }))
    count++

    const entries = [
      { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
      { loc: `${SITE_ORIGIN}/docs`, changefreq: 'weekly', priority: '0.9' },
      { loc: `${SITE_ORIGIN}/distro`, changefreq: 'weekly', priority: '0.9' },
      ...docs.map((doc) => ({ loc: `${SITE_ORIGIN}/docs/${doc.id}`, changefreq: 'weekly', priority: '0.8' })),
      ...distroConfigs.map((d) => ({ loc: `${SITE_ORIGIN}/distro/${distroSlug(d.name)}`, changefreq: 'monthly', priority: '0.8' })),
      ...staticPageKeys.map((key) => ({ loc: `${SITE_ORIGIN}/${key}`, changefreq: 'yearly', priority: '0.3' }))
    ]
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemap(entries))
    console.log(`[prerender] generated ${count} static pages, sitemap ${entries.length} urls`)
  }

  return {
    name: 'flatpak-prerender',
    apply: 'build',
    closeBundle() {
      prerender()
    }
  }
}

export default defineConfig({
  plugins: [vue(), docsMetaPlugin(), prerenderPlugin()],
  css: {
    postcss: {
      plugins: [
        {
          // 统一 @font-face 的 font-display 为 swap，避免慢网下图标隐形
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
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
