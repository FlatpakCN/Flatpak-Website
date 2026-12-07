<template>
  <main class="home site-home">
    <div class="container-xl home-layout">
      <section class="card fp-panel home-hero" aria-labelledby="home-title">
        <div class="row g-4 align-items-center">
          <div class="col-lg-7">
            <h1 id="home-title">在 Linux 上安装<br>你需要的应用</h1>
            <p class="home-lead">Flatpak 让应用跨 Linux 发行版运行。为你的系统完成配置，就可以从应用商店搜索并安装应用。</p>
            <div class="d-flex flex-wrap gap-2">
              <RouterLink :to="{ name: 'Home', hash: '#quick-start' }" class="btn btn-primary fp-focus">
                开始配置 <i class="bi bi-arrow-down ms-1" aria-hidden="true"></i>
              </RouterLink>
              <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="btn btn-outline-primary fp-focus">
                浏览应用 <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <div class="col-lg-5 d-none d-lg-block">
            <div class="home-distros">
              <span class="fp-brand-mark home-distros__mark" aria-hidden="true"></span>
              <div class="home-distros__links">
                <RouterLink
                  v-for="distro in featuredDistros"
                  :key="distro.id"
                  :to="{ name: 'Distro', params: { distroName: distro.id } }"
                  class="home-distro fp-focus"
                  :aria-label="`${distro.name} 配置指南`"
                  :title="`${distro.name} 配置指南`"
                >
                  <img :src="distro.icon" alt="" width="28" height="28">
                  <span>{{ distro.name }}</span>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickStart />

      <section class="card fp-panel home-showcase p-3 p-md-4" aria-labelledby="showcase-title">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <h2 id="showcase-title" class="h4 mb-0">本周精选应用</h2>
          <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="btn btn-outline-primary fp-focus">
            前往应用商店 <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
          </a>
        </div>
        <AppShowcase />
      </section>

      <section aria-labelledby="developer-title">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
          <h2 id="developer-title" class="h4 mb-0">用 Flatpak 分发 Linux 应用</h2>
          <RouterLink to="/docs" class="btn btn-outline-primary fp-focus">
            开发者指南 <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
          </RouterLink>
        </div>
        <div class="row g-3">
          <div v-for="feature in features" :key="feature.title" class="col-12 col-sm-6 col-lg-3">
            <div class="card fp-panel h-100">
              <div class="card-body">
                <span class="feature-icon mb-3"><i :class="['bi', feature.icon]" aria-hidden="true"></i></span>
                <h3 class="h6 mb-2">{{ feature.title }}</h3>
                <p class="mb-0 small text-body-secondary" v-html="feature.desc"></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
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
.site-home {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
  color: var(--fp-ink);
  background-color: var(--fp-canvas);
}

.home-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  padding-block: clamp(0.875rem, 3vw, 2rem) clamp(2rem, 5vw, 4rem);
}

.site-home .home-hero {
  padding: clamp(1.125rem, 4vw, 3.5rem);
  background-color: var(--fp-tint);
}

.home-hero .btn {
  min-height: 2.75rem;
  align-content: center;
  font-weight: 600;
}

.home-hero h1 {
  font-size: clamp(1.875rem, 5vw, 3.625rem);
  font-weight: 700;
  line-height: 1.16;
}

.home-lead {
  max-width: 30em;
  margin-block: 0.875rem 1.25rem;
  color: var(--fp-muted);
  line-height: 1.65;
}

.home-distros {
  display: grid;
  place-items: center;
  gap: 1.25rem;
  padding: 1.5rem 1rem;
  background: var(--fp-surface);
  border: 1px solid var(--fp-border);
  border-radius: var(--fp-panel-radius);
}

.home-distros__mark {
  inline-size: 5.5rem;
  block-size: 5.5rem;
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

.feature-icon {
  display: inline-grid;
  place-items: center;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  font-size: 1.125rem;
  background: var(--fp-tint);
  color: var(--fp-accent);
  border-radius: var(--fp-control-radius);
}

</style>
