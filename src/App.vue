<template>
  <div id="app-wrapper">
    <Navbar />
    <router-view />
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer
  }
}
</script>

<style>
/* 全局样式 */
#app-wrapper {
  padding-top: 76px; /* 为固定导航栏留出空间 */
}

.home, .distro, .about {
  min-height: calc(100vh - 342px); /* 减去导航栏和页脚的高度 */
}
</style>