<template>
  <main class="docs">
    <div class="fp-shell site-stack">
      <header class="fp-page-head">
        <div>
          <h1>Flatpak 中文文档</h1>
        </div>
        <a class="docs-original fp-section-link fp-focus" href="https://docs.flatpak.org/en/latest/" target="_blank" rel="noopener">
          查看英文原文 <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
        </a>
      </header>

      <div class="row g-3 g-lg-4 align-items-start">
      <div class="col-lg-3 site-sticky-sidebar">
        <nav class="fp-lattice" aria-label="文档导航">
          <div class="docs-tools">
            <label class="docs-search">
              <i class="bi bi-search" aria-hidden="true"></i>
              <input
                v-model="searchQuery"
                type="search"
                class="form-control fp-focus"
                placeholder="搜索文档"
                aria-label="搜索文档"
                @keydown.enter.prevent="goToFirstResult"
                @keydown.esc="searchQuery = ''"
              >
            </label>
            <button
              class="btn btn-outline-secondary fp-focus d-lg-none"
              type="button"
              aria-controls="docs-directory"
              :aria-expanded="sidebarOpen && !searchQuery.trim()"
              @click="toggleSidebar"
            >
              目录 <i :class="sidebarOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'" aria-hidden="true"></i>
            </button>
          </div>

          <div v-if="searchQuery.trim()" class="docs-sidebar">
            <p v-if="!searchIndexReady" class="docs-state small mb-0" role="status">正在建立搜索索引…</p>
            <template v-else-if="searchResults.length">
              <p class="docs-state small mb-1" aria-live="polite">找到 {{ searchResults.length }} 篇文档</p>
              <RouterLink
                v-for="result in searchResults"
                :key="result.id"
                :to="{ name: 'Docs', params: { docId: result.id } }"
                class="sidebar-link search-hit fp-focus"
                :class="{ active: selectedId === result.id }"
                @click="closeSidebar"
              >
                <span><span class="sidebar-num">{{ result.num }}</span> {{ result.title }}</span>
                <span class="search-hit-snippet" v-html="highlightSnippet(result.snippet)"></span>
              </RouterLink>
            </template>
            <p v-else class="docs-state small mb-0" role="status">没有匹配的文档</p>
          </div>

          <div v-show="!searchQuery.trim()" id="docs-directory">
            <div class="docs-sidebar d-lg-block" :class="{ 'd-none': !sidebarOpen }">
              <div v-for="item in navTree" :key="item.id" class="sidebar-section">
                <RouterLink
                  :to="{ name: 'Docs', params: { docId: item.id } }"
                  class="sidebar-link fp-focus"
                  :class="{ active: selectedId === item.id }"
                  @click="closeSidebar"
                >
                  <span class="sidebar-num">{{ item.num }}</span> {{ item.title }}
                </RouterLink>
                <RouterLink
                  v-for="child in item.children"
                  :key="child.id"
                  :to="{ name: 'Docs', params: { docId: child.id } }"
                  class="sidebar-link child fp-focus"
                  :class="{ active: selectedId === child.id }"
                  @click="closeSidebar"
                >
                  <span class="sidebar-num">{{ child.num }}</span> {{ child.title }}
                </RouterLink>
                <RouterLink
                  v-for="sub in getGrandchildren(item)"
                  :key="sub.id"
                  :to="{ name: 'Docs', params: { docId: sub.id } }"
                  class="sidebar-link grandchild fp-focus"
                  :class="{ active: selectedId === sub.id }"
                  @click="closeSidebar"
                >
                  <span class="sidebar-num">{{ sub.num }}</span> {{ sub.title }}
                </RouterLink>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <div class="col-lg-9 docs-article-col">
        <article ref="articleRef" class="fp-lattice docs-article fp-focus" tabindex="-1" :aria-busy="loading">
          <div v-if="loading" class="docs-state py-5 text-center" role="status">
            <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>加载文档中…
          </div>
          <div
            v-else-if="renderedContent"
            class="markdown-body"
            v-html="renderedContent"
            @click="handleContentClick"
          ></div>
          <p v-else class="docs-state mb-0" role="status">暂时无法加载此文档，请刷新页面重试。</p>
        </article>
      </div>
      </div>
    </div>
  </main>
</template>

