<template>
  <div class="docs">
    <Banner title="官方文档" />
    <section class="py-5">
      <div class="container">
        <div class="alert alert-info mb-5">
          本文档翻译自官方 Flatpak 文档，最新版本请参考 <a href="https://docs.flatpak.org/en/latest/" target="_blank" class="alert-link">官方文档网站</a>。
        </div>

        <div class="row g-4">
          <div class="col-md-3">
            <div class="card shadow-sm sticky-top" style="top: 20px;">
              <div class="card-body">
                <h5 class="card-title border-bottom pb-2">文档导航</h5>
                <ul class="nav flex-column nav-pills">
                  <li class="nav-item mb-1">
                    <a class="nav-link active" href="#introduction">介绍</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#getting-started">入门指南</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#basic-concepts">基础概念</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#building-apps">构建应用</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#publishing">发布应用</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#desktop-integration">桌面集成</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#sandboxing">沙箱机制</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#portals">Portals 接口</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#command-reference">命令参考</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#troubleshooting">问题排查</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="col-md-9">
            <div id="introduction" class="mb-5">
              <h3>介绍</h3>
              <p class="lead">Flatpak 是一个用于 Linux 桌面应用分发的框架，其核心目标是解决 Linux 生态中应用分发碎片化的问题。</p>
              <p>Flatpak 允许开发者创建可以在几乎任何 Linux 发行版上运行的应用包，同时为用户提供沙箱安全隔离、统一的更新机制和跨发行版的一致体验。</p>
              
              <h5 class="mt-4">核心特性</h5>
              <ul>
                <li>跨发行版兼容性：一次构建，在所有支持 Flatpak 的发行版上运行</li>
                <li>沙箱隔离：应用运行在独立的环境中，不会影响系统和其他应用</li>
                <li>增量更新：只下载更新的部分，节省带宽和时间</li>
                <li>版本回滚：可以随时回滚到应用的之前版本</li>
                <li>多版本共存：可以同时安装同一个应用的不同版本</li>
              </ul>
            </div>

            <div id="getting-started" class="mb-5">
              <h3>入门指南</h3>
              <div class="row g-3">
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h5 class="card-title">用户指南</h5>
                      <p class="card-text">了解如何在你的 Linux 发行版上安装和配置 Flatpak，以及如何安装、更新和管理 Flatpak 应用。</p>
                      <router-link to="/distro" class="btn btn-sm btn-primary">查看发行版配置教程</router-link>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h5 class="card-title">开发者指南</h5>
                      <p class="card-text">学习如何将你的应用打包为 Flatpak 格式，从环境搭建到发布的完整流程。</p>
                      <router-link to="/developer" class="btn btn-sm btn-primary">查看开发者指南</router-link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="basic-concepts" class="mb-5">
              <h3>基础概念</h3>
              <div class="row g-3">
                <div class="col-md-4">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">运行时 (Runtime)</h6>
                      <p class="card-text small">运行时是提供通用依赖的集合，应用可以依赖运行时来避免打包重复的库。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">SDK</h6>
                      <p class="card-text small">软件开发包，包含了运行时和开发工具，用于构建 Flatpak 应用。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Manifest</h6>
                      <p class="card-text small">应用的构建配置文件，描述了应用的依赖、构建步骤和权限等信息。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">沙箱</h6>
                      <p class="card-text small">应用运行的隔离环境，默认只能访问自身的文件和明确授权的资源。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Portals</h6>
                      <p class="card-text small">安全的 API 接口，让沙箱内的应用可以安全地访问系统资源。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Flatpak 仓库</h6>
                      <p class="card-text small">用于托管和分发 Flatpak 应用的服务器，Flathub 是最大的公共仓库。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="building-apps" class="mb-5">
              <h3>构建应用</h3>
              <ol class="list-group list-group-numbered mb-3">
                <li class="list-group-item">安装 Flatpak 和对应的 SDK</li>
                <li class="list-group-item">创建应用的 Manifest 文件</li>
                <li class="list-group-item">使用 flatpak-builder 构建应用</li>
                <li class="list-group-item">测试构建好的应用</li>
                <li class="list-group-item">导出应用包或上传到仓库</li>
              </ol>
              <p>详细的构建教程请参考 <router-link to="/developer" class="text-decoration-none">开发者指南</router-link>。</p>
            </div>

            <div id="publishing" class="mb-5">
              <h3>发布应用</h3>
              <p>你可以通过以下方式发布你的 Flatpak 应用：</p>
              <ul>
                <li>提交到 <a href="https://flathub.org/" target="_blank" class="text-decoration-none">Flathub</a> 公共仓库，这是最主流的分发方式</li>
                <li>搭建自己的 Flatpak 仓库</li>
                <li>导出为单文件 bundle 直接分发</li>
              </ul>
            </div>

            <div id="desktop-integration" class="mb-5">
              <h3>桌面集成</h3>
              <p>Flatpak 应用会自动集成到桌面环境中，包括：</p>
              <ul>
                <li>应用菜单图标和启动器</li>
                <li>文件类型关联</li>
                <li>通知和系统托盘</li>
                <li>主题适配</li>
                <li>全局菜单集成</li>
              </ul>
            </div>

            <div id="sandboxing" class="mb-5">
              <h3>沙箱机制</h3>
              <p>Flatpak 使用以下 Linux 内核特性实现沙箱隔离：</p>
              <ul>
                <li>命名空间 (Namespaces)：隔离进程、网络、文件系统等资源</li>
                <li>Seccomp：限制应用可以调用的系统调用</li>
                <li>绑定挂载 (Bind mounts)：控制应用可以访问的文件系统路径</li>
              </ul>
              <p>默认情况下，Flatpak 应用只能访问自己的私有文件目录，其他系统资源都需要明确授权才能访问。</p>
            </div>

            <div id="portals" class="mb-5">
              <h3>Portals 接口</h3>
              <p>Portals 是 Flatpak 提供的安全 API，让沙箱内的应用可以在用户授权的情况下访问系统资源，包括：</p>
              <ul>
                <li>文件选择：让用户选择应用可以访问的文件或目录</li>
                <li>打开 URI：打开链接、发送邮件等</li>
                <li>通知：发送系统通知</li>
                <li>摄像头和麦克风：访问多媒体设备</li>
                <li>位置：获取用户地理位置</li>
                <li>打印：使用系统打印机</li>
              </ul>
            </div>

            <div id="command-reference" class="mb-5">
              <h3>命令参考</h3>
              <div class="table-responsive">
                <table class="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th>命令</th>
                      <th>说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>flatpak install &lt;仓库&gt; &lt;应用ID&gt;</code></td>
                      <td>安装应用</td>
                    </tr>
                    <tr>
                      <td><code>flatpak update</code></td>
                      <td>更新所有已安装的应用和运行时</td>
                    </tr>
                    <tr>
                      <td><code>flatpak list</code></td>
                      <td>列出已安装的应用和运行时</td>
                    </tr>
                    <tr>
                      <td><code>flatpak run &lt;应用ID&gt;</code></td>
                      <td>运行应用</td>
                    </tr>
                    <tr>
                      <td><code>flatpak uninstall &lt;应用ID&gt;</code></td>
                      <td>卸载应用</td>
                    </tr>
                    <tr>
                      <td><code>flatpak repair</code></td>
                      <td>修复 Flatpak 安装问题</td>
                    </tr>
                    <tr>
                      <td><code>flatpak remote-list</code></td>
                      <td>列出已配置的仓库</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div id="troubleshooting" class="mb-5">
              <h3>问题排查</h3>
              <h5>常见问题</h5>
              <div class="accordion" id="troubleAccordion">
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#t1">
                      应用无法启动怎么办？
                    </button>
                  </h2>
                  <div id="t1" class="accordion-collapse collapse" data-bs-parent="#troubleAccordion">
                    <div class="accordion-body">
                      尝试在终端中运行 <code>flatpak run &lt;应用ID&gt;</code> 查看错误输出，根据错误信息排查问题。如果是权限问题，可以使用 Flatseal 调整应用权限。
                    </div>
                  </div>
                </div>
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#t2">
                      应用占用空间太大怎么办？
                    </button>
                  </h2>
                  <div id="t2" class="accordion-collapse collapse" data-bs-parent="#troubleAccordion">
                    <div class="accordion-body">
                      运行 <code>flatpak uninstall --unused</code> 可以删除未使用的运行时，释放磁盘空间。Flatpak 使用 deduplication 技术，相同的文件只会存储一份，实际占用空间通常比看起来小很多。
                    </div>
                  </div>
                </div>
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#t3">
                      应用无法访问我的文件怎么办？
                    </button>
                  </h2>
                  <div id="t3" class="accordion-collapse collapse" data-bs-parent="#troubleAccordion">
                    <div class="accordion-body">
                      可以使用 Flatseal 图形工具给应用授予对应目录的访问权限，或者在启动应用时使用 <code>flatpak run --filesystem=&lt;路径&gt; &lt;应用ID&gt;</code> 临时授权。
                    </div>
                  </div>
                </div>
              </div>
              <p class="mt-3">更多常见问题请查看 <router-link to="/faq" class="text-decoration-none">常见问题页面</router-link>。</p>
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
  name: 'Docs',
  components: {
    Banner
  }
}
</script>