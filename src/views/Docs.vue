<template>
  <div class="docs">
    <section class="py-5">
      <div class="container">
        <div class="alert alert-info mb-5">
          本文档翻译自官方 Flatpak 文档，最新版本请参考 <a href="https://docs.flatpak.org/en/latest/" target="_blank" class="alert-link">官方文档网站</a>。
        </div>

        <div class="row g-4">
          <!-- 左侧导航 -->
          <div class="col-md-3">
            <div class="card sticky-top" style="top: 96px;">
              <div class="card-body p-0">
                <!-- 文档搜索 -->
                <div class="docs-search">
                  <div class="search-wrapper">
                    <i class="bi bi-search"></i>
                    <input
                      v-model="searchQuery"
                      type="text"
                      class="form-control form-control-sm"
                      placeholder="搜索文档..."
                      aria-label="搜索文档"
                      @keydown.enter.prevent="goToFirstResult"
                      @keydown.esc="searchQuery = ''"
                    >
                  </div>
                </div>

                <!-- 搜索结果（有关键词时替代导航树） -->
                <template v-if="searchQuery.trim()">
                  <div v-if="!searchIndexReady" class="search-state text-muted">
                    <span class="spinner-border spinner-border-sm me-1"></span>正在建立索引...
                  </div>
                  <template v-else-if="searchResults.length">
                    <div class="docs-sidebar">
                      <div class="search-count text-muted small">匹配 {{ searchResults.length }} 篇文档</div>
                      <a
                        v-for="r in searchResults"
                        :key="r.id"
                        class="sidebar-link search-hit"
                        :class="{ active: selectedId === r.id }"
                        @click="openSearchResult(r.id)"
                      >
                        <span class="search-hit-title">
                          <span class="sidebar-num">{{ r.num }}</span>
                          {{ r.title }}
                        </span>
                        <span class="search-hit-snippet" v-html="highlightSnippet(r.snippet)"></span>
                      </a>
                    </div>
                  </template>
                  <div v-else class="search-state text-muted">
                    <i class="bi bi-emoji-frown me-1"></i>没有匹配的文档
                  </div>
                </template>

                <!-- 文档导航树 -->
                <div v-else class="docs-sidebar">
                  <div
                    v-for="item in navTree"
                    :key="item.id"
                    class="sidebar-section"
                  >
                    <a
                      class="sidebar-link"
                      :class="{ active: selectedId === item.id }"
                      @click="selectDoc(item.id)"
                    >
                      <span class="sidebar-num">{{ item.num }}</span>
                      {{ item.title }}
                    </a>
                    <div v-if="item.children.length" class="sidebar-children">
                      <a
                        v-for="child in item.children"
                        :key="child.id"
                        class="sidebar-link child"
                        :class="{ active: selectedId === child.id }"
                        @click="selectDoc(child.id)"
                      >
                        <span class="sidebar-num">{{ child.num }}</span>
                        {{ child.title }}
                      </a>
                      <div v-for="sub in getGrandchildren(item)" :key="sub.id" class="sidebar-subchildren">
                        <a
                          v-if="getGrandchildren(item).length"
                          class="sidebar-link grandchild"
                          :class="{ active: selectedId === sub.id }"
                          @click="selectDoc(sub.id)"
                        >
                          <span class="sidebar-num">{{ sub.num }}</span>
                          {{ sub.title }}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧内容 -->
          <div class="col-md-9">
            <div v-if="loading" class="text-center py-5">
              <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">加载中...</span>
              </div>
              <p class="mt-2 text-muted">加载文档中...</p>
            </div>
            <div v-else class="col-content-wrapper">
              <div class="markdown-body" v-html="renderedContent" @click="handleContentClick"></div>
              <!-- 文档页评论（按文档 ID 关联） -->
              <Comments v-if="selectedId" target-type="docs" :target-key="selectedId" class="mt-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import Comments from '../components/Comments.vue'
