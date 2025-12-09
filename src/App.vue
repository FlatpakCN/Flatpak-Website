<template>
    <Navbar />
    <router-view />
    <Footer />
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
  .home, .distro, .about {
    min-height: calc(100vh - 120px); /* 减去导航栏和页脚的高度 */
  }
</style>