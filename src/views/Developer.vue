<template>
  <div class="developer">
    <Banner title="开发者指南" />
    
    <section class="py-5">
      <div class="container">
        <!-- 目录导航 -->
        <div class="row mb-5">
          <div class="col-12">
            <nav class="navbar navbar-expand-lg bg-light rounded p-3">
              <div class="container-fluid">
                <span class="navbar-brand mb-0 h5">目录</span>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#tocNav">
                  <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="tocNav">
                  <ul class="nav nav-pills flex-column flex-sm-row">
                    <li class="nav-item"><a class="nav-link" href="#introduction">简介</a></li>
                    <li class="nav-item"><a class="nav-link" href="#installation">安装环境</a></li>
                    <li class="nav-item"><a class="nav-link" href="#quickstart">快速入门</a></li>
                    <li class="nav-item"><a class="nav-link" href="#manifest">Manifest</a></li>
                    <li class="nav-item"><a class="nav-link" href="#runtime">运行时</a></li>
                    <li class="nav-item"><a class="nav-link" href="#permissions">权限</a></li>
                    <li class="nav-item"><a class="nav-link" href="#building">构建</a></li>
                    <li class="nav-item"><a class="nav-link" href="#distribution">分发</a></li>
                  </ul>
                </div>
              </div>
            </nav>
          </div>
        </div>

        <!-- 简介部分 -->
        <div class="row mb-5" id="introduction">
          <div class="col-12">
            <h2>简介</h2>
            <p>Flatpak 是一个用于 Linux 桌面应用打包和分发的框架。它提供了一个安全隔离的环境，让开发者可以一次性构建应用，然后在各种不同的 Linux 发行版上运行。</p>
            
            <h4 class="mt-4">为什么选择 Flatpak？</h4>
            <ul>
              <li><strong>一次构建，处处运行</strong> - 无需为每个发行版单独打包</li>
              <li><strong>安全隔离</strong> - 应用在沙箱中运行，保护系统安全</li>
              <li><strong>依赖一致</strong> - 应用自带运行时，确保依赖一致</li>
              <li><strong>独立更新</strong> - 应用更新不依赖系统包管理器</li>
              <li><strong>回滚支持</strong> - 可以轻松回滚到之前的版本</li>
            </ul>
          </div>
        </div>

        <!-- 安装环境部分 -->
        <div class="row mb-5" id="installation">
          <div class="col-12">
            <h2>安装开发环境</h2>
            <p>在开始开发 Flatpak 应用之前，您需要安装必要的工具。</p>
            
            <h4 class="mt-4">安装 Flatpak</h4>
            <div class="alert alert-info">
              <p class="mb-0">大多数 Linux 发行版已经预装了 Flatpak。如果没有，请使用您的包管理器安装：</p>
            </div>
            
            <div class="row">
              <div class="col-md-6 mb-3">
                <div class="card h-100">
                  <div class="card-header">Ubuntu / Debian</div>
                  <div class="card-body">
                    <pre class="mb-0"><code>sudo apt install flatpak flatpak-builder</code></pre>
                  </div>
                </div>
              </div>
              <div class="col-md-6 mb-3">
                <div class="card h-100">
                  <div class="card-header">Fedora</div>
                  <div class="card-body">
                    <pre class="mb-0"><code>sudo dnf install flatpak flatpak-builder</code></pre>
                  </div>
                </div>
              </div>
              <div class="col-md-6 mb-3">
                <div class="card h-100">
                  <div class="card-header">Arch Linux</div>
                  <div class="card-body">
                    <pre class="mb-0"><code>sudo pacman -S flatpak flatpak-builder</code></pre>
                  </div>
                </div>
              </div>
              <div class="col-md-6 mb-3">
                <div class="card h-100">
                  <div class="card-header">openSUSE</div>
                  <div class="card-body">
                    <pre class="mb-0"><code>sudo zypper install flatpak flatpak-builder</code></pre>
                  </div>
                </div>
              </div>
            </div>

            <h4 class="mt-4">添加 Flathub 仓库</h4>
            <pre><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>
            
            <h4 class="mt-4">安装 SDK 运行时</h4>
            <p>Flatpak 使用 SDK（软件开发包）来构建应用。安装 GNOME 平台和 SDK：</p>
            <pre><code>flatpak install flathub org.freedesktop.Platform//23.08 org.freedesktop.Sdk//23.08</code></pre>
            <p class="text-muted">注意：请根据您的应用需求选择合适的 SDK 版本。当前稳定版本为 23.08。</p>
          </div>
        </div>

        <!-- 快速入门部分 -->
        <div class="row mb-5" id="quickstart">
          <div class="col-12">
            <h2>快速入门：创建您的第一个 Flatpak</h2>
            <p>让我们通过一个简单的示例来了解如何创建 Flatpak 应用。</p>
            
            <h4 class="mt-4">步骤 1：创建项目目录</h4>
            <pre><code>mkdir my-app && cd my-app</code></pre>
            
            <h4 class="mt-4">步骤 2：创建应用目录结构</h4>
            <pre><code>mkdir -p my-app/files/bin
