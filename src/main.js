import { createApp } from 'vue'
import router from './router'

// 导入 Bootstrap CSS（必须在 App.vue 之前，保证自定义全局样式后注入生效）
// 说明：站点未使用任何 Bootstrap JS 插件（弹窗/下拉/折叠均为 Vue 自实现），不再引入 bootstrap.bundle.min.js
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './flatpak-theme.css'
import './site.css'

import App from './App.vue'

const preferredDark = window.matchMedia('(prefers-color-scheme: dark)')
const applyTheme = ({ matches }) => {
  document.documentElement.dataset.bsTheme = matches ? 'dark' : 'light'
}

applyTheme(preferredDark)
preferredDark.addEventListener('change', applyTheme)

const app = createApp(App)

app.use(router)

// chunk 加载失败兜底：发版后旧标签页引用已删除的 assets，
// CDN 对不存在的 *.js 返回 200 + index.html 时同样会抛 preload 错误。
// 整页重载一次拿到新版本（sessionStorage 防循环刷新）。
function reloadOnChunkError(err) {
  const isChunkError =
    (err instanceof Error && /loading (chunk|css chunk)|dynamically imported module/i.test(err.message)) ||
    (err && err.type === 'error' && err.target?.tagName === 'LINK')
  if (!isChunkError) return
  const KEY = 'chunk_error_reloaded'
  const last = Number(sessionStorage.getItem(KEY) || 0)
  if (Date.now() - last < 10000) return // 10 秒内已重载过，放弃避免死循环
  sessionStorage.setItem(KEY, String(Date.now()))
  window.location.reload()
}

window.addEventListener('vite:preloadError', reloadOnChunkError)
router.onError((err) => {
  console.error('路由错误:', err)
  reloadOnChunkError(err)
})

app.mount('#app')