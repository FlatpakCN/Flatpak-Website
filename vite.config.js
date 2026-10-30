import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { distroConfigs } from './src/config/apps.js'

const SITE_ORIGIN = 'https://flatpak.cn'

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
 * 构建期预渲染（SSG）
 *
 * /docs/:docId 与 /distro/:name 是全站对搜索引擎最有价值的内容（38 篇文档 + 39 个发行版指南），
 * 纯 CSR 下对爬虫完全不可见。构建结束后把 dist/index.html 作为模板，
 * 将 Markdown/指南内容预渲染进 <div id="app">，生成静态 HTML：
 *   dist/docs/index.html            → /docs（默认文档）
 *   dist/docs/<id>/index.html       → /docs/<id>
 *   dist/distro/index.html          → /distro
 *   dist/distro/<name>/index.html   → /distro/<name>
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
    const m = html.match(/<p>([\s\S]*?)<\/p>/)
    return m ? m[1].replace(/<[^>]+>/g, '').slice(0, 150) : ''
  }

  function escapeAttr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  }

  /** 用预渲染内容包装模板 */
  function buildPage(template, { title, description, canonical, contentHtml }) {
    return template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
      .replace('</head>', `  <link rel="canonical" href="${canonical}">\n` +
        `  <meta name="description" content="${escapeAttr(description)}">\n</head>`)
      .replace('<div id="app"></div>', `<div id="app"><div class="container py-5" data-prerendered>${contentHtml}</div></div>`)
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

    // ===== 文档页 =====
    const docFiles = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort()
    const docs = docFiles.map((file) => {
      const id = file.replace(/\.md$/, '')
      const content = fs.readFileSync(path.join(docsDir, file), 'utf8')
      const h1 = content.match(/^#\s+(.+)/m)
      const title = h1 ? h1[1].trim().replace(/^\d+(?:\.\d+)*[.\s]*\s*/, '') : id
      return { id, title, content }
    })

    // /docs 默认渲染第一篇（与 Docs 组件 onMounted 的默认选中一致）
    if (docs.length) {
      const first = docs[0]
      const html = md.render(first.content)
      writePage('docs', buildPage(template, {
        title: `${first.title} - Flatpak 文档 - FlatpakCN`,
        description: firstParagraph(html),
        canonical: `${SITE_ORIGIN}/docs`,
        contentHtml: html,
      }))
    }
    for (const doc of docs) {
      const html = md.render(doc.content)
      writePage(path.join('docs', doc.id), buildPage(template, {
        title: `${doc.title} - Flatpak 文档 - FlatpakCN`,
        description: firstParagraph(html),
        canonical: `${SITE_ORIGIN}/docs/${doc.id}`,
        contentHtml: html,
      }))
    }

    // ===== 发行版指南页（URL 与组件一致：小写名称） =====
    writePage('distro', buildPage(template, {
      title: '选择您的 Linux 发行版 - FlatpakCN',
      description: 'Flatpak 在所有主流 Linux 发行版上均可使用，选择你的发行版获取特定的安装和配置说明。',
      canonical: `${SITE_ORIGIN}/distro`,
      contentHtml: '<h2>选择您的 Linux 发行版</h2><p>Flatpak 在所有主流 Linux 发行版上均可使用。请选择您正在使用的发行版以获取特定的安装和配置说明。</p><ul>' +
        distroConfigs.map((d) => `<li><a href="/distro/${encodeURIComponent(d.name.toLowerCase())}/">${d.name}</a></li>`).join('') +
        '</ul>',
    }))
    for (const distro of distroConfigs) {
      const slug = distro.name.toLowerCase()
      writePage(path.join('distro', encodeURIComponent(slug)), buildPage(template, {
        title: `${distro.name} Flatpak 安装指南 - FlatpakCN`,
        description: firstParagraph(distro.guide),
        canonical: `${SITE_ORIGIN}/distro/${encodeURIComponent(slug)}`,
        contentHtml: `<h2>${escapeAttr(distro.name)}</h2>${distro.guide}`,
      }))
    }

    console.log(`[prerender] generated ${count} static pages (docs + distro)`)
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