<script>
import { nextTick, ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import {
  allDocs,
  loadDocContent,
  ensureSearchIndex,
  searchIndexReady,
  searchDocs
} from '../services/docsIndex.js'
import { updatePageMeta, pageMeta } from '../config/meta.js'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
})

// markdown 输出统一经 DOMPurify 消毒后再 v-html，防止文档 PR 夹带恶意 HTML
function sanitize(html) {
  return DOMPurify.sanitize(html, {
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['style', 'iframe', 'form'],
    FORBID_ATTR: ['style']
  })
}

// 自定义图片渲染：将相对路径 images/ 指向 /docs/images/
const defaultRender = md.renderer.rules.image || function(tokens, idx, options, env, self) {
  return self.renderToken(tokens, idx, options)
}
md.renderer.rules.image = function(tokens, idx, options, env, self) {
  const token = tokens[idx]
  const srcIndex = token.attrIndex('src')
  if (srcIndex >= 0) {
    let src = token.attrs[srcIndex][1]
    if (src.startsWith('images/')) {
      token.attrs[srcIndex][1] = '/docs/' + src
    }
  }
  return defaultRender(tokens, idx, options, env, self)
}

md.renderer.rules.table_open = () => '<div class="table-responsive"><table>'
md.renderer.rules.table_close = () => '</table></div>'

// 自定义链接渲染：外部链接（http/https）新窗口打开，本地 .md 链接和内部链接保持默认
const defaultLinkRender = md.renderer.rules.link_open || function(tokens, idx, options, env, self) {
  return self.renderToken(tokens, idx, options)
}
md.renderer.rules.link_open = function(tokens, idx, options, env, self) {
  const token = tokens[idx]
  const hrefIndex = token.attrIndex('href')
  if (hrefIndex >= 0) {
    const href = token.attrs[hrefIndex][1]
    // 外部链接（http/https），且不是本地 .md 文件
    if (/^https?:\/\//i.test(href) && !/\.md$/i.test(href)) {
      token.attrPush(['target', '_blank'])
      token.attrPush(['rel', 'noopener noreferrer'])
    }
  }
  return defaultLinkRender(tokens, idx, options, env, self)
}

/**
 * 将扁平文档列表构建为导航树（前两级：章节 → 小节）
 * 第三级及更深归入其父级
 */
function buildNavTree(docs) {
  // 根级：depth === 1（01, 02, 03...）
  const roots = docs.filter(d => d.depth === 1 && d.id !== '00-index')
  // 00-index 单独放在最前面
  const indexDoc = docs.find(d => d.id === '00-index')

  const tree = []
  if (indexDoc) {
    tree.push({ ...indexDoc, children: [] })
  }

  for (const root of roots) {
    const children = docs.filter(d => {
      if (d.id === root.id) return false
      if (d.id === '00-index') return false
      // 子文档的编号以 root.num 开头
      return d.num.startsWith(root.num + '.') && d.depth === 2
    })
    tree.push({ ...root, children })
  }
  return tree
}

