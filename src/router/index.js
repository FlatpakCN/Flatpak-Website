import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Distro from '../views/Distro.vue'
import Developer from '../views/Developer.vue'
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
    path: '/distro',
    name: 'Distro',
    component: Distro,
    meta: { pageKey: 'distro' }
  },
  {
    path: '/developer',
    name: 'Developer',
    component: Developer,
    meta: { pageKey: 'developer' }
  },
  {
    path: '/faq',
    name: 'Faq',
    component: () => import('../views/Faq.vue'),
    meta: { pageKey: 'faq' }
  },
  {
    path: '/presentations',
    name: 'Presentations',
    component: () => import('../views/Presentations.vue'),
    meta: { pageKey: 'presentations' }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/Blog.vue'),
    meta: { pageKey: 'blog' }
  },
  {
    path: '/press',
    name: 'Press',
    component: () => import('../views/Press.vue'),
    meta: { pageKey: 'press' }
  },
  {
    path: '/docs',
    name: 'Docs',
    component: () => import('../views/Docs.vue'),
    meta: { pageKey: 'docs' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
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

export default router