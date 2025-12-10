<template>
  <div class="app-showcase">
    <div class="d-flex flex-wrap gap-3 mt-3">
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

export default {
  name: 'AppShowcase',
  computed: {
    processedApps() {
      // CDN基础URL
      const CDN_BASE_URL = 'https://cdn.assets.jumbotron.cn/flathub/app_assets';
      
      return this.featuredApps.map(app => ({
        ...app,
        // 根据包名生成图标URL
        icon: `${CDN_BASE_URL}/${app.packageName}/icons/${app.packageName}.png`,
        // 根据包名生成详情页链接
        link: `//apps.flatpak.cn/detail/${app.packageName}`
      }));
    }
  },
  data() {
    return {
      featuredApps: featuredApps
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
}

.app-icon:hover {
  transform: scale(1.1);
}

.app-link {
  display: inline-block;
}
</style>