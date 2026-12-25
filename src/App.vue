<template>
  <div id="app-wrapper">
    <SiteHeader />
    <NoticeBanner />
    <div class="site-content">
      <div class="site-page">
        <router-view />
      </div>
      <SiteFooter />
    </div>
    <AlertDialog />

    <div v-if="!cookieNoticeDismissed" class="alert theme-primary cookie-notice" role="alert">
      <div class="d-flex flex-wrap align-items-center justify-content-center md:justify-content-between gap-3">
        <span class="small">
          <i class="bi bi-cookie me-1" aria-hidden="true"></i>我们使用 Cookie 与本地存储记住界面偏好并改善浏览体验。
          继续访问即表示同意<a href="/privacy" class="alert-link text-decoration-none">隐私政策</a>。
        </span>
        <button type="button" class="btn-close flex-shrink-0" aria-label="关闭" @click="dismissCookieNotice"></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import NoticeBanner from './components/NoticeBanner.vue'
import SiteFooter from './components/SiteFooter.vue'
import AlertDialog from './components/AlertDialog.vue'

const COOKIE_NOTICE_KEY = 'cookie_notice_dismissed'
const COOKIE_NOTICE_COOKIE = 'flatpak_cookie_notice'

const cookieNoticeDismissed = ref(false)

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
      // 旧版本仅存在 localStorage 的确认状态迁移到父域 Cookie
      persistNoticeDismissed()
      return true
    }
  } catch {
    // 存储不可用（如隐私模式）时继续看 Cookie
  }
  return hasNoticeCookie()
}

function dismissCookieNotice() {
  cookieNoticeDismissed.value = true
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

onMounted(() => {
  cookieNoticeDismissed.value = hasCookieNoticeDismissed()
})
</script>
