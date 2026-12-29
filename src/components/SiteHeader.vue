<template>
  <nav class="fp-navbar site-header" aria-label="网站导航">
    <div class="fp-shell site-header__inner">
      <NuxtLink class="site-header__brand fp-focus" to="/" aria-label="FlatpakCN 首页">
        <span class="site-header__brand-box" aria-hidden="true"><span class="fp-brand-mark"></span></span>
        <span>FlatpakCN</span>
      </NuxtLink>

      <div class="site-header__nav">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="site-header__link fp-focus"
          :class="{ 'is-active': isActive(item.to) }"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          <i :class="['bi', item.icon, 'md:d-none']" aria-hidden="true"></i>
          <span>{{ item.label }}</span>
        </NuxtLink>
      </div>

      <div class="site-header__actions">
        <button type="button" class="site-header__search fp-focus" aria-label="搜索应用与文档" aria-haspopup="dialog" @click="searchRef?.show()">
          <i class="bi bi-search" aria-hidden="true"></i>
          <span class="d-none md:d-inline">搜索应用与文档</span>
          <span class="md:d-none">搜索</span>
          <kbd class="fp-key" aria-hidden="true">{{ searchShortcut }}</kbd>
        </button>
        <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="site-header__store fp-key-button fp-focus">
          <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
          <span>应用商店</span>
        </a>
      </div>
    </div>
    <GlobalSearch ref="searchRef" />
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import GlobalSearch from './GlobalSearch.vue'

const route = useRoute()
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

function isActive(path) {
  return path === '/' ? route.path === path : route.path.startsWith(path)
}
</script>

<style scoped>
.site-header {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
  position: relative;
  z-index: 3;
}

.site-header__inner {
  min-height: var(--fp-nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(0.5rem, 2vw, 2rem);
}

.site-header__brand {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.65rem;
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

.site-header__nav {
  display: flex;
  align-self: stretch;
  align-items: stretch;
  gap: clamp(0.125rem, 1vw, 1rem);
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

.site-header__link:is(:hover, .is-active) {
  color: var(--fp-ink);
}

.site-header__link.is-active {
  font-weight: 670;
}

.site-header__link.is-active::after {
  content: '';
  position: absolute;
  height: 2px;
  inset: auto 0 -1px;
  background: var(--fp-accent);
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: var(--fp-space-1);
}

.site-header__search {
  display: inline-flex;
  align-items: center;
  gap: var(--fp-space-1);
  width: clamp(9rem, 16vw, 15rem);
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

.site-header__search:is(:hover, :focus-visible) {
  border-color: var(--fp-accent);
}

.site-header__search .fp-key {
  margin-inline-start: auto;
}

.site-header__store {
  font-size: 0.8125rem;
  white-space: nowrap;
}

@media (max-width: 1099.98px) {
  .site-header__search .fp-key {
    display: none;
  }
}

@media (max-width: 767.98px) {
  .site-header {
    order: 1;
    min-height: 0;
    padding-bottom: env(safe-area-inset-bottom, 0px);
    border-top: 1px solid var(--fp-border);
    border-bottom: 0;
  }

  .site-header__brand {
    display: none;
  }

  .site-header__inner {
    width: 100%;
    padding-inline: var(--fp-space-1);
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--fp-space-1);
  }

  .site-header__nav,
  .site-header__actions {
    display: contents;
  }

  .site-header__inner :is(.site-header__link, .site-header__search, .site-header__store) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--fp-space-1);
    width: auto;
    height: 100%;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: var(--fp-muted);
    font-size: 0.7rem;
    line-height: 1;
    outline-offset: -2px;
  }

  .site-header__inner .bi {
    font-size: 1rem;
  }

  .site-header__inner :is(.site-header__link, .site-header__search, .site-header__store):is(:hover, :active, .is-active) {
    color: var(--fp-accent);
    background: var(--fp-tint);
  }

  .site-header__link.is-active {
    font-weight: 600;
  }

  .site-header__link.is-active::after {
    inset: 0 calc(50% - 1rem) auto;
  }
}
</style>
