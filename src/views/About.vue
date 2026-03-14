<template>
  <div class="about">
    <Banner title="关于我们" />
    
    <!-- 关于我们内容 -->
    <section class="py-5">
      <div class="container">
        <div class="row mb-5">
          <div class="col-12">
            <h2>FlatpakCN 中文网（扁平包）</h2>
            <p class="fs-6">FlatpakCN 是一个专注于 Flatpak 应用分发的中文网站，致力于为中文用户提供方便、安全的应用安装体验，同时提供 Flatpak 相关的中文文档、教程和资讯。</p>
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <h3 class="mb-4">Flatpak 发展历程</h3>
            <div class="timeline">
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2007年8月</h5>
                <p>Alexander Larsson 发布了 Glick，这是他的第一个应用打包框架</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2011年11月</h5>
                <p>Glick 2 发布，这是第一个 Glick 框架的现代化版本</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2012年7月</h5>
                <p>在 GUADEC 上举办了"GNOME OS"会议，包括了新应用打包格式的初步规划</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2012年9月</h5>
                <p>Alexander Larsson 发布了实验性的"bundler"框架</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2013年1月</h5>
                <p>在布鲁塞尔的 GNOME 开发者体验黑客松上讨论了"Linux Apps"提案</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2014年12月</h5>
                <p>开始开发 xdg-app，也就是后来的 Flatpak</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2015年3月</h5>
                <p>xdg-app 0.1 发布，这是 Flatpak 的第一个版本</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2015年12月</h5>
                <p>GNOME 的"Software"应用获得了安装 xdg-app 应用的能力</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年5月</h5>
                <p>xdg-app 更名为 Flatpak，发布 0.6.0 版本；随附的新闻稿得到了 Red Hat、Endless Computers 和 Collabora 的支持</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年6月</h5>
                <p>开始开发桌面 portals 安全框架</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年6月</h5>
                <p>LibreOffice 是第一个采用 Flatpak 在 Linux 上发布的主流应用</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年7月</h5>
                <p>GTK+ 3.21.4 发布，包含对 portals 框架的初步支持</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年8月</h5>
                <p>Endless OS 3.0 发布，这是第一个默认使用 Flatpak 的公开操作系统。Apertis IVI 也公开宣布采用 Flatpak</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年11月</h5>
                <p>ClearLinux 宣布采用 Flatpak</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2016年12月</h5>
                <p>Flatpak 0.8.0 发布，这是第一个长期支持的稳定系列的开始</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2017年5月</h5>
                <p>Flathub 托管服务初步软启动</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2017年5月</h5>
                <p>KDE Plasma 5.10 发布，包含对 portals 的初步支持</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2017年10月</h5>
                <p>Flatpak 0.10.0 发布，标志着第二个支持的稳定发布系列的开始</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2017年10月</h5>
                <p>KDE Plasma 5.11 发布，"Discover"应用获得了安装 Flatpak 应用的能力</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2017年10月</h5>
                <p>GIMP 采用 Flatpak 在 Linux 上发布</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2017年11月</h5>
                <p>Linux Mint 18.3 发布，包含开箱即用的 Flatpak 集成</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2018年8月</h5>
                <p>Flatpak 1.0 发布，这是新稳定系列的第一个版本，带来了重要的新功能；Flathub 测试期结束；Freedesktop 运行时 18.08 发布，采用新的支持期政策</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2018年9月</h5>
                <p>KDE 推出 KDE 测试应用 Flatpak 仓库</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2019年12月</h5>
                <p>elementary OS 5.1 Hera 发布，包含开箱即用的 Flatpak 集成</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2020年4月</h5>
                <p>Mozilla 采用 Flatpak 在 Linux 上发布 Firefox</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2020年4月</h5>
                <p>System76 发布 Pop!_OS 20.04，包含开箱即用的 Flatpak 集成</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2021年10月</h5>
                <p>1Password 采用 Flatpak 在 Linux 上发布</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2022年2月</h5>
                <p>Valve 发布 Steam Deck，这是一款手持视频游戏主机，包含开箱即用的 Flatpak 和 Flathub 集成</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2022年2月</h5>
                <p>OBS Studio 采用 Flatpak 在 Linux 上发布</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2022年5月</h5>
                <p>Red Hat Enterprise Linux Workstation 9 发布，包含开箱即用的 Flatpak 集成</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2022年10月</h5>
                <p>Flathub 推出验证状态功能</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2023年4月</h5>
                <p>Purism 推出 Flatpak 和 PureOS Flatpak 仓库</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2023年4月</h5>
                <p>Valve 为流行的 Steam 应用采用 portals</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2023年5月</h5>
                <p>Flathub 提供超过 2000 个应用，庆祝总下载量达到 10 亿次</p>
              </div>
              <div class="timeline-item mb-4">
                <h5 class="fw-bold">2023年10月</h5>
                <p>Discord 采用 Flatpak 在 Linux 上发布</p>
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

export default {
  name: 'About',
  components: {
    Banner
  }
}
</script>