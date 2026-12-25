<template>
  <section id="quick-start" class="quickstart-section" aria-labelledby="quick-start-title" tabindex="-1">
    <div class="fp-section-head">
      <div>
        <h2 id="quick-start-title">开始使用 Flatpak</h2>
        <p>选择发行版，将命令复制到终端执行。</p>
      </div>
      <RouterLink to="/distro" class="fp-section-link fp-focus">
        查看全部发行版 <i class="bi bi-arrow-right" aria-hidden="true"></i>
      </RouterLink>
    </div>

    <div class="quickstart-panel fp-lattice">
      <div class="quickstart-grid">
        <div class="qs-step">
          <label class="qs-step-head fw-semibold" for="quick-start-distro">
            <span class="qs-step-num" aria-hidden="true">1</span>
            选择发行版
          </label>
          <select id="quick-start-distro" v-model="selectedDistro" class="form-select fp-focus">
            <option v-for="distro in distros" :key="distro.name" :value="distro">
              {{ distro.name }}
            </option>
          </select>
        </div>

        <!-- 第二步：安装 Flatpak -->
        <div class="qs-step">
          <div class="qs-step-head fw-semibold">
            <span class="qs-step-num">2</span>
            安装 Flatpak
          </div>
          <div v-if="setup.builtin" class="qs-hint qs-hint-ok">
            <i class="bi bi-check-circle-fill me-1"></i>
            Flatpak 已预置，无需安装
          </div>
          <CodeBlock v-else-if="setup.installCmd" :key="setup.installCmd" :code="setup.installCmd" />
          <div v-else class="qs-hint">
            <i class="bi bi-info-circle me-1"></i>
            安装方式特殊，见完整指南
          </div>
        </div>

        <!-- 第三步：添加 Flathub 仓库（官方 .flatpakrepo，自带 GPG 密钥） -->
        <div class="qs-step">
          <div class="qs-step-head fw-semibold">
            <span class="qs-step-num">3</span>
            添加 Flathub 仓库
          </div>
          <CodeBlock v-if="setup.repoCmd" :key="setup.repoCmd" :code="setup.repoCmd" />
          <div v-else class="qs-hint">
            <i class="bi bi-info-circle me-1"></i>
            已预配置，详见完整指南
          </div>
        </div>

        <!-- 第四步：切换国内镜像（可选） -->
        <div class="qs-step">
          <div class="qs-step-head fw-semibold">
            <span class="qs-step-num">4</span>
            国内镜像加速
            <span class="fp-key ms-auto fw-normal">可选</span>
          </div>
          <CodeBlock :key="mirrorCmd" :code="mirrorCmd" />
        </div>
      </div>

      <div class="quickstart-footer d-flex flex-wrap align-items-center justify-content-between gap-2">
        <span class="text-body-secondary small">
          <i class="bi bi-arrow-clockwise me-1"></i>完成设置后重启系统即可使用
        </span>
        <router-link
          :to="`/distro/${distroSlug(selectedDistro.name)}`"
          class="btn btn-sm btn-outline-primary fp-focus"
        >
          查看 {{ selectedDistro.name }} 完整指南 <i class="bi bi-arrow-right"></i>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import CodeBlock from './CodeBlock.vue'
import { distroConfigs } from '@/config/apps.js'
import { extractDistroCommands, buildMirrorCommand } from '../utils/distroSetup.js'
import { distroSlug } from '../utils/distroSlug.js'

const distros = distroConfigs
const selectedDistro = ref(distros.find(distro => distro.name === 'Ubuntu') || distros[0])
const setup = computed(() => extractDistroCommands(selectedDistro.value.guide))
const mirrorCmd = computed(() => buildMirrorCommand(setup.value.repoCmd))
</script>

<style scoped>
.quickstart-section {
  scroll-margin-block-start: 1rem;
}

.quickstart-section:focus-visible {
  outline: 2px solid var(--fp-accent);
  outline-offset: 4px;
}

.quickstart-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1px;
  background: var(--fp-cell-line);
}

@media (min-width: 768px) {
  .quickstart-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.qs-step,
.quickstart-footer {
  padding: clamp(1rem, 2.4vw, 1.5rem);
}

.qs-step {
  min-width: 0;
  background: var(--fp-surface);
}

.quickstart-footer {
  border-top: 1px solid var(--fp-cell-line);
  padding-block: var(--fp-space-2);
}

.qs-step-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.qs-step-num {
  display: inline-grid;
  place-items: center;
  flex: 0 0 1.5rem;
  height: 1.5rem;
  border-radius: 3px;
  background: var(--fp-tint);
  color: var(--fp-accent);
  font-size: 0.8125rem;
  font-weight: 700;
}

.form-select {
  min-height: 2.75rem;
  border-color: var(--fp-border);
  border-radius: var(--fp-control-radius);
  background-color: var(--fp-canvas);
}

.qs-hint {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  min-height: 2.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--fp-control-radius);
  color: var(--fp-muted);
  background-color: var(--fp-surface);
  font-size: 0.875rem;
}

.qs-hint-ok {
  background-color: var(--bs-success-bg-subtle);
  color: var(--bs-success-text-emphasis);
}

.qs-step :deep(.code-input-group) {
  margin-bottom: 0;
}
</style>
