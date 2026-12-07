<template>
  <Teleport defer to="#app-wrapper">
    <Transition name="gs">
      <div v-if="open" class="gs-overlay" @click.self="close">
        <div class="gs-panel" role="dialog" aria-modal="true" aria-label="全局搜索">
          <div class="gs-input-row">
            <i class="bi bi-search gs-input-icon" aria-hidden="true"></i>
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              class="gs-input"
              placeholder="搜索应用与文档…"
              autocomplete="off"
              spellcheck="false"
            />
            <button type="button" class="gs-esc" aria-label="关闭" @click="close">Esc</button>
          </div>

          <div ref="listRef" class="gs-list">
            <!-- 应用搜索接口失败时的说明行（仅站点公告生效时显示；不参与键盘导航） -->
            <div v-if="showAppSearchNotice" class="gs-notice">
              <i class="bi bi-exclamation-triangle me-1" aria-hidden="true"></i>{{ siteNotice.searchText }}
            </div>

            <template v-for="(row, i) in rows" :key="row.type + '-' + (row.app ? row.app.app_id : row.doc ? row.doc.id : row.to || row.kw)">
              <div v-if="row.header" class="gs-header">{{ row.header }}</div>
              <div
                class="gs-row"
                :class="{ 'is-highlight': highlightIndex === i }"
                @mousemove="highlightIndex = i"
                @click="executeRow(row)"
              >
                <span class="gs-row__icon">
                  <img v-if="rowIconUrl(row)" :src="rowIconUrl(row)" alt="" />
                  <i v-else :class="['bi', rowIcon(row)]" aria-hidden="true"></i>
                </span>
                <span class="gs-row__text">
                  <span class="gs-row__name">{{ rowLabel(row) }}</span>
                  <span v-if="rowSub(row)" class="gs-row__sub">{{ rowSub(row) }}</span>
                </span>
                <i class="bi gs-row__go" :class="isExternalRow(row) ? 'bi-box-arrow-up-right' : 'bi-arrow-right-short'" aria-hidden="true"></i>
              </div>
            </template>

            <div v-if="rows.length === 0" class="gs-empty">
              <i class="bi bi-inboxes" aria-hidden="true"></i>
              <p class="mb-0">{{ searching ? '搜索中…' : '没有匹配的结果' }}</p>
            </div>
          </div>

          <div class="gs-footer">
            <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
            <span><kbd>Enter</kbd> 打开</span>
            <span><kbd>Esc</kbd> 关闭</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
// 后端 API 地址
const API_BASE = import.meta.env.VITE_API_BASE || 'https://api.flatpak.cn'
import { ensureSearchIndex, searchIndexReady, searchDocs } from '../services/docsIndex.js'
import { siteNotice, siteNoticeActive } from '../config/notice.js'

const APPS_STORE = 'https://apps.flatpak.cn'

