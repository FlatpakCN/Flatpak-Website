<template>
  <main class="distro">
    <div class="fp-shell site-stack">
      <header class="fp-page-head">
        <div>
          <h1>{{ route.params.distroName ? '在 ' + selectedDistro?.name + ' 上配置 Flatpak' : '配置 Flatpak' }}</h1>
          <p>选择你的 Linux 发行版，查看安装 Flatpak 和启用 Flathub 的步骤。</p>
        </div>
      </header>

      <div class="row g-5 lg:g-7 align-items-start">
        <div class="lg:col-4 site-sticky-sidebar">
          <section class="card distro-panel fp-lattice" aria-labelledby="distro-picker-title">
            <div class="fp-section-head">
              <h2 id="distro-picker-title">选择发行版</h2>
            </div>
            <div class="d-flex flex-wrap gap-3 mb-5">
              <NuxtLink
                v-for="name in popularDistros"
                :key="name"
                :to="'/distro/' + distroSlug(name)"
                class="btn btn-outline theme-secondary distro-chip fp-focus"
                :class="{ active: selectedDistro?.name === name }"
              >
                <img v-if="getDistroIcon(name)" :src="getDistroIcon(name)" alt="" width="20" height="20">
                {{ name }}
              </NuxtLink>
            </div>

            <div class="distro-select">
              <button
                ref="dropdownToggle"
                type="button"
                class="btn btn-outline theme-secondary w-100 d-flex align-items-center justify-content-between gap-3 text-start fp-focus"
                :aria-label="selectedDistro ? `切换发行版，当前为 ${selectedDistro.name}` : '查看所有发行版'"
                aria-controls="distro-options"
                aria-expanded="false"
                data-bs-toggle="menu"
              >
                <span class="d-flex align-items-center gap-3 overflow-hidden">
                  <img v-if="selectedDistro && getDistroIcon(selectedDistro.name)" :src="getDistroIcon(selectedDistro.name)" alt="" width="22" height="22">
                  <span class="text-truncate">{{ selectedDistro?.name || '查看所有发行版' }}</span>
                </span>
                <i class="bi bi-chevron-down" aria-hidden="true"></i>
              </button>

              <div id="distro-options" class="menu distro-options">
                <label class="form-control form-adorn">
                  <i class="form-adorn-icon bi bi-search" aria-hidden="true"></i>
                  <input
                    ref="searchInputRef"
                    v-model="searchQuery"
                    type="search"
                    class="form-ghost"
                    placeholder="搜索发行版"
                    aria-label="搜索发行版"
                    @keydown.enter.prevent="filteredDistros.length && selectDistro(filteredDistros[0])"
                  >
                </label>
                <ul v-if="filteredDistros.length" class="distro-option-list list-unstyled mb-0 mt-3">
                  <li v-for="distro in filteredDistros" :key="distro.id">
                    <NuxtLink
                      :to="'/distro/' + distroSlug(distro.name)"
                      class="menu-item distro-option d-flex align-items-center gap-3 fp-focus"
                      :class="{ active: selectedDistro?.id === distro.id }"
                      @click="dismissDropdown"
                    >
                      <img v-if="getDistroIcon(distro.name)" :src="getDistroIcon(distro.name)" alt="" width="20" height="20">
                      <span class="flex-grow-1">{{ distro.name }}</span>
                      <i v-if="selectedDistro?.id === distro.id" class="bi bi-check2" aria-hidden="true"></i>
                    </NuxtLink>
                  </li>
                </ul>
                <p v-else class="small fg-3 mt-3 mb-0" role="status">未找到匹配的发行版</p>
              </div>
            </div>
          </section>
        </div>

        <div class="lg:col-8">
          <section v-if="selectedDistro" :key="selectedDistro.id" class="card distro-panel fp-lattice" aria-labelledby="distro-guide-title">
            <div class="fp-section-head">
              <h2 id="distro-guide-title">{{ selectedDistro.name }} 配置指南</h2>
            </div>
            <ol v-if="guideSteps.length" class="stepper guide-steps mb-0">
              <li v-for="(step, index) in guideSteps" :key="index" class="stepper-item guide-step">
                <div class="guide-step-body">
                  <div v-if="step.desc" class="guide-step-desc" v-html="step.desc"></div>
                  <CodeBlock v-for="(cmd, commandIndex) in step.cmds" :key="commandIndex" :code="cmd" />
                </div>
              </li>
            </ol>
            <div v-if="guideNote" class="guide-note" :class="{ 'mt-5': guideSteps.length }" v-html="guideNote"></div>

            <div class="mirror-card mt-5">
              <h3 class="distro-subhead">
                国内镜像加速 <span class="badge fp-key ms-1">可选</span>
              </h3>
              <p class="small fg-3 mb-3">完成配置后，可将 Flathub 仓库的下载地址切换到国内镜像。</p>
              <CodeBlock :code="mirrorCmd" />
            </div>
          </section>

          <aside class="card distro-panel fp-lattice mt-5" aria-labelledby="local-service-title">
            <div class="fp-section-head">
              <h2 id="local-service-title">
                FlatpakCN 本地服务 <span class="badge fp-key ms-1">可选</span>
              </h2>
            </div>
            <p class="fg-3">如需在应用商店网页中管理本机应用，可安装本地服务。安装命令会自动识别架构，并注册开机自启。</p>
            <h3 class="distro-subhead">安装</h3>
            <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/install.sh | sudo sh" />
            <h3 class="distro-subhead">卸载</h3>
            <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/uninstall.sh | sudo sh" />
            <p class="small fg-3 mb-3">本地服务为开源软件，仅在本地监听，不会上传您的个人数据。</p>
            <div class="d-flex flex-wrap gap-3">
              <a href="https://apps.flatpak.cn/" class="btn btn-outline theme-primary btn-sm fp-focus">应用商店</a>
              <a href="https://cnb.cool/FlatpakCN/Flatpakcn-service" target="_blank" rel="noopener" class="btn btn-outline theme-secondary btn-sm fp-focus">源代码</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
