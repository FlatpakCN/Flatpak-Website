<script setup>
import { siteConfig } from '@/config/apps.js'

const { beian } = siteConfig

const groups = [
  {
    title: '开始使用',
    links: [
      { label: '发行版配置', to: '/distro' },
      { label: '中文文档', to: '/docs' },
      { label: '应用商店', href: 'https://apps.flatpak.cn', external: true }
    ]
  },
  {
    title: '项目与社区',
    links: [
      { label: '关于与联系', to: '/about' },
      { label: 'Flatpak 项目官网', href: 'https://flatpak.org/', external: true },
      { label: 'Flathub', href: 'https://flathub.org/', external: true }
    ]
  }
]

const policies = [
  { label: '隐私政策', to: '/privacy' },
  { label: '用户协议', to: '/terms' },
  { label: '版权声明', to: '/copyright' },
  { label: '侵权投诉', to: '/infringement' }
]
</script>

<template>
  <footer class="fp-footer site-footer">
    <div class="fp-shell">
      <div class="fp-footer__main row g-7">
        <div class="col-12 lg:col-4">
          <NuxtLink to="/" class="fp-footer__brand d-inline-flex align-items-center gap-3 fw-bold fs-lg fp-focus">
            <span class="fp-brand-mark" aria-hidden="true"></span>
            FlatpakCN 中文网
          </NuxtLink>
          <p class="fp-footer__description small mt-3 mb-0">Flatpak 中文社区站点，提供发行版配置指南、中文文档与 Flatpak 应用商店。</p>
        </div>
        <nav
          v-for="group in groups"
          :key="group.title"
          class="col-6 lg:col-4"
          :aria-label="group.title"
        >
          <p class="fw-semibold mb-3">{{ group.title }}</p>
          <ul class="nav flex-column gap-0 mb-0">
            <li class="nav-item" v-for="link in group.links" :key="link.to || link.href">
              <NuxtLink v-if="link.to" :to="link.to" class="nav-link px-0 fp-footer__link fp-focus">
                {{ link.label }}
              </NuxtLink>
              <a
                v-else
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener' : undefined"
                class="nav-link px-0 fp-footer__link fp-focus"
              >
                {{ link.label }}<i v-if="link.external" class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="fp-footer__legal">
        <div class="nav fp-footer__policies">
          <NuxtLink v-for="policy in policies" :key="policy.to" :to="policy.to" class="nav-link px-0 fp-footer__link fp-focus">
            {{ policy.label }}
          </NuxtLink>
        </div>
        <div class="fp-footer__registry">
          <a :href="beian.icpLink" target="_blank" rel="noopener" class="fp-footer__link fp-focus">{{ beian.icp }}</a>
          <a :href="beian.gonganLink" target="_blank" rel="noopener" class="fp-footer__link fp-focus d-inline-flex align-items-center gap-3">
            <img src="@/assets/gongan/ga.webp" alt="" width="16" height="16" loading="lazy">
            {{ beian.gongan }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  --fp-logo: url('../assets/icons/Flatpak-White.svg');
}

.fp-footer__brand {
  color: inherit;
  text-decoration: none;
}
</style>
