<template>
  <main class="site-home">
    <div class="fp-shell home-layout">
      <section class="card home-hero fp-lattice" aria-labelledby="home-title">
        <div class="row g-7 align-items-center">
          <div class="lg:col-7">
            <h1 id="home-title">在 Linux 上安装<br>你需要的应用</h1>
            <p class="home-lead">{{ homeIntro }}</p>
            <div class="d-flex flex-wrap gap-3">
              <a href="#quick-start" class="btn btn-solid theme-primary fp-focus">
                开始配置 <i class="bi bi-arrow-down ms-1" aria-hidden="true"></i>
              </a>
              <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="btn btn-outline theme-primary fp-focus">
                浏览应用 <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <div class="lg:col-5 d-none lg:d-block">
            <div class="card home-distros fp-lattice">
              <span class="fp-brand-mark home-distros__mark" aria-hidden="true"></span>
              <div class="home-distros__links">
                <NuxtLink
                  v-for="distro in featuredDistros"
                  :key="distro.id"
                  :to="{ name: 'Distro', params: { distroName: distro.id } }"
                  class="home-distro fp-focus"
                  :aria-label="`${distro.name} 配置指南`"
                  :title="`${distro.name} 配置指南`"
                >
                  <img :src="distro.icon" alt="" width="28" height="28">
                  <span>{{ distro.name }}</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside class="alert theme-secondary mb-0 home-guide" aria-label="新用户引导">
        <i class="bi bi-compass home-guide__icon" aria-hidden="true"></i>
        <span><strong>还没安装 Linux？</strong>访问 <a class="alert-link" href="https://getdesk.top" target="_blank" rel="noopener">getdesk.top</a> 挑选一款心仪的发行版。</span>
      </aside>

      <QuickStart />

      <section aria-labelledby="showcase-title">
        <div class="fp-section-head">
          <h2 id="showcase-title">本周精选应用</h2>
          <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="fp-section-link fp-focus">
            前往应用商店 <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
          </a>
        </div>
        <div class="card home-showcase fp-lattice">
          <AppShowcase />
        </div>
      </section>

      <section aria-labelledby="developer-title">
        <div class="fp-section-head">
          <h2 id="developer-title">用 Flatpak 分发 Linux 应用</h2>
          <NuxtLink to="/docs" class="fp-section-link fp-focus">
            开发者指南 <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </NuxtLink>
        </div>
        <div class="card feature-grid fp-lattice fp-lattice--cells">
          <div v-for="feature in features" :key="feature.title" class="feature-cell fp-cell">
            <span class="feature-icon"><i :class="['bi', feature.icon]" aria-hidden="true"></i></span>
            <h3>{{ feature.title }}</h3>
            <p v-html="feature.desc"></p>
          </div>
        </div>
      </section>
      <section aria-labelledby="questions-title">
        <div class="fp-section-head">
          <h2 id="questions-title">Flatpak 常见问题</h2>
          <NuxtLink to="/docs" class="fp-section-link fp-focus">中文文档 <i class="bi bi-arrow-right" aria-hidden="true"></i></NuxtLink>
        </div>
        <div class="accordion accordion-flush home-questions">
          <details v-for="item in homeQuestions" :key="item.path" class="accordion-item">
            <summary class="accordion-header fw-semibold">
              {{ item.question }}
              <i class="accordion-icon bi bi-chevron-down" aria-hidden="true"></i>
            </summary>
            <div class="accordion-body">
              <p>{{ item.answer }}</p>
              <NuxtLink :to="item.path" class="fp-section-link fp-focus">{{ item.label }}</NuxtLink>
            </div>
          </details>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
definePageMeta({ name: 'Home' })
useSiteMeta('home')

import { homeIntro, homeQuestions } from '../config/home.js'
import AppShowcase from '../components/AppShowcase.vue'
import QuickStart from '../components/QuickStart.vue'
import ubuntuIcon from '../assets/distro/ubuntu.svg'
import fedoraIcon from '../assets/distro/fedora.svg'
import debianIcon from '../assets/distro/debian.svg'
import deepinIcon from '../assets/distro/deepin.svg'

const featuredDistros = [
  { id: 'ubuntu', name: 'Ubuntu', icon: ubuntuIcon },
  { id: 'fedora', name: 'Fedora', icon: fedoraIcon },
  { id: 'debian', name: 'Debian', icon: debianIcon },
  { id: 'deepin', name: 'deepin', icon: deepinIcon }
]