const navTree = buildNavTree(allDocs)

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ))
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export default {
  name: 'Docs',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const selectedId = ref('')
    const loading = ref(false)
    const renderedContent = ref('')
    const sidebarOpen = ref(false)
    const articleRef = ref(null)

    // ===== 全文搜索（索引与检索逻辑在 services/docsIndex.js，与全局搜索共用） =====
    const searchQuery = ref('')
    const searchResults = ref([])

    function doSearch() {
      searchResults.value = searchDocs(searchQuery.value, 20)
    }

    watch(searchQuery, doSearch)
    // 索引后台预热完成时重放当前关键词（可能用户已输入）
    watch(searchIndexReady, doSearch)

    /** 摘录中高亮关键词（先转义再包 mark，防 XSS） */
    function highlightSnippet(text) {
      const html = escapeHtml(text)
      const tokens = [...new Set(searchQuery.value.trim().toLowerCase().split(/\s+/))].filter(Boolean)
      if (!tokens.length) return html
      const pattern = tokens.map(t => escapeRegExp(escapeHtml(t))).join('|')
      return html.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>')
    }

    function toggleSidebar() {
      sidebarOpen.value = Boolean(searchQuery.value.trim()) || !sidebarOpen.value
      searchQuery.value = ''
    }

    function closeSidebar() {
      sidebarOpen.value = false
      searchQuery.value = ''
    }

    function openSearchResult(id) {
      closeSidebar()
      selectDoc(id)
    }

    function goToFirstResult() {
      if (searchResults.value.length) {
        openSearchResult(searchResults.value[0].id)
      }
    }

    // 从 URL 参数获取 docId，不存在时跳转 404
    function resolveDocId() {
      const docId = route.params.docId
      if (docId) {
        if (allDocs.some(d => d.id === docId)) {
          return docId
        }
        // 文档不存在，跳转 404
        router.replace({ name: 'NotFound' })
        return ''
      }
      return allDocs.length > 0 ? allDocs[0].id : ''
    }

    // 竞态守卫：快速切文档时旧响应晚到不得覆盖新状态
    let renderSeq = 0

    /** 从 Markdown 提取首段纯文本作页面描述 */
    function docDescription(content) {
      const plain = String(content || '')
        .replace(/```[\s\S]*?(```|$)/g, ' ')
        .split('\n')
        .filter(line => {
          const t = line.trim()
          return t && !/^#{1,6}\s/.test(t) && !/^\|/.test(t) && !/^([-*+]|\d+\.)\s/.test(t) && !/^>/.test(t)
        })
        .join(' ')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[`*_~>#|]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
      return plain.slice(0, 150)
    }

    /** 切换文档后更新标题 / 描述 / canonical / og:url（与构建期预渲染口径一致） */
    function updateDocMeta(doc, content) {
      const title = `${doc.title} - Flatpak 文档 - FlatpakCN`
      const description = docDescription(content) || pageMeta.docs.description
      const ogUrl = route.params.docId ? `https://flatpak.cn/docs/${doc.id}` : 'https://flatpak.cn/docs'
      updatePageMeta('docs', { title, ogTitle: title, description, ogDescription: description, ogUrl, ogType: 'article' })
    }

    async function renderDoc(id, focusContent = false) {
      const doc = allDocs.find(d => d.id === id)
      if (!doc) return
      const seq = ++renderSeq
      loading.value = true
      try {
        const content = await loadDocContent(id)
        if (seq !== renderSeq) return // 已有更新的切换，丢弃本次结果
        renderedContent.value = content ? sanitize(md.render(content)) : ''
        updateDocMeta(doc, content)
      } catch (err) {
        console.error('渲染文档失败:', err)
        if (seq === renderSeq) renderedContent.value = ''
      } finally {
        if (seq === renderSeq) loading.value = false
        if (focusContent && seq === renderSeq) {
          await nextTick()
          if (seq === renderSeq) {
            articleRef.value?.scrollIntoView({ block: 'start' })
            articleRef.value?.focus({ preventScroll: true })
          }
        }
      }
    }

    // 监听路由参数变化，加载对应文档
    watch(() => route.params.docId, () => {
      if (route.name !== 'Docs') return
      const id = resolveDocId()
      if (id && id !== selectedId.value) {
        selectedId.value = id
        renderDoc(id, true)
      }
    })

    onMounted(() => {
      const id = resolveDocId()
      selectedId.value = id
      renderDoc(id)
      // 后台预热：加载全部文档建立搜索索引（同时预热切换缓存）
      ensureSearchIndex()
    })

    function selectDoc(id) {
      // 更新 URL（不重复 push 当前路径）
      if (route.params.docId !== id) {
        router.push({ name: 'Docs', params: { docId: id } })
      }
    }

    // 拦截文档内容中的 .md 本地链接，跳转到对应文档
    function handleContentClick(e) {
      const anchor = e.target.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href) return

      // 只处理指向 .md 文件的本地链接
      const mdMatch = href.match(/^\.?\/*([\w.-]+)\.md$/)
      if (!mdMatch) return

      e.preventDefault()
      const targetId = mdMatch[1]
      // 检查该 ID 是否在文档列表中
      if (allDocs.some(d => d.id === targetId)) {
        selectDoc(targetId)
      }
    }

    // helper: 获取某个章节的孙子级文档 (depth === 3)
    function getGrandchildren(item) {
      return allDocs.filter(d => {
        if (d.id === item.id) return false
        if (d.id === '00-index') return false
        return d.num.startsWith(item.num + '.') && d.depth >= 3
      })
    }

    return {
      selectedId,
      sidebarOpen,
      articleRef,
      closeSidebar,
      toggleSidebar,
      loading,
      renderedContent,
      navTree,
      selectDoc,
      handleContentClick,
      getGrandchildren,
      searchQuery,
      searchResults,
      searchIndexReady,
      highlightSnippet,
      openSearchResult,
      goToFirstResult
    }
  }
}
</script>

<style scoped>
.docs-original {
  padding-inline: 0;
}

.docs-tools {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem;
}

.docs-search {
  position: relative;
  flex: 1;
  min-width: 0;
}

.docs-search .bi {
  position: absolute;
  top: 50%;
  left: 0.75rem;
  transform: translateY(-50%);
  color: var(--fp-muted);
}

.docs-search input {
  min-height: 2.5rem;
  padding-inline-start: 2.15rem;
}

.docs-sidebar {
  max-height: 21rem;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 0.375rem 0.625rem 0.75rem;
  border-top: 1px solid var(--fp-border);
}

.docs-state,
.sidebar-num,
.search-hit-snippet {
  color: var(--fp-muted);
}

.docs-state {
  padding: 0.375rem 0.5rem;
}

.sidebar-link {
  display: block;
  margin-block: 0.125rem;
  padding: 0.375rem 0.5rem;
  border-radius: var(--fp-control-radius);
  color: var(--fp-ink);
  text-decoration: none;
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}

.sidebar-link:is(:hover, .active) {
  color: var(--fp-accent);
  background-color: var(--fp-tint);
}

.sidebar-link.active {
  font-weight: 600;
}

.sidebar-num {
  margin-inline-end: 0.25rem;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}

.sidebar-link.child { padding-inline-start: 1rem; }
.sidebar-link.grandchild { padding-inline-start: 1.5rem; }

.search-hit-snippet {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-top: 0.25rem;
  font-size: 0.8125rem;
}

.docs-article-col {
  min-width: 0;
}

.docs-article {
  min-height: 15rem;
  padding: clamp(1rem, 4vw, 2.5rem);
  scroll-margin-block-start: 0.75rem;
}

.markdown-body {
  max-width: 48rem;
  margin-inline: auto;
  color: var(--fp-ink);
  line-height: 1.75;
  overflow-wrap: anywhere;
}

.markdown-body :deep(h1) {
  margin-bottom: 1.25rem;
  font-size: var(--fp-title-size);
  font-weight: 700;
  letter-spacing: -0.035em;
}

.markdown-body :deep(h2) {
  margin-top: 1.75rem;
  padding-bottom: 0.375rem;
  border-bottom: 1px solid var(--fp-border);
  font-size: 1.25rem;
  font-weight: 680;
  letter-spacing: -0.02em;
}

.markdown-body :deep(h3),
.markdown-body :deep(h4) {
  margin-top: 1.25rem;
  font-size: 1.0625rem;
  font-weight: 650;
  letter-spacing: -0.015em;
}

.markdown-body :deep(a) {
  text-underline-offset: 0.16em;
}

.markdown-body :deep(code) {
  padding: 0.125em 0.3em;
  border-radius: 3px;
  background: var(--fp-tint);
  color: var(--fp-accent);
}

.markdown-body :deep(pre),
.markdown-body :deep(blockquote) {
  padding: 0.875rem 1rem;
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
  background: var(--fp-canvas);
}

.markdown-body :deep(pre) {
  overflow-x: auto;
}

.markdown-body :deep(pre code) {
  padding: 0;
  background: transparent;
  color: var(--fp-ink);
}

.markdown-body :deep(blockquote) {
  border-inline-start: 3px solid var(--fp-accent);
}

.markdown-body :deep(blockquote > :last-child) {
  margin-bottom: 0;
}

.markdown-body :deep(.table-responsive) {
  margin-bottom: 1rem;
}

.markdown-body :deep(table) {
  width: 100%;
  border-collapse: collapse;
}

.markdown-body :deep(th),
.markdown-body :deep(td) {
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--fp-border);
}

.markdown-body :deep(th) {
  background: var(--fp-canvas);
}

.markdown-body :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 1rem auto;
}

@media (min-width: 992px) {
  .docs-sidebar {
    max-height: min(58vh, 34rem);
  }
}
</style>
