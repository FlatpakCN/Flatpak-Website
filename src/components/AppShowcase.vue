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
        class="app-link"
        :title="app.name"
        :aria-label="app.name"
      >
        <span class="app-icon-tile">
          <img
            :src="app.icon"
            :alt="app.name"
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

/* 图标底座：浅灰圆角方块衬托彩色图标，悬浮上浮 + 投影 */
.app-icon-tile {
  width: 72px;
  height: 72px;
  border-radius: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  border: 1px solid rgba(0, 68, 158, 0.06);
  transition: background-color 0.2s ease;
}

.app-link:hover .app-icon-tile {
  background: #fff;
}

.app-icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.app-icon-placeholder {
  width: 72px;
  height: 72px;
  border-radius: 1rem;
  background: linear-gradient(90deg, #e8ecf2 25%, #f2f5f9 50%, #e8ecf2 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