import {
  allDocs,
  loadDocContent,
  ensureSearchIndex,
  searchIndexReady,
  searchDocs
} from '../services/docsIndex.js'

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
  components: { Comments },
  setup() {
    const route = useRoute()
    const router = useRouter()
    const selectedId = ref('')
    const loading = ref(false)
    const renderedContent = ref('')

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

    function openSearchResult(id) {
      searchQuery.value = ''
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

    async function renderDoc(id) {
      const doc = allDocs.find(d => d.id === id)
      if (!doc) return
      const seq = ++renderSeq
      loading.value = true
      try {
        const content = await loadDocContent(id)
        if (seq !== renderSeq) return // 已有更新的切换，丢弃本次结果
        renderedContent.value = content ? sanitize(md.render(content)) : ''
      } catch (err) {
        console.error('渲染文档失败:', err)
        if (seq === renderSeq) renderedContent.value = ''
      } finally {
        if (seq === renderSeq) loading.value = false
        if (seq !== renderSeq) return // 过期响应不触发滚动
        // 滚动到内容区顶部，留出 navbar 高度（76px）+ 额外间距
        const contentEl = document.querySelector('.docs .col-md-9')
        if (contentEl) {
          const top = contentEl.getBoundingClientRect().top + window.scrollY - 76 - 16
          window.scrollTo({ top, behavior: 'smooth' })
        }
      }
    }

    // 监听路由参数变化，加载对应文档
    watch(() => route.params.docId, (docId) => {
      const id = resolveDocId()
      if (id && id !== selectedId.value) {
        selectedId.value = id
        renderDoc(id)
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
.docs-sidebar {
  padding: 1rem 0;
  max-height: 400px;
  overflow-y: auto;
}

.sidebar-section {
  margin-bottom: 0;
}

.sidebar-link {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
  padding: 0.4rem 1rem;
  color: #495057;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.15s ease;
  font-size: 0.9rem;
}

.sidebar-link:hover {
  background-color: #f0f4ff;
  color: #00449e;
}

.sidebar-link.active {
  background-color: #00449e;
  color: #fff;
  font-weight: 500;
}

.sidebar-num {
  font-size: 0.75rem;
  opacity: 0.6;
  flex-shrink: 0;
  min-width: 1.5em;
  text-align: right;
}

.sidebar-link.active .sidebar-num {
  opacity: 1;
}

.sidebar-link.child {
  padding-left: 2rem;
  font-size: 0.85rem;
}

.sidebar-link.grandchild {
  padding-left: 3rem;
  font-size: 0.8rem;
}

/* ===== 文档搜索 ===== */
.docs-search {
  padding: 0.75rem 0.75rem 0.5rem;
  border-bottom: 1px solid #eef1f5;
}

.search-wrapper {
  position: relative;
}

.search-wrapper .bi-search {
  position: absolute;
  left: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6c757d;
  font-size: 0.8rem;
}

.search-wrapper input {
  padding-left: 1.8rem;
  border-radius: 0.5rem;
}

.search-state {
  padding: 1rem;
  font-size: 0.85rem;
}

.search-count {
  padding: 0.5rem 1rem 0.25rem;
}

/* 搜索结果项：标题 + 命中摘录两行 */
.sidebar-link.search-hit {
  flex-direction: column;
  align-items: stretch;
  gap: 0.15rem;
}

.search-hit-title {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.search-hit-snippet {
  font-size: 0.75rem;
  line-height: 1.5;
  color: #6c757d;
  padding-left: calc(1.5em + 0.25rem);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sidebar-link.active .search-hit-snippet {
  color: rgba(255, 255, 255, 0.8);
}

.search-hit-snippet :deep(mark) {
  background: rgba(255, 193, 7, 0.35);
  color: inherit;
  padding: 0 1px;
  border-radius: 2px;
}

.sidebar-link.active .search-hit-snippet :deep(mark) {
  background: rgba(255, 255, 255, 0.3);
}

/* Markdown 渲染样式 */
.markdown-body {
  line-height: 1.7;
  color: #212529;
}

.markdown-body :deep(h1) {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #00449e;
}

.markdown-body :deep(h2) {
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 1rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid #dee2e6;
}

.markdown-body :deep(h3) {
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

.markdown-body :deep(h4) {
  font-size: 1.1rem;
  font-weight: 600;
  margin-top: 1.2rem;
  margin-bottom: 0.5rem;
}

.markdown-body :deep(p) {
  margin-bottom: 1rem;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

.markdown-body :deep(li) {
  margin-bottom: 0.25rem;
}

.markdown-body :deep(a) {
  color: #00449e;
  text-decoration: none;
}

.markdown-body :deep(a:hover) {
  text-decoration: underline;
}

.markdown-body :deep(code) {
  background-color: #f0f4ff;
  padding: 0.15rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.875em;
  color: #00449e;
}

.markdown-body :deep(pre) {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 1rem;
  overflow-x: auto;
  margin-bottom: 1rem;
}

.markdown-body :deep(pre code) {
  background: none;
  padding: 0;
  color: #212529;
  font-size: 0.85rem;
  line-height: 1.5;
}

.markdown-body :deep(blockquote) {
  border-left: 4px solid #00449e;
  padding: 0.5rem 1rem;
  margin: 1rem 0;
  background-color: #f0f4ff;
  border-radius: 0 0.25rem 0.25rem 0;
}

.markdown-body :deep(table) {
  width: 100%;
  margin-bottom: 1rem;
  border-collapse: collapse;
}

.markdown-body :deep(th),
.markdown-body :deep(td) {
  border: 1px solid #dee2e6;
  padding: 0.5rem 0.75rem;
}

.markdown-body :deep(th) {
  background-color: #f8f9fa;
  font-weight: 600;
}

.markdown-body :deep(tr:nth-child(even)) {
  background-color: #f8f9fa;
}

.markdown-body :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 0.375rem;
  margin: 1rem 0;
}

.markdown-body :deep(hr) {
  margin: 2rem 0;
  border-color: #dee2e6;
}
</style>