export default {
  name: 'GlobalSearch',
  setup(_, { expose }) {
    const router = useRouter()
    const open = ref(false)
    const query = ref('')
    const apps = ref([])
    const docResults = ref([])
    const searching = ref(false)
    // 最近一次应用搜索是否失败（接口报错 / 网络错误 / 返回结构异常）
    const appSearchFailed = ref(false)
    const highlightIndex = ref(0)
    const inputRef = ref(null)
    const listRef = ref(null)

    // 应用搜索失败且公告开启接口失败提示（apiHint）时，在结果列表顶部说明原因
    // （文档结果与「查看全部」仍可用；维护范围不含公共 API 时不显示，如用户管理系统维护）
    const showAppSearchNotice = computed(
      () => siteNotice.apiHint && siteNoticeActive.value && appSearchFailed.value && !searching.value
    )

    let searchTimer = null
    let searchSeq = 0

    // 空关键词时的快捷入口
    const quickLinks = [
      { type: 'link', label: '浏览应用', sub: '前往 FlatpakCN 应用商店', icon: 'bi-grid', to: APPS_STORE, external: true },
      { type: 'link', label: 'Flatpak 文档', sub: '官方文档中文版', icon: 'bi-book', to: '/docs' },
      { type: 'link', label: '发行版配置', sub: '为你的发行版添加 Flatpak 支持', icon: 'bi-gear', to: '/distro' },
    ]

    // 扁平行模型：快捷入口 / 应用 / 文档 / 查看全部，供键盘 ↑↓ 统一导航
    const rows = computed(() => {
      const kw = query.value.trim()
      if (!kw) {
        return quickLinks.map((link, i) => ({ ...link, header: i === 0 ? '快捷入口' : '' }))
      }
      const out = []
      apps.value.forEach((app, i) => {
        out.push({ type: 'app', app, header: i === 0 ? '应用' : '' })
      })
      docResults.value.forEach((doc, i) => {
        out.push({ type: 'doc', doc, header: i === 0 ? '文档' : '' })
      })
      out.push({ type: 'search', kw })
      return out
    })

    // 输入防抖：应用走后端搜索接口，文档走本地索引（过期响应丢弃）
    watch(query, (val) => {
      highlightIndex.value = 0
      clearTimeout(searchTimer)
      const kw = val.trim()
      if (!kw) {
        apps.value = []
        docResults.value = []
        appSearchFailed.value = false
        searching.value = false
        return
      }
      searching.value = true
      const seq = ++searchSeq
      docResults.value = searchDocs(kw, 5)
      searchTimer = setTimeout(async () => {
        try {
          const res = await fetch(`${API_BASE}/api/v2/search?keyword=${encodeURIComponent(kw)}&page=1&pageSize=8`)
          const json = await res.json()
          if (seq !== searchSeq) return
          const ok = json?.code === 0
          apps.value = ok ? (json.data?.list || []).filter(a => a.app_id) : []
          appSearchFailed.value = !ok
        } catch {
          if (seq === searchSeq) {
            apps.value = []
            appSearchFailed.value = true
          }
        } finally {
          if (seq === searchSeq) searching.value = false
        }
      }, 300)
    })

    // 文档索引就绪后重放当前关键词（首次唤起时后台预热）
    watch(searchIndexReady, (ready) => {
      if (ready && query.value.trim()) {
        docResults.value = searchDocs(query.value, 5)
      }
    })

    function show() {
      open.value = true
      query.value = ''
      apps.value = []
      docResults.value = []
      appSearchFailed.value = false
      highlightIndex.value = 0
      // 预热文档全文索引（已就绪时为空操作）
      ensureSearchIndex()
      nextTick(() => inputRef.value?.focus())
    }

    function close() {
      open.value = false
    }

    // 打开浮层时锁住背后内容区滚动（滚动发生在 .site-content 容器）
    watch(open, (v) => {
      const el = document.querySelector('.site-content')
      if (el) el.style.overflow = v ? 'hidden' : ''
    })

    function moveHighlight(delta) {
      const total = rows.value.length
      if (total === 0) return
      highlightIndex.value = (highlightIndex.value + delta + total) % total
      nextTick(() => {
        listRef.value?.querySelector('.gs-row.is-highlight')?.scrollIntoView({ block: 'nearest' })
      })
    }

    function executeRow(row) {
      close()
      if (row.type === 'link') {
        if (row.external) window.open(row.to, '_blank', 'noopener')
        else router.push(row.to)
      } else if (row.type === 'app') {
        window.open(`${APPS_STORE}/app/${row.app.app_id}`, '_blank', 'noopener')
      } else if (row.type === 'doc') {
        router.push(`/docs/${row.doc.id}`)
      } else if (row.type === 'search') {
        window.open(`${APPS_STORE}/search?keyword=${encodeURIComponent(row.kw)}`, '_blank', 'noopener')
      }
    }

    function isEditable(el) {
      if (!el) return false
      const tag = el.tagName
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable
    }

    // 全局快捷键：Ctrl/⌘+K 唤起/关闭；/ 在非输入态唤起；面板内 ↑↓/Enter/Esc
    function onGlobalKeydown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open.value) close()
        else show()
        return
      }
      if (e.key === '/' && !open.value && !isEditable(e.target)) {
        e.preventDefault()
        show()
        return
      }
      if (!open.value) return
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        moveHighlight(1)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        moveHighlight(-1)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const row = rows.value[highlightIndex.value]
        if (row) executeRow(row)
      }
    }

    onMounted(() => document.addEventListener('keydown', onGlobalKeydown))
    onBeforeUnmount(() => {
      document.removeEventListener('keydown', onGlobalKeydown)
      clearTimeout(searchTimer)
      const el = document.querySelector('.site-content')
      if (el) el.style.overflow = ''
    })

    // ===== 行渲染辅助 =====

    /** 图标地址：相对路径（/uploads/...）补全为 API 地址 */
    function rowIconUrl(row) {
      if (row.type !== 'app') return ''
      if (!row.app.icon) return ''
      if (/^(https?:)?\/\//i.test(row.app.icon) || row.app.icon.startsWith('data:')) return row.app.icon
      return `${API_BASE}/${row.app.icon.replace(/^\/+/, '')}`
    }

    function rowIcon(row) {
      if (row.type === 'link') return row.icon
      if (row.type === 'search') return 'bi-search'
      if (row.type === 'doc') return 'bi-file-text'
      return 'bi-box-seam'
    }

    function rowLabel(row) {
      if (row.type === 'link') return row.label
      if (row.type === 'search') return `在应用商店搜索“${row.kw}”`
      if (row.type === 'doc') return row.doc.title
      return row.app.name || row.app.app_id
    }

    function rowSub(row) {
      if (row.type === 'app') return row.app.summary || row.app.developer_name || row.app.app_id
      if (row.type === 'doc') return row.doc.snippet
      if (row.type === 'link') return row.sub
      return ''
    }

    function isExternalRow(row) {
      return row.type === 'app' || row.type === 'search' || (row.type === 'link' && row.external)
    }

    expose({ show, close })

    return {
      open, query, rows, searching, highlightIndex,
      inputRef, listRef,
      siteNotice, showAppSearchNotice,
      close, executeRow,
      rowIconUrl, rowIcon, rowLabel, rowSub, isExternalRow,
    }
  }
}
</script>

