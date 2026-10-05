import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Distro from '../views/Distro.vue'
import Docs from '../views/Docs.vue'
import AuthCallback from '../views/AuthCallback.vue'
import NotFound from '../views/NotFound.vue'
import { updatePageMeta } from '../config/meta.js'
import { LOGTO_CALLBACK_PATH, refreshAuth } from '../services/logto.js'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { pageKey: 'home' }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { pageKey: 'about' }
  },
  {
    path: '/account',
    name: 'Account',
    component: () => import('../views/Account.vue'),
    meta: { pageKey: 'account' }
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('../views/Privacy.vue'),
    meta: { pageKey: 'privacy' }
  },
  {
    path: '/terms',
    name: 'Terms',
    component: () => import('../views/Terms.vue'),
    meta: { pageKey: 'terms' }
  },
  {
    path: '/copyright',
    name: 'Copyright',
    component: () => import('../views/Copyright.vue'),
    meta: { pageKey: 'copyright' }
  },
  {
    path: '/infringement',
    name: 'Infringement',
    component: () => import('../views/Infringement.vue'),
    meta: { pageKey: 'infringement' }
  },
  {
    path: '/distro/:distroName?',
    name: 'Distro',
    component: Distro,
    meta: { pageKey: 'distro' }
  },
  {
    path: '/docs/:docId?',
    name: 'Docs',
    component: Docs,
    meta: { pageKey: 'docs' }
  },
  {
    // Logto 登录回调（路径由 services/logto.js 统一定义）
    path: LOGTO_CALLBACK_PATH,
    name: 'AuthCallback',
    component: AuthCallback
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 滚动发生在 .site-content 容器内（navbar 以下），window 滚动已禁用
    if (savedPosition) return savedPosition;
    // 同一发行版配置页内的参数切换（选择另一个发行版）保持滚动位置，
    // 避免在指南中部点快捷入口/下拉时被拉回页顶
    if (to.name === 'Distro' && from.name === 'Distro') return false;
    return new Promise((resolve) => {
      setTimeout(() => {
        const container = document.querySelector('.site-content');
        if (container) container.scrollTo({ top: 0 });
        resolve({ top: 0 });
      }, 100);
    });
  }
})

// 全局路由守卫 - 更新页面头部信息
router.beforeEach((to, from, next) => {
  const pageKey = to.meta.pageKey
  if (pageKey) {
    // 延迟执行，确保 DOM 已准备好
    setTimeout(() => {
      updatePageMeta(pageKey)
    }, 0)
  }
  next()
})

// 切换页面时静默刷新登录态（在账户中心修改昵称/密码后切页即可同步，失败不闪断）
router.afterEach((to, from) => {
  if (to.path !== from.path) refreshAuth(true)
})

export default router
