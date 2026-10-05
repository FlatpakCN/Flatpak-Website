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
          <li v-if="authState.authenticated && authState.user" class="nav-item">
            <!-- 通知铃铛（已登录） -->
            <div class="dropdown">
              <button
                class="nav-link btn btn-link nav-bell-btn position-relative"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                aria-label="通知"
                @click="onBellClick"
              >
                <i class="bi bi-bell"></i>
                <span v-if="unreadCount > 0" class="badge rounded-pill bg-danger notif-badge">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
              </button>
              <div class="dropdown-menu dropdown-menu-end notif-menu">
                <div class="d-flex align-items-center notif-header">
                  <span class="fw-semibold">通知</span>
                  <button v-if="unreadCount > 0" type="button" class="btn btn-sm btn-link text-decoration-none ms-auto p-0" @click="markAllRead">全部已读</button>
                </div>
                <NotifList @navigate="closeNotifPanel" />
              </div>
            </div>
          </li>
          <li class="nav-item">
            <!-- 已登录：用户下拉菜单 -->
            <div v-if="authState.authenticated && authState.user" class="dropdown">
              <button
                class="nav-link btn btn-link dropdown-toggle nav-user-btn"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img v-if="authState.user.avatar" :src="authState.user.avatar" alt="" class="nav-avatar me-1">
                <i v-else class="bi bi-person-circle me-1"></i>{{ authState.user.name || authState.user.username }}
              </button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li v-if="authState.user.email">
                  <span class="dropdown-item-text small text-truncate" style="max-width: 220px;">{{ authState.user.email }}</span>
                </li>
                <li><hr class="dropdown-divider"></li>
                <li>
                  <router-link class="dropdown-item" to="/account">
                    <i class="bi bi-person-gear me-2"></i>账号设置
                  </router-link>
                </li>
                <li>
                  <button class="dropdown-item" type="button" @click="handleSignOut">
                    <i class="bi bi-box-arrow-right me-2"></i>退出登录
                  </button>
                </li>
              </ul>
            </div>
            <!-- 未登录：登录 / 注册按钮 -->
            <a v-else href="#" class="nav-link" @click.prevent="handleSignIn">
              <i class="bi bi-box-arrow-in-right me-1"></i>登录 / 注册
            </a>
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
          <!-- 侧边栏 Tabs：菜单 / 用户 -->
          <div class="sidebar-tabs" role="tablist">
            <button type="button" class="sidebar-tab" :class="{ active: sidebarTab === 'menu' }" @click="sidebarTab = 'menu'">菜单</button>
            <button type="button" class="sidebar-tab" :class="{ active: sidebarTab === 'user' }" @click="sidebarTab = 'user'">
              用户
              <span v-if="authState.authenticated && authState.user && unreadCount > 0" class="badge rounded-pill bg-danger notif-side-badge">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
            </button>
          </div>

          <!-- 菜单 Tab：导航链接 -->
          <div v-if="sidebarTab === 'menu'" class="sidebar-tab-pane">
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

          <!-- 用户 Tab：账号相关 -->
          <div v-else class="sidebar-tab-pane">
            <template v-if="authState.authenticated && authState.user">
              <div class="sidebar-link text-muted" style="pointer-events: none;">
                <img v-if="authState.user.avatar" :src="authState.user.avatar" alt="" class="nav-avatar me-2">
                <i v-else class="bi bi-person-circle me-2"></i>{{ authState.user.name || authState.user.username }}
              </div>
              <!-- 通知（侧边栏内嵌展开列表） -->
              <button type="button" class="sidebar-link" @click="toggleSidebarNotif">
                <i class="bi bi-bell me-2"></i>通知
                <span v-if="unreadCount > 0" class="badge rounded-pill bg-danger ms-auto notif-side-badge">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
              </button>
              <div v-if="sidebarNotifOpen" class="sidebar-notif">
                <NotifList @navigate="closeSidebarNotif" />
              </div>
              <router-link to="/account" class="sidebar-link" :class="{ active: isActive('/account') }" @click="closeMenu">
                <i class="bi bi-person-gear me-2"></i>账号设置
              </router-link>
              <a href="#" class="sidebar-link" @click.prevent="handleSignOut">
                <i class="bi bi-box-arrow-right me-2"></i>退出登录
              </a>
            </template>
            <a v-else href="#" class="sidebar-link" @click.prevent="handleSignIn">
              <i class="bi bi-box-arrow-in-right me-2"></i>登录 / 注册
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, watch, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { siteConfig } from '@/config/apps.js';
import { authState, signIn, signOut } from '../services/logto.js';
import { showAlert } from '../services/alertModal.js';
import {
  unreadCount,
  notifications,
  notificationsLoaded,
  fetchUnreadCount,
  fetchNotifications,
  markNotificationsRead
} from '../services/notifications.js';
import NotifList from './NotifList.vue';
import GlobalSearch from './GlobalSearch.vue';

