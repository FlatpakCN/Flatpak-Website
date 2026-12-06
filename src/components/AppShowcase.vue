<template>
  <div class="app-showcase">
    <!-- 加载中状态 -->
    <div v-if="loading" class="d-flex flex-wrap gap-3 mt-3">
      <div
        v-for="n in 7"
        :key="n"
        class="app-icon-placeholder"
      ></div>
    </div>

    <!-- 应用图标：底座式展示，悬浮上浮 -->
    <div v-else class="d-flex flex-wrap gap-3 mt-3">
      <a
        v-for="app in processedApps"
        :key="app.id"
        :href="app.link"
        target="_blank"
        rel="noopener"
        class="app-link fp-focus"
        :title="app.name"
        :aria-label="app.name"
      >
        <span class="app-icon-tile">
          <img
            :src="app.icon"
            alt=""
            loading="lazy"
            class="app-icon"
          >
        </span>
      </a>
    </div>
  </div>
</template>

<script>
import { featuredApps } from '../config/apps.js'

const API_URL = 'https://api.flatpak.cn/api/v2/app-picks/app-of-the-week/'

export default {
  name: 'AppShowcase',
  data() {
    return {
      apiApps: null,
      loading: true,
      error: false,
      staticApps: featuredApps
    }
  },
  computed: {
    processedApps() {
      // 优先使用 API 数据，降级到静态数据
      const apps = this.apiApps || this.staticApps

      // API 返回的数据已包含 icon URL，直接使用
      if (this.apiApps) {
        return this.apiApps.map(app => ({
          id: app.app_id,
          name: app.name,
          icon: app.icon,
          link: `https://apps.flatpak.cn/app/${app.app_id}`
        }))
      }

      // 静态数据：拼接 CDN URL
      const CDN_BASE_URL = 'https://cdn.assets.jumbotron.cn/flathub/app_assets'
      return apps.map(app => ({
        id: app.id,
        name: app.name,
        icon: `${CDN_BASE_URL}/${app.packageName}/icons/${app.packageName}.png`,
        link: `https://apps.flatpak.cn/app/${app.packageName}`
      }))
    }
  },
  async mounted() {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const json = await response.json()
      if (json.code === 0 && json.data && Array.isArray(json.data.apps)) {
        this.apiApps = json.data.apps
      } else {
        throw new Error('Invalid API response structure')
      }
    } catch (err) {
      console.warn('获取应用推荐失败，使用静态数据:', err.message)
      this.error = true
    } finally {
      this.loading = false
    }
  }
}
</script>

<style scoped>
.app-link {
  display: inline-block;
  text-decoration: none !important;
}

.app-link {
  border-radius: var(--fp-panel-radius);
}

.app-icon-tile,
.app-icon-placeholder {
  width: clamp(3rem, 8vw, 4rem);
  height: clamp(3rem, 8vw, 4rem);
  border-radius: var(--fp-panel-radius);
  background: var(--fp-canvas);
  border: 1px solid var(--fp-border);
}

.app-icon-tile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease;
}

.app-link:hover .app-icon-tile {
  background: var(--fp-tint);
}

.app-icon {
  width: 65%;
  height: 65%;
  object-fit: contain;
}

.app-icon-placeholder {
  animation: shimmer 1.5s ease-in-out infinite alternate;
}

@keyframes shimmer {
  to { background-color: var(--fp-tint); }
}

@media (prefers-reduced-motion: reduce) {
  .app-icon-placeholder {
    animation: none;
  }
}
</style>
