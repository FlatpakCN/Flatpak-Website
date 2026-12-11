<template>
  <div id="app-wrapper">
    <Navbar />
    <!-- 站点公告横幅（后端维护告知等，内容见 config/notice.js） -->
    <SiteNotice />
    <!-- 滚动区在 navbar 以下（参考 Apps 端）：navbar 不参与滚动 -->
    <div class="site-content">
      <div class="site-page">
        <router-view />
      </div>
      <Footer />
    </div>
    <AlertModal />

    <!-- Cookie 隐私提示（Bootstrap Alert，首次访问显示，点击后本地记住不再弹出） -->
    <div v-if="!cookieNoticeDismissed" class="alert alert-primary cookie-notice" role="alert">
      <div class="container d-flex flex-wrap align-items-center justify-content-center justify-content-md-between gap-2">
        <span class="small">
          <i class="bi bi-cookie me-1" aria-hidden="true"></i>我们使用 Cookie 与本地存储记住界面偏好并改善浏览体验。
          继续访问即表示同意<a href="/privacy" class="alert-link text-decoration-none">隐私政策</a>。
        </span>
        <button type="button" class="btn-close flex-shrink-0" aria-label="关闭" @click="dismissCookieNotice"></button>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import SiteNotice from './components/SiteNotice.vue'
import Footer from './components/Footer.vue'
import AlertModal from './components/AlertModal.vue'

const COOKIE_NOTICE_KEY = 'cookie_notice_dismissed'
// 同步写入 .flatpak.cn 父域 Cookie：主站与应用商店共享，站点重建后也不会重新弹出
const COOKIE_NOTICE_COOKIE = 'flatpak_cookie_notice'

function hasNoticeCookie() {
  return document.cookie.split('; ').includes(`${COOKIE_NOTICE_COOKIE}=1`)
}

function persistNoticeDismissed() {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  const domain = /(^|\.)flatpak\.cn$/.test(location.hostname) ? '; Domain=.flatpak.cn' : ''
  document.cookie = `${COOKIE_NOTICE_COOKIE}=1; Path=/; Max-Age=31536000; SameSite=Lax${domain}${secure}`
}

function hasCookieNoticeDismissed() {
  try {
    if (localStorage.getItem(COOKIE_NOTICE_KEY)) {
      // 把旧版本仅存在 localStorage 的确认状态迁移到父域 Cookie
      persistNoticeDismissed()
      return true
    }
  } catch {
    // 存储不可用（如隐私模式）时继续看 Cookie
  }
  return hasNoticeCookie()
}

export default {
  name: 'App',
  components: {
    Navbar,
    SiteNotice,
    Footer,
    AlertModal
  },
  data() {
    return {
      // 首次访问显示 Cookie 提示；同意后写入本地与父域 Cookie，之后不再弹出
      cookieNoticeDismissed: false
    }
  },
  mounted() {
    // 父域 Cookie 仅在浏览器端可用，放到 mounted 里读取
    this.cookieNoticeDismissed = hasCookieNoticeDismissed()
  },
  methods: {
    dismissCookieNotice() {
      this.cookieNoticeDismissed = true
      try {
        localStorage.setItem(COOKIE_NOTICE_KEY, '1')
      } catch {
        // 忽略持久化失败，仅本次会话不再提示
      }
      try {
        persistNoticeDismissed()
      } catch {
        // 忽略 Cookie 写入失败
      }
    }
  }
}
</script>

<style>
/* 全局样式 */
/* 参考 Apps 端布局：navbar 固定高度，滚动条只出现在 navbar 以下的内容区 */
#app-wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
}

.site-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  background: var(--fp-canvas);
}

.site-page {
  flex: 1 0 auto;
  min-width: 0;
}

@media (min-width: 992px) {
  .site-sticky-sidebar {
    position: sticky;
    top: 1rem;
  }
}

/* 阅读类页面内容区（关于/隐私/协议等）：宽度与 container-xl 页面（文档/发行版配置）逐档一致。
   Bootstrap 容器各断点上限（540/720/960/1140/1320）减去容器两侧 0.5rem×2 槽宽，
   保证这里的面板外沿与文档页 container-xl 里的面板左右边缘重合 */
.site-reading-panel {
  max-width: calc(100% - 1.5rem);
  margin: clamp(1rem, 4vw, 2rem) auto;
  padding: clamp(1rem, 4vw, 2.5rem);
  overflow-wrap: anywhere;
}

@media (min-width: 576px) {
  .site-reading-panel { max-width: calc(540px - 1.5rem); }
}

@media (min-width: 768px) {
  .site-reading-panel { max-width: calc(720px - 1.5rem); }
}

@media (min-width: 992px) {
  .site-reading-panel { max-width: calc(960px - 1.5rem); }
}

@media (min-width: 1200px) {
  .site-reading-panel { max-width: calc(1140px - 1.5rem); }
}

@media (min-width: 1400px) {
  .site-reading-panel { max-width: calc(1320px - 1.5rem); }
}

/* Cookie 隐私提示条：Bootstrap Alert 底部悬浮 */
.cookie-notice {
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: 1rem;
  z-index: 1045;
  box-shadow: var(--bs-box-shadow-sm);
}

@media (min-width: 768px) {
  /* 桌面端只占右侧一半宽度 */
  .cookie-notice {
    left: auto;
    width: 50%;
  }
}
</style>
