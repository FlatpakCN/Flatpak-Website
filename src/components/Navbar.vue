<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/" active-class="active">{{ siteTitle }}</router-link>
      
      <!-- 移动端始终显示浏览应用按钮 -->
      <a href="//apps.flatpak.cn" target="_blank" class="btn btn-outline-primary d-lg-none">浏览应用<i class="bi bi-arrow-up-right"></i></a>
      
      <!-- 桌面端完整导航 -->
      <div class="collapse navbar-collapse d-none d-lg-block">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/developer" class="text-dark me-3" active-class="active">开发者指南</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/docs" class="text-dark me-3" active-class="active">官方文档</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/distro" class="text-dark me-3" active-class="active">发行版配置</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/faq" class="text-dark me-3" active-class="active">常见问题</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/presentations" class="text-dark me-3" active-class="active">演示文稿</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/blog" class="text-dark me-3" active-class="active">博客文章</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/press" class="text-dark me-3" active-class="active">媒体信息</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="text-dark" active-class="active">关于</router-link>
          </li>
        </ul>
        <div class="d-flex">
          <a href="//apps.flatpak.cn" target="_blank" class="btn btn-outline-success">浏览应用<i class="bi bi-arrow-up-right"></i></a>
        </div>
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

.navbar .nav-item a {
  color: #000;
  text-decoration: none!important;
  margin-right: 1rem;
}

.router-link-active, .active {
  color: #007bff !important;
  font-weight: bold;
  text-decoration: none !important;
}
</style>
