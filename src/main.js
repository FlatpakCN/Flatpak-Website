import { createApp } from 'vue'
import router from './router'

// Bootstrap 6：仅使用 CSS，弹窗/抽屉/下拉/搜索均为 Vue 自实现
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/theme.css'
import './styles/base.css'

import App from './App.vue'

const preferredDark = window.matchMedia('(prefers-color-scheme: dark)')
const applyTheme = ({ matches }) => {
  document.documentElement.dataset.bsTheme = matches ? 'dark' : 'light'
}

applyTheme(preferredDark)
preferredDark.addEventListener('change', applyTheme)

const app = createApp(App)
app.use(router)

// chunk 加载失败兜底：发版后旧标签页引用已删除的 assets 时整页重载一次
function reloadOnChunkError(err) {
  const isChunkError =
    (err instanceof Error && /loading (chunk|css chunk)|dynamically imported module/i.test(err.message)) ||
    (err && err.type === 'error' && err.target?.tagName === 'LINK')
  if (!isChunkError) return
  const KEY = 'chunk_error_reloaded'
  const last = Number(sessionStorage.getItem(KEY) || 0)
  if (Date.now() - last < 10000) return
  sessionStorage.setItem(KEY, String(Date.now()))
  window.location.reload()
}

window.addEventListener('vite:preloadError', reloadOnChunkError)
router.onError((err) => {
  console.error('路由错误:', err)
  reloadOnChunkError(err)
})

app.mount('#app')
