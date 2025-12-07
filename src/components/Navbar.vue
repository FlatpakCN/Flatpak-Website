<template>
  <nav class="navbar navbar-light bg-light">
    <div class="container">
      <router-link class="navbar-brand" to="/" active-class="active">{{ siteTitle }}</router-link>
      <div>
        <router-link to="/distro" class="text-dark me-3" active-class="active">发行版配置</router-link>
        <!-- 浏览应用链接 //hub.flatpak.cn -->
        <a href="https://hub.flatpak.cn" target="_blank" class="text-dark me-3">浏览应用<i class="bi bi-arrow-up-right"></i></a>
        <router-link to="/about" class="text-dark" active-class="active">关于</router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { siteConfig } from '@/config/apps.js';

export default {
  name: 'Navbar',
  computed: {
    siteTitle() {
      return siteConfig.title;
    }
  }
}
</script>

<style scoped>
.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}

/* 激活的导航项样式 */
.router-link-active, .active {
  color: #007bff !important;
  font-weight: bold;
}
</style>
