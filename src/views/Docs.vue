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
                    <a class="nav-link" href="#manifest-reference">Manifest 参考</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#permission-reference">权限参考</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#user-advanced">用户进阶指南</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#developer-advanced">开发者进阶指南</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#contributing">贡献指南</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#best-practices">最佳实践</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#common-mistakes">常见误区</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#glossary">术语表</a>
                  </li>
                  <li class="nav-item mb-1">
                    <a class="nav-link" href="#distro-guide">发行版集成指南</a>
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

            <div id="manifest-reference" class="mb-5">
              <h3>Manifest 参考</h3>
              <p>Manifest 是 Flatpak 应用的构建配置文件，支持 JSON 和 YAML 两种格式，核心字段包括：</p>
              <div class="table-responsive">
                <table class="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th>字段</th>
                      <th>说明</th>
                      <th>示例</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>id</code></td>
                      <td>应用唯一标识符，反向域名格式</td>
                      <td><code>org.mozilla.Firefox</code></td>
                    </tr>
                    <tr>
                      <td><code>runtime</code></td>
                      <td>应用依赖的运行时</td>
                      <td><code>org.freedesktop.Platform</code></td>
                    </tr>
                    <tr>
                      <td><code>runtime-version</code></td>
                      <td>运行时版本</td>
                      <td><code>23.08</code></td>
                    </tr>
                    <tr>
                      <td><code>sdk</code></td>
                      <td>构建使用的 SDK</td>
                      <td><code>org.freedesktop.Sdk</code></td>
                    </tr>
                    <tr>
                      <td><code>command</code></td>
                      <td>应用启动命令</td>
                      <td><code>firefox</code></td>
                    </tr>
                    <tr>
                      <td><code>finish-args</code></td>
                      <td>应用的权限配置</td>
                      <td><code>--socket=x11</code></td>
                    </tr>
                    <tr>
                      <td><code>modules</code></td>
                      <td>应用和依赖的构建模块列表</td>
                      <td>包含 sources、build-commands 等子字段</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div id="permission-reference" class="mb-5">
              <h3>权限参考</h3>
              <p>Flatpak 应用的权限通过 finish-args 配置，常用权限包括：</p>
              <h5 class="mt-3">文件系统权限</h5>
              <ul>
                <li><code>--filesystem=home</code>：访问用户家目录</li>
                <li><code>--filesystem=/path</code>：访问指定路径</li>
                <li><code>--filesystem=host</code>：访问整个主机文件系统</li>
                <li><code>--filesystem=xdg-download</code>：访问下载目录</li>
                <li><code>--filesystem=xdg-documents</code>：访问文档目录</li>
              </ul>
              <h5 class="mt-3">套接字权限</h5>
              <ul>
                <li><code>--socket=x11</code>：X11 显示服务</li>
                <li><code>--socket=wayland</code>：Wayland 显示服务</li>
                <li><code>--socket=pulseaudio</code>：音频服务</li>
                <li><code>--socket=session-bus</code>：会话 D-Bus</li>
                <li><code>--socket=system-bus</code>：系统 D-Bus</li>
                <li><code>--socket=cups</code>：打印服务</li>
              </ul>
              <h5 class="mt-3">设备权限</h5>
              <ul>
                <li><code>--device=dri</code>：GPU 渲染设备</li>
                <li><code>--device=all</code>：所有设备访问权限</li>
                <li><code>--device=input</code>：输入设备</li>
              </ul>
              <h5 class="mt-3">特性权限</h5>
              <ul>
                <li><code>--talk-name=org.freedesktop.Notifications</code>：发送通知</li>
                <li><code>--talk-name=org.gnome.Shell.Screenshot</code>：截屏权限</li>
                <li><code>--own-name=org.mpris.MediaPlayer2.*</code>：注册 MPRIS 媒体控制接口</li>
              </ul>
            </div>

            <div id="user-advanced" class="mb-5">
              <h3>用户进阶指南</h3>
              <h5 class="mt-3">覆盖应用权限</h5>
              <p>使用 <code>flatpak override</code> 命令可以全局或针对单个应用覆盖默认权限：</p>
              <pre class="bg-light p-2 rounded"><code># 给 Firefox 授予访问下载目录的权限
