/**
 * 文档元信息与全文索引服务
 * - 元信息：构建时由 virtual:docs-meta 提取（id + 首个 H1）
 * - 正文：import.meta.glob 按需懒加载 + 内存缓存
 * - 全文索引：后台预热全部正文，提供多关键词检索与摘录
 */
import { ref } from 'vue'
import docsMeta from 'virtual:docs-meta'

const mdModules = import.meta.glob('../../docs/**/*.md', { query: '?raw', import: 'default' })

function docIdFromPath(filepath) {
  return filepath.replace(/^.*[/\\]/, '').replace(/\.md$/, '')
}

function docNumber(id) {
  const m = id.match(/^(\d+(?:\.\d+)*)/)
  return m ? m[0] : ''
}

function docSlug(id) {
  return id.replace(/^\d+(?:\.\d+)*-/, '')
}

function slugTitle(slug) {
  return slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}

/** 文档元信息列表（按编号排序） */
export const allDocs = docsMeta.map(({ id, title }) => {
  const num = docNumber(id)
  const slug = docSlug(id)
  return { id, num, slug, title: title || slugTitle(slug), depth: num.split('.').length }
}).sort((a, b) => a.num.localeCompare(b.num, undefined, { numeric: true }))

const loaders = new Map(Object.keys(mdModules).map((fp) => [docIdFromPath(fp), mdModules[fp]]))
const contentCache = new Map()

/** 按需加载某篇文档正文（带内存缓存） */
export async function loadDocContent(id) {
  if (contentCache.has(id)) return contentCache.get(id)
  const loader = loaders.get(id)
  if (!loader) return null
  const content = await loader()
  contentCache.set(id, content)
  return content
}

/** 索引是否就绪（后台预热完成） */
export const searchIndexReady = ref(false)

let searchIndex = []

/** Markdown 源文本 → 适合检索与摘录的纯文本 */
function toPlainText(md) {
  return String(md || '')
    .replace(/```[\s\S]*?(```|$)/g, (block) => block.replace(/```[^\n]*\n?/g, ''))
    .split('\n')
    .filter((line) => !/^\s*#{1,6}\s/.test(line))
    .join('\n')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*>+\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^\s*\|/gm, '')
    .replace(/\|\s*$/gm, '')
    .replace(/\|/g, ' ')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(^|\s)_([^_\n]+)_(?=\s|[.,;:!?)，。；：！？）]|$)/gm, '$1$2')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** 后台预热全文索引（重复调用安全，只预热一次） */
export async function ensureSearchIndex() {
  if (searchIndexReady.value) return
  try {
    await Promise.all(allDocs.map((d) => loadDocContent(d.id)))
    searchIndex = allDocs.map((d) => {
      const plain = toPlainText(contentCache.get(d.id) || '')
      return { id: d.id, num: d.num, title: d.title, plain, text: plain.toLowerCase() }
    })
    searchIndexReady.value = true
  } catch {
    // 搜索不可用不影响文档浏览
  }
}

/** 多关键词全文检索：标题命中排前，其余按章节顺序 */
export function searchDocs(query, limit = 20) {
  const q = String(query || '').trim().toLowerCase()
  if (!q || !searchIndexReady.value) return []
  const tokens = q.split(/\s+/).filter(Boolean)
  const results = []
  for (const doc of searchIndex) {
    const titleLower = doc.title.toLowerCase()
    if (!tokens.every((t) => doc.text.includes(t) || titleLower.includes(t))) continue
    let pos = -1
    for (const t of tokens) {
      const p = doc.text.indexOf(t)
      if (p >= 0 && (pos < 0 || p < pos)) pos = p
    }
    const start = Math.max(0, pos - 24)
    const snippet = (start > 0 ? '…' : '') + doc.plain.slice(start, pos + 72) + '…'
    results.push({ id: doc.id, num: doc.num, title: doc.title, snippet, titleHit: tokens.some((t) => titleLower.includes(t)) })
  }
  results.sort((a, b) => (b.titleHit - a.titleHit) || a.num.localeCompare(b.num, undefined, { numeric: true }))
  return results.slice(0, limit)
}
