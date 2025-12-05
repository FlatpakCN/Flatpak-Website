<template>
  <nav class="navbar navbar-light bg-light">
    <div class="container">
      <router-link class="navbar-brand" to="/">{{ siteTitle }}</router-link>
      <div>
        <router-link to="/distro" class="text-dark me-3">发行版配置</router-link>
        <router-link to="/about" class="text-dark">关于</router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { siteConfig } from '@/config/apps.js';

export default {
  name: 'Navbar',
  computed: {
    siteTitle() {
      return siteConfig.title;
    }
  }
}
</script>

<style scoped>
.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}
</style>
