import { createApp } from 'vue'
import router from './router'

// 导入 Bootstrap CSS 和 JS（必须在 App.vue 之前，保证自定义全局样式后注入生效）
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

import App from './App.vue'

const app = createApp(App)

app.use(router)

app.mount('#app')