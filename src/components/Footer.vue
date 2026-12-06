<script setup>
import { siteConfig, friendLinks } from '@/config/apps.js';

const { beian } = siteConfig;
// 页脚链接分组与应用商店（Flatpak-Apps）AppFooter.vue 保持一致：
// 导航 = 站内入口（各站不同）；相关链接 = 两站互为镜像；协议与声明 = 统一四项（本站本地路由）；友情链接 = 两站同款
const groups = [
  {
    title: '导航',
    links: [
      { label: '首页', to: '/' },
      { label: '发行版配置', to: '/distro' },
      { label: '文档', to: '/docs' },
      { label: '关于', to: '/about' },
    ],
  },
  {
    title: '相关链接',
    links: [
      { label: '应用商店', href: 'https://apps.flatpak.cn', external: true },
      { label: 'Flatpak 项目官网', href: 'https://flatpak.org/', external: true },
      { label: 'Flathub', href: 'https://flathub.org/', external: true },
      { label: '网站地图', href: '/sitemap.xml' },
      { label: '云原生构建（CNB）', href: 'https://cnb.cool/FlatpakCN/Flatpak-Website', external: true },
    ],
  },
  {
    title: '协议与声明',
    links: [
      { label: '隐私政策', to: '/privacy' },
      { label: '用户协议', to: '/terms' },
      { label: '版权声明', to: '/copyright' },
      { label: '侵权投诉', to: '/infringement' },
    ],
  },
  { title: '友情链接', links: friendLinks.map(link => ({ label: link.name, href: link.url, external: true })) },
].filter(group => group.links.length);
</script>

<template>
  <footer class="fp-footer site-footer">
    <div class="container-xl">
      <div class="fp-footer__main row g-4">
        <div class="col-lg-3">
          <div class="d-flex align-items-center gap-2 fw-bold fs-5">
            <span class="fp-brand-mark" aria-hidden="true"></span>
            Flatpak
          </div>
          <p class="fp-footer__description small mt-2 mb-0">Flatpak 中文社区站点，提供发行版配置指南、中文文档与 Flatpak 应用商店。</p>
        </div>
        <nav class="col-lg-9" aria-label="页脚导航">
          <div class="row g-4">
            <div v-for="group in groups" :key="group.title" class="col-6 col-sm-3">
              <p class="fw-semibold mb-2">{{ group.title }}</p>
              <ul class="list-unstyled mb-0">
                <li v-for="link in group.links" :key="link.to || link.href">
                  <RouterLink v-if="link.to" :to="link.to" class="fp-footer__link fp-focus">
                    {{ link.label }}
                  </RouterLink>
                  <a
                    v-else
                    :href="link.href"
                    :target="link.external ? '_blank' : undefined"
                    :rel="link.external ? 'noopener' : undefined"
                    class="fp-footer__link fp-focus"
                  >
                    {{ link.label }}<i v-if="link.external" class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>

      <div class="fp-footer__registry d-flex flex-wrap align-items-center gap-1 gap-md-3">
        <a :href="beian.icpLink" target="_blank" rel="noopener" class="fp-footer__link fp-focus">{{ beian.icp }}</a>
        <a :href="beian.gonganLink" target="_blank" rel="noopener" class="fp-footer__link fp-focus d-inline-flex align-items-center gap-2">
          <img src="@/assets/gongan/ga.webp" alt="" width="16" height="16" loading="lazy">
          {{ beian.gongan }}
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
}
</style>