mkdir -p my-app/export</code></pre>
            
            <h4 class="mt-4">步骤 3：创建简单应用</h4>
            <p>创建一个简单的 "Hello World" 脚本：</p>
            <pre><code>#!/bin/bash
echo "Hello from Flatpak!"</code></pre>
            <p>保存为 <code>files/bin/hello-flatpak</code> 并添加执行权限：</p>
            <pre><code>chmod +x files/bin/hello-flatpak</code></pre>
            
            <h4 class="mt-4">步骤 4：创建 Metainfo 文件</h4>
            <p>创建 <code>metainfo.xml</code> 文件描述您的应用：</p>
            <pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;component type="desktop-application"&gt;
  &lt;id&gt;com.example.Hello&lt;/id&gt;
  &lt;name&gt;Hello Flatpak&lt;/name&gt;
  &lt;summary&gt;A simple Hello World application&lt;/summary&gt;
  &lt;metadata_license&gt;CC0-1.0&lt;/metadata_license&gt;
  &lt;project_license&gt;MIT&lt;/project_license&gt;
  &lt;description&gt;
    &lt;p&gt;This is a simple Hello World application to demonstrate Flatpak packaging.&lt;/p&gt;
  &lt;/description&gt;
  &lt;launchable type="desktop-id"&gt;com.example.Hello.desktop&lt;/launchable&gt;
  &lt;url type="homepage"&gt;https://example.com&lt;/url&gt;
  &lt;developer_name&gt;Example Developer&lt;/developer_name&gt;
  &lt;content_rating type="oars-1.1"/&gt;
&lt;/component&gt;</code></pre>
            
            <h4 class="mt-4">步骤 5：创建桌面入口文件</h4>
            <p>创建 <code>com.example.Hello.desktop</code> 文件：</p>
            <pre><code>[Desktop Entry]
Name=Hello Flatpak
Comment=A simple Hello World application
Exec=hello-flatpak
Icon=com.example.Hello
Terminal=false
Type=Application
Categories=Utility;</code></pre>
            
            <div class="alert alert-success mt-4">
              <strong>下一步：</strong> 接下来您需要创建 <code>flatpak-manifest.json</code> 文件来定义如何构建您的应用。详见下一节。
            </div>
          </div>
        </div>

        <!-- Manifest 部分 -->
        <div class="row mb-5" id="manifest">
          <div class="col-12">
            <h2>Manifest 文件</h2>
            <p>Manifest 文件是 Flatpak 构建配置的核心。它告诉 flatpak-builder 如何构建您的应用。</p>
            
            <h4 class="mt-4">JSON 格式 Manifest</h4>
            <p>现代 Flatpak 使用 JSON 格式的 manifest 文件（.json）：</p>
            <pre><code>{
  "app-id": "com.example.Hello",
  "runtime": "org.freedesktop.Platform",
  "runtime-version": "23.08",
  "sdk": "org.freedesktop.Sdk",
  "command": "hello-flatpak",
  "finish-args": [
    "--share=ipc",
    "--socket=x11",
    "--socket=wayland"
  ],
  "modules": [
    {
      "name": "hello-flatpak",
      "buildsystem": "simple",
      "build-commands": [
        "install -Dm755 hello-flatpak /app/bin/hello-flatpak",
        "install -Dm644 com.example.Hello.desktop /app/share/applications/com.example.Hello.desktop",
        "install -Dm644 com.example.Hello.metainfo.xml /app/share/metainfo/com.example.Hello.metainfo.xml"
      ],
      "sources": [
        {
          "type": "file",
          "path": "hello-flatpak"
        },
        {
          "type": "file",
          "path": "com.example.Hello.desktop"
        },
        {
          "type": "file",
          "path": "com.example.Hello.metainfo.xml"
        }
      ]
    }
  ]
}</code></pre>
            
            <h4 class="mt-4">YAML 格式 Manifest</h4>
            <p>Flatpak 也支持 YAML 格式的 manifest（.yaml 或 .yml）：</p>
            <pre><code>app-id: com.example.Hello
