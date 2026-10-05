/**
 * 文档元信息与全文索引服务
 *
 * 汇总文档的三个层次，供 Docs 页与全局搜索共用：
 * 1. 元信息（id/编号/标题）：构建时由 virtual:docs-meta 提取（首个 H1）
 * 2. 正文：import.meta.glob 懒加载（每篇独立分包），内存缓存
 * 3. 全文索引：后台预热全部正文的 lowercase 文本，提供多关键词检索
 */
import { ref } from 'vue'
import docsMeta from 'virtual:docs-meta'

// 文档正文懒加载：每个 .md 独立分包，首次访问按需拉取
const mdModules = import.meta.glob('../../docs/**/*.md', { query: '?raw', import: 'default' })

/**
 * 从文件路径中提取文档 ID（去掉目录前缀和 .md 后缀）
 * 例: "../../docs/01-introduction.md" → "01-introduction"
 */
function getDocId(filepath) {
  return filepath.replace(/^.*[/\\]/, '').replace(/\.md$/, '')
}

/**
 * 从文档 ID 中提取编号部分
 * 例: "02.1-basic-concepts" → "02.1"
 */
function extractNum(id) {
  const m = id.match(/^(\d+(?:\.\d+)*)/)
  return m ? m[0] : ''
}

/**
 * 从文档 ID 中提取标题部分（去掉编号前缀和开头的 -）
 * 例: "02.1-basic-concepts" → "basic-concepts"
 */
function extractSlug(id) {
  return id.replace(/^\d+(?:\.\d+)*-/, '')
}

/**
 * 将 kebab-case 转为正常显示标题
 * 例: "basic-concepts" → "Basic Concepts"
 */
function slugToTitle(slug) {
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/** 文档元信息列表（按编号排序），标题优先用构建时提取的 H1，回退为文件名 */
export const allDocs = docsMeta.map(({ id, title }) => {
  const num = extractNum(id)
  const slug = extractSlug(id)
  return { id, num, slug, title: title || slugToTitle(slug), depth: num.split('.').length }
}).sort((a, b) => a.num.localeCompare(b.num, undefined, { numeric: true }))

// 文档 ID → 懒加载函数 的映射（glob 路径键转为文档 ID）
const docLoaders = new Map(Object.keys(mdModules).map(fp => [getDocId(fp), mdModules[fp]]))

// 正文缓存：渲染、搜索共用
const contentCache = new Map()

/** 按需加载某篇文档正文（带内存缓存） */
export async function loadDocContent(id) {
  if (contentCache.has(id)) return contentCache.get(id)
  const loader = docLoaders.get(id)
  if (!loader) return null
  const content = await loader()
  contentCache.set(id, content)
  return content
}

// ===== 全文索引 =====

/** 索引是否就绪（预热完成） */
export const searchIndexReady = ref(false)

let searchIndex = []

/**
 * 把 Markdown 源文本转为适合摘录展示的纯文本：
 * 去掉标题行、链接/图片/强调/引用等语法记号，保留正文与命令内容。
 * 检索与摘录共用同一份纯文本，保证命中位置与展示内容一致。
 */
function mdToPlainText(md) {
  return String(md || '')
    // 代码围栏：去掉 ``` 标记行，保留代码内容（命令对检索有价值）
    .replace(/```[\s\S]*?(```|$)/g, (block) => block.replace(/```[^\n]*\n?/g, ''))
    .split('\n')
    // 标题行整行去掉（# ~ ######），避免摘录出现章节标题
    .filter((line) => !/^\s*#{1,6}\s/.test(line))
    .join('\n')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')   // 图片 → alt 文字
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')    // 链接 → 链接文字
    .replace(/^\s*>+\s?/gm, '')                  // 引用标记
    .replace(/^\s*[-*+]\s+/gm, '')               // 无序列表标记
    .replace(/^\s*\d+\.\s+/gm, '')               // 有序列表标记
    .replace(/^\s*\|/gm, '')                     // 表格行首分隔
    .replace(/\|\s*$/gm, '')
    .replace(/\|/g, ' ')                         // 表格列分隔
    // 行内强调/行内代码：只去掉成对记号（避免破坏 app_id 这类标识符）
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(^|\s)_([^_\n]+)_(?=\s|[.,;:!?)，。；：！？）]|$)/gm, '$1$2')
    .replace(/<[^>]+>/g, '')                     // 内嵌 HTML 标签
    .replace(/\s+/g, ' ')                        // 折叠空白
    .trim()
}

/**
 * 后台预热索引：加载全部文档正文（重复调用安全，只预热一次）
 * 同时预热了正文缓存，加速文档页切换。
 */
export async function ensureSearchIndex() {
  if (searchIndexReady.value) return
  try {
    await Promise.all(allDocs.map(d => loadDocContent(d.id)))
    searchIndex = allDocs.map(d => {
      const plain = mdToPlainText(contentCache.get(d.id) || '')
      return { id: d.id, num: d.num, title: d.title, plain, text: plain.toLowerCase() }
    })
    searchIndexReady.value = true
  } catch {
    // 静默失败：搜索不可用不影响浏览
  }
}

/**
 * 多关键词全文检索（所有关键词都需命中标题或正文纯文本）
 * 标题命中的排前面，其余按章节顺序；返回带命中摘录。
 * @param {string} query 原始关键词
 * @param {number} limit 最多返回条数
 * @returns {Array<{id, num, title, snippet, titleHit}>}
 */
export function searchDocs(query, limit = 20) {
  const q = String(query || '').trim().toLowerCase()
  if (!q || !searchIndexReady.value) return []
  const tokens = q.split(/\s+/).filter(Boolean)
  const results = []
  for (const doc of searchIndex) {
    const titleLower = doc.title.toLowerCase()
    if (!tokens.every(t => doc.text.includes(t) || titleLower.includes(t))) continue
    // 摘录：取第一个命中的关键词前后片段（基于同一份纯文本，保证命中即高亮）
    let pos = -1
    for (const t of tokens) {
      const p = doc.text.indexOf(t)
      if (p >= 0 && (pos < 0 || p < pos)) pos = p
    }
    const start = Math.max(0, pos - 24)
    const snippet = (start > 0 ? '…' : '') + doc.plain.slice(start, pos + 72) + '…'
    results.push({ id: doc.id, num: doc.num, title: doc.title, snippet, titleHit: tokens.some(t => titleLower.includes(t)) })
  }
  results.sort((a, b) => (b.titleHit - a.titleHit) || a.num.localeCompare(b.num, undefined, { numeric: true }))
  return results.slice(0, limit)
}
