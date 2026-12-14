<template>
  <div class="about">
    <Banner title="关于我们" />

    <section class="fp-lattice site-reading-panel">
      <div>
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

        <!-- FlatpakCN 应用商店 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">FlatpakCN 应用商店</h3>
            <p class="fs-6">FlatpakCN 应用商店（apps.flatpak.cn）专注于 Flatpak 应用分发，为中文用户提供应用的浏览、搜索、安装与管理体验。</p>
            <ul>
              <li><strong>海量应用，随心选择</strong> — 从熟悉的大厂应用到新兴的独立开发者佳作，数千款应用满足您的所需。</li>
              <li><strong>透明安全</strong> — 清晰可见应用是否已通过开发者验证、所需权限，以及是否开源并可审计。</li>
              <li><strong>精心策划</strong> — 通过首页轮播、每日推荐与分类精选，发现有趣且优质的应用。</li>
              <li><strong>随处可用，设备无界</strong> — 无论 Steam Deck、Linux 工作站、树莓派还是罕见的 Linux 手机，都能获得合适的应用。</li>
              <li><strong>无需命令行</strong> — 配合 FlatpakCN 本地服务，可直接在网页中完成安装、卸载与更新。</li>
            </ul>
            <p class="mb-2">开发者可通过 Flathub 发布应用，触达多个发行版的用户群；应用数据基于 Flathub 公开数据构建。</p>
            <div class="d-flex flex-wrap gap-3">
              <a href="https://apps.flatpak.cn" target="_blank" class="btn btn-primary">
                <i class="bi bi-box me-2"></i>打开应用商店
              </a>
              <a href="https://docs.flathub.org/docs/category/for-app-authors" target="_blank" rel="noopener" class="btn btn-outline-secondary">
                发布应用 <i class="bi bi-arrow-up-right"></i>
              </a>
              <a href="https://cnb.cool/FlatpakCN/Flatpak-Apps" target="_blank" rel="noopener" class="btn btn-outline-secondary">
                源代码 <i class="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- FlatPark 补充源 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">FlatPark 补充源</h3>
            <p class="fs-6">FlatpakCN 应用商店在 Flathub 之外还引用了 <a href="https://flatpark.org/" target="_blank" rel="noopener">FlatPark</a> 应用源作为补充，收录部分尚未上架 Flathub 的应用；这些应用同样通过 Flatpak 安装与更新，数据来自 FlatPark 的签名仓库。</p>
            <a
              href="https://flatpark.org/"
              target="_blank"
              rel="noopener"
              class="d-inline-block fp-focus"
              aria-label="前往 FlatPark 官网"
            >
              <img src="@/assets/badges/get-it-on-flatpark.svg" alt="Get it on FlatPark" width="154" height="56" loading="lazy" class="d-block">
            </a>
          </div>
        </div>

        <!-- FlatpakCN 本地服务 -->
        <div class="row mb-5">
          <div class="col-12">
            <h3 class="mb-3">FlatpakCN 本地服务</h3>
            <p class="fs-6">FlatpakCN 本地服务运行在您的电脑后台，为应用商店的「应用管理」提供安装、卸载、更新等本地 Flatpak 操作能力，通过本地 HTTP API 与网页通信，自动识别架构、可注册开机自启。</p>
            <p class="mb-2">安装后，您可以在应用商店直接管理已安装的应用与运行时：查看列表、检查更新、一键卸载、导出/导入应用列表等，无需命令行。</p>
            <p class="text-muted small mb-3">该服务为开源软件，仅在本地监听，不会上传您的个人数据。</p>
            <a href="https://cnb.cool/FlatpakCN/Flatpakcn-service" target="_blank" rel="noopener" class="btn btn-outline-secondary">
              源代码仓库 <i class="bi bi-arrow-up-right"></i>
            </a>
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
            <p class="mb-0">如有问题或建议，欢迎通过邮箱联系我们：<a href="mailto:flatpak@jumbotron.cn">flatpak@jumbotron.cn</a></p>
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
