<template>
  <footer class="footer-dark">
    <div class="container">
      <div class="row">
        <div class="col-md-4 text-center text-md-start">
          <div class="flatpak-logo fs-4">
            <i class="bi bi-box"></i> FlatpakCN
          </div>
        </div>
        <div class="col-md-4 mt-4 mt-md-0">
          <ul class="list-unstyled">
            <li><router-link to="/" class="text-white text-decoration-none">首页</router-link></li>
            <li><router-link to="/distro" class="text-white text-decoration-none">发行版配置</router-link></li>
            <li><a href="#" class="text-white text-decoration-none">浏览应用<i class="bi bi-arrow-up-right"></i></a></li>
          </ul>
        </div>
        <div class="col-md-4 mt-4 mt-md-0">
          <ul class="list-unstyled">
            <li><router-link to="/about" class="text-white text-decoration-none">关于</router-link></li>
          </ul>
          <div class="mt-3">
            <!-- <i class="bi bi-twitter me-2"></i> <i class="bi bi-mastodon"></i> -->
          </div>
        </div>
      </div>
    </div>
    <div class="container-fluid bg-black mt-4 py-3">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start mb-2 mb-md-0">
            <a :href="beianInfo.icpLink" target="_blank" class="text-white text-decoration-none me-3">{{ beianInfo.icp }}</a>
          </div>
          <div class="col-md-6 text-center text-md-end">
            <img src="@/assets/gongan/ga.webp" alt="公安备案" title="公安备案" style="height: 20px;" class="me-2">
            <a :href="beianInfo.gonganLink" target="_blank" class="text-white text-decoration-none">{{ beianInfo.gongan }}</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { siteConfig } from '@/config/apps.js';

export default {
  name: 'Footer',
  computed: {
    beianInfo() {
      return siteConfig.beian;
    }
  }
}
</script>

<style scoped>
/* 底部黑色区域样式 */
.footer-dark {
  background-color: #000;
  color: white;
  padding: 2rem 0;
}

.flatpak-logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.flatpak-logo i {
  padding: 0.25rem;
  border-radius: 4px;
  margin-right: 0.5rem;
}

.list-unstyled li {
  margin-bottom: 0.5rem;
}
</style>