flatpak override --filesystem=xdg-download org.mozilla.Firefox

# 全局禁用所有应用的网络访问
flatpak override --unshare=network

# 重置应用的自定义权限
flatpak override --reset org.mozilla.Firefox</code></pre>
              <h5 class="mt-3">管理仓库</h5>
              <pre class="bg-light p-2 rounded"><code># 添加 Flathub 仓库
flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo

# 列出所有仓库
flatpak remote-list

# 删除仓库
flatpak remote-delete flathub

# 禁用仓库
flatpak remote-modify --disable flathub</code></pre>
              <h5 class="mt-3">应用版本管理</h5>
              <pre class="bg-light p-2 rounded"><code># 查看应用的可用版本
flatpak remote-info --log flathub org.mozilla.Firefox

# 安装指定版本的应用
flatpak update --commit=&lt;commit-hash&gt; org.mozilla.Firefox

# 锁定应用版本，禁止自动更新
flatpak mask org.mozilla.Firefox

# 解锁应用版本
flatpak mask --remove org.mozilla.Firefox</code></pre>
            </div>

            <div id="developer-advanced" class="mb-5">
              <h3>开发者进阶指南</h3>
              <h5 class="mt-3">调试应用</h5>
              <pre class="bg-light p-2 rounded"><code># 运行应用并输出调试信息
flatpak run --devel --command=bash org.mozilla.Firefox

# 安装 SDK 扩展用于调试
flatpak install org.freedesktop.Sdk.Debug

