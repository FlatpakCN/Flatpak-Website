<template>
  <nav class="navbar navbar-expand-lg fp-navbar site-navbar" aria-label="网站导航">
    <div class="container-xl">
      <RouterLink class="navbar-brand d-flex align-items-center gap-2 fw-bold fp-focus" to="/" aria-label="Flatpak 首页">
        <span class="fp-brand-mark" aria-hidden="true"></span>
        Flatpak
      </RouterLink>

      <button type="button" class="btn nav-icon fp-focus ms-auto d-lg-none" aria-label="搜索应用" @click="openGlobalSearch">
        <i class="bi bi-search" aria-hidden="true"></i>
      </button>
      <button
        ref="menuButton"
        type="button"
        class="btn nav-icon fp-focus d-lg-none"
        aria-label="打开导航"
        aria-controls="site-mobile-navigation"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <i class="bi bi-list" aria-hidden="true"></i>
      </button>

      <div class="d-none d-lg-flex align-items-center gap-2 ms-auto">
        <ul class="navbar-nav flex-row align-items-center gap-1">
          <li v-for="item in navItems" :key="item.to" class="nav-item">
            <!-- 图标写法与应用商店（Flatpak-Apps）桌面导航一致：leading 图标 + gap-2 -->
            <RouterLink :to="item.to" class="nav-link fp-focus px-3 d-flex align-items-center gap-2" :class="{ active: isActive(item.to) }">
              <i :class="['bi', item.icon]" aria-hidden="true"></i>{{ item.label }}
            </RouterLink>
          </li>
        </ul>
        <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="nav-link fp-focus px-3 py-2">
          应用商店 <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
        </a>
        <button type="button" class="btn nav-icon fp-focus" aria-label="搜索应用" title="搜索应用（Ctrl/⌘+K）" @click="openGlobalSearch">
          <i class="bi bi-search" aria-hidden="true"></i>
        </button>
      </div>

      <GlobalSearch ref="globalSearchRef" />

      <div v-if="menuOpen" class="sidebar-backdrop d-lg-none" @click="dismissMenu"></div>
      <div
        id="site-mobile-navigation"
        class="sidebar-menu d-lg-none"
        :class="{ 'sidebar-open': menuOpen }"
        :inert="!menuOpen"
        @keydown.esc="dismissMenu"
      >
        <div class="sidebar-header">
          <span class="fw-semibold">导航菜单</span>
          <button type="button" class="btn nav-icon fp-focus" aria-label="关闭导航" @click="dismissMenu">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
        <div class="d-grid gap-1 p-3">
          <button type="button" class="btn nav-link fp-focus text-start p-2" @click="openGlobalSearch">
            <i class="bi bi-search me-2" aria-hidden="true"></i>搜索应用
          </button>
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link fp-focus p-2"
            :class="{ active: isActive(item.to) }"
            @click="closeMenu"
          >
            <i :class="['bi', item.icon, 'me-2']" aria-hidden="true"></i>{{ item.label }}
          </RouterLink>
          <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="nav-link fp-focus p-2" @click="closeMenu">
            <i class="bi bi-box-arrow-up-right me-2" aria-hidden="true"></i>应用商店
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import GlobalSearch from './GlobalSearch.vue'

const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref(null)
const globalSearchRef = ref(null)
const navItems = [
  { to: '/', label: '首页', icon: 'bi-house' },
  { to: '/distro', label: '配置', icon: 'bi-gear' },
  { to: '/docs', label: '文档', icon: 'bi-book' }
]

function closeMenu() {
  menuOpen.value = false
}

function dismissMenu() {
  closeMenu()
  menuButton.value?.focus()
}

function openGlobalSearch() {
  closeMenu()
  globalSearchRef.value?.show()
}

function isActive(path) {
  return path === '/' ? route.path === path : route.path.startsWith(path)
}

watch(() => route.path, closeMenu)
</script>

<style scoped>
.site-navbar {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
}

.nav-icon {
  display: inline-grid;
  place-items: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0.25rem;
  color: var(--fp-muted);
  font-size: 1.125rem;
}

.nav-icon:hover {
  color: var(--fp-accent);
  background: var(--fp-tint);
}

.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}

.sidebar-menu {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(100%, 22rem);
  overflow-y: auto;
  background: var(--fp-surface);
  color: var(--fp-ink);
  border-left: 1px solid var(--fp-border);
  z-index: 1050;
  visibility: hidden;
  transform: translateX(100%);
  transition: transform 0.2s ease, visibility 0.2s;
}

.sidebar-open {
  visibility: visible;
  transform: translateX(0);
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.625rem 1rem;
  border-bottom: 1px solid var(--fp-border);
}

@media (prefers-reduced-motion: reduce) {
  .sidebar-menu {
    transition: none;
  }
}
</style>
