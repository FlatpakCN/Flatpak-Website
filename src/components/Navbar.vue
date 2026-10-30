<template>
  <nav class="navbar navbar-expand-lg navbar-transparent">
    <div class="container">
      <router-link class="navbar-brand" to="/" active-class="active" aria-label="Flatpak 首页">
        <span class="navbar-flatpak-logo"></span>
      </router-link>
      
      <!-- 移动端搜索按钮（桌面端用导航栏放大镜） -->
      <button
        class="btn btn-link nav-mobile-search-btn d-lg-none"
        type="button"
        aria-label="搜索应用"
        @click="openGlobalSearch"
      >
        <i class="bi bi-search"></i>
      </button>

      <!-- 移动端导航切换按钮 -->
      <button class="navbar-toggler" :class="{ 'd-none': menuOpen }" type="button" @click="toggleMenu" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- 全站应用搜索（命令面板，Ctrl/⌘+K 或 / 唤起） -->
      <GlobalSearch ref="globalSearchRef" />
      
      <!-- 桌面端导航 -->
      <div class="collapse navbar-collapse d-none d-lg-flex">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" :class="{ active: isActive('/') }"><i class="bi bi-house me-1"></i>首页</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/distro" class="nav-link" :class="{ active: isActive('/distro') }"><i class="bi bi-gear me-1"></i>配置</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/docs" class="nav-link" :class="{ active: isActive('/docs') }"><i class="bi bi-book me-1"></i>文档</router-link>
          </li>
          <li class="nav-item">
            <button
              class="nav-link btn btn-link nav-search-btn"
              type="button"
              aria-label="搜索应用"
              title="搜索应用（Ctrl+K）"
              @click="openGlobalSearch"
            >
              <i class="bi bi-search"></i>
            </button>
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
          <!-- 菜单：导航链接 -->
          <div class="sidebar-tab-pane">
            <button type="button" class="sidebar-link" @click="openGlobalSearch">
              <i class="bi bi-search me-2"></i>搜索应用
              <span class="sidebar-kbd ms-auto">Ctrl K</span>
            </button>
            <router-link to="/" class="sidebar-link" :class="{ active: isActive('/') }" @click="closeMenu">
              <i class="bi bi-house me-2"></i>首页
            </router-link>
            <router-link to="/distro" class="sidebar-link" :class="{ active: isActive('/distro') }" @click="closeMenu">
              <i class="bi bi-gear me-2"></i>配置
            </router-link>
            <router-link to="/docs" class="sidebar-link" :class="{ active: isActive('/docs') }" @click="closeMenu">
              <i class="bi bi-book me-2"></i>文档
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { siteConfig } from '@/config/apps.js';
import GlobalSearch from './GlobalSearch.vue';

export default {
  name: 'Navbar',
  components: { GlobalSearch },
  setup() {
    const route = useRoute()
    const menuOpen = ref(false)
    const globalSearchRef = ref(null)

    function openGlobalSearch() {
      closeMenu()
      globalSearchRef.value?.show()
    }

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

    // 手动路由匹配：当前路径以 target 开头即为激活；首页用精确匹配
    // （'/' 用 startsWith 会让所有路径都命中首页高亮）
    function isActive(target) {
      if (target === '/') return route.path === '/'
      return route.path.startsWith(target)
    }

    return {
      menuOpen,
      toggleMenu,
      closeMenu,
      globalSearchRef,
      openGlobalSearch,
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
  /* Apps 端同款：navbar 为固定高度 flex 子项，不参与页面滚动 */
  flex-shrink: 0;
  height: 4.75rem;
  padding-top: 0;
  padding-bottom: 0;
  align-items: center;
  /* 底边投影与 Apps 端一致，突出顶栏与内容的层次 */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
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
  /* 行高归一：让 "Flatpak" 文本以实际字形盒与图标居中，
     避免继承的 1.5 行高产生半行距把文字压低（对齐 Apps 端品牌） */
  line-height: 1;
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
  margin: 0 0.25rem;
  font-size: 1rem;
  padding: 0.5rem 0.625rem;
  border-radius: 0.5rem;
  border-bottom: 2px solid transparent;
  transition: background-color 0.15s ease-in-out, color 0.15s ease-in-out;
}

/* 参考 Apps 端 navbar：悬浮圆角半透明白底 */
.navbar .nav-link:hover {
  color: #fff !important;
  background: rgba(255, 255, 255, 0.12);
}

.navbar .nav-link.active,
.navbar .nav-link.router-link-active {
  border-bottom-color: transparent;
  background: rgba(255, 255, 255, 0.12);
  font-weight: 600;
}

/* ===== 全站搜索按钮（桌面导航 + 移动端顶栏） ===== */
.navbar .nav-search-btn {
  display: inline-flex;
  align-items: center;
  background: none;
  border: none;
  box-shadow: none;
  color: #fff !important;
  text-decoration: none !important;
  margin: 0 0.25rem;
  font-size: 1.05rem;
  line-height: 1;
  padding: 0.5rem 0.625rem;
  border-radius: 0.5rem;
}

.navbar .nav-search-btn:hover {
  background: rgba(255, 255, 255, 0.12);
}

.nav-mobile-search-btn {
  color: #fff;
  font-size: 1.15rem;
  padding: 0.25rem 0.5rem;
  margin-left: auto;
}

.nav-mobile-search-btn:hover,
.nav-mobile-search-btn:focus {
  color: #fff;
}

/* 侧边栏“搜索应用”行的快捷键角标 */
.sidebar-kbd {
  font-size: 0.65rem;
  color: #8a93a3;
  background: #f1f3f6;
  border: 1px solid #dfe3ea;
  border-radius: 4px;
  padding: 0.05rem 0.3rem;
}

/* 导航项垂直居中 */
.navbar .navbar-nav {
  align-items: center;
}

/* 导航激活态加粗变白；排除下拉菜单项与侧边栏链接，
   避免下拉/侧边栏内 router-link 激活时白字落在浅色背景上不可见
   （侧边栏激活态由 .sidebar-link.active 的蓝底白字处理） */
.router-link-active:not(.dropdown-item):not(.sidebar-link),
.active:not(.dropdown-item):not(.sidebar-link) {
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
  padding: 0;
}

.sidebar-tab-pane {
  padding-top: 0.5rem;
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