const features = [
  { icon: 'bi-box-seam', title: '一次构建，适配所有发行版', desc: '一次打包即可面向多种 Linux 发行版发布。' },
  { icon: 'bi-layers', title: '一致的运行环境', desc: '使用一致的运行时环境开发和测试应用。' },
  { icon: 'bi-tools', title: '简易的构建工具', desc: '构建工具简单易用，并配有完整的<a href="/docs" class="text-decoration-none fw-medium">文档说明</a>。' },
  { icon: 'bi-shop', title: '便捷的分发方式', desc: '通过 Flathub，让您的应用触达日益增长的 Flatpak 用户群体。' },
  { icon: 'bi-shield-check', title: '稳定的运行时环境', desc: '运行时环境提供了可依赖的通用库平台。' },
  { icon: 'bi-diagram-3', title: '完全掌控依赖项', desc: '轻松地将自有库打包到应用中，互不干扰。' },
  { icon: 'bi-arrow-repeat', title: '面向未来的构建', desc: 'Flatpak 应用可持续兼容新版 Linux 发行版。' },
  { icon: 'bi-people', title: '独立的开源项目', desc: '由独立社区开发，不绑定任何单一厂商。' }
]
</script>

<style scoped>
.home-questions {
  --bs-accordion-padding-x: 0;
  --bs-accordion-bg: transparent;
  --bs-accordion-btn-bg: transparent;
  --bs-accordion-active-bg: transparent;
  --bs-accordion-border-color: var(--fp-border);
  --bs-accordion-btn-color: var(--fp-ink);
  --bs-accordion-active-color: var(--fp-accent);
  border-top: 1px solid var(--fp-border);
}

.home-questions p {
  max-width: 48rem;
  color: var(--fp-muted);
  line-height: 1.75;
  margin-bottom: .5rem;
}

.site-home {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
  color: var(--fp-ink);
}

.home-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.625rem, 2.8vw, 2.5rem);
}

.home-hero {
  padding: clamp(1.25rem, 4vw, 3.25rem);
  background: var(--fp-plate);
}

.home-hero h1 {
  margin: 0;
  color: var(--fp-ink);
  font-size: clamp(1.75rem, 4.2vw, 3.25rem);
  font-weight: 720;
  letter-spacing: -0.04em;
  line-height: 1.12;
}

.home-hero .btn {
  min-height: 2.75rem;
  align-content: center;
  font-weight: 600;
}

.home-lead {
  max-width: 30em;
  margin-block: 0.875rem 1.25rem;
  color: var(--fp-muted);
  font-size: 1.0625rem;
  line-height: 1.65;
}

.home-guide {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem 0.625rem;
  padding: 0.8125rem 1rem;
  background: var(--fp-surface);
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
  color: var(--fp-muted);
  font-size: 0.875rem;
  line-height: 1.6;
}

.home-guide__icon {
  flex: none;
  color: var(--fp-accent);
  font-size: 1rem;
}

.home-guide strong {
  color: var(--fp-ink);
  font-weight: 650;
}

.home-guide a {
  color: var(--fp-accent);
  font-weight: 650;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.home-guide a:hover {
  color: var(--fp-brand-hover);
}

.home-distros {
  display: grid;
  place-items: center;
  gap: 1.25rem;
  padding: 1.5rem 1rem;
  background: var(--fp-surface);
}

.home-distros__mark {
  inline-size: 4.5rem;
  block-size: 4.5rem;
}

.home-distros__links {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.375rem;
}

.home-distro {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5625rem 0.125rem;
  color: var(--fp-muted);
  text-decoration: none;
  font-size: 0.8125rem;
  border-radius: var(--fp-control-radius);
}

.home-distro:hover {
  color: var(--fp-accent);
  background-color: var(--fp-tint);
}

.home-showcase {
  padding: clamp(1rem, 2.4vw, 1.5rem);
}

.feature-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 576px) {
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .feature-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.feature-cell {
  padding: clamp(1rem, 2vw, 1.375rem);
}

.feature-cell h3 {
  margin: 0 0 0.25rem;
  color: var(--fp-ink);
  font-size: 0.9375rem;
  font-weight: 680;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.feature-cell p {
  margin: 0;
  color: var(--fp-muted);
  font-size: 0.8125rem;
  line-height: 1.55;
}

.feature-icon {
  display: inline-grid;
  place-items: center;
  inline-size: 2.25rem;
  block-size: 2.25rem;
  margin-bottom: 0.75rem;
  font-size: 1rem;
  background: var(--fp-tint);
  color: var(--fp-accent);
  border-radius: var(--fp-control-radius);
}
</style>
