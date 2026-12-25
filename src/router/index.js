import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import DistroView from '../views/DistroView.vue'
import DocsView from '../views/DocsView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import { updatePageMeta } from '../config/meta.js'

const routes = [
  { path: '/', name: 'Home', component: HomeView, meta: { pageKey: 'home' } },
  { path: '/about', name: 'About', component: AboutView, meta: { pageKey: 'about' } },
  { path: '/privacy', name: 'Privacy', component: () => import('../views/PrivacyView.vue'), meta: { pageKey: 'privacy' } },
  { path: '/terms', name: 'Terms', component: () => import('../views/TermsView.vue'), meta: { pageKey: 'terms' } },
  { path: '/copyright', name: 'Copyright', component: () => import('../views/CopyrightView.vue'), meta: { pageKey: 'copyright' } },
  { path: '/infringement', name: 'Infringement', component: () => import('../views/InfringementView.vue'), meta: { pageKey: 'infringement' } },
  { path: '/distro/:distroName?', name: 'Distro', component: DistroView, meta: { pageKey: 'distro' } },
  { path: '/docs/:docId?', name: 'Docs', component: DocsView, meta: { pageKey: 'docs' } },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFoundView }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.name === 'Home' && to.hash === '#quick-start') {
      const quickStart = document.getElementById('quick-start')
      quickStart?.scrollIntoView({ block: 'start' })
      quickStart?.focus({ preventScroll: true })
      return false
    }
    if (savedPosition) return savedPosition
    if (to.name === from.name && ['Distro', 'Docs'].includes(to.name)) return false
    return new Promise((resolve) => {
      setTimeout(() => {
        const container = document.querySelector('.site-content')
        if (container) container.scrollTo({ top: 0 })
        resolve({ top: 0 })
      }, 100)
    })
  }
})

router.beforeEach((to, _from, next) => {
  const pageKey = to.meta.pageKey
  if (pageKey) updatePageMeta(pageKey)
  next()
})

export default router
