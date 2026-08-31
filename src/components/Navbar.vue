<template>
  <nav class="navbar navbar-expand-lg navbar-transparent fixed-top">
    <div class="container">
      <router-link class="navbar-brand" to="/" active-class="active">
        <span class="navbar-flatpak-logo"></span>
      </router-link>
      
      <!-- 移动端导航切换按钮 -->
      <button class="navbar-toggler" :class="{ 'd-none': menuOpen }" type="button" @click="toggleMenu" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <!-- 桌面端导航 -->
      <div class="collapse navbar-collapse d-none d-lg-flex">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/distro" class="nav-link" :class="{ active: isActive('/distro') }"><i class="bi bi-gear me-1"></i>发行版配置</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/docs" class="nav-link" :class="{ active: isActive('/docs') }"><i class="bi bi-book me-1"></i>文档</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="nav-link" :class="{ active: isActive('/about') }"><i class="bi bi-info-circle me-1"></i>关于</router-link>
          </li>
        </ul>
      </div>

      <!-- 移动端侧边栏遮罩 -->
      <div v-if="menuOpen" class="sidebar-backdrop" @click="closeMenu"></div>
      
      <!-- 移动端侧边栏 -->
      <div :class="['sidebar-menu', { 'sidebar-open': menuOpen }]">
        <div class="sidebar-header">
          <span class="sidebar-title">导航菜单</span>
          <button class="sidebar-close" @click="closeMenu">&times;</button>
        </div>
        <div class="sidebar-body">
          <router-link to="/distro" class="sidebar-link" :class="{ active: isActive('/distro') }" @click="closeMenu">
            <i class="bi bi-gear me-2"></i>发行版配置
          </router-link>
          <router-link to="/docs" class="sidebar-link" :class="{ active: isActive('/docs') }" @click="closeMenu">
            <i class="bi bi-book me-2"></i>文档
          </router-link>
          <router-link to="/about" class="sidebar-link" :class="{ active: isActive('/about') }" @click="closeMenu">
            <i class="bi bi-info-circle me-2"></i>关于
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { siteConfig } from '@/config/apps.js';

export default {
  name: 'Navbar',
  setup() {
    const route = useRoute()
    const menuOpen = ref(false)

    function toggleMenu() {
      menuOpen.value = !menuOpen.value
    }

    function closeMenu() {
      menuOpen.value = false
    }

    // 路由切换时自动关闭侧边栏
    watch(() => route.path, () => {
      closeMenu()
    })

    // 手动路由匹配：当前路径以 target 开头即为激活
    function isActive(target) {
      return route.path.startsWith(target)
    }

    return {
      menuOpen,
      toggleMenu,
      closeMenu,
      isActive
    }
  },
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
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* 品牌 Logo（参考 flatpak-logo 的纯 CSS 实现） */
.navbar-flatpak-logo {
  display: inline-flex;
  align-items: center;
}

.navbar-flatpak-logo::before {
  content: "";
  display: inline-block;
  width: 32px;
  height: 32px;
  background-image: url('@/assets/icons/Flatpak-White.svg');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  margin-right: 0.5rem;
}

.navbar-flatpak-logo::after {
  content: "Flatpak";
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

/* 汉堡按钮 */
.navbar-toggler {
  border: none;
  box-shadow: none !important;
  z-index: 1060;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255,255,255,0.8)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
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

/* ===== 移动端侧边栏 ===== */

/* 遮罩层 */
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1040;
  animation: fadeIn 0.2s ease;
}

/* 侧边栏 — 手机端全屏，平板端侧面板 */
.sidebar-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100vh;
  background: #fff;
  z-index: 1050;
  transform: translateX(100%);
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .sidebar-menu {
    width: 320px;
  }
}

.sidebar-menu.sidebar-open {
  transform: translateX(0);
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  background: #00449e;
  color: #fff;
}

.sidebar-title {
  font-size: 1.1rem;
  font-weight: 600;
}

.sidebar-close {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  opacity: 0.8;
}

.sidebar-close:hover {
  opacity: 1;
}

.sidebar-body {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
}

.sidebar-link {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.25rem;
  color: #333;
  text-decoration: none;
  font-size: 0.95rem;
  transition: all 0.15s ease;
  border-left: 3px solid transparent;
}

.sidebar-link:hover {
  background: #f0f4ff;
  color: #00449e;
  border-left-color: #00449e;
}

.sidebar-link.active {
  background: #00449e;
  color: #fff;
  font-weight: 600;
  border-left-color: #00449e;
}

.sidebar-link.external {
  color: #666;
}

.sidebar-link.external:hover {
  color: #00449e;
}

.sidebar-divider {
  height: 1px;
  background: #e0e0e0;
  margin: 0.5rem 1.25rem;
}

/* 动画 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 桌面端隐藏侧边栏和汉堡按钮 */
@media (min-width: 992px) {
  .sidebar-backdrop,
  .sidebar-menu,
  .navbar-toggler {
    display: none !important;
  }
}
</style>
