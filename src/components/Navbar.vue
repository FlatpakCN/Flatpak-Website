<template>
  <nav class="navbar navbar-expand-lg fp-navbar site-navbar" aria-label="网站导航">
    <div class="fp-shell site-navbar__inner">
      <RouterLink class="navbar-brand site-navbar__brand fp-focus" to="/" aria-label="FlatpakCN 首页">
        <span class="site-navbar__brand-box" aria-hidden="true"><span class="fp-brand-mark"></span></span>
        <span>FlatpakCN</span>
      </RouterLink>

      <button type="button" class="fp-icon-control fp-focus ms-auto d-lg-none" aria-label="搜索应用与文档" aria-haspopup="dialog" @click="openGlobalSearch">
        <i class="bi bi-search" aria-hidden="true"></i>
      </button>
      <button
        ref="menuButton"
        type="button"
        class="fp-icon-control fp-focus d-lg-none"
        aria-label="打开导航"
        aria-controls="site-mobile-navigation"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <i class="bi bi-list" aria-hidden="true"></i>
      </button>

      <ul class="site-navbar__nav d-none d-lg-flex list-unstyled mb-0">
        <li v-for="item in navItems" :key="item.to">
          <RouterLink
            :to="item.to"
            class="site-navbar__link fp-focus"
            :class="{ 'is-active': isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >{{ item.label }}</RouterLink>
        </li>
      </ul>

      <div class="site-navbar__actions d-none d-lg-flex">
        <button type="button" class="site-navbar__search fp-focus" aria-haspopup="dialog" @click="openGlobalSearch">
          <i class="bi bi-search" aria-hidden="true"></i>
          <span>搜索应用与文档</span>
          <kbd class="fp-key" aria-hidden="true">{{ searchShortcut }}</kbd>
        </button>
        <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="site-navbar__store fp-key-button fp-focus">
          应用商店 <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
        </a>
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
          <button type="button" class="btn-close" aria-label="关闭导航" @click="dismissMenu"></button>
        </div>
        <div class="sidebar-links">
          <button type="button" class="sidebar-link fp-focus" aria-haspopup="dialog" @click="openGlobalSearch">
            <i class="bi bi-search" aria-hidden="true"></i>搜索应用与文档
          </button>
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="sidebar-link fp-focus"
            :class="{ 'is-active': isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            @click="closeMenu"
          >
            <i :class="['bi', item.icon]" aria-hidden="true"></i>{{ item.label }}
          </RouterLink>
          <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="sidebar-link fp-focus" @click="closeMenu">
            <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>应用商店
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
const searchShortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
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
  padding-block: 0;
}

.site-navbar__inner {
  min-height: var(--fp-nav-height);
  display: flex;
  align-items: center;
  gap: var(--fp-space-1);
}

.site-navbar__brand {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.65rem;
  margin-right: 0;
  padding-block: 0;
  color: var(--fp-ink);
  text-decoration: none;
  font-size: 1.125rem;
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.12;
}

.site-navbar__brand-box {
  width: 2.375rem;
  height: 2.375rem;
  display: grid;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--fp-brand) 78%, #302822);
  border-radius: 5px;
  background: var(--fp-brand);
  box-shadow: inset 0 1px #ffffff34;
}

.site-navbar__brand-box .fp-brand-mark {
  background: #fff6e5;
  width: 1.625rem;
  height: 1.625rem;
}

.site-navbar__nav {
  align-self: stretch;
  align-items: stretch;
  gap: clamp(0.125rem, 1vw, 1rem);
}

.site-navbar__nav li {
  display: flex;
}

.site-navbar__link {
  position: relative;
  display: grid;
  place-items: center;
  padding-inline: clamp(0.375rem, 0.9vw, 0.875rem);
  color: var(--fp-muted);
  text-decoration: none;
  white-space: nowrap;
  font-size: 0.875rem;
}

.site-navbar__link:is(:hover, .is-active) {
  color: var(--fp-ink);
}

.site-navbar__link:focus-visible {
  outline-offset: -2px;
}

.site-navbar__link.is-active {
  font-weight: 670;
}

.site-navbar__link.is-active::after {
  content: '';
  position: absolute;
  height: 2px;
  inset: auto 0 -1px;
  background: var(--fp-accent);
}

.site-navbar__actions {
  justify-self: end;
  align-items: center;
  gap: var(--fp-space-1);
}

.site-navbar__search {
  display: inline-flex;
  align-items: center;
  gap: var(--fp-space-1);
  width: clamp(12rem, 16vw, 15rem);
  min-height: 2.25rem;
  padding-inline: 0.625rem;
  border: 1px solid var(--fp-rule);
  border-radius: var(--fp-control-radius);
  background: var(--fp-surface);
  box-shadow: inset 0 1px 2px color-mix(in srgb, var(--fp-ink) 7%, transparent);
  color: var(--fp-muted);
  font-size: 0.8125rem;
  white-space: nowrap;
}

.site-navbar__search:hover {
  border-color: var(--fp-accent);
  color: var(--fp-accent);
}

.site-navbar__search .fp-key {
  margin-inline-start: auto;
}

.site-navbar__store {
  color: var(--fp-muted);
  font-size: 0.8125rem;
  white-space: nowrap;
}

.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(30, 22, 16, 0.5);
  z-index: 1040;
}

.sidebar-menu {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(100%, 22rem);
  overflow-y: auto;
  background: var(--fp-surface);
  color: var(--fp-ink);
  border-left: 1px solid var(--fp-rule);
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
  min-height: var(--fp-nav-height);
  padding: var(--fp-space-2) var(--fp-space-3);
  border-bottom: 1px solid var(--fp-border);
}

.sidebar-links {
  display: grid;
  padding: var(--fp-space-2) var(--fp-space-3);
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: var(--fp-space-2);
  min-height: 2.75rem;
  padding-inline: var(--fp-space-2);
  border: 0;
  background: transparent;
  color: var(--fp-muted);
  text-align: start;
  text-decoration: none;
  transition: background-color var(--fp-motion), color var(--fp-motion);
}

.sidebar-link + .sidebar-link {
  border-top: 1px solid var(--fp-guide);
}

.sidebar-link:focus-visible {
  outline-offset: -2px;
}

.sidebar-link:is(:hover, .is-active) {
  background-color: var(--fp-tint);
  color: var(--fp-accent);
}

.sidebar-link.is-active {
  font-weight: 650;
  box-shadow: inset 2px 0 var(--fp-accent);
}

@media (min-width: 992px) {
  .site-navbar__inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: clamp(0.5rem, 2vw, 2rem);
  }

  .site-navbar__brand {
    justify-self: start;
  }
}

@media (max-width: 991.98px) {
  .site-navbar {
    --fp-nav-height: 3.75rem;
  }

  .site-navbar__brand {
    font-size: 1rem;
  }

  .site-navbar__brand-box {
    width: 2.125rem;
    height: 2.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidebar-menu {
    transition: none;
  }
}
</style>
