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

        <!-- 关于 Flatpak 项目（原版团队说明与许可） -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">关于 Flatpak 项目</h3>
            <p class="fs-6">Flatpak 由独立的社区开发，由贡献者、志愿者和支持组织共同组成。它是一个真正的上游开源项目，致力于为所有人提供可用的技术和服务，不绑定任何单一厂商。</p>
            <p>我们与其他自由软件项目保持紧密联系，包括 Freedesktop 项目。所有代码均自由开放，无需签署贡献者协议；欢迎志愿者与支持组织以平等的合作伙伴身份加入。</p>
            <p class="text-muted">内容源自 <a href="https://flatpak.org/about" target="_blank" rel="noopener">flatpak.org/about</a>，版权说明见下方「版权声明」。</p>
          </div>
        </div>

        <!-- 相关链接 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">相关链接</h3>
            <h6 class="text-muted mb-2">站内</h6>
            <div class="d-flex flex-wrap gap-3 mb-4">
              <router-link to="/" class="btn btn-outline-secondary"><i class="bi bi-house me-2"></i>首页</router-link>
              <router-link to="/distro" class="btn btn-outline-secondary"><i class="bi bi-gear me-2"></i>发行版配置</router-link>
              <router-link to="/docs" class="btn btn-outline-secondary"><i class="bi bi-book me-2"></i>文档</router-link>
              <a href="//apps.flatpak.cn" target="_blank" class="btn btn-outline-secondary">
                浏览应用 <i class="bi bi-arrow-up-right"></i>
              </a>
              <a href="https://cnb.cool/FlatpakCN/Flatpak-Website" target="_blank" class="btn btn-outline-secondary">
                源代码 <i class="bi bi-arrow-up-right"></i>
              </a>
            </div>
            <h6 class="text-muted mb-2">站外</h6>
            <div class="d-flex flex-wrap gap-3">
              <a href="https://flatpak.org" target="_blank" class="btn btn-outline-secondary">
                Flatpak 官网 <i class="bi bi-arrow-up-right"></i>
              </a>
              <a href="https://flathub.org" target="_blank" class="btn btn-outline-secondary">
                Flathub <i class="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- 联系我们 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">联系我们</h3>
            <p>如有问题或建议，欢迎通过邮箱联系我们：<a href="mailto:yan@zhiming.xyz">yan@zhiming.xyz</a></p>
          </div>
        </div>

        <!-- 版权声明 -->
        <div class="row">
          <div class="col-12">
            <h3 class="mb-3">版权声明</h3>
            <p class="mb-2"><strong>中文站（FlatpakCN 中文网）</strong>：本站原创内容（中文翻译、教程、页面设计等）版权归 FlatpakCN 所有，欢迎转载，但请注明出处并保留本站链接。</p>
            <p class="mb-0"><strong>官网（flatpak.org）</strong>：本站引用的 Flatpak 官方内容（团队说明、文档等）版权归 Flatpak 团队所有，遵循 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> 许可。</p>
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
