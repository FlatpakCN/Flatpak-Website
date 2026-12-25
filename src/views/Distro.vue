<template>
  <main class="distro">
    <div class="fp-shell site-stack">
      <header class="fp-page-head">
        <div>
          <h1>配置 Flatpak</h1>
          <p>选择你的 Linux 发行版，查看安装 Flatpak 和启用 Flathub 的步骤。</p>
        </div>
      </header>

      <div class="row g-3 g-lg-4 align-items-start">
        <div class="col-lg-4 site-sticky-sidebar">
          <section class="distro-panel fp-lattice" aria-labelledby="distro-picker-title">
            <div class="fp-section-head">
              <h2 id="distro-picker-title">选择发行版</h2>
            </div>
            <div class="d-flex flex-wrap gap-2 mb-3">
              <button
                v-for="name in popularDistros"
                :key="name"
                type="button"
                class="btn btn-outline-secondary distro-chip fp-focus"
                :class="{ active: selectedDistro?.name === name }"
                :aria-pressed="selectedDistro?.name === name"
                @click="selectByName(name)"
              >
                <img v-if="getDistroIcon(name)" :src="getDistroIcon(name)" alt="" width="20" height="20">
                {{ name }}
              </button>
            </div>

            <div class="dropdown distro-select" @keydown.esc.stop="dismissDropdown">
              <button
                ref="dropdownToggle"
                type="button"
                class="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-between gap-2 text-start fp-focus"
                :aria-label="selectedDistro ? `切换发行版，当前为 ${selectedDistro.name}` : '查看所有发行版'"
                :aria-controls="dropdownOpen ? 'distro-options' : undefined"
                :aria-expanded="dropdownOpen"
                @click="toggleDropdown"
              >
                <span class="d-flex align-items-center gap-2 overflow-hidden">
                  <img v-if="selectedDistro && getDistroIcon(selectedDistro.name)" :src="getDistroIcon(selectedDistro.name)" alt="" width="22" height="22">
                  <span class="text-truncate">{{ selectedDistro?.name || '查看所有发行版' }}</span>
                </span>
                <i :class="dropdownOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'" aria-hidden="true"></i>
              </button>
            </div>

            <Teleport to="body">
              <div
                v-if="dropdownOpen"
                id="distro-options"
                ref="dropdownPanel"
                class="distro-options"
                :style="dropdownStyle"
                tabindex="-1"
                @keydown.esc.stop="dismissDropdown"
              >
                <input
                  ref="searchInputRef"
                  v-model="searchQuery"
                  type="search"
                  class="form-control fp-focus"
                  placeholder="搜索发行版"
                  aria-label="搜索发行版"
                  @keydown.enter.prevent="filteredDistros.length && selectDistro(filteredDistros[0])"
                >
                <ul v-if="filteredDistros.length" class="distro-option-list list-unstyled mb-0 mt-2">
                  <li v-for="distro in filteredDistros" :key="distro.id">
                    <button
                      type="button"
                      class="dropdown-item d-flex align-items-center gap-2 fp-focus"
                      :class="{ active: selectedDistro?.id === distro.id }"
                      :aria-pressed="selectedDistro?.id === distro.id"
                      @click="selectDistro(distro)"
                    >
                      <img v-if="getDistroIcon(distro.name)" :src="getDistroIcon(distro.name)" alt="" width="20" height="20">
                      <span class="flex-grow-1">{{ distro.name }}</span>
                      <i v-if="selectedDistro?.id === distro.id" class="bi bi-check2" aria-hidden="true"></i>
                    </button>
                  </li>
                </ul>
                <p v-else class="small text-body-secondary mt-2 mb-0" role="status">未找到匹配的发行版</p>
              </div>
            </Teleport>
          </section>
        </div>

        <div class="col-lg-8">
          <section v-if="selectedDistro" :key="selectedDistro.id" class="distro-panel fp-lattice" aria-labelledby="distro-guide-title">
            <div class="fp-section-head">
              <h2 id="distro-guide-title">{{ selectedDistro.name }} 配置指南</h2>
            </div>
            <ol v-if="guideSteps.length" class="guide-steps list-unstyled mb-0">
              <li v-for="(step, index) in guideSteps" :key="index" class="guide-step">
                <span class="guide-step-num" aria-hidden="true">{{ index + 1 }}</span>
                <div class="guide-step-body">
                  <div v-if="step.desc" class="guide-step-desc" v-html="step.desc"></div>
                  <CodeBlock v-for="(cmd, commandIndex) in step.cmds" :key="commandIndex" :code="cmd" />
                </div>
              </li>
            </ol>
            <div v-if="guideNote" class="guide-note" :class="{ 'mt-3': guideSteps.length }" v-html="guideNote"></div>

            <div class="mirror-card mt-3">
              <h3 class="distro-subhead">
                国内镜像加速 <span class="fp-key ms-1">可选</span>
              </h3>
              <p class="small text-body-secondary mb-2">完成配置后，可将 Flathub 仓库的下载地址切换到国内镜像。</p>
              <CodeBlock :code="mirrorCmd" />
            </div>
          </section>

          <aside class="distro-panel fp-lattice mt-3" aria-labelledby="local-service-title">
            <div class="fp-section-head">
              <h2 id="local-service-title">
                FlatpakCN 本地服务 <span class="fp-key ms-1">可选</span>
              </h2>
            </div>
            <p class="text-body-secondary">如需在应用商店网页中管理本机应用，可安装本地服务。安装命令会自动识别架构，并注册开机自启。</p>
            <h3 class="distro-subhead">安装</h3>
            <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/install.sh | sudo sh" />
            <h3 class="distro-subhead">卸载</h3>
            <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/uninstall.sh | sudo sh" />
            <p class="small text-body-secondary mb-2">本地服务为开源软件，仅在本地监听，不会上传您的个人数据。</p>
            <div class="d-flex flex-wrap gap-2">
              <a href="https://apps.flatpak.cn/" class="btn btn-outline-primary btn-sm fp-focus">应用商店</a>
              <a href="https://cnb.cool/FlatpakCN/Flatpakcn-service" target="_blank" rel="noopener" class="btn btn-outline-secondary btn-sm fp-focus">源代码</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CodeBlock from '../components/CodeBlock.vue'
