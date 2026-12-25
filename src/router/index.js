import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Distro from '../views/Distro.vue'
import Docs from '../views/Docs.vue'
import NotFound from '../views/NotFound.vue'
import { updatePageMeta } from '../config/meta.js'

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
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.name === 'Home' && to.hash === '#quick-start') {
      const quickStart = document.getElementById('quick-start');
      quickStart?.scrollIntoView({ block: 'start' });
      quickStart?.focus({ preventScroll: true });
      return false;
    }
    // 滚动发生在 .site-content 容器内（navbar 以下），window 滚动已禁用
    if (savedPosition) return savedPosition;
    // 同一发行版配置页内的参数切换（选择另一个发行版）保持滚动位置，
    // 避免在指南中部点快捷入口/下拉时被拉回页顶
    if (to.name === from.name && ['Distro', 'Docs'].includes(to.name)) return false;
    return new Promise((resolve) => {
      setTimeout(() => {
        const container = document.querySelector('.site-content');
        if (container) container.scrollTo({ top: 0 });
        resolve({ top: 0 });
      }, 100);
    });
  }
})

// 全局路由守卫 - 先按路由写入默认页面头部信息
// 必须同步执行：Docs.vue / Distro.vue 会在加载数据后调用 updatePageMeta 覆盖各自的标题与描述，
// 若这里再延迟 setTimeout 执行，会把组件刚设置好的专属标题覆盖回「官方文档 / 发行版配置指南」
router.beforeEach((to, from, next) => {
  const pageKey = to.meta.pageKey
  if (pageKey) updatePageMeta(pageKey)
  next()
})

export default router
