<template>
  <div class="distro">
    <!-- 发行版配置内容 -->
    <section class="py-5">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h2>选择您的 Linux 发行版</h2>
            <p>Flatpak 在所有主流 Linux 发行版上均可使用。请选择您正在使用的发行版以获取特定的安装和配置说明。</p>
          </div>
        </div>

        <!-- 热门发行版快捷入口 -->
        <div class="distro-quick-picks d-flex flex-wrap gap-2 mt-4">
          <button
            v-for="name in popularDistros"
            :key="name"
            type="button"
            class="distro-chip"
            :class="{ active: selectedDistro && selectedDistro.name === name }"
            @click="selectByName(name)"
          >
            <img v-if="getDistroIcon(name)" :src="getDistroIcon(name)" :alt="name">
            <span>{{ name }}</span>
          </button>
        </div>

        <div class="row mt-4">
          <div class="col-lg-8">
            <!-- 发行版下拉选择 -->
            <div class="dropdown distro-select mb-4" ref="dropdownRef">
              <button
                type="button"
                class="btn btn-distro-select w-100 d-flex align-items-center justify-content-between"
                @click="toggleDropdown"
                aria-haspopup="true"
                :aria-expanded="dropdownOpen"
              >
                <span class="d-flex align-items-center overflow-hidden">
                  <img v-if="selectedDistro && getDistroIcon(selectedDistro.name)" :src="getDistroIcon(selectedDistro.name)" :alt="selectedDistro.name" class="me-2 distro-icon">
                  <span class="text-truncate">{{ selectedDistro ? selectedDistro.name : '请选择发行版' }}</span>
                </span>
                <i class="bi bi-chevron-down" :class="{ 'rotate-180': dropdownOpen }"></i>
              </button>
              <ul class="dropdown-menu w-100 distro-dropdown-menu" :class="{ show: dropdownOpen }">
                <li class="dropdown-search">
                  <div class="search-wrapper">
                    <i class="bi bi-search"></i>
                    <input
                      ref="searchInputRef"
                      v-model="searchQuery"
                      type="text"
                      class="form-control form-control-sm"
                      placeholder="搜索发行版..."
                      aria-label="搜索发行版"
                    >
                  </div>
                </li>
                <template v-if="filteredDistros.length">
                  <button
                    v-for="distro in filteredDistros"
                    :key="distro.id"
                    type="button"
                    class="dropdown-item d-flex align-items-center"
                    :class="{ active: selectedDistro && selectedDistro.id === distro.id }"
                    @click="selectDistro(distro)"
                  >
                    <img v-if="getDistroIcon(distro.name)" :src="getDistroIcon(distro.name)" :alt="distro.name" class="me-2 distro-icon">
                    <span class="flex-grow-1">{{ distro.name }}</span>
                    <i v-if="selectedDistro && selectedDistro.id === distro.id" class="bi bi-check2 ms-2"></i>
                  </button>
                </template>
                <li v-else class="dropdown-empty">
                  <span class="text-muted">未找到匹配的发行版</span>
                </li>
              </ul>
            </div>

            <!-- 未选择时的空状态 -->
            <div v-if="!selectedDistro" class="text-center py-5">
              <i class="bi bi-info-circle-fill text-primary" style="font-size: 3rem;"></i>
              <h4 class="mt-3">请选择一个发行版</h4>
              <p class="text-muted">点击上方热门发行版快速开始，或从下拉列表中选择</p>
            </div>

            <!-- 选定发行版的步骤化配置指南 -->
            <div v-if="selectedDistro">
              <ol class="guide-steps list-unstyled mb-0">
                <li v-for="(step, i) in guideSteps" :key="i" class="guide-step">
                  <span class="guide-step-num">{{ i + 1 }}</span>
                  <div class="guide-step-body">
                    <div v-if="step.desc" class="guide-step-desc" v-html="step.desc"></div>
                    <CodeBlock v-for="(cmd, j) in step.cmds" :key="j" :code="cmd" />
                  </div>
                </li>
              </ol>

              <!-- 结尾说明（重启提示等） -->
              <div v-if="guideNote" class="guide-note" v-html="guideNote"></div>

              <!-- 国内镜像加速提示 -->
              <div class="mirror-card mt-4">
                <div class="d-flex align-items-center gap-2 mb-2">
                  <i class="bi bi-lightning-charge-fill mirror-icon" aria-hidden="true"></i>
                  <strong>国内镜像加速（可选）</strong>
                </div>
                <p class="small text-body-secondary mb-2">完成上述配置后，可将 Flathub 仓库的下载地址切换到国内镜像，应用下载更快：</p>
                <CodeBlock :code="mirrorCmd" />
              </div>
            </div>
          </div>

          <!-- 右侧：FlatpakCN 本地服务一键安装 -->
          <div class="col-lg-4">
            <div class="card">
              <div class="card-header card-header-green">
                <h5 class="mb-0">安装 FlatpakCN 本地服务（可选）</h5>
              </div>
              <div class="card-body">
                <p>想在浏览器里图形化管理 Flatpak 应用？运行以下一键命令安装 FlatpakCN 本地服务（自动识别架构、注册开机自启）：</p>
                <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/install.sh | sudo sh" />
                <p>安装后访问 <a href="https://apps.flatpak.cn/">应用商店</a> 即可通过网页管理已安装应用。卸载请运行：</p>
                <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpakcn-service/-/git/raw/master/scripts/uninstall.sh | sudo sh" />
                <div class="alert alert-primary alert-opensource mb-0 mt-3" role="alert">
                  FlatpakCN 本地服务为开源软件，仅在本地监听，不会上传您的个人数据。源码仓库：<a href="https://cnb.cool/FlatpakCN/Flatpakcn-service" class="alert-link" target="_blank" rel="noopener">cnb.cool/FlatpakCN/Flatpakcn-service</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 发行版配置评论：通栏，移动端位于本地服务卡片之后 -->
        <div v-if="selectedDistro" class="row mt-4">
          <div class="col-12">
            <Comments target-type="distro" :target-key="selectedDistro.name.toLowerCase()" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CodeBlock from '../components/CodeBlock.vue'
