<template>
  <section class="quickstart-section py-5">
    <div class="container">
      <div class="quickstart-card">
        <div class="qs-head text-center">
          <h2 class="h4 mb-1">四步开始使用 Flatpak</h2>
          <p class="text-body-secondary mb-0 small">选择你的发行版，把命令复制到终端执行即可</p>
        </div>

        <div class="row g-3 g-lg-4 qs-steps">
          <!-- 第一步：选择发行版 -->
          <div class="col-12 col-md-6">
            <div class="qs-step h-100">
              <div class="qs-step-head">
                <span class="qs-step-num">1</span>
                <span class="fw-bold">选择发行版</span>
              </div>
              <div ref="dropdownRef" class="dropdown w-100">
                <button
                  type="button"
                  class="btn qs-distro-btn w-100 d-flex align-items-center justify-content-between"
                  :class="{ 'is-open': dropdownOpen }"
                  @click="toggleDropdown"
                  aria-haspopup="listbox"
                  :aria-expanded="dropdownOpen"
                >
                  <span class="d-flex align-items-center overflow-hidden">
                    <img v-if="selectedIcon" :src="selectedIcon" :alt="selectedDistro.name" class="me-2 qs-distro-icon">
                    <span class="text-truncate">{{ selectedDistro.name }}</span>
                  </span>
                  <i class="bi bi-chevron-down" :class="{ 'rotate-180': dropdownOpen }"></i>
                </button>
                <ul class="dropdown-menu w-100 qs-distro-menu" :class="{ show: dropdownOpen }" role="listbox">
                  <li v-for="d in distros" :key="d.id">
                    <button
                      type="button"
                      class="dropdown-item d-flex align-items-center"
                      :class="{ active: selectedDistro.id === d.id }"
                      role="option"
                      :aria-selected="selectedDistro.id === d.id"
                      @click="selectDistro(d)"
                    >
                      <img v-if="getDistroIcon(d.name)" :src="getDistroIcon(d.name)" :alt="d.name" class="me-2 qs-distro-icon">
                      <span class="flex-grow-1 text-truncate">{{ d.name }}</span>
                      <i v-if="selectedDistro.id === d.id" class="bi bi-check2 ms-2"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 第二步：安装 Flatpak -->
          <div class="col-12 col-md-6">
            <div class="qs-step h-100">
              <div class="qs-step-head">
                <span class="qs-step-num">2</span>
                <span class="fw-bold">安装 Flatpak</span>
              </div>
              <div v-if="setup.builtin" class="qs-hint qs-hint-ok">
                <i class="bi bi-check-circle-fill me-1"></i>
                Flatpak 已预置，无需安装
              </div>
              <CodeBlock v-else-if="setup.installCmd" :code="setup.installCmd" />
              <div v-else class="qs-hint">
                <i class="bi bi-info-circle me-1"></i>
                安装方式特殊，见完整指南
              </div>
            </div>
          </div>

          <!-- 第三步：添加 Flathub 仓库（官方 .flatpakrepo，自带 GPG 密钥） -->
          <div class="col-12 col-md-6">
            <div class="qs-step h-100">
              <div class="qs-step-head">
                <span class="qs-step-num">3</span>
                <span class="fw-bold">添加 Flathub 仓库</span>
              </div>
              <CodeBlock v-if="setup.repoCmd" :code="setup.repoCmd" />
              <div v-else class="qs-hint">
                <i class="bi bi-info-circle me-1"></i>
                已预配置，详见完整指南
              </div>
            </div>
          </div>

          <!-- 第四步：切换国内镜像（可选） -->
          <div class="col-12 col-md-6">
            <div class="qs-step h-100">
              <div class="qs-step-head">
                <span class="qs-step-num">4</span>
                <span class="fw-bold">国内镜像加速</span>
                <span class="badge rounded-pill text-bg-light border ms-auto qs-optional">可选</span>
              </div>
              <CodeBlock :code="mirrorCmd" />
            </div>
          </div>
        </div>

        <div class="qs-foot d-flex flex-wrap align-items-center justify-content-center gap-3 mt-4">
          <span class="text-body-secondary small">
            <i class="bi bi-arrow-clockwise me-1"></i>完成设置后重启系统即可使用
          </span>
          <router-link
            :to="`/distro/${selectedDistro.name.toLowerCase()}`"
            class="btn btn-sm btn-outline-primary"
          >
            查看 {{ selectedDistro.name }} 完整指南 <i class="bi bi-arrow-right"></i>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import CodeBlock from './CodeBlock.vue'
