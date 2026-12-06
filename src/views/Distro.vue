<template>
  <main class="distro container-xl py-3 py-md-4">
    <header class="fp-panel distro-header">
      <h1 class="mb-2">配置 Flatpak</h1>
      <p class="text-body-secondary mb-0">选择你的 Linux 发行版，查看安装 Flatpak 和启用 Flathub 的步骤。</p>
    </header>

    <div class="row g-3 g-lg-4 align-items-start mt-0">
      <div class="col-lg-4">
        <section class="fp-panel distro-panel" aria-labelledby="distro-picker-title">
          <h2 id="distro-picker-title" class="h5 mb-3">选择发行版</h2>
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

          <div ref="dropdownRef" class="dropdown distro-select" @keydown.esc.stop="dismissDropdown">
            <button
              ref="dropdownToggle"
              type="button"
              class="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-between gap-2 text-start fp-focus"
              :aria-label="selectedDistro ? `切换发行版，当前为 ${selectedDistro.name}` : '查看所有发行版'"
              aria-controls="distro-options"
              :aria-expanded="dropdownOpen"
              @click="toggleDropdown"
            >
              <span class="d-flex align-items-center gap-2 overflow-hidden">
                <img v-if="selectedDistro && getDistroIcon(selectedDistro.name)" :src="getDistroIcon(selectedDistro.name)" alt="" width="22" height="22">
                <span class="text-truncate">{{ selectedDistro?.name || '查看所有发行版' }}</span>
              </span>
              <i :class="dropdownOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'" aria-hidden="true"></i>
            </button>

            <div v-show="dropdownOpen" id="distro-options" class="distro-options">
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
          </div>
        </section>
      </div>

      <div class="col-lg-8">
        <section v-if="selectedDistro" :key="selectedDistro.id" class="fp-panel distro-panel" aria-labelledby="distro-guide-title">
          <h2 id="distro-guide-title" class="h4 mb-3">{{ selectedDistro.name }} 配置指南</h2>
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
            <h3 class="h6 mb-2">
              国内镜像加速 <span class="badge bg-body text-body-secondary border ms-1">可选</span>
            </h3>
            <p class="small text-body-secondary mb-2">完成配置后，可将 Flathub 仓库的下载地址切换到国内镜像。</p>
            <CodeBlock :code="mirrorCmd" />
          </div>
        </section>

        <aside class="fp-panel distro-panel mt-3" aria-labelledby="local-service-title">
          <h2 id="local-service-title" class="h5 mb-2">
            FlatpakCN 本地服务 <span class="badge bg-body text-body-secondary border ms-1">可选</span>
          </h2>
          <p class="text-body-secondary">如需在应用商店网页中管理本机应用，可安装本地服务。安装命令会自动识别架构，并注册开机自启。</p>
          <h3 class="h6">安装</h3>
          <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/install.sh | sudo sh" />
          <h3 class="h6">卸载</h3>
          <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/uninstall.sh | sudo sh" />
          <p class="small text-body-secondary mb-2">本地服务为开源软件，仅在本地监听，不会上传您的个人数据。</p>
          <div class="d-flex flex-wrap gap-2">
            <a href="https://apps.flatpak.cn/" class="btn btn-outline-primary btn-sm fp-focus">应用商店</a>
            <a href="https://cnb.cool/FlatpakCN/Flatpakcn-service" target="_blank" rel="noopener" class="btn btn-outline-secondary btn-sm fp-focus">源代码</a>
          </div>
        </aside>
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
    const dropdownRef = ref(null)
    const dropdownToggle = ref(null)
    const searchQuery = ref('')
    const searchInputRef = ref(null)

    // 按名称过滤发行版
    const filteredDistros = computed(() => {
      const q = searchQuery.value.trim().toLowerCase()
      if (!q) return distros
      return distros.filter(d => d.name.toLowerCase().includes(q))
    })

    // 打开下拉时清空搜索并聚焦输入框
    watch(dropdownOpen, (open) => {
      if (open) {
        searchQuery.value = ''
        nextTick(() => {
          if (searchInputRef.value) searchInputRef.value.focus()
        })
      }
    })

    // 从 URL 参数获取发行版名称，按名称不区分大小写匹配
    function resolveDistro() {
      const name = route.params.distroName
      if (name) {
        const found = distros.find(d => d.name.toLowerCase() === name.toLowerCase())
        if (found) return found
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

    onMounted(() => {
      document.addEventListener('click', handleClickOutside)
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })

    function selectDistro(distro) {
      const name = distro.name.toLowerCase()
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

    function toggleDropdown() {
      dropdownOpen.value = !dropdownOpen.value
    }

    function closeDropdown() {
      dropdownOpen.value = false
    }

    function dismissDropdown() {
      closeDropdown()
      dropdownToggle.value?.focus()
    }

    // 点击下拉外部区域时关闭
    function handleClickOutside(event) {
      if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
        closeDropdown()
      }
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
      dropdownRef,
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
.distro-header,
.distro-panel {
  padding: clamp(1rem, 3vw, 1.5rem);
}

.distro-header {
  background: var(--fp-tint);
}

.distro-header h1 {
  font-size: var(--fp-heading-size);
  font-weight: 700;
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
  margin-top: 0.5rem;
  padding: 0.625rem;
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-control-radius);
  background: var(--fp-canvas);
}

.distro-option-list {
  max-height: 15rem;
  overflow: auto;
  overscroll-behavior: contain;
}

.distro-option-list .dropdown-item {
  min-height: 2.5rem;
  border-radius: var(--fp-control-radius);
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
}

.guide-step-num {
  display: inline-grid;
  place-items: center;
  flex: 0 0 1.625rem;
  height: 1.625rem;
  color: var(--fp-accent);
  background: var(--fp-tint);
  border-radius: 50%;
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
