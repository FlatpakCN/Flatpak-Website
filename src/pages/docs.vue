<template>
  <main class="docs">
    <div class="fp-shell site-stack">
      <header class="fp-page-head">
        <div>
          <div class="docs-title">Flatpak 中文文档</div>
        </div>
        <a class="docs-original fp-section-link fp-focus" href="https://docs.flatpak.org/en/latest/" target="_blank" rel="noopener">
          查看英文原文 <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
        </a>
      </header>

      <div class="row g-5 lg:g-7 align-items-start">
        <div class="lg:col-3 site-sticky-sidebar">
          <nav class="card fp-lattice" aria-label="文档导航">
            <div class="docs-tools">
              <label class="form-control form-adorn d-flex docs-search">
                <i class="form-adorn-icon bi bi-search" aria-hidden="true"></i>
                <input
                  v-model="searchQuery"
                  type="search"
                  class="form-ghost"
                  placeholder="搜索文档"
                  aria-label="搜索文档"
                  @keydown.enter.prevent="goToFirstResult"
                  @keydown.esc="searchQuery = ''"
                >
              </label>
              <button
                class="btn btn-outline theme-secondary fp-focus lg:d-none"
                type="button"
                aria-controls="docs-directory"
                aria-expanded="false"
                data-bs-toggle="collapse"
                data-bs-target="#docs-directory"
                @click="searchQuery = ''"
              >
                目录 <i class="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
            </div>

            <div v-if="searchQuery.trim()" class="docs-sidebar">
              <p v-if="!searchIndexReady" class="docs-state small mb-0" role="status">正在建立搜索索引…</p>
              <template v-else-if="searchResults.length">
                <p class="docs-state small mb-1" aria-live="polite">找到 {{ searchResults.length }} 篇文档</p>
                <NuxtLink
                  v-for="result in searchResults"
                  :key="result.id"
                  :to="docPath(result.id)"
                  class="nav-link sidebar-link search-hit fp-focus"
                  :class="{ active: selectedId === result.id }"
                  @click="closeSidebar"
                >
                  <span><span class="sidebar-num">{{ result.num }}</span> {{ result.title }}</span>
                  <span class="search-hit-snippet" v-html="highlightSnippet(result.snippet)"></span>
                </NuxtLink>
              </template>
              <p v-else class="docs-state small mb-0" role="status">没有匹配的文档</p>
            </div>

            <div v-show="!searchQuery.trim()" id="docs-directory" ref="directory" class="collapse">
              <div class="docs-sidebar">
                <div v-for="item in navTree" :key="item.id" class="nav flex-column sidebar-section">
                  <NuxtLink
                    :to="docPath(item.id)"
                    class="nav-link sidebar-link fp-focus"
                    :class="{ active: selectedId === item.id }"
                    @click="closeSidebar"
                  >
                    <span class="sidebar-num">{{ item.num }}</span> {{ item.title }}
                  </NuxtLink>
                  <NuxtLink
                    v-for="child in item.children"
                    :key="child.id"
                    :to="docPath(child.id)"
                    class="nav-link sidebar-link child fp-focus"
                    :class="{ active: selectedId === child.id }"
                    @click="closeSidebar"
                  >
                    <span class="sidebar-num">{{ child.num }}</span> {{ child.title }}
                  </NuxtLink>
                  <NuxtLink
                    v-for="sub in item.grandchildren"
                    :key="sub.id"
                    :to="docPath(sub.id)"
                    class="nav-link sidebar-link grandchild fp-focus"
                    :class="{ active: selectedId === sub.id }"
                    @click="closeSidebar"
                  >
                    <span class="sidebar-num">{{ sub.num }}</span> {{ sub.title }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </nav>
        </div>

        <div class="lg:col-9 docs-article-col">
          <article ref="articleRef" class="card fp-lattice docs-article fp-focus" tabindex="-1" :aria-busy="loading">
            <div v-if="loading" class="docs-state py-12 text-center" role="status">
              <span class="spinner-border spinner-sm me-3" aria-hidden="true"></span>加载文档中…
            </div>
            <div
              v-else-if="article?.html"
              class="markdown-body"
              v-html="article?.html"
              @click="handleContentClick"
            ></div>
            <p v-else class="docs-state mb-0" role="status">暂时无法加载此文档，请刷新页面重试。</p>
          </article>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
definePageMeta({ name: 'Docs', path: '/docs/:docId?' })

import { computed, ref, watch, nextTick, onMounted } from 'vue'
import {
  allDocs,
  ensureSearchIndex,
  searchIndexReady,
  searchDocs
} from '../services/docsIndex.js'
function buildNavTree(docs) {
  const indexDoc = docs.find((d) => d.id === '00-index')
  const roots = docs.filter((d) => d.depth === 1 && d.id !== '00-index')
  const tree = []
  if (indexDoc) tree.push({ ...indexDoc, children: [], grandchildren: [] })
  for (const root of roots) {
    const children = docs.filter((d) => d.id !== root.id && d.id !== '00-index' && d.depth === 2 && d.num.startsWith(root.num + '.'))
    const grandchildren = docs.filter((d) => d.id !== root.id && d.id !== '00-index' && d.depth >= 3 && d.num.startsWith(root.num + '.'))
    tree.push({ ...root, children, grandchildren })
  }
  return tree
}

const navTree = buildNavTree(allDocs)

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const route = useRoute()
const router = useRouter()

const selectedId = computed(() => route.params.docId || '00-index')
const currentDoc = computed(() => allDocs.find(d => d.id === selectedId.value))
if (!currentDoc.value) throw createError({ statusCode: 404, fatal: true })

const { data: article, pending: loading, error } = await useFetch(() => '/api/docs/' + encodeURIComponent(selectedId.value))
if (error.value) throw createError({ statusCode: error.value.statusCode, fatal: true })
useSiteMeta('docs', () => ({
  title: selectedId.value === '00-index' ? 'Flatpak 中文文档 - FlatpakCN' : currentDoc.value?.title + ' - Flatpak 文档 - FlatpakCN',
  description: article.value?.description,
  ogUrl: 'https://flatpak.cn' + docPath(selectedId.value),
  headline: currentDoc.value?.title
}))

const searchQuery = ref('')
const directory = ref(null)
const collapse = useBootstrap('Collapse', directory)
watch(searchQuery, value => {
  if (value.trim()) collapse.value?.hide()
})
const articleRef = ref(null)
const searchResults = ref([])

function doSearch() {
  searchResults.value = searchDocs(searchQuery.value, 20)
}

watch(searchQuery, doSearch)
watch(searchIndexReady, doSearch)

function highlightSnippet(text) {
  const html = escapeHtml(text)
  const tokens = [...new Set(searchQuery.value.trim().toLowerCase().split(/\s+/))].filter(Boolean)
  if (!tokens.length) return html
  const pattern = tokens.map((t) => escapeRegExp(escapeHtml(t))).join('|')
  return html.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>')
}

function closeSidebar() {
  collapse.value?.hide()
  searchQuery.value = ''
}

function docPath(id) {
  return id === '00-index' ? '/docs' : '/docs/' + id
}

function selectDoc(id) {
  if (route.params.docId !== id) router.push(docPath(id))
}

function openSearchResult(id) {
  closeSidebar()
  selectDoc(id)
}

function goToFirstResult() {
  if (searchResults.value.length) openSearchResult(searchResults.value[0].id)
}

watch(article, async () => {
  await nextTick()
  articleRef.value?.scrollIntoView({ block: 'start' })
  articleRef.value?.focus({ preventScroll: true })
})
onMounted(ensureSearchIndex)

function handleContentClick(e) {
  const anchor = e.target.closest('a')
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href) return
  if (href.startsWith('/docs/') && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault()
    router.push(href)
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
  flex: 1;
  min-width: 0;
  min-height: 2.5rem;
}

.docs-tools [aria-expanded="true"] .bi-chevron-down {
  transform: rotate(180deg);
}

@media (min-width: 1024px) {
  #docs-directory.collapse {
    display: block;
    block-size: auto;
  }
}

.sidebar-section {
  --bs-nav-gap: 0;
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

@media (min-width: 1024px) {
  .docs-sidebar {
    max-height: min(58vh, 34rem);
  }
}
</style>