definePageMeta({ name: 'Distro', path: '/distro/:distroName?' })

import { ref, computed, onMounted } from 'vue'
import CodeBlock from '../components/CodeBlock.vue'
import { distroConfigs, distroIconMap } from '@/config/apps.js'
import { extractDistroCommands, buildMirrorCommand } from '../utils/distroSetup.js'
import { distroSlug, legacyDistroSlug } from '../utils/distroSlug.js'


const POPULAR_DISTROS = ['Ubuntu', 'Fedora', 'Debian', 'Arch', 'Linux Mint', 'Deepin']
const DEFAULT_DISTRO = distroConfigs.find((d) => d.name === 'Ubuntu') || distroConfigs[0]
const distroIcons = import.meta.glob('../assets/distro/*.svg', { eager: true, query: '?url', import: 'default' })

function guideDescription(guide) {
  const m = String(guide || '').match(/<p>([\s\S]*?)<\/p>/)
  return m ? m[1].replace(/<[^>]+>/g, '').slice(0, 150) : ''
}

function getDistroIcon(name) {
  const file = distroIconMap[name]
  return file ? distroIcons[`../assets/distro/${file}`] || null : null
}

const route = useRoute()
const router = useRouter()

const distros = distroConfigs
const popularDistros = POPULAR_DISTROS
const selectedDistro = computed(resolveDistro)
const dropdownToggle = ref(null)
const searchQuery = ref('')
const searchInputRef = ref(null)
const menu = useBootstrap('Menu', dropdownToggle, {
  offset: [0, 8],
  autoClose: 'outside'
})

onMounted(() => {
  dropdownToggle.value.addEventListener('shown.bs.menu', () => {
    if (window.matchMedia('(pointer: fine)').matches) searchInputRef.value?.focus({ preventScroll: true })
  })
  dropdownToggle.value.addEventListener('hidden.bs.menu', () => { searchQuery.value = '' })
})

const filteredDistros = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return distros
  return distros.filter((d) => d.name.toLowerCase().includes(q))
})

function resolveDistro() {
  const name = route.params.distroName
  if (name) {
    return distros.find(d => distroSlug(d.name) === name || legacyDistroSlug(d.name) === name.toLowerCase())
  }
  return DEFAULT_DISTRO
}

const setup = computed(() => (selectedDistro.value ? extractDistroCommands(selectedDistro.value.guide) : null))