runtime: org.freedesktop.Platform
runtime-version: '23.08'
sdk: org.freedesktop.Sdk
command: hello-flatpak

finish-args:
  - --share=ipc
  - --socket=x11
  - --socket=wayland

modules:
  - name: hello-flatpak
    buildsystem: simple
    build-commands:
      - install -Dm755 hello-flatpak /app/bin/hello-flatpak
      - install -Dm644 com.example.Hello.desktop /app/share/applications/com.example.Hello.desktop
    sources:
      - type: file
        path: hello-flatpak
      - type: file
        path: com.example.Hello.desktop</code></pre>
            
            <h4 class="mt-4">关键字段说明</h4>
            <div class="table-responsive">
              <table class="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>字段</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>app-id</code></td>
                    <td>应用的唯一标识符，遵循反向域名命名规范</td>
                  </tr>
                  <tr>
                    <td><code>runtime</code></td>
                    <td>应用使用的运行时环境（如 org.freedesktop.Platform）</td>
                  </tr>
                  <tr>
                    <td><code>runtime-version</code></td>
                    <td>运行时版本号</td>
                  </tr>
                  <tr>
                    <td><code>sdk</code></td>
                    <td>用于构建应用的软件开发包</td>
                  </tr>
                  <tr>
                    <td><code>command</code></td>
                    <td>启动应用的命令行名称</td>
                  </tr>
                  <tr>
                    <td><code>finish-args</code></td>
                    <td>传递给应用的沙箱权限</td>
                  </tr>
                  <tr>
                    <td><code>modules</code></td>
                    <td>构建模块列表，每个模块可以是源码、补丁或其他资源</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 运行时部分 -->
        <div class="row mb-5" id="runtime">
          <div class="col-12">
            <h2>运行时（Runtime）</h2>
            <p>运行时是 Flatpak 应用赖以运行的基础库集合。它们提供了应用所需的共享库和框架。</p>
            
            <h4 class="mt-4">官方运行时</h4>
            <div class="table-responsive">
              <table class="table table-bordered">
                <thead>
                  <tr>
                    <th>运行时</th>
                    <th>说明</th>
                    <th>适用场景</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>org.freedesktop.Platform</td>
                    <td>GNOME 平台运行时</td>
                    <td>GTK、GNOME 应用</td>
                  </tr>
                  <tr>
                    <td>org.kde.Platform</td>
                    <td>KDE 平台运行时</td>
                    <td>Qt、KDE 应用</td>
                  </tr>
                  <tr>
                    <td>org.freedesktop.BasePlatform</td>
                    <td>基础运行时</td>
                    <td>不需要完整桌面环境的应用</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <h4 class="mt-4">版本选择</h4>
            <p>每个运行时有多个版本可用。建议使用最新的稳定版本：</p>
            <ul>
              <li>23.08（当前稳定版）</li>
              <li>23.06</li>
              <li>22.08</li>
              <li>21.08</li>
            </ul>
            
            <h4 class="mt-4">自定义运行时</h4>
            <p>如果官方运行时不满足需求，您可以创建自定义运行时：</p>
            <pre><code>{
  "id": "org.example.MyRuntime",
  "runtime": "org.freedesktop.Platform",
  "runtime-version": "23.08",
  "sdk": "org.freedesktop.Sdk",
  "base": "org.freedesktop.Platform",
  "base-version": "23.08",
  "command": "my-app"
}</code></pre>
          </div>
        </div>

        <!-- 权限部分 -->
        <div class="row mb-5" id="permissions">
          <h2>权限系统</h2>
            <p>Flatpak 使用沙箱机制来保护系统安全。应用默认只能访问有限的系统资源，必须通过 <code>finish-args</code> 明确声明所需的权限。</p>
            
            <h4 class="mt-4">常用权限</h4>
            <div class="table-responsive">
              <table class="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>权限</th>
                    <th>说明</th>
                    <th>示例</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>--share=ipc</code></td>
                    <td>共享进程间通信</td>
                    <td>大多数 GUI 应用需要</td>
                  </tr>
                  <tr>
                    <td><code>--socket=x11</code></td>
                    <td>访问 X11 显示服务器</td>
                    <td>传统 X11 应用</td>
                  </tr>
                  <tr>
                    <td><code>--socket=wayland</code></td>
                    <td>访问 Wayland 显示服务器</td>
                    <td>现代 Wayland 应用</td>
                  </tr>
                  <tr>
                    <td><code>--socket=pulseaudio</code></td>
                    <td>访问音频系统</td>
                    <td>播放音频的应用</td>
                  </tr>
                  <tr>
                    <td><code>--device=dri</code></td>
                    <td>访问 GPU 加速</td>
                    <td>游戏、3D 应用</td>
                  </tr>
                  <tr>
                    <td><code>--share=network</code></td>
                    <td>访问网络</td>
                    <td>需要联网的应用</td>
                  </tr>
                  <tr>
                    <td><code>--filesystem=home</code></td>
                    <td>访问用户主目录</td>
                    <td>文件管理器等</td>
                  </tr>
                  <tr>
                    <td><code>--filesystem=xdg-documents</code></td>
                    <td>访问文档文件夹</td>
                    <td>文档处理应用</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <h4 class="mt-4">权限示例</h4>
            <pre><code>"finish-args": [
  "--share=ipc",
  "--socket=x11",
  "--socket=wayland",
  "--socket=pulseaudio",
  "--device=dri",
  "--share=network",
  "--filesystem=home",
  "--talk-name=org.freedesktop.Notifications"
]</code></pre>
            
            <h4 class="mt-4">Portal 接口</h4>
            <p>除了直接权限，Flatpak 还支持 Portal 接口。这是一种更安全的访问系统资源的方式：</p>
            <ul>
              <li><strong>文件选择器</strong> - <code>org.freedesktop.portal.FileChooser</code></li>
              <li><strong>通知</strong> - <code>org.freedesktop.portal.Notifications</code></li>
              <li><strong>位置服务</strong> - <code>org.freedesktop.portal.Location</code></li>
              <li><strong>截屏</strong> - <code>org.freedesktop.portal.Screenshot</code></li>
            </ul>
            <p>使用 Portal 不需要特殊权限，它们会在运行时动态请求用户授权。</p>
        </div>

        <!-- 构建部分 -->
        <div class="row mb-5" id="building">
          <div class="col-12">
            <h2>构建应用</h2>
            <p>使用 flatpak-builder 工具来构建和打包您的 Flatpak 应用。</p>
            
            <h4 class="mt-4">构建命令</h4>
            <pre><code>flatpak-builder --force-clean --user --install-deps-from=flathub build-dir com.example.Hello.json</code></pre>
            
            <p>参数说明：</p>
            <ul>
              <li><code>--force-clean</code> - 每次构建前清理构建目录</li>
              <li><code>--user</code> - 安装到用户目录（无需 root 权限）</li>
              <li><code>--install-deps-from</code> - 从指定仓库安装依赖</li>
              <li><code>build-dir</code> - 构建目录</li>
              <li><code>com.example.Hello.json</code> - manifest 文件</li>
            </ul>
            
            <h4 class="mt-4">测试运行</h4>
            <pre><code>flatpak run com.example.Hello</code></pre>
            
            <h4 class="mt-4">导出为本地包</h4>
            <pre><code>flatpak build-export /tmp/my-repo com.example.Hello
