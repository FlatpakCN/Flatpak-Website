import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Distro from '../views/Distro.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/distro',
    name: 'Distro',
    component: Distro
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router