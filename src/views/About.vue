<template>
  <div class="about">
    <Banner title="关于我们" />

    <section class="py-5">
      <div class="container">
        <!-- 关于 FlatpakCN -->
        <div class="row mb-5">
          <div class="col-12">
            <h2>FlatpakCN 中文网</h2>
            <p class="fs-6">FlatpakCN 是一个专注于 Flatpak 应用分发的中文网站，致力于为中文用户提供方便、安全的应用安装体验，同时提供 Flatpak 相关的中文文档、教程和资讯。</p>
            <p>本站是 Flatpak 社区的中文镜像站点，旨在降低中文用户使用 Flatpak 技术的门槛，让更多 Linux 用户享受到跨发行版应用分发的便利。</p>
          </div>
        </div>

        <!-- 关于 Flatpak 项目 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">关于 Flatpak 项目</h3>
            <p class="fs-6">Flatpak 由独立的社区开发，由贡献者、志愿者和支持组织共同组成。它是一个真正的上游开源项目，致力于为所有人提供可用的技术和服务，不绑定任何单一厂商。</p>
            <p class="mb-0">内容源自 <a href="https://flatpak.org/about" target="_blank" rel="noopener">flatpak.org/about</a>，相关版权说明见<a href="/copyright">版权声明</a>。</p>
          </div>
        </div>

        <!-- 法律信息 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">法律信息</h3>
            <p class="mb-2">使用本站前请阅读以下文件：</p>
            <div class="d-flex flex-wrap gap-3">
              <router-link to="/privacy" class="btn btn-outline-secondary"><i class="bi bi-shield-lock me-2"></i>隐私政策</router-link>
              <router-link to="/terms" class="btn btn-outline-secondary"><i class="bi bi-file-earmark-text me-2"></i>用户协议</router-link>
              <router-link to="/copyright" class="btn btn-outline-secondary"><i class="bi bi-c-circle me-2"></i>版权声明</router-link>
              <router-link to="/infringement" class="btn btn-outline-secondary"><i class="bi bi-envelope-exclamation me-2"></i>侵权投诉</router-link>
            </div>
          </div>
        </div>

        <!-- 联系我们 -->
        <div class="row">
          <div class="col-12">
            <h3 class="mb-3">联系我们</h3>
            <p class="mb-0">如有问题或建议，欢迎通过邮箱联系我们：<a href="mailto:yan@zhiming.xyz">yan@zhiming.xyz</a></p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'

export default {
  name: 'About',
  components: {
    Banner
  }
}
</script>