export default {
  name: 'Navbar',
  components: { NotifList, GlobalSearch },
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
      sidebarNotifOpen.value = false
    })

    // 手动路由匹配：当前路径以 target 开头即为激活；首页用精确匹配
    // （'/' 用 startsWith 会让所有路径都命中首页高亮）
    function isActive(target) {
      if (target === '/') return route.path === '/'
      return route.path.startsWith(target)
    }

    // Jumbotron 账号登录 / 登出（均会离开当前页，由 Logto 回跳）
    function handleSignIn() {
      closeMenu()
      signIn().catch(err => {
        closeMenu()
        showAlert(err?.message || '登录暂不可用，请稍后再试', { title: '登录失败', variant: 'danger' })
      })
    }

    function handleSignOut() {
      closeMenu()
      signOut().catch(err => {
        closeMenu()
        showAlert(err?.message || '退出失败，请稍后再试', { title: '操作失败', variant: 'danger' })
      })
    }

    // ===== 通知铃铛（已登录时每 60 秒轮询未读数） =====
    let notifTimer = null

    function startNotifPolling() {
      stopNotifPolling()
      if (!authState.value.authenticated) return
      fetchUnreadCount()
      notifTimer = setInterval(fetchUnreadCount, 60 * 1000)
    }

    function stopNotifPolling() {
      if (notifTimer) {
        clearInterval(notifTimer)
        notifTimer = null
      }
    }

    function onBellClick() {
      fetchNotifications()
    }

    function markAllRead() {
      markNotificationsRead({ all: true })
    }

    /** 桌面下拉：点击通知项后关闭下拉（触发 Bootstrap 的外部点击关闭） */
    function closeNotifPanel() {
      document.body.click()
    }

    // ===== 移动端侧边栏：Tabs（菜单 / 用户）+ 内嵌通知列表 =====
    const sidebarTab = ref('menu')
    const sidebarNotifOpen = ref(false)

    // 侧边栏关闭时回到「菜单」Tab 并收起通知列表
    watch(menuOpen, (open) => {
      if (!open) {
        sidebarTab.value = 'menu'
        sidebarNotifOpen.value = false
      }
    })

    function toggleSidebarNotif() {
      sidebarNotifOpen.value = !sidebarNotifOpen.value
      if (sidebarNotifOpen.value) fetchNotifications()
    }

    function closeSidebarNotif() {
      sidebarNotifOpen.value = false
      closeMenu()
    }

    watch(() => authState.value.authenticated, (authed) => {
      if (authed) startNotifPolling()
      else stopNotifPolling()
    }, { immediate: true })

    onUnmounted(stopNotifPolling)

    return {
      menuOpen,
      toggleMenu,
      closeMenu,
      globalSearchRef,
      openGlobalSearch,
      isActive,
      authState,
      handleSignIn,
      handleSignOut,
      unreadCount,
      notifications,
      notificationsLoaded,
      onBellClick,
      markAllRead,
      closeNotifPanel,
      sidebarTab,
      sidebarNotifOpen,
      toggleSidebarNotif,
      closeSidebarNotif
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

/* 用户下拉按钮：覆盖 btn-link 默认色，保持与导航一致 */
.navbar .nav-user-btn {
  background: none;
  border: none;
  box-shadow: none;
  color: #fff !important;
  text-decoration: none !important;
  margin: 0 0.25rem;
  font-size: 1rem;
  padding: 0.5rem 0.625rem;
  border-radius: 0.5rem;
}

/* 登录用户头像（跟随 Jumbotron 账号资料） */
.nav-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  background: rgba(255, 255, 255, 0.9);
  flex-shrink: 0;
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

/* ===== 通知铃铛 ===== */
.nav-bell-btn {
  display: inline-flex;
  align-items: center;
  background: none;
  border: none;
  box-shadow: none;
  color: #fff !important;
  text-decoration: none !important;
  margin: 0 0.25rem;
  font-size: 1.1rem;
  line-height: 1;
  /* 与相邻 nav-link 的内边距保持一致，避免图标相对导航文字偏上 */
  padding: 0.5rem 0.625rem;
  border-radius: 0.5rem;
}

.notif-badge {
  position: absolute;
  top: -4px;
  right: -8px;
  font-size: 0.6rem;
  padding: 0.15rem 0.3rem;
  line-height: 1.2;
}

.notif-menu {
  width: 320px;
  max-width: calc(100vw - 2rem);
  padding: 0;
}

.notif-header {
  padding: 0.65rem 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

/* 导航项垂直居中：铃铛等高度不同的项与菜单文字齐平 */
.navbar .navbar-nav {
  align-items: center;
}

/* ===== 移动端侧边栏：内嵌通知 ===== */
.sidebar-notif {
  max-height: 45vh;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.sidebar-notif .notif-list {
  max-height: none;
}

.notif-side-badge {
  font-size: 0.65rem;
  padding: 0.15rem 0.4rem;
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

/* 侧边栏 Tabs（菜单 / 用户）：与导航同色品牌蓝底，选中项淡白背景块（同 Apps 底部导航） */
.sidebar-tabs {
  display: flex;
  position: sticky;
  top: 0;
  z-index: 1;
  background: #00449e;
}

.sidebar-tab {
  flex: 1;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.7rem 0;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.75);
  font: inherit;
  font-size: 0.95rem;
}

.sidebar-tab:hover,
.sidebar-tab.active {
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
}

.sidebar-tab.active {
  font-weight: 600;
}

/* Tabs 与下方内容的间距 */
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

/* button 形态的侧边栏项（通知折叠行）：去除按钮默认样式 */
button.sidebar-link {
  width: 100%;
  background: none;
  border: none;
  border-left: 3px solid transparent;
  text-align: left;
  font: inherit;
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
