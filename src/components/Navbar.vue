<template>
  <nav class="navbar navbar-expand-lg navbar-transparent fixed-top">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/" active-class="active">{{ siteTitle }}</router-link>
      
      <!-- 移动端导航切换按钮 -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/distro" class="nav-link" active-class="active">发行版配置</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/docs" class="nav-link" active-class="active">文档</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="nav-link" active-class="active">关于</router-link>
          </li>
        </ul>
        <div class="d-flex">
          <a href="//apps.flatpak.cn" target="_blank" class="btn btn-outline-light">浏览应用<i class="bi bi-arrow-up-right ms-1"></i></a>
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
.navbar-transparent {
  background-color: #00449e !important;
  z-index: 1030;
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
  color: #fff !important;
  border-bottom: 2px solid transparent;
}

.navbar .nav-link {
  color: #fff !important;
  text-decoration: none !important;
  margin-right: 1rem;
  font-size: 1rem;
  padding-bottom: calc(0.5rem - 2px);
}

.navbar .nav-link:hover {
  color: rgba(255, 255, 255, 0.8) !important;
}

.navbar .nav-link.active,
.navbar .nav-link.router-link-active {
  border-bottom: 2px solid #fff;
  padding-bottom: calc(0.5rem - 2px);
}

.navbar-brand.active,
.navbar-brand.router-link-active {
  border-bottom: 2px solid #fff;
}

.router-link-active, .active {
  color: #fff !important;
  font-weight: bold;
  text-decoration: none !important;
}

/* 移动端导航切换按钮颜色 */
.navbar-toggler {
  border: none;
  box-shadow: none !important;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255,255,255,0.8)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}

/* 移动端折叠菜单背景 */
@media (max-width: 991.98px) {
  .navbar-collapse {
    background: rgba(0, 0, 0, 0.85);
    border-radius: 0.5rem;
    padding: 0.75rem 1rem;
    margin-top: 0.5rem;
  }

  .navbar-collapse .navbar-nav {
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
  }

  .navbar-collapse .d-flex {
    flex-direction: row;
    align-items: center;
  }
}

.btn-outline-light {
  border-color: rgba(255, 255, 255, 0.8);
  color: #fff;
}
.btn-outline-light:hover {
  background: #fff;
  color: #00449e;
  border-color: #fff;
}
</style>