import Comments from '../components/Comments.vue'
import { distroConfigs, distroIconMap } from '@/config/apps.js'
import { extractDistroCommands, buildMirrorCommand } from '../utils/distroSetup.js'

// 热门发行版快捷入口（图标均在 distroIconMap 中）
const POPULAR_DISTROS = ['Ubuntu', 'Fedora', 'Debian', 'Arch', 'Linux Mint', 'Deepin', 'Manjaro', 'openSUSE']

export default {
  name: 'Distro',
  components: {
    CodeBlock,
    Comments
  },
  setup() {
    const route = useRoute()
    const router = useRouter()
    const selectedDistro = ref(null)
    const distros = distroConfigs
    const popularDistros = POPULAR_DISTROS
    const dropdownOpen = ref(false)
    const dropdownRef = ref(null)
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
      // 未指定发行版时不默认选中
      return null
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
      selectedDistro.value = resolveDistro()
    })

    onMounted(() => {
      document.addEventListener('click', handleClickOutside)
      selectedDistro.value = resolveDistro()
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })

    function selectDistro(distro) {
      const name = distro.name.toLowerCase()
      if (route.params.distroName !== name) {
        router.push({ name: 'Distro', params: { distroName: name } })
      }
      closeDropdown()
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
      distros,
      popularDistros,
      guideSteps,
      guideNote,
      mirrorCmd,
      selectDistro,
      selectByName,
      getDistroIcon,
      dropdownOpen,
      dropdownRef,
      toggleDropdown,
      searchQuery,
      filteredDistros,
      searchInputRef
    }
  }
}
</script>

<style scoped>
/* 卡片边框由全局统一样式去除（无边框 + 阴影），此处只保留 header 配色 */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #00449e !important;
  color: #fff;
}

