<template>
  <nav class="navbar fp-navbar site-header" aria-label="网站导航">
    <div class="fp-shell site-header__inner">
      <NuxtLink class="navbar-brand site-header__brand fp-focus" to="/" aria-label="FlatpakCN 首页">
        <span class="site-header__brand-box" aria-hidden="true"><span class="fp-brand-mark"></span></span>
        <span>FlatpakCN</span>
      </NuxtLink>

      <button type="button" class="btn btn-icon btn-outline theme-secondary fp-icon-control site-header__mobile fp-focus ms-auto" aria-label="搜索应用与文档" aria-haspopup="dialog" @click="openSearch">
        <i class="bi bi-search" aria-hidden="true"></i>
      </button>
      <button
        data-bs-toggle="drawer"
        data-bs-target="#site-mobile-navigation"
        aria-haspopup="dialog"
        type="button"
        class="btn btn-icon btn-outline theme-secondary fp-icon-control site-header__mobile fp-focus"
        aria-label="打开导航"
        aria-controls="site-mobile-navigation"
      >
        <i class="bi bi-list" aria-hidden="true"></i>
      </button>

      <ul class="nav nav-underline site-header__nav d-none lg:d-flex mb-0">
        <li class="nav-item" v-for="item in navItems" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="nav-link site-header__link fp-focus"
            :class="{ active: isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >{{ item.label }}</NuxtLink>
        </li>
      </ul>

      <div class="site-header__actions d-none lg:d-flex">
        <button type="button" class="btn btn-outline theme-secondary site-header__search fp-focus" aria-haspopup="dialog" @click="openSearch">
          <i class="bi bi-search" aria-hidden="true"></i>
          <span>搜索应用与文档</span>
          <kbd class="fp-key" aria-hidden="true">{{ searchShortcut }}</kbd>
        </button>
        <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="btn btn-outline theme-secondary site-header__store fp-key-button fp-focus">
          应用商店 <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>

      <GlobalSearch ref="searchRef" />

      <dialog
        id="site-mobile-navigation"
        ref="navigation"
        class="drawer drawer-end sidebar-menu"
        aria-labelledby="navigation-title"
      >
        <div class="drawer-header sidebar-header">
          <h2 id="navigation-title" class="drawer-title">导航菜单</h2>
          <button type="button" class="btn-close" aria-label="关闭导航" data-bs-dismiss="drawer"></button>
        </div>
        <div class="drawer-body list-group list-group-flush sidebar-links">
          <button type="button" class="list-group-item list-group-item-action sidebar-link fp-focus" aria-haspopup="dialog" @click="openSearch">
            <i class="bi bi-search" aria-hidden="true"></i>搜索应用与文档
          </button>
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="list-group-item list-group-item-action sidebar-link fp-focus"
            :class="{ active: isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            @click="closeMenu"
          >
            <i :class="['bi', item.icon]" aria-hidden="true"></i>{{ item.label }}
          </NuxtLink>
          <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="list-group-item list-group-item-action sidebar-link fp-focus" @click="closeMenu">
            <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>应用商店
          </a>
        </div>
      </dialog>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue'
import GlobalSearch from './GlobalSearch.vue'

const route = useRoute()
const navigation = ref(null)
const drawer = useBootstrap('Drawer', navigation)
const searchRef = ref(null)

const searchShortcut = ref('Ctrl K')
onMounted(() => {
  if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) searchShortcut.value = '⌘ K'
})

const navItems = [
  { to: '/', label: '首页', icon: 'bi-house' },
  { to: '/distro', label: '配置', icon: 'bi-gear' },
  { to: '/docs', label: '文档', icon: 'bi-book' }
]

function closeMenu() {
  return drawer.value?.hide()
}

async function openSearch() {
  await closeMenu()
  searchRef.value?.show()
}

onMounted(() => {
  const desktop = window.matchMedia('(min-width: 1024px)')
  desktop.addEventListener('change', closeMenu)
  onBeforeUnmount(() => desktop.removeEventListener('change', closeMenu))
})

function isActive(path) {
  return path === '/' ? route.path === path : route.path.startsWith(path)
}

watch(() => route.path, closeMenu)
</script>

<style scoped>
.site-header {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
  padding-block: 0;
}

.site-header__inner {
  min-height: var(--fp-nav-height);
  display: flex;
  align-items: center;
  gap: var(--fp-space-1);
}

.site-header__brand {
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

.site-header__brand-box {
  width: 2.375rem;
  height: 2.375rem;
  display: grid;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--fp-brand) 78%, #302822);
  border-radius: 5px;
  background: var(--fp-brand);
  box-shadow: inset 0 1px #ffffff34;
}

.site-header__brand-box .fp-brand-mark {
  background: #fff6e5;
  width: 1.625rem;
  height: 1.625rem;
}

/* 移动端图标按钮：用组件自有样式控制隐藏，避免未分层样式覆盖 Bootstrap 6 分层工具类 */
.site-header__mobile {
  display: inline-flex;
}

@media (min-width: 1024px) {
  .site-header__mobile {
    display: none;
  }
}

.site-header__nav {
  --bs-nav-link-active-bg: transparent;
  --bs-nav-link-hover-bg: transparent;
  align-self: stretch;
  align-items: stretch;
  gap: clamp(0.125rem, 1vw, 1rem);
}

.site-header__nav li {
  display: flex;
}

.site-header__link {
  position: relative;
  display: grid;
  place-items: center;
  padding-inline: clamp(0.375rem, 0.9vw, 0.875rem);
  color: var(--fp-muted);
  text-decoration: none;
  white-space: nowrap;
  font-size: 0.875rem;
}

.site-header__link:is(:hover, .active) {
  color: var(--fp-ink);
}

.site-header__link:focus-visible {
  outline-offset: -2px;
}

.site-header__link.active {
  background: transparent;
  border-radius: 0;
  font-weight: 670;
  border-block-end-color: var(--fp-accent);
}

.site-header__actions {
  justify-self: end;
  align-items: center;
  gap: var(--fp-space-1);
}

.site-header__search {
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

.site-header__search:hover {
  border-color: var(--fp-accent);
  color: var(--fp-accent);
}

.site-header__search .fp-key {
  margin-inline-start: auto;
}

.site-header__store {
  color: var(--fp-muted);
  font-size: 0.8125rem;
  white-space: nowrap;
}

.sidebar-menu {
  --bs-drawer-inset: 0;
  --bs-drawer-border-radius: 0;
  --bs-drawer-backdrop-bg: rgba(30, 22, 16, 0.5);
  --bs-drawer-backdrop-blur: 0;
  --bs-drawer-width: min(100%, 22rem);
  --bs-drawer-bg: var(--fp-surface);
  --bs-drawer-color: var(--fp-ink);
  --bs-drawer-border-color: var(--fp-rule);
}

.drawer-title {
  font-size: 1rem;
  font-weight: 600;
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
  gap: 0;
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

.sidebar-link:is(:hover, .active) {
  background-color: var(--fp-tint);
  color: var(--fp-accent);
}

.sidebar-link.active {
  font-weight: 650;
  box-shadow: inset 2px 0 var(--fp-accent);
}

@media (min-width: 1024px) {
  .site-header__inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: clamp(0.5rem, 2vw, 2rem);
  }

  .site-header__brand {
    justify-self: start;
  }
}

@media (max-width: 1023.98px) {
  .site-header__brand {
    font-size: 1rem;
  }

  .site-header__brand-box {
    width: 2.125rem;
    height: 2.125rem;
  }
}

</style>
