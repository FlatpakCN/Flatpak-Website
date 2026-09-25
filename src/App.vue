<template>
  <div id="app-wrapper">
    <Navbar />
    <router-view />
    <Footer />
    <AlertModal />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import AlertModal from './components/AlertModal.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer,
    AlertModal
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

/* 卡片 / 下拉菜单：参考 Apps 站风格——去边框，统一阴影 */
/* 主站页面为纯白底，阴影需比 Apps 站更明显才能区分层级 */
:root {
  --app-shadow: 0 2px 12px rgba(0, 0, 0, 0.16);
}
.card {
  border: none;
  box-shadow: var(--app-shadow);
}
.dropdown-menu {
  border: none;
  box-shadow: var(--app-shadow);
}
</style>
