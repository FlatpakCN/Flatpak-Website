<template>
  <div class="app-showcase">
    <div class="d-flex flex-wrap gap-5">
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
        <span class="avatar app-icon-tile">
          <img :src="app.icon" alt="" loading="lazy" class="app-icon">
        </span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { featuredApps } from '@/config/apps.js'

const API_URL = 'https://api.flatpak.cn/api/v2/app-picks/app-of-the-week/'
const CDN_BASE_URL = 'https://cdn.assets.jumbotron.cn/flathub/app_assets'

const apiApps = ref(null)


const processedApps = computed(() => {
  if (apiApps.value) {
    return apiApps.value.map((app) => ({
      id: app.app_id,
      name: app.name,
      icon: app.icon,
      link: `https://apps.flatpak.cn/app/${app.app_id}`
    }))
  }
  return featuredApps.map((app) => ({
    id: app.id,
    name: app.name,
    icon: `${CDN_BASE_URL}/${app.packageName}/icons/${app.packageName}.png`,
    link: `https://apps.flatpak.cn/app/${app.packageName}`
  }))
})

onMounted(async () => {
  try {
    const response = await fetch(API_URL)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const json = await response.json()
    if (json.code === 0 && json.data && Array.isArray(json.data.apps)) {
      apiApps.value = json.data.apps
    } else {
      throw new Error('Invalid API response structure')
    }
  } catch (err) {
    console.warn('获取应用推荐失败，使用静态数据:', err.message)
  }
})
</script>

<style scoped>
.app-link {
  display: inline-block;
  border-radius: var(--fp-panel-radius);
  text-decoration: none;
}

.app-icon-tile {
  --bs-avatar-size: clamp(3rem, 8vw, 4rem);
  --bs-avatar-border-radius: var(--fp-panel-radius);
  --bs-avatar-bg: var(--fp-canvas);
  border: 1px solid var(--fp-border);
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

</style>
