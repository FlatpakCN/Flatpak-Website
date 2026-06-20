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

    <!-- 应用图标 -->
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
        <img
          :src="app.icon"
          :alt="app.name"
          class="app-icon"
        >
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
.app-icon {
  width: 50px;
  height: 50px;
  object-fit: contain;
  transition: transform 0.2s ease;
  border-radius: 8px;
}

.app-icon:hover {
  transform: scale(1.1);
}

.app-link {
  display: inline-block;
}

.app-icon-placeholder {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
