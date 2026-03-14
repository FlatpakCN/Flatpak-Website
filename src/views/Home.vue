<template>
  <div class="home">
    <Banner title="Linux 应用的未来" />

    <!-- 应用展示 & 按钮区域 -->
    <section class="py-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-8">
            <p class="fs-5">立即使用 Flatpak，从丰富的应用库中安装所需应用</p>
            <AppShowcase />
          </div>
          <div class="col-md-4 text-md-end mt-4 mt-md-0">
            <button class="btn btn-primary btn-lg mb-2" @click="goToDistro">立即配置</button>
            <p class="small">已完成配置？前往<a href="//apps.flatpak.cn" target="_blank">Flathub</a>安装应用。</p>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 特性介绍区域（修复版） -->
    <section class="feature-section py-5">
      <div class="container">
        <div class="row">
          <div class="col-12 text-center">
            <h2>应用开发者的全新天地</h2>
            <p>Flatpak 让应用分发变得更美好。其优势包括：</p>
          </div>
        </div>
        
        <!-- 栅格行：移动端1列，平板/桌面2列，间距优化 -->
        <div class="row g-4 g-md-5"> <!-- g-4=移动端间距，g-md-5=平板以上间距 -->
          <!-- 左侧特性 -->
          <div class="col-12 col-md-6">
            <h5 class="fw-bold mt-4">一次构建，适配所有发行版</h5>
            <p>只需开发一款应用，即可发布到整个 Linux 桌面生态。</p>

            <h5 class="fw-bold mt-4">一致的运行环境</h5>
            <p>在与用户环境完全相同的环境中开发和测试应用。</p>

            <h5 class="fw-bold mt-4">简易的构建工具</h5>
            <p>Flatpak 构建工具简单易用，并配有完整的<a href="#">文档说明</a>。</p>

            <h5 class="fw-bold mt-4">便捷的分发方式</h5>
            <p>通过<a href="#">Flathub</a>，让您的应用触达日益增长的 Flatpak 用户群体。</p>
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
          <button class="btn btn-primary me-2">5 分钟快速入门</button>
          <button class="btn btn-outline-primary">开发者指南</button>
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

    <!-- 用户评价 -->
    <section class="py-5">
      <div class="container">
        <div class="text-center mb-5">
          <h2>大家对 Flatpak 的评价</h2>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm">
              <div class="card-body">
                <p class="card-text">
                  将 Flatpak 技术引入 Debian，使我们能够在可预测的环境中运行应用，使用最合适的库栈，而不会影响基础操作系统的稳定性和灵活性。
                </p>
                <div class="mt-3">
                  <p class="fw-bold mb-0">Simon McVittie</p>
                  <p class="text-muted small">Collabora 高级软件工程师</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm">
              <div class="card-body">
                <p class="card-text">
                  在 Endless，我们很自豪能成为这一运动的一部分，并已经完全接受了 Flatpak，我们已经将所有应用都转换为 Flatpak 格式用于即将发布的版本，并将继续构建新的 Flatpak 应用。
                </p>
                <div class="mt-3">
                  <p class="fw-bold mb-0">Jonathan Blandford</p>
                  <p class="text-muted small">Endless 软件工程副总裁</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm">
              <div class="card-body">
                <p class="card-text">
                  Fedora Workstation 团队对 Flatpak 及其为简化 Linux 桌面开发带来的前景感到非常兴奋。我们计划继续支持这项工作。
                </p>
                <div class="mt-3">
                  <p class="fw-bold mb-0">Christian F.K. Schaller</p>
                  <p class="text-muted small">Red Hat 高级经理</p>
                </div>
              </div>
            </div>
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
  methods: {
    goToDistro() {
      this.$router.push('/distro')
    }
  }
}
</script>

