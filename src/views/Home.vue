<template>
  <div class="home">
    <Banner title="Linux 应用的未来" />

    <!-- 应用展示 & 按钮区域 -->
    <section class="py-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-7">
            <p class="fs-5">立即使用 Flatpak，从丰富的应用库中安装所需应用</p>
            <AppShowcase />
          </div>
          <div class="col-md-5 mt-4 mt-md-0">
            <div class="d-flex flex-column gap-2 align-items-end">
              <button class="btn btn-primary home-btn-mobile" @click="goToDistro">
                <i class="bi bi-gear me-2"></i>立即配置
              </button>
              <a href="//apps.flatpak.cn" target="_blank" class="btn btn-success home-btn-mobile">
                <i class="bi bi-box-arrow-up-right me-2"></i>浏览应用
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 特性介绍区域 -->
    <section class="feature-section py-5">
      <div class="container">
        <div class="row">
          <div class="col-12 text-center">
            <h2>应用开发者的全新天地</h2>
            <p>Flatpak 让应用分发变得更美好。其优势包括：</p>
          </div>
        </div>
        
        <!-- 栅格行：移动端1列，平板/桌面2列，间距优化 -->
        <div class="row g-4 g-md-5">
          <!-- 左侧特性 -->
          <div class="col-12 col-md-6">
            <h5 class="fw-bold mt-4">一次构建，适配所有发行版</h5>
            <p>只需开发一款应用，即可发布到整个 Linux 桌面生态。</p>

            <h5 class="fw-bold mt-4">一致的运行环境</h5>
            <p>在与用户环境完全相同的环境中开发和测试应用。</p>

            <h5 class="fw-bold mt-4">简易的构建工具</h5>
            <p>Flatpak 构建工具简单易用，并配有完整的<router-link to="/docs" class="text-decoration-none fw-medium">文档说明</router-link>。</p>

            <h5 class="fw-bold mt-4">便捷的分发方式</h5>
            <p>通过 Flathub，让您的应用触达日益增长的 Flatpak 用户群体。</p>
          </div>

          <!-- 右侧特性 -->
          <div class="col-12 col-md-6">
            <h5 class="fw-bold mt-4">稳定的运行时环境</h5>
            <p>运行时环境提供了可依赖的通用库平台。</p>

            <h5 class="fw-bold mt-4">完全掌控依赖项</h5>
            <p>Flatpak 让您可以轻松地将自有库打包到应用中。</p>

            <h5 class="fw-bold mt-4">面向未来的构建</h5>
            <p>Flatpak 应用可持续兼容新版 Linux 发行版。</p>

            <h5 class="fw-bold mt-4">独立的开源项目</h5>
            <p>Flatpak 由独立社区开发，不绑定任何单一厂商。</p>
          </div>
        </div>

        <!-- 按钮区域 -->
        <div class="feature-buttons mt-4">
          <router-link to="/docs" class="btn btn-outline-primary">开发者指南 <i class="bi bi-arrow-up-right"></i></router-link>
        </div>
      </div>
    </section>

    <!-- 支持发行版统计 -->
    <section class="py-5 bg-light">
      <div class="container text-center">
        <h3 class="mb-4">Flatpak 目前支持 <span class="text-primary fw-bold">37+</span> 个 Linux 发行版</h3>
        <p class="mb-4">查看 <a href="/distro" class="text-decoration-none">完整支持列表</a>，找到你的发行版的配置教程。</p>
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
</style>
