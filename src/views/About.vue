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

        <!-- 相关链接 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">相关链接</h3>
            <div class="d-flex flex-wrap gap-3">
              <a href="https://flatpak.org" target="_blank" class="btn btn-outline-secondary">
                Flatpak 官网 <i class="bi bi-arrow-up-right"></i>
              </a>
              <a href="//apps.flatpak.cn" target="_blank" class="btn btn-outline-secondary">
                浏览应用 <i class="bi bi-arrow-up-right"></i>
              </a>
              <a href="https://cnb.cool/FlatpakCN/Flatpak-Website" target="_blank" class="btn btn-outline-secondary">
                源代码 <i class="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- 联系我们 -->
        <div class="row">
          <div class="col-12">
            <h3 class="mb-3">联系我们</h3>
            <p>如有问题或建议，欢迎通过邮箱联系我们：<a href="mailto:yan@zhiming.xyz">yan@zhiming.xyz</a></p>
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
