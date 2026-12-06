<template>
  <section id="quick-start" class="quickstart-section" aria-labelledby="quick-start-title" tabindex="-1">
    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
      <div>
        <h2 id="quick-start-title" class="h4 mb-1">开始使用 Flatpak</h2>
        <p class="text-body-secondary mb-0">选择发行版，将命令复制到终端执行。</p>
      </div>
      <RouterLink to="/distro" class="btn btn-outline-primary fp-focus">
        查看全部发行版 <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
      </RouterLink>
    </div>

    <div class="card fp-panel p-3 p-md-4">
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <div class="qs-step h-100">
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
            <CodeBlock v-else-if="setup.installCmd" :key="setup.installCmd" :code="setup.installCmd" />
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
            <CodeBlock v-if="setup.repoCmd" :key="setup.repoCmd" :code="setup.repoCmd" />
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
              <span class="badge text-body-secondary bg-body border ms-auto">可选</span>
            </div>
            <CodeBlock :key="mirrorCmd" :code="mirrorCmd" />
          </div>
        </div>
      </div>

      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3">
        <span class="text-body-secondary small">
          <i class="bi bi-arrow-clockwise me-1"></i>完成设置后重启系统即可使用
        </span>
        <router-link
          :to="`/distro/${selectedDistro.name.toLowerCase()}`"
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

.qs-step {
  min-width: 0;
  padding: 0.875rem;
  background: var(--fp-canvas);
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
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
  border-radius: 50%;
  background: var(--fp-tint);
  color: var(--fp-accent);
  font-size: 0.8125rem;
  font-weight: 700;
}

.form-select {
  min-height: 2.75rem;
  border-color: var(--fp-border);
  border-radius: var(--fp-control-radius);
  background-color: var(--fp-surface);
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
