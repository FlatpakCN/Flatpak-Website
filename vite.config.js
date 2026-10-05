import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import fs from 'node:fs'
import path from 'node:path'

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

export default defineConfig({
  plugins: [vue(), flatpakDocsMetaPlugin()],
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