# 使用 gdb 调试应用
flatpak run --devel --command=gdb org.mozilla.Firefox</code></pre>
              <h5 class="mt-3">构建优化</h5>
              <ul>
                <li>使用 <code>ccache</code> 加速重复构建：添加 <code>--ccache</code> 参数到 flatpak-builder 命令</li>
                <li>并行构建：设置 <code>MAKEFLAGS=-j$(nproc)</code> 环境变量</li>
                <li>避免打包不必要的文件：使用 <code>cleanup</code> 字段删除构建产物中的多余文件</li>
              </ul>
              <h5 class="mt-3">应用更新</h5>
              <p>使用 Flathub 的自动更新机制，当上游应用发布新版本时，Flathub 会自动检测并构建新版本的 Flatpak 包。</p>
            </div>

            <div id="contributing" class="mb-5">
              <h3>贡献指南</h3>
              <p>你可以通过多种方式为 Flatpak 生态做贡献：</p>
              <ol>
                <li>为 Flathub 打包新应用：按照 Flathub 的提交指南提交应用 Manifest</li>
                <li>参与 Flatpak 开发：贡献代码到 <a href="https://github.com/flatpak/flatpak" target="_blank" class="text-decoration-none">Flatpak 主仓库</a></li>
                <li>改进文档：翻译或完善官方文档和中文文档</li>
                <li>报告 Bug：在对应仓库提交 Issue，提供详细的复现步骤</li>
                <li>帮助用户：在社区论坛、聊天群组回答其他用户的问题</li>
              </ol>
              <p>更多贡献指南请参考官方的 <a href="https://github.com/flatpak/flatpak/blob/main/CONTRIBUTING.md" target="_blank" class="text-decoration-none">CONTRIBUTING.md</a> 文件。</p>
            </div>

            <div id="best-practices" class="mb-5">
              <h3>最佳实践</h3>
              
              <h5 class="mt-3">用户使用最佳实践</h5>
              <ul>
                <li>优先从官方仓库（如Flathub）安装应用，避免安装来源不明的Flatpak包</li>
                <li>定期运行 <code>flatpak update</code> 更新应用和运行时，保持安全</li>
                <li>定期运行 <code>flatpak uninstall --unused</code> 清理未使用的运行时，释放磁盘空间</li>
                <li>使用Flatseal图形工具管理应用权限，避免过度授权</li>
                <li>对于不需要网络的应用，可以禁用网络权限提升安全性</li>
              </ul>

              <h5 class="mt-3">应用打包最佳实践</h5>
              <ul>
                <li>使用反向域名格式作为应用ID，如 <code>org.yourname.AppName</code></li>
                <li>尽量使用官方提供的运行时，避免打包不必要的依赖</li>
                <li>最小化应用权限，只申请必要的权限，遵循最小权限原则</li>
                <li>使用Portals接口访问系统资源，而不是直接授予文件系统权限</li>
                <li>在Manifest中添加合适的cleanup规则，删除构建过程中产生的多余文件</li>
                <li>提供AppStream元数据，包含应用描述、截图、更新日志等信息</li>
                <li>对应用进行沙箱测试，确保在默认权限下可以正常运行</li>
              </ul>

              <h5 class="mt-3">安全最佳实践</h5>
              <ul>
                <li>避免授予应用 <code>--filesystem=host</code> 权限，除非绝对必要</li>
                <li>不要以root身份运行Flatpak应用</li>
                <li>定期审查应用权限，移除不再需要的权限</li>
                <li>对于敏感应用，可以使用 <code>flatpak run --sandbox</code> 启动完全隔离的沙箱环境</li>
                <li>使用官方签名的运行时和应用，避免使用未签名的自定义仓库</li>
              </ul>
            </div>

            <div id="common-mistakes" class="mb-5">
              <h3>常见误区</h3>
              
              <h5 class="mt-3">用户常见误解</h5>
              <div class="row g-3">
                <div class="col-md-6">
                  <div class="card h-100 border-warning">
                    <div class="card-body">
                      <h6 class="card-title fw-bold text-warning">❌ 误区：Flatpak 应用占用空间比原生包大很多</h6>
                      <p class="card-text small">Flatpak 使用 deduplication 技术，相同的运行时和库文件只会存储一份。当安装多个应用时，实际占用空间远小于单个应用安装包的总和。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100 border-warning">
                    <div class="card-body">
                      <h6 class="card-title fw-bold text-warning">❌ 误区：Flatpak 应用运行速度比原生应用慢</h6>
                      <p class="card-text small">Flatpak 应用直接运行在主机内核上，几乎没有性能损耗。大多数情况下，Flatpak 应用的运行速度和原生应用没有区别。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100 border-warning">
                    <div class="card-body">
                      <h6 class="card-title fw-bold text-warning">❌ 误区：Flatpak 应用都是沙箱化的，所以绝对安全</h6>
                      <p class="card-text small">沙箱可以提升安全性，但不是绝对的。仍然需要注意应用权限的授予，避免给不可信的应用授予过高的权限。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100 border-warning">
                    <div class="card-body">
                      <h6 class="card-title fw-bold text-warning">❌ 误区：Flatpak 只能用于桌面应用</h6>
                      <p class="card-text small">虽然 Flatpak 主要面向桌面应用，但也可以用于打包命令行工具和服务端应用，只是这不是它的主要设计目标。</p>
                    </div>
                  </div>
                </div>
              </div>

              <h5 class="mt-4">开发者常见错误</h5>
              <ul>
                <li><strong>过度申请权限：</strong>为了方便直接授予host文件系统权限，而不是使用Portals接口</li>
                <li><strong>打包冗余依赖：</strong>在应用中打包运行时已经提供的库，导致安装包体积变大</li>
                <li><strong>使用绝对路径：</strong>在应用中硬编码绝对路径，导致在沙箱环境中无法正常运行</li>
                <li><strong>忽略AppStream元数据：</strong>没有提供完整的应用信息，导致应用在软件中心中展示不完整</li>
                <li><strong>不处理高DPI：</strong>应用没有适配高DPI显示，在高分屏上显示模糊</li>
                <li><strong>使用系统主题：</strong>强制使用系统主题，导致在没有对应主题的环境中显示异常</li>
              </ul>
            </div>

            <div id="glossary" class="mb-5">
              <h3>术语表</h3>
              <div class="row g-3">
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">App ID</h6>
                      <p class="card-text small">应用的唯一标识符，使用反向域名格式，如 <code>org.mozilla.Firefox</code>。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Runtime (运行时)</h6>
                      <p class="card-text small">包含通用库和依赖的集合，多个应用可以共享同一个运行时。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">SDK</h6>
                      <p class="card-text small">软件开发包，包含运行时和开发工具，用于构建Flatpak应用。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Manifest</h6>
                      <p class="card-text small">应用的构建配置文件，描述应用的源、依赖、构建步骤和权限等。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Sandbox (沙箱)</h6>
                      <p class="card-text small">应用运行的隔离环境，限制应用对系统资源的访问。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Portals</h6>
                      <p class="card-text small">安全API接口，允许沙箱内的应用在用户授权下访问系统资源。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Flatpak Remote (仓库)</h6>
                      <p class="card-text small">用于存储和分发Flatpak应用和运行时的服务器。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Flathub</h6>
                      <p class="card-text small">最大的公共Flatpak应用仓库，包含数千个应用。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">OSTree</h6>
                      <p class="card-text small">用于操作系统和应用分发的版本控制文件系统，是Flatpak的底层技术之一。</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="card h-100">
                    <div class="card-body">
                      <h6 class="card-title fw-bold">Bubblewrap</h6>
                      <p class="card-text small">用于创建沙箱环境的底层工具，Flatpak使用它来实现进程隔离。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="distro-guide" class="mb-5">
              <h3>发行版集成指南</h3>
              <p class="lead">如果您是Linux发行版维护者，可以参考以下步骤在您的发行版中集成Flatpak支持：</p>
              
              <h5 class="mt-3">1. 打包Flatpak</h5>
              <ul>
                <li>确保打包最新稳定版本的Flatpak，包含bubblewrap、ostree、libseccomp等依赖</li>
                <li>启用systemd支持（可选但推荐）</li>
                <li>配置正确的文件权限和安装路径</li>
                <li>启用bash/zsh/fish命令补全</li>
              </ul>

              <h5 class="mt-3">2. 默认配置</h5>
              <ul>
                <li>默认添加Flathub仓库（根据发行版政策可选）</li>
                <li>配置系统级和用户级的Flatpak安装路径</li>
                <li>启用PAM模块来设置XDG_DATA_DIRS等环境变量</li>
                <li>配置polkit规则允许普通用户安装和管理Flatpak应用</li>
              </ul>

              <h5 class="mt-3">3. 桌面集成</h5>
              <ul>
                <li>确保桌面环境的软件中心支持Flatpak（如GNOME Software、KDE Discover）</li>
                <li>默认安装Flatseal图形权限管理工具（可选）</li>
                <li>在系统更新管理器中集成Flatpak应用更新</li>
                <li>配置桌面环境自动启动Flatpak的portal服务</li>
              </ul>

              <h5 class="mt-3">4. 文档支持</h5>
              <ul>
                <li>在发行版文档中添加Flatpak使用教程</li>
                <li>提供常见问题的解决方案</li>
                <li>建立和Flatpak上游的沟通渠道，及时反馈发行版特定问题</li>
              </ul>

              <div class="alert alert-info mt-4">
                官方维护了各发行版的集成指南，详情请参考 <a href="https://docs.flatpak.org/en/latest/distribution-integration.html" target="_blank" class="alert-link">官方发行版集成文档</a>。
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