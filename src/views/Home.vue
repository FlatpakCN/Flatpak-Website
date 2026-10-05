<template>
  <div class="home">
    <Banner title="Linux 应用的未来" />

    <!-- 应用展示 & 快速行动卡片 -->
    <section class="py-5">
      <div class="container">
        <p class="fs-5 mb-0">立即使用 Flatpak，从丰富的应用库中安装所需应用</p>
        <AppShowcase />

        <div class="row g-3 g-md-4 mt-4">
          <div class="col-12 col-md-6">
            <button type="button" class="cta-card c-primary w-100 text-start" @click="goToDistro">
              <div class="cta-card__icon c-blue">
                <i class="bi bi-gear" aria-hidden="true"></i>
              </div>
              <div class="flex-grow-1">
                <div class="fw-bold">立即配置</div>
                <div class="small text-body-secondary">为你的 Linux 发行版添加 Flatpak 支持</div>
              </div>
              <i class="bi bi-chevron-right ms-auto" aria-hidden="true"></i>
            </button>
          </div>
          <div class="col-12 col-md-6">
            <a href="//apps.flatpak.cn" target="_blank" rel="noopener" class="cta-card c-success w-100 text-start text-decoration-none">
              <div class="cta-card__icon c-green">
                <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              </div>
              <div class="flex-grow-1">
                <div class="fw-bold">访问商店</div>
                <div class="small text-body-secondary">浏览应用集，发现更多 Linux 应用</div>
              </div>
              <i class="bi bi-chevron-right ms-auto" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 特性介绍区域：卡片化网格 -->
    <section class="feature-section py-5">
      <div class="container">
        <div class="row">
          <div class="col-12 text-center">
            <h2>应用开发者的全新天地</h2>
            <p class="text-body-secondary">Flatpak 让应用分发变得更美好。其优势包括：</p>
          </div>
        </div>

        <div class="row g-3 g-md-4 mt-2">
          <div v-for="f in features" :key="f.title" class="col-12 col-md-6 col-lg-3">
            <div class="feature-card h-100">
              <div class="feature-card__icon">
                <i :class="['bi', f.icon]" aria-hidden="true"></i>
              </div>
              <h6 class="fw-bold mb-1">{{ f.title }}</h6>
              <p class="mb-0 text-body-secondary small" v-html="f.desc"></p>
            </div>
          </div>
        </div>

        <!-- 按钮区域 -->
        <div class="feature-buttons text-center mt-4">
          <router-link to="/docs" class="btn btn-outline-primary">开发者指南 <i class="bi bi-arrow-up-right"></i></router-link>
        </div>
      </div>
    </section>

    <!-- 支持发行版统计 -->
    <section class="py-5 bg-light">
      <div class="container">
        <div class="row align-items-center g-3">
          <div class="col-md-8 text-center text-md-start">
            <h3 class="mb-1">Flatpak 目前支持 <span class="text-primary fw-bold fs-1">39+</span> 个 Linux 发行版</h3>
            <p class="mb-0 text-body-secondary">从 Ubuntu、Fedora 到 deepin、UOS，总有一款适合你。</p>
          </div>
          <div class="col-md-4 text-center text-md-end">
            <router-link to="/distro" class="btn btn-primary px-4">
              <i class="bi bi-list-check me-2" aria-hidden="true"></i>查看完整支持列表
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script>
import Banner from '../components/Banner.vue'
import AppShowcase from '../components/AppShowcase.vue'

export default {
  name: 'Home',
  components: {
    Banner,
    AppShowcase
  },
  data() {
    return {
      features: [
        { icon: 'bi-box-seam', title: '一次构建，适配所有发行版', desc: '只需开发一款应用，即可发布到整个 Linux 桌面生态。' },
        { icon: 'bi-layers', title: '一致的运行环境', desc: '在与用户环境完全相同的环境中开发和测试应用。' },
        { icon: 'bi-tools', title: '简易的构建工具', desc: '构建工具简单易用，并配有完整的<a href="/docs" class="text-decoration-none fw-medium">文档说明</a>。' },
        { icon: 'bi-shop', title: '便捷的分发方式', desc: '通过 Flathub，让您的应用触达日益增长的 Flatpak 用户群体。' },
        { icon: 'bi-shield-check', title: '稳定的运行时环境', desc: '运行时环境提供了可依赖的通用库平台。' },
        { icon: 'bi-diagram-3', title: '完全掌控依赖项', desc: '轻松地将自有库打包到应用中，互不干扰。' },
        { icon: 'bi-arrow-repeat', title: '面向未来的构建', desc: 'Flatpak 应用可持续兼容新版 Linux 发行版。' },
        { icon: 'bi-people', title: '独立的开源项目', desc: '由独立社区开发，不绑定任何单一厂商。' }
      ]
    }
  },
  methods: {
    goToDistro() {
      this.$router.push('/distro')
    }
  }
}
</script>

<style scoped>
.home-btn-mobile {
  width: 100%;
}

@media (min-width: 768px) {
  .home-btn-mobile {
    width: auto;
  }
}

/* 特性卡片 */
.feature-card {
  background: #fff;
  border: 1px solid rgba(0, 68, 158, 0.1);
  border-radius: 0.75rem;
  padding: 1.25rem 1.25rem 1rem;
  height: 100%;
}

/* 快速行动卡片（立即配置 / 访问商店）：与特性卡片同风格 */
.cta-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 0;
  border-radius: 0.75rem;
  padding: 1.25rem;
  color: #fff;
  text-decoration: none !important;
  transition: filter 0.15s ease;
}

.cta-card:hover {
  filter: brightness(1.08);
}

.cta-card:active {
  filter: brightness(0.95);
}

/* 配置：品牌蓝；商店：绿色区分 */
.cta-card.c-primary { background: linear-gradient(135deg, #00449e, #0062cc); }
.cta-card.c-success { background: linear-gradient(135deg, #146c43, #1a9a5c); }

.cta-card .fw-bold { font-size: 1.05rem; }
.cta-card .text-body-secondary { color: rgba(255, 255, 255, 0.82) !important; }

.cta-card__icon {
  width: 3rem;
  height: 3rem;
  border-radius: 0.625rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
}

.cta-card .bi-chevron-right {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.1rem;
}

.feature-card__icon {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.625rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
  background: rgba(0, 68, 158, 0.08);
  color: #00449e;
}

.feature-card p {
  line-height: 1.6;
}
</style>