flatpak build-bundle /tmp/my-repo com.example.Hello.flatpak com.example.Hello</code></pre>
          </div>
        </div>

        <!-- 分发部分 -->
        <div class="row mb-5" id="distribution">
          <div class="col-12">
            <h2>分发到 Flathub</h2>
            <p>Flathub 是 Flatpak 应用的官方分发平台。以下是提交应用到 Flathub 的步骤。</p>
            
            <h4 class="mt-4">步骤 1：准备您的仓库</h4>
            <p>将您的 Flatpak manifest 文件和源代码托管在 Git 仓库中。推荐使用 GitHub 或 GitLab。</p>
            
            <h4 class="mt-4">步骤 2：在 Flathub 注册</h4>
            <ol>
              <li>访问 <a href="https://github.com/flathub/org.example.MyApp" target="_blank">Flathub GitHub 仓库</a></li>
              <li>Fork 对应的模板仓库</li>
              <li>将您的 manifest 文件添加到仓库中</li>
              <li>提交 Pull Request</li>
            </ol>
            
            <h4 class="mt-4">步骤 3：CI 自动构建</h4>
            <p>Flathub 使用 GitHub Actions 自动构建您的应用。每次提交都会触发构建流程。</p>
            
            <h4 class="mt-4">应用 ID 规范</h4>
            <p>Flatpak 应用 ID 必须遵循以下规范：</p>
            <ul>
              <li>格式：<code>com.company.AppName</code></li>
              <li>使用反向域名命名</li>
              <li>必须与您的桌面文件 ID 匹配</li>
              <li>一旦发布，不建议更改</li>
            </ul>
            
            <h4 class="mt-4">审核标准</h4>
            <p>Flathub 对提交的应用有审核标准，确保：</p>
            <ul>
              <li>应用可以正常启动和运行</li>
              <li>遵循桌面入口规范</li>
              <li>权限请求合理且最小化</li>
              <li>提供正确的元数据</li>
              <li>没有恶意代码或后门</li>
            </ul>
            
            <div class="alert alert-info mt-4">
              <strong>提示：</strong> 详细审核标准请参考 <a href="https://docs.flathub.org/docs/for-app-authors/requirements/" target="_blank">Flathub 审核要求</a>
            </div>
          </div>
        </div>

        <!-- 更多资源 -->
        <div class="row mb-5">
          <div class="col-12">
            <h2>更多资源</h2>
            <div class="list-group">
              <a href="https://docs.flatpak.org/" target="_blank" class="list-group-item list-group-item-action">
                📖 Flatpak 官方文档
              </a>
              <a href="https://docs.flatpak.org/en/latest/manifests.html" target="_blank" class="list-group-item list-group-item-action">
                📄 Manifest 完整参考
              </a>
              <a href="https://docs.flathub.org/docs/for-app-authors/" target="_blank" class="list-group-item list-group-item-action">
                📱 Flathub 开发者指南
              </a>
              <a href="https://github.com/flathub/flatpak-builder-templates" target="_blank" class="list-group-item list-group-item-action">
                💻 构建模板
              </a>
              <a href="https://github.com/flatpak/awesome-flatpak" target="_blank" class="list-group-item list-group-item-action">
                🔗 Flatpak 相关资源列表
              </a>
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
  name: 'Developer',
  components: {
    Banner
  }
}
</script>

<style scoped>
.developer .card-header {
  font-weight: 600;
  background-color: #f8f9fa;
}

.developer pre {
  background-color: #f5f5f5;
  padding: 1rem;
  border-radius: 0.375rem;
  overflow-x: auto;
}

.developer code {
  color: #d63384;
}

.developer pre code {
  color: inherit;
}

.developer .nav-link {
  color: #495057;
}

.developer .nav-link:hover {
  color: #0d6efd;
}

@media (max-width: 768px) {
  .developer .nav-pills {
    flex-direction: column;
  }
  
  .developer .nav-pills .nav-link {
    margin-bottom: 0.25rem;
  }
}
</style>