import { distroConfigs, distroIconMap } from '@/config/apps.js'
import { extractDistroCommands, buildMirrorCommand } from '../utils/distroSetup.js'
import { distroSlug, legacyDistroSlug } from '../utils/distroSlug.js'
import { updatePageMeta, pageMeta } from '../config/meta.js'

/** 取指南首段纯文本作页面描述（与 vite.config.js 预渲染口径一致） */
function guideDescription(guide) {
  const m = String(guide || '').match(/<p>([\s\S]*?)<\/p>/)
  return m ? m[1].replace(/<[^>]+>/g, '').slice(0, 150) : ''
}

// 热门发行版快捷入口（图标均在 distroIconMap 中）
const POPULAR_DISTROS = ['Ubuntu', 'Fedora', 'Debian', 'Arch', 'Linux Mint', 'Deepin']
const DEFAULT_DISTRO = distroConfigs.find(distro => distro.name === 'Ubuntu') || distroConfigs[0]

export default {
  name: 'Distro',
  components: {
    CodeBlock
  },
  setup() {
    const route = useRoute()
    const router = useRouter()
    const selectedDistro = ref(null)
    const distros = distroConfigs
    const popularDistros = POPULAR_DISTROS
    const dropdownOpen = ref(false)
    const dropdownPanel = ref(null)
    const dropdownStyle = ref({})
    const dropdownToggle = ref(null)
    const searchQuery = ref('')
    const searchInputRef = ref(null)
    const viewport = window.visualViewport
    let scrollContainer

    // 按名称过滤发行版
    const filteredDistros = computed(() => {
      const q = searchQuery.value.trim().toLowerCase()
      if (!q) return distros
      return distros.filter(d => d.name.toLowerCase().includes(q))
    })

    // 从 URL 参数解析发行版：优先匹配 ASCII slug（如 /distro/endless-os）；
    // 旧版地址（显示名小写，如 /distro/endless%20os、/distro/pisi%20gnu%2Flinux）自动替换为新 slug
    function resolveDistro() {
      const name = route.params.distroName
      if (name) {
        const lower = name.toLowerCase()
        const found = distros.find(d => distroSlug(d.name) === lower)
        if (found) return found
        const legacy = distros.find(d => legacyDistroSlug(d.name) === lower)
        if (legacy) {
          router.replace({ name: 'Distro', params: { distroName: distroSlug(legacy.name) } })
          return legacy
        }
        // 发行版不存在，跳转 404
        router.replace({ name: 'NotFound' })
        return null
      }
      return DEFAULT_DISTRO
    }

    /**
     * 把指南 HTML 的 text/code 段落序列重排为编号步骤（单趟解析）：
     * 说明文字持续累积，遇到命令块即成一步（累积文字为该步描述）；
     * 最后一段剩余文字（重启提示等）作为结尾说明。
     */
    const setup = computed(() => selectedDistro.value ? extractDistroCommands(selectedDistro.value.guide) : null)

    const guideParsed = computed(() => {
      if (!selectedDistro.value) return { steps: [], note: '' }
      const guide = selectedDistro.value.guide
      const codeRegex = /<pre class="bg-light p-3"><code>([\s\S]*?)<\/code><\/pre>/g
      const steps = []
      let pendingDesc = ''
      let lastIndex = 0
      let match

      while ((match = codeRegex.exec(guide)) !== null) {
        if (match.index > lastIndex) {
          pendingDesc += guide.slice(lastIndex, match.index)
        }
        const code = match[1].replace(/<br\s*\/?>/gi, '\n')
        steps.push({ desc: pendingDesc.trim(), cmds: [code] })
        pendingDesc = ''
        lastIndex = match.index + match[0].length
      }

      if (lastIndex < guide.length) {
        pendingDesc += guide.slice(lastIndex)
      }
      return { steps, note: pendingDesc.trim() }
    })

    const guideSteps = computed(() => guideParsed.value.steps)
    const guideNote = computed(() => guideParsed.value.note)

    // 镜像加速命令（与首页四步第四步同源）
    const mirrorCmd = computed(() => buildMirrorCommand(setup.value?.repoCmd))

    // 监听路由参数变化
    watch(() => route.params.distroName, () => {
      if (route.name === 'Distro') selectedDistro.value = resolveDistro()
    }, { immediate: true })

    // 选中发行版后更新页面 meta（title / description / canonical / og），与预渲染口径一致
    watch(selectedDistro, (d) => {
      if (route.name !== 'Distro' || !d) return
      const desc = guideDescription(d.guide) || pageMeta.distro.description
      const title = `${d.name} Flatpak 安装指南 - FlatpakCN`
      updatePageMeta('distro', {
        title,
        ogTitle: title,
        description: desc,
        ogDescription: desc,
        ogUrl: `https://flatpak.cn/distro/${distroSlug(d.name)}`,
        ogType: 'article'
      })
    }, { immediate: true })

    onMounted(() => {
      scrollContainer = dropdownToggle.value?.closest('.site-content')
      document.addEventListener('click', handleClickOutside)
      scrollContainer?.addEventListener('scroll', positionDropdown)
      window.addEventListener('resize', positionDropdown)
      viewport?.addEventListener('resize', positionDropdown)
      viewport?.addEventListener('scroll', positionDropdown)
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
      scrollContainer?.removeEventListener('scroll', positionDropdown)
      window.removeEventListener('resize', positionDropdown)
      viewport?.removeEventListener('resize', positionDropdown)
      viewport?.removeEventListener('scroll', positionDropdown)
    })

    function selectDistro(distro) {
      const name = distroSlug(distro.name)
      if (route.params.distroName !== name) {
        router.push({ name: 'Distro', params: { distroName: name } })
      }
      if (dropdownOpen.value) dismissDropdown()
    }

    // 热门发行版快捷切换
    function selectByName(name) {
      const distro = distros.find(d => d.name === name)
      if (distro) selectDistro(distro)
    }

    function positionDropdown() {
      const trigger = dropdownToggle.value
      if (!dropdownOpen.value || !trigger) return

      const rect = trigger.getBoundingClientRect()
      const edge = 12
      const gap = 8
      const viewportLeft = viewport?.offsetLeft ?? 0
      const viewportTop = viewport?.offsetTop ?? 0
      const viewportWidth = viewport?.width ?? document.documentElement.clientWidth
      const viewportHeight = viewport?.height ?? window.innerHeight
      const leftEdge = viewportLeft + edge
      const rightEdge = viewportLeft + viewportWidth - edge
      const topEdge = viewportTop + edge
      const bottomEdge = viewportTop + viewportHeight - edge

      const belowTop = Math.max(topEdge, Math.min(bottomEdge, rect.bottom + gap))
      const aboveBottom = Math.max(topEdge, Math.min(bottomEdge, rect.top - gap))
      const below = bottomEdge - belowTop
      const above = aboveBottom - topEdge
      const preferredHeight = 320
      const opensAbove = below < preferredHeight && above > below
      const availableHeight = opensAbove ? above : below
      // 键盘弹出等情况下，按钮两侧都太窄时使用整个可视区。
      const useViewport = availableHeight < 144
      const width = Math.min(rightEdge - leftEdge, Math.max(rect.width, 272))
      const left = Math.max(leftEdge, Math.min(rect.left, rightEdge - width))
      const top = useViewport ? topEdge : opensAbove ? aboveBottom : belowTop
      const maxHeight = Math.min(preferredHeight, useViewport ? bottomEdge - topEdge : availableHeight)

      dropdownStyle.value = {
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        maxHeight: `${maxHeight}px`,
        transform: opensAbove && !useViewport ? 'translateY(-100%)' : undefined
      }
    }

    async function toggleDropdown(event) {
      if (dropdownOpen.value) {
        closeDropdown()
        return
      }

      searchQuery.value = ''
      dropdownOpen.value = true
      positionDropdown()
      // 触屏打开时先让用户看列表，点搜索框时再调起键盘。
      const openedByTouch = event.detail > 0 && window.matchMedia('(pointer: coarse)').matches
      await nextTick()
      if (dropdownOpen.value) {
        const focusTarget = openedByTouch ? dropdownPanel.value : searchInputRef.value
        focusTarget?.focus({ preventScroll: true })
      }
    }

    function closeDropdown() {
      dropdownOpen.value = false
    }

    function dismissDropdown() {
      closeDropdown()
      dropdownToggle.value?.focus({ preventScroll: true })
    }

    // 点击下拉外部区域时关闭
    function handleClickOutside(event) {
      if (dropdownToggle.value?.contains(event.target) || dropdownPanel.value?.contains(event.target)) return
      closeDropdown()
    }

    function getDistroIcon(name) {
      const iconName = distroIconMap[name]
      if (iconName) {
        return new URL(`../assets/distro/${iconName}`, import.meta.url).href
      }
      return null
    }

    return {
      selectedDistro,
      popularDistros,
      guideSteps,
      guideNote,
      mirrorCmd,
      selectDistro,
      selectByName,
      getDistroIcon,
      dropdownOpen,
      dropdownPanel,
      dropdownStyle,
      dropdownToggle,
      dismissDropdown,
      toggleDropdown,
      searchQuery,
      filteredDistros,
      searchInputRef
    }
  }
}
</script>