<style scoped>
/* 与 Flatpak-Apps 站 GlobalSearch 同款视觉（品牌蓝一致），仅数据源与跳转行为按主站适配 */
.gs-overlay {
  position: fixed;
  inset: 0;
  z-index: 1080;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 10vh 1rem 1rem;
}

.gs-panel {
  --gs-primary-rgb: 0, 68, 158;
  width: min(640px, 100%);
  background: var(--bs-body-bg);
  border: 1px solid var(--bs-border-color);
  border-radius: 1rem;
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.gs-input-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--bs-border-color);
}

.gs-input-icon {
  color: var(--bs-secondary-color);
  font-size: 1.1rem;
}

.gs-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--bs-body-color);
  font-size: 1.05rem;
}

.gs-esc {
  flex: none;
  font-size: 0.6875rem;
  color: var(--bs-secondary-color);
  background: var(--bs-tertiary-bg);
  border: 1px solid var(--bs-border-color);
  border-radius: 0.375rem;
  padding: 0.125rem 0.4rem;
}

.gs-list {
  max-height: 50vh;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0.375rem;
}

/* 应用搜索失败的说明行：Bootstrap warning 语义色，与顶部公告横幅一致 */
.gs-notice {
  margin: 0.25rem 0;
  padding: 0.5rem 0.625rem;
  border-radius: 0.625rem;
  background: var(--bs-warning-bg-subtle);
  color: var(--bs-warning-text-emphasis);
  font-size: 0.8125rem;
  line-height: 1.4;
}

.gs-header {
  /* 分组之间的间隔加大（组内行保持紧凑），让分组边界更清晰 */
  margin-top: 0.875rem;
  padding: 0.5rem 0.625rem 0.25rem;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--bs-secondary-color);
}

.gs-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem 0.625rem;
  border-radius: 0.625rem;
  cursor: pointer;
}

.gs-row.is-highlight {
  /* 主题蓝淡底（约 12% 不透明度），与主色呼应 */
  background: rgba(var(--gs-primary-rgb), 0.12);
}

.gs-row__icon {
  width: 2.25rem;
  height: 2.25rem;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bs-secondary-bg);
  border-radius: 0.5rem;
  color: var(--bs-secondary-color);
  font-size: 1.1rem;
  overflow: hidden;
}

.gs-row__icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gs-row__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.gs-row__name {
  font-weight: 500;
  font-size: 0.9375rem;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gs-row__sub {
  font-size: 0.75rem;
  color: var(--bs-secondary-color);
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gs-row__go {
  flex: none;
  color: var(--bs-secondary-color);
  font-size: 1.1rem;
}

.gs-empty {
  text-align: center;
  padding: 2.5rem 1rem;
  color: var(--bs-secondary-color);
}

.gs-empty .bi {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.5rem;
  opacity: 0.5;
}

.gs-footer {
  display: flex;
  gap: 1rem;
  padding: 0.5rem 1rem;
  border-top: 1px solid var(--bs-border-color);
  font-size: 0.75rem;
  color: var(--bs-secondary-color);
}

.gs-footer kbd {
  font-size: 0.6875rem;
  padding: 0.1rem 0.3rem;
}

/* 渐入动画 */
.gs-enter-active,
.gs-leave-active {
  transition: opacity 0.15s ease;
}

.gs-enter-active .gs-panel,
.gs-leave-active .gs-panel {
  transition: transform 0.15s ease;
}

.gs-enter-from,
.gs-leave-to {
  opacity: 0;
}

.gs-enter-from .gs-panel,
.gs-leave-to .gs-panel {
  transform: translateY(-8px) scale(0.98);
}
</style>