import { distroConfigs, distroIconMap } from '@/config/apps.js'
import { extractDistroCommands, buildMirrorCommand } from '../utils/distroSetup.js'

export default {
  name: 'QuickStart',
  components: { CodeBlock },
  setup() {
    const distros = distroConfigs
    // 默认选中 Ubuntu：最常见发行版，打开即可复制命令
    const selected = ref(distros.find(d => d.name === 'Ubuntu') || distros[0])
    const dropdownOpen = ref(false)
    const dropdownRef = ref(null)

    const setup = computed(() => extractDistroCommands(selected.value.guide))

    /** 第四步命令：remote-modify 切换 flathub 下载地址到国内镜像 */
    const mirrorCmd = computed(() => buildMirrorCommand(setup.value.repoCmd))

    const selectedIcon = computed(() => getDistroIcon(selected.value.name))

    function getDistroIcon(name) {
      const iconName = distroIconMap[name]
      return iconName ? new URL(`../assets/distro/${iconName}`, import.meta.url).href : null
    }

    function selectDistro(d) {
      selected.value = d
      dropdownOpen.value = false
    }

    function toggleDropdown() {
      dropdownOpen.value = !dropdownOpen.value
    }

    function handleClickOutside(e) {
      if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
        dropdownOpen.value = false
      }
    }

    onMounted(() => document.addEventListener('click', handleClickOutside))
    onUnmounted(() => document.removeEventListener('click', handleClickOutside))

    return {
      distros,
      selectedDistro: selected,
      selectedIcon,
      setup,
      mirrorCmd,
      dropdownOpen,
      dropdownRef,
      selectDistro,
      toggleDropdown,
      getDistroIcon
    }
  }
}
</script>

<style scoped>
.quickstart-card {
  background: #fff;
  border: 1px solid rgba(0, 68, 158, 0.1);
  border-radius: 1rem;
  padding: 1.75rem 1.5rem 1.5rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

/* 步骤卡片：标题与卡片之间留出呼吸空间 */
.qs-steps {
  margin-top: 1.5rem;
}

.qs-step {
  background: #f8fafd;
  border: 1px solid rgba(0, 68, 158, 0.08);
  border-radius: 0.75rem;
  padding: 1rem 1rem 0.9rem;
}

.qs-step-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.qs-step-num {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: #00449e;
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* 发行版下拉按钮：与步骤卡片同底色，突出可点击 */
.qs-distro-btn {
  background: #fff;
  border: 1px solid rgba(0, 68, 158, 0.15);
  color: #212529;
  min-height: 44px;
  border-radius: 0.5rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.qs-distro-btn:hover,
.qs-distro-btn:focus,
.qs-distro-btn.is-open {
  border-color: #00449e;
  color: #00449e;
}

.qs-distro-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.qs-distro-menu {
  max-height: 300px;
  overflow-y: auto;
}

.rotate-180 {
  transform: rotate(180deg);
  transition: transform 0.2s ease;
}

/* 提示块（内置/特殊安装方式）：文案精简为单行 */
.qs-hint {
  border-radius: 0.5rem;
  padding: 0.7rem 0.85rem;
  font-size: 0.85rem;
  color: #566071;
  background: #eef1f6;
  min-height: 44px;
  display: flex;
  align-items: center;
  white-space: nowrap;
  overflow: hidden;
}

.qs-hint-ok {
  color: #0f5132;
  background: #e8f5ee;
}

/* 第四步：可选徽章 */
.qs-optional {
  font-size: 0.65rem;
  font-weight: 500;
  color: #6c757d;
}

/* 让步骤卡片内的 CodeBlock 贴合卡片内边距 */
.qs-step :deep(.code-input-group) {
  margin-bottom: 0;
}
</style>
