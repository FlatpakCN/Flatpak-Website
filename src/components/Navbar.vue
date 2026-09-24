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
                <div class="notif-list">
                  <template v-if="notifications.length > 0">
                    <button
                      v-for="n in notifications"
                      :key="n.id"
                      type="button"
                      class="notif-item"
                      :class="{ 'is-unread': !n.isRead }"
                      @click="openNotification(n)"
                    >
                      <img v-if="n.actor?.avatar" :src="n.actor.avatar" alt="" class="notif-avatar">
                      <i v-else :class="['bi', n.type === 'mention' ? 'bi-at' : 'bi-chat-left-text', 'notif-icon']"></i>
                      <div class="notif-body">
                        <div class="notif-text">
                          <strong>{{ n.actor?.displayName || '有人' }}</strong>{{ n.type === 'mention' ? ' 在评论中提到了你' : ' 回复了你的评论' }}
                        </div>
                        <div class="notif-excerpt text-truncate">{{ n.excerpt }}</div>
                        <div class="notif-meta">
                          <span>{{ targetLabel(n.targetType) }}</span>
                          <span class="ms-auto">{{ timeAgo(n.createdAt) }}</span>
                        </div>
                      </div>
                      <span v-if="!n.isRead" class="notif-dot" title="未读"></span>
                    </button>
                  </template>
                  <div v-else class="text-center text-muted py-4 small">
                    {{ notificationsLoaded ? '暂无通知' : '加载中...' }}
                  </div>
                </div>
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
            <!-- 未登录：登录按钮 -->
            <a v-else href="#" class="nav-link" @click.prevent="handleSignIn">
              <i class="bi bi-box-arrow-in-right me-1"></i>登录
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
          <router-link to="/distro" class="sidebar-link" :class="{ active: isActive('/distro') }" @click="closeMenu">
            <i class="bi bi-gear me-2"></i>发行版配置
          </router-link>
          <router-link to="/docs" class="sidebar-link" :class="{ active: isActive('/docs') }" @click="closeMenu">
            <i class="bi bi-book me-2"></i>文档
          </router-link>
          <router-link to="/about" class="sidebar-link" :class="{ active: isActive('/about') }" @click="closeMenu">
            <i class="bi bi-info-circle me-2"></i>关于
          </router-link>
          <template v-if="authState.authenticated && authState.user">
            <div class="sidebar-link text-muted" style="pointer-events: none;">
              <img v-if="authState.user.avatar" :src="authState.user.avatar" alt="" class="nav-avatar me-2">
              <i v-else class="bi bi-person-circle me-2"></i>{{ authState.user.name || authState.user.username }}
            </div>
            <router-link to="/account" class="sidebar-link" @click="closeMenu">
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
  </nav>
</template>

<script>
import { ref, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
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

export default {
  name: 'Navbar',
  setup() {
    const route = useRoute()
    const router = useRouter()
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

    const NOTIF_TARGET_LABELS = { distro: '发行版配置', docs: '文档', app: '应用' }
    function targetLabel(type) {
      return NOTIF_TARGET_LABELS[type] || '评论'
    }

    /** 通知跳转地址：distro/docs 站内路由；app 跳 Apps 站 */
    function notificationLink(n) {
      if (!n.targetType || !n.targetKey) return null
      if (n.targetType === 'distro') return `/distro/${encodeURIComponent(n.targetKey)}`
      if (n.targetType === 'docs') return `/docs/${encodeURIComponent(n.targetKey)}`
      if (n.targetType === 'app') return `https://apps.flatpak.cn/app/${encodeURIComponent(n.targetKey)}`
      return null
    }

    function timeAgo(dateStr) {
      const t = new Date(dateStr).getTime()
      if (!Number.isFinite(t)) return ''
      const diff = Math.floor((Date.now() - t) / 1000)
      if (diff < 60) return '刚刚'
      if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
      if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`
      if (diff < 86400 * 30) return `${Math.floor(diff / 86400)} 天前`
      return new Date(dateStr).toLocaleDateString('zh-CN')
    }

    function openNotification(n) {
      if (!n.isRead) markNotificationsRead({ ids: [n.id] })
      const link = notificationLink(n)
      if (link) {
        // 触发 Bootstrap dropdown 的外部点击关闭
        document.body.click()
        if (link.startsWith('http')) {
          window.open(link, '_blank')
        } else {
          router.push(link)
        }
      }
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
      isActive,
      authState,
      handleSignIn,
      handleSignOut,
      unreadCount,
      notifications,
      notificationsLoaded,
      onBellClick,
      markAllRead,
      targetLabel,
      timeAgo,
      openNotification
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

/* 用户下拉按钮：覆盖 btn-link 默认色，保持与导航一致 */
.navbar .nav-user-btn {
  background: none;
  border: none;
  box-shadow: none;
  color: #fff !important;
  text-decoration: none !important;
  margin-right: 1rem;
  font-size: 1rem;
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

/* ===== 通知铃铛 ===== */
.nav-bell-btn {
  display: inline-flex;
  align-items: center;
  background: none;
  border: none;
  box-shadow: none;
  color: #fff !important;
  text-decoration: none !important;
  margin-right: 0.5rem;
  font-size: 1.1rem;
  line-height: 1;
  /* 与相邻 nav-link 的上下内边距保持一致，避免图标相对导航文字偏上 */
  padding-top: 0.5rem;
  padding-bottom: calc(0.5rem - 2px);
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

.notif-list {
  max-height: 380px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.notif-item {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  width: 100%;
  padding: 0.65rem 1rem;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  text-align: left;
  font-size: 0.875rem;
  color: var(--bs-body-color);
}
.notif-item:last-child {
  border-bottom: none;
}
.notif-item:hover {
  background: rgba(0, 0, 0, 0.04);
}
.notif-item.is-unread {
  background: rgba(0, 68, 158, 0.05);
}

.notif-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  margin-top: 2px;
}

.notif-icon {
  font-size: 1.25rem;
  color: #6c757d;
  flex-shrink: 0;
  margin-top: 2px;
}

.notif-body {
  flex: 1 1 auto;
  min-width: 0;
}
.notif-text {
  line-height: 1.4;
}
.notif-excerpt {
  color: #6c757d;
  margin-top: 2px;
}
.notif-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #adb5bd;
  font-size: 0.75rem;
  margin-top: 4px;
}

.notif-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #dc3545;
  flex-shrink: 0;
  margin-top: 6px;
}

.navbar-brand.active,
.navbar-brand.router-link-active {
  border-bottom: 2px solid #fff;
}

/* 导航激活态加粗变白；排除下拉菜单项，避免下拉内 router-link 激活时白字白底不可见 */
.router-link-active:not(.dropdown-item),
.active:not(.dropdown-item) {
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