/* FlatpakCN 安装卡片：标题栏使用 Bootstrap success 主题色 */
.card-header-green {
  background-color: var(--bs-success) !important;
}

/* 开源提示 alert：更小的字体 */
.alert-opensource {
  font-size: 0.75rem;
}

pre {
  border-radius: 4px;
  overflow-x: auto;
}

.distro-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

/* ===== 热门发行版快捷入口 ===== */
.distro-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.85rem;
  border: 1px solid rgba(0, 68, 158, 0.18);
  border-radius: 999px;
  background: #fff;
  color: #37424f;
  font-size: 0.875rem;
  line-height: 1.5;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.distro-chip img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.distro-chip:hover {
  border-color: #00449e;
  color: #00449e;
  background: #f0f4ff;
}

.distro-chip.active {
  background: #00449e;
  border-color: #00449e;
  color: #fff;
  font-weight: 600;
}

/* ===== 步骤化指南 ===== */
.guide-steps {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.guide-step {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
}

.guide-step-num {
  width: 1.65rem;
  height: 1.65rem;
  border-radius: 50%;
  background: #00449e;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.guide-step-body {
  flex: 1;
  min-width: 0;
}

/* 步骤描述沿用指南内嵌 HTML 的原生排版 */
.guide-step-desc {
  line-height: 1.7;
  color: #212529;
  margin-bottom: 0.75rem;
}

.guide-step-desc :deep(p) {
  margin-bottom: 0.5rem;
}

.guide-step-desc :deep(p:last-child) {
  margin-bottom: 0;
}

.guide-step-desc :deep(a) {
  color: #00449e;
}

.guide-step-desc :deep(strong) {
  font-weight: 600;
}

/* 结尾说明（重启提示等） */
.guide-note {
  margin-top: 1.25rem;
  margin-left: calc(1.65rem + 0.75rem);
  line-height: 1.7;
  color: #37424f;
}

.guide-note :deep(a) {
  color: #00449e;
}

/* ===== 国内镜像加速提示卡 ===== */
.mirror-card {
  border: 1px solid rgba(0, 68, 158, 0.15);
  border-radius: 0.75rem;
  padding: 1rem 1.1rem;
  background: #f8fafd;
}

.mirror-icon {
  color: #f0a020;
  font-size: 1.05rem;
}

/* ===== 下拉选择 ===== */
.btn-distro-select {
  background-color: #fff;
  border: none;
  color: #333;
  min-height: 46px;
  box-shadow: 0 3px 14px rgba(0, 0, 0, 0.2);
}

.btn-distro-select:hover,
.btn-distro-select:focus,
.btn-distro-select:active,
.btn-distro-select:focus-visible {
  background-color: #f8f9fa;
  color: #333;
}

.btn-distro-select:focus,
.btn-distro-select:focus-visible {
  box-shadow: 0 0 0 0.2rem rgba(0, 68, 158, 0.25);
}

/* 下拉容器宽度（置于配置说明上方，不占满整行） */
.distro-select {
  max-width: 420px;
}

/* 下拉菜单 */
.distro-dropdown-menu {
  max-height: 320px;
  overflow-y: auto;
}

/* 搜索输入框 */
.dropdown-search {
  padding: 0.5rem 0.75rem 0.25rem;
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
  font-size: 0.85rem;
}

.search-wrapper input {
  padding-left: 1.9rem;
}

.dropdown-empty {
  padding: 0.5rem 0.75rem;
  text-align: center;
}

.distro-dropdown-menu .dropdown-item {
  cursor: pointer;
}

.distro-dropdown-menu .dropdown-item:hover {
  background-color: #f0f4ff;
  color: #00449e;
}

.distro-dropdown-menu .dropdown-item.active {
  background-color: #00449e;
  color: #fff;
}

.rotate-180 {
  transform: rotate(180deg);
  transition: transform 0.2s ease;
}
</style>
