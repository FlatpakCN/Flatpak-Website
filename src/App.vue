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
      <div class="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between gap-2">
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
  scrollbar-color: var(--fp-rule) transparent;
}

.site-page {
  flex: 1 0 auto;
  min-width: 0;
  padding-block: clamp(1.75rem, 3.3vw, 3rem) var(--fp-section-gap);
}

@media (min-width: 992px) {
  .site-sticky-sidebar {
    position: sticky;
    top: 1rem;
  }
}

/* 阅读类页面内容区（关于/隐私/协议等）：限定阅读宽度并在页面中居中 */
.site-reading-panel {
  width: min(calc(100% - 2 * var(--fp-gutter)), 54rem);
  margin: 0 auto;
  padding: clamp(1rem, 4vw, 2.5rem);
  line-height: 1.75;
  overflow-wrap: anywhere;
}

/* 正文标题统一到应用商店的分区标题规格（覆盖视图里的 .h4 等工具类） */
.site-reading-panel h2 {
  margin-bottom: 0.75rem;
  color: var(--fp-ink);
  font-size: 1.25rem;
  font-weight: 680;
  letter-spacing: -0.02em;
}

.site-reading-panel h3 {
  margin-bottom: 0.625rem;
  color: var(--fp-ink);
  font-size: 1.0625rem;
  font-weight: 650;
  letter-spacing: -0.015em;
}

.site-reading-panel h2 + p,
.site-reading-panel h3 + p {
  margin-top: 0;
}

/* Cookie 隐私提示条：与应用商店同款纸色面板 */
.cookie-notice {
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: 1rem;
  z-index: 1045;
  color: var(--fp-ink);
  background: var(--fp-surface);
  border-color: var(--fp-rule);
  box-shadow: var(--fp-sheet-shadow);
}

@media (min-width: 768px) {
  /* 桌面端只占右侧一半宽度 */
  .cookie-notice {
    left: auto;
    width: 50%;
  }
}
</style>