<style scoped>
.distro-panel {
  padding: clamp(1rem, 3vw, 1.5rem);
}

.distro-subhead {
  margin: 1rem 0 0.5rem;
  color: var(--fp-ink);
  font-size: 0.9375rem;
  font-weight: 650;
  letter-spacing: -0.015em;
}

.distro-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.5rem;
  font-size: 0.875rem;
}

.distro-chip.active {
  color: var(--fp-accent);
  background: var(--fp-tint);
  border-color: var(--fp-accent);
}

.distro-chip img,
.distro-select img {
  flex: none;
  object-fit: contain;
}

.distro-select {
  width: 100%;
}

.distro-select > button {
  min-height: 2.75rem;
}

.distro-options {
  position: fixed;
  z-index: 1050;
  display: flex;
  flex-direction: column;
  padding: 0.625rem;
  overflow: hidden;
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
  background: var(--fp-surface);
  box-shadow: var(--fp-sheet-shadow);
}

.distro-options .form-control {
  flex: none;
}

.distro-option-list {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.distro-option-list .dropdown-item:focus-visible {
  outline-offset: -2px;
}

.distro-option-list .dropdown-item {
  min-height: 2.5rem;
  padding: 0.375rem 0.625rem;
  border-radius: var(--fp-control-radius);
  color: var(--fp-ink);
  white-space: normal;
}

.distro-option-list .dropdown-item:is(:hover, .active) {
  color: var(--fp-accent);
  background: var(--fp-tint);
}

.guide-steps {
  display: grid;
  gap: 0.875rem;
}

.guide-step {
  display: flex;
  align-items: baseline;
  gap: 0.625rem;
  /* grid 子项允许收缩：长命令的固有宽度否则会把步骤行撑出面板（代码框自身横向滚动） */
  min-width: 0;
}

.guide-step-num {
  display: inline-grid;
  place-items: center;
  flex: 0 0 1.625rem;
  height: 1.625rem;
  color: var(--fp-accent);
  background: var(--fp-tint);
  border-radius: 3px;
  font-size: 0.875rem;
  font-weight: 700;
}

.guide-step-body {
  flex: 1;
  min-width: 0;
}

.guide-step-desc,
.guide-note {
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.guide-step-desc :deep(p) {
  margin-bottom: 0.5rem;
}

.guide-note :deep(p:last-child),
.guide-step-body :deep(.code-input-group:last-child),
.mirror-card :deep(.code-input-group) {
  margin-bottom: 0;
}

.mirror-card {
  padding: 0.875rem;
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
  background: var(--fp-canvas);
}
</style>