const guideParsed = computed(() => {
  if (!selectedDistro.value) return { steps: [], note: '' }
  const guide = selectedDistro.value.guide
  const codeRegex = /<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g
  const steps = []
  let pendingDesc = ''
  let lastIndex = 0
  let match

  while ((match = codeRegex.exec(guide)) !== null) {
    if (match.index > lastIndex) pendingDesc += guide.slice(lastIndex, match.index)
    const code = match[1].replace(/<br\s*\/?>/gi, '\n')
    steps.push({ desc: pendingDesc.trim(), cmds: [code] })
    pendingDesc = ''
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < guide.length) pendingDesc += guide.slice(lastIndex)
  return { steps, note: pendingDesc.trim() }
})

const guideSteps = computed(() => guideParsed.value.steps)
const guideNote = computed(() => guideParsed.value.note)
const mirrorCmd = computed(() => buildMirrorCommand(setup.value?.repoCmd))

if (!selectedDistro.value) throw createError({ statusCode: 404, fatal: true })
if (route.params.distroName && route.params.distroName !== distroSlug(selectedDistro.value.name)) {
  await navigateTo('/distro/' + distroSlug(selectedDistro.value.name), { redirectCode: 301, replace: true })
}

useSiteMeta('distro', () => {
  const d = selectedDistro.value
  if (!route.params.distroName || !d) return {}
  return {
    title: d.name + ' Flatpak 安装指南 - FlatpakCN',
    description: guideDescription(d.guide),
    ogUrl: 'https://flatpak.cn/distro/' + distroSlug(d.name),
    headline: d.name + ' Flatpak 安装指南'
  }
})

function selectDistro(distro) {
  const name = distroSlug(distro.name)
  if (route.params.distroName !== name) router.push({ name: 'Distro', params: { distroName: name } })
  dismissDropdown()
}

function dismissDropdown() {
  menu.value?.hide()
  dropdownToggle.value?.focus({ preventScroll: true })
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
.distro-select img,
.distro-option img {
  flex: none;
  object-fit: contain;
}

.distro-panel:has(.menu.show) {
  z-index: var(--bs-z-menu);
}

.distro-select {
  position: relative;
  width: 100%;
}

.distro-select > button {
  min-height: 2.75rem;
}

.distro-select > button[aria-expanded="true"] .bi-chevron-down {
  transform: rotate(180deg);
}

.distro-options {
  --bs-menu-bg: var(--fp-surface);
  --bs-menu-border-color: var(--fp-border);
  --bs-menu-border-radius: var(--fp-panel-radius);
  --bs-menu-box-shadow: var(--fp-sheet-shadow);
  --bs-menu-max-height: 20rem;
  --bs-menu-padding-x: 0.625rem;
  --bs-menu-padding-y: 0.625rem;
  --bs-menu-overflow-y: hidden;
  width: 100%;
}

.distro-option-list {
  flex-shrink: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.distro-option {
  text-decoration: none;
  width: 100%;
  min-height: 2.5rem;
  padding: 0.375rem 0.625rem;
  border: 0;
  border-radius: var(--fp-control-radius);
  background: transparent;
  color: var(--fp-ink);
  text-align: start;
  white-space: normal;
}

.distro-option:focus-visible {
  outline: 2px solid var(--fp-accent);
  outline-offset: -2px;
}

.distro-option:is(:hover, .active) {
  color: var(--fp-accent);
  background: var(--fp-tint);
}

.guide-steps {
  --bs-stepper-size: 1.625rem;
  --bs-stepper-gap: 0.875rem;
  --bs-stepper-text-gap: 0.625rem;
  --bs-stepper-bg: var(--fp-tint);
  --bs-stepper-align-items: baseline;
  --bs-stepper-track-size: 0px;
  grid-auto-rows: auto;
}

.guide-step {
  grid-template-columns: var(--bs-stepper-size) minmax(0, 1fr);
}

.guide-step::before {
  color: var(--fp-accent);
  border-radius: 3px;
  font-weight: 700;
}

.guide-step-body {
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
.guide-step-body :deep(.code-box:last-child),
.mirror-card :deep(.code-box) {
  margin-bottom: 0;
}

.mirror-card {
  padding: 0.875rem;
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
  background: var(--fp-canvas);
}
</style>
