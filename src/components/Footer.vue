<template>
  <footer class="footer-dark">
    <div class="watermark"></div>
    <div class="container">
      <div class="row">
        <div class="col-md-4 text-center text-md-start">
          <div class="flatpak-logo fs-4">
            <img src="@/assets/icons/Flatpak-White.svg" alt="Flatpak" title="Flatpak" style="height: 36px;"> Flatpak
          </div>
        </div>
        <div class="col-md-4 mt-4 mt-md-0">
          <ul class="list-unstyled">
            <li><router-link to="/" class="text-white text-decoration-none"><i class="bi bi-house me-2"></i>首页</router-link></li>
            <li><router-link to="/distro" class="text-white text-decoration-none"><i class="bi bi-gear me-2"></i>发行版配置</router-link></li>
            <li><router-link to="/docs" class="text-white text-decoration-none"><i class="bi bi-book me-2"></i>文档</router-link></li>
            <li><a href="//apps.flatpak.cn" target="_blank" class="text-white text-decoration-none"><i class="bi bi-box-arrow-up-right me-2"></i>浏览应用</a></li>
            <li><router-link to="/about" class="text-white text-decoration-none"><i class="bi bi-info-circle me-2"></i>关于</router-link></li>
          </ul>
        </div>
        <div class="col-md-4 mt-4 mt-md-0">
          <ul class="list-unstyled">
            <li><a href="/sitemap.xml" class="text-white text-decoration-none"><i class="bi bi-diagram-3 me-2"></i>网站地图</a></li>
            <li><a href="https://flatpak.org/" target="_blank" class="text-white text-decoration-none"><img src="@/assets/icons/Flatpak-White.svg" alt="Flatpak" title="Flatpak" style="height: 20px;"> Flatpak <i class="bi bi-arrow-up-right"></i></a></li>
          </ul>
          <div class="mt-3">
            <a href="https://cnb.cool/FlatpakCN/Flatpak-Website" target="_blank" class="text-white text-decoration-none"><img src="@/assets/icons/CNB-White.svg" alt="CNB" title="CNB.COOL 云原生构建" style="height: 20px;"> 云原生构建 <i class="bi bi-arrow-up-right"></i></a>
          </div>
          <!-- 友情链接 -->
          <div v-if="friendLinks.length" class="mt-3">
            <h6 class="fw-bold mb-2"><i class="bi bi-link-45deg me-2"></i>友情链接</h6>
            <ul class="list-unstyled mb-0">
              <li v-for="link in friendLinks" :key="link.url">
                <a :href="link.url" target="_blank" rel="noopener" class="friend-link text-decoration-none">
                  <i class="bi me-2" :class="link.icon"></i>{{ link.name }} <i class="bi bi-arrow-up-right"></i>
                </a>
              </li>
            </ul>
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
import { siteConfig, friendLinks as friendLinksConfig } from '@/config/apps.js';

export default {
  name: 'Footer',
  computed: {
    beianInfo() {
      return siteConfig.beian;
    },
    friendLinks() {
      return friendLinksConfig;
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
  position: relative;
  overflow: hidden;
}

.watermark {
  position: absolute;
  right: 0;
  bottom: 0;
  height: 100%;
  width: -webkit-fill-available;
  width: -moz-available;
  background: url('/favicon.svg') no-repeat bottom right;
  background-size: contain;
  opacity: 0.2;
  pointer-events: none;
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

/* 友情链接 */
.friend-link {
  color: #fff;
}

.friend-link:hover {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: underline !important;
}
</style>
