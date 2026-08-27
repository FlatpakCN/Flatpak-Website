// 首页应用展示配置

// 应用配置数据（仅包含基本信息）
export const featuredApps = [
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    packageName: 'com.visualstudio.code'
  },
  {
    id: 'wechat',
    name: 'WeChat',
    packageName: 'com.tencent.WeChat'
  },
  {
    id: 'steam',
    name: 'Steam',
    packageName: 'com.valvesoftware.Steam'
  },
  {
    id: 'qq',
    name: 'QQ',
    packageName: 'com.qq.QQ'
  },
  {
    id: 'wps',
    name: 'WPS Office',
    packageName: 'cn.wps.wps_365'
  },
  {
    id: 'feishu',
    name: 'Feishu',
    packageName: 'cn.feishu.Feishu'
  },
  {
    id: 'qqmusic',
    name: 'QQ Music',
    packageName: 'com.qq.QQmusic'
  }
];

// 发行版图标映射配置
export const distroIconMap = {
  'Ubuntu': 'ubuntu.svg',
  'Fedora': 'fedora.svg',
  'Manjaro': 'manjaro.svg',
  'Endless OS': 'endless.svg',
  'ALT Linux': 'altlinux.svg',
  'Chrome OS': 'chrome-os.svg',
  'Red Hat Enterprise Linux': 'redhat.svg',
  'Linux Mint': 'mint.svg',
  'openSUSE': 'opensuse.svg',
  'Arch': 'arch.svg',
  'Debian': 'debian.svg',
  'Rocky Linux': 'rockylinux.svg',
  'CentOS Stream': 'centos.svg',
  'AlmaLinux': 'almalinux.svg',
  'Gentoo': 'gentoo.svg',
  'Kubuntu': 'kubuntu.svg',
  'Solus': 'solus.svg',
  'Alpine': 'alpine.svg',
  'Mageia': 'mageia.svg',
  'OpenMandriva Lx': 'openmandriva.svg',
  'Pop!_OS': 'pop-os.svg',
  'elementary OS': 'elementary-os.svg',
  'Raspberry Pi OS': 'raspberry-pi-os.svg',
  'Void Linux': 'void.svg',
  'NixOS': 'nixos.svg',
  'PureOS': 'pureos.svg',
  'Zorin OS': 'zorin-os.svg',
  'Deepin': 'deepin.svg',
  'Pardus': 'pardus.svg',
  'MX Linux': 'mxlinux.svg',
  'Pisi GNU/Linux': 'pisi.svg',
  'EndeavourOS': 'endeavouros.svg',
  'KDE neon': 'kdeneon.svg',
  'GNU Guix': 'guix.svg',
  'Crystal Linux': 'crystallinux.svg',
  'Vanilla OS': 'vanillaos.svg'
};

// 网站配置信息
export const siteConfig = {
  // 网站标题
  title: 'FlatpakCN',
  
  // 备案信息
  beian: {
    icp: '皖ICP备2023011518号-5',
    icpLink: 'https://beian.miit.gov.cn',
    gongan: '苏公网安备32050802012462号',
    gonganLink: 'https://beian.mps.gov.cn/#/query/webSearch?code=32050802012462',
    gonganIcon: '@/assets/gongan/ga.webp'
  }
};

// 国内源配置说明（统一插入）
const MIRROR_GUIDE =
  '<p>要设置国内源加速（推荐），请运行：</p>' +
  '<pre class="bg-light p-3"><code>flatpak remote-modify flathub --url=https://mirrors.ustc.edu.cn/flathub</code></pre>' +
  '<hr class="my-4">' +
  '<h5 class="mb-2">安装 FlatpakCN 运行时（可选）</h5>' +
  '<p>想在浏览器里图形化管理 Flatpak 应用？运行以下一键命令安装 FlatpakCN 运行时（自动识别架构、注册开机自启）：</p>' +
  '<pre class="bg-light p-3"><code>curl -fsSL https://cnb.cool/FlatpakCN/Flatpak-Runtime/-/git/raw/master/scripts/install.sh | sudo sh</code></pre>' +
  '<p>安装后访问 <a href="https://apps.flatpak.cn/">应用商店</a> 即可通过网页管理已安装应用。卸载请运行：</p>' +
  '<pre class="bg-light p-3"><code>curl -fsSL https://cnb.cool/FlatpakCN/Flatpak-Runtime/-/git/raw/master/scripts/uninstall.sh | sudo sh</code></pre>';

// 发行版配置信息
export const distroConfigs = [
  { 
    id: 1, 
    name: 'Ubuntu', 
    guide: '<p>要在 Ubuntu 18.10 (Cosmic Cuttlefish) 或更高版本上安装 Flatpak，请打开终端并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>要安装 GNOME Software Flatpak 插件，请运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install gnome-software-plugin-flatpak</code></pre>' +
           '<p><strong>注意：</strong>Ubuntu 在 20.04 到 23.04 版本中将 GNOME Software 作为 Snap 分发，在 23.10 及更高版本中已替换为 App Center，这两者都不支持安装 Flatpak 应用。安装 Flatpak 插件还将安装 GNOME Software 的 deb 版本，这会导致在 Ubuntu 20.04 到 23.04 上同时安装两个 "Software" 应用，在 Ubuntu 23.10 及更高版本上安装一个新的 "Software" 应用。</p>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 2, 
    name: 'Fedora', 
    guide: '<p>Flatpak 在 Fedora Workstation、Fedora Silverblue 和 Fedora Kinoite 上默认安装。要开始使用，您只需要启用 Flathub，这是获取 Flatpak 应用的最佳方式。Flathub 已作为 <a href="https://docs.fedoraproject.org/en-US/workstation-working-group/third-party-repos/">第三方仓库</a> 的一部分预先配置。或者，您可以下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a>。</p>' +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>如果上述链接在默认的 GNOME 和 KDE Fedora 安装中不起作用，您可以手动添加 Flathub 远程仓库：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE
  },
  { 
    id: 3, 
    name: 'Manjaro', 
    guide: '<p>Flatpak 在 Manjaro 20 或更高版本上默认安装。</p>' +
           '<p>要启用支持，请导航到<strong>软件管理器</strong>（添加/删除程序）</p>' +
           '<p>点击右侧的三线菜单[或根据桌面环境的不同点击点状菜单]，在下拉菜单中选择"首选项"</p>' +
           '<p>导航到"Flatpak"选项卡，滑动开关以启用 Flatpak 支持（也可以启用检查更新，推荐启用）。</p>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 4, 
    name: 'Endless OS', 
    guide: '<p>Flatpak 支持已内置于 Endless OS 3.0.0 及更高版本中——无需设置！</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 5, 
    name: 'ALT Linux', 
    guide: '<p>要在 Alt 系列的操作系统上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>su -<br>apt-get update<br>apt-get install flatpak</code></pre>' +
           '<p>要在您的 Alt 系统上启用 Flathub，请运行：</p>' +
           '<pre class="bg-light p-3"><code>su -<br>apt-get update<br>apt-get install flatpak-repo-flathub</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启设备。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 6, 
    name: 'Chrome OS', 
    guide: '<p>Flatpak 应用程序可以通过 Crostini Linux 兼容层在 ChromeOS 上安装。这不适用于所有 ChromeOS 设备，因此在继续之前应确保您的设备兼容。兼容设备的列表维护在<a href="https://www.reddit.com/r/Crostini/wiki/getstarted/crostini-enabled-devices">这里</a>。</p>' +
           '<p>导航到 <a href="chrome://os-settings">chrome://os-settings</a>，向下滚动到<strong>开发者</strong>并开启<i>Linux 开发环境</i>。ChromeOS 将花费一些时间下载和安装 Linux。</p>' +
           '<p>按搜索/启动器键，输入"Terminal"，然后启动终端应用程序。</p>' +
           '<p>要安装 Flatpak，请在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>要启用 Flathub，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak --user remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启 Linux。您可以通过右键单击终端，然后点击"关闭 Linux"来实现。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 7, 
    name: 'Red Hat Enterprise Linux', 
    guide: '<p>Flatpak 在 Red Hat Enterprise Linux Workstation 9 及更高版本上默认安装。要开始使用，您只需要启用 Flathub，这是获取 Flatpak 应用的最佳方式。只需下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a>。</p>' +
           '<p>要在 Red Hat Enterprise Linux Workstation 8 或更早版本上安装 Flatpak，请在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo yum install flatpak</code></pre>' +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>如果上述链接在默认的 Red Hat Enterprise Linux Workstation 9 安装中不起作用，您可以手动添加 Flathub 远程仓库：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE
  },
  { 
    id: 8, 
    name: 'Linux Mint', 
    guide: '<p>Flatpak 支持已内置于 Linux Mint 18.3 及更高版本中——无需设置！</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 9, 
    name: 'openSUSE', 
    guide: '<p>Flatpak 在所有当前维护的 openSUSE Leap 和 openSUSE Tumbleweed 版本的默认仓库中都可用。</p>' +
           '<p>如果您更喜欢图形化安装，可以使用 <a href="https://software.opensuse.org/package/flatpak">software.opensuse.org</a> 的"一键安装器"安装 Flatpak。如果您的发行版版本未默认显示，点击 <em>显示</em> 下的不受支持发行版类别，然后从列表中选择。</p>' +
           '<p>或者，使用 Zypper 从命令行安装 Flatpak：</p>' +
           '<pre class="bg-light p-3"><code>sudo zypper install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 10, 
    name: 'Arch', 
    guide: '<p>要在 Arch 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo pacman -S flatpak</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 11, 
    name: 'Debian', 
    guide: '<p>Flatpak 包在 Debian 10 (Buster) 及更高版本中可用。要安装它，请以 root 身份运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>如果您运行的是 GNOME，还建议安装 GNOME Software 的 Flatpak 插件。要执行此操作，请运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install gnome-software-plugin-flatpak</code></pre>' +
           '<p>如果您运行的是 KDE，应该安装 Plasma Discover Flatpak 后端：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install plasma-discover-backend-flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a> 或在终端中运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 12, 
    name: 'Rocky Linux', 
    guide: '<p>Flatpak 在 Rocky Linux 8 及更高版本上默认安装，当使用包含 GNOME 的软件选择时（服务器带 GUI、工作站）。如果您使用这样的系统，可以跳过此步骤。要在 Rocky Linux 上安装 Flatpak，请在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo dnf install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a> 或在终端中运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 13, 
    name: 'CentOS Stream', 
    guide: '<p>Flatpak 在 CentOS Stream 8 及更高版本上默认安装，当使用 GNOME 时。要开始使用，您只需要启用 Flathub，这是获取 Flatpak 应用的最佳方式。只需下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a>。</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 14, 
    name: 'AlmaLinux', 
    guide: '<p>Flatpak 在 AlmaLinux 8 及更高版本上默认安装，当使用 GNOME 时。要开始使用，您只需要启用 Flathub，这是获取 Flatpak 应用的最佳方式。只需下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a>。</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 15, 
    name: 'Gentoo', 
    guide: '<p>要在 Gentoo 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>emerge --ask --verbose sys-apps/flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>注意：在 Gentoo 上可能无法通过图形界面安装 Flatpak 应用。</p>'
  },
  { 
    id: 16, 
    name: 'Kubuntu', 
    guide: '<p>要在 Kubuntu 上安装 Flatpak，请打开 Discover，进入设置，安装 Flatpak 后端并重启 Discover。</p>' +
           '<p>要将 Flatpak 支持集成到 Plasma 系统设置中，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install kde-config-flatpak</code></pre>' +
           '<p>要启用 Flathub，请打开 Discover，进入设置并添加 Flathub 仓库。</p>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 17, 
    name: 'Solus', 
    guide: '<p>要在 Solus 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo eopkg install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a> 或在终端中运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>注意：在 Solus 上目前还无法通过图形界面安装 Flatpak 应用，但将在不久的将来提供此功能。</p>'
  },
  { 
    id: 18, 
    name: 'Alpine', 
    guide: '<p>Flatpak 可以从社区仓库安装。在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>doas apk add flatpak</code></pre>' +
           '<p>您可以为 GNOME Software（自 v3.13 起）或 KDE Discover（自 v3.11 起）安装 Flatpak 插件，从而无需命令行即可安装应用。要安装 GNOME Software 插件，请运行：</p>' +
           '<pre class="bg-light p-3"><code>doas apk add gnome-software-plugin-flatpak</code></pre>' +
           '<p>要安装 KDE Discover 插件，请运行：</p>' +
           '<pre class="bg-light p-3"><code>doas apk add plasma-discover-flatpak</code></pre>' +
           '<p>如果 Alpine 仓库中缺少某些软件包，您可以使用 Flatpak 来安装它们。要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 19, 
    name: 'Mageia', 
    guide: '<p>要在 Mageia 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo dnf install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 20, 
    name: 'OpenMandriva Lx', 
    guide: '<p>要在 OpenMandriva 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo dnf install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 21, 
    name: 'Pop!_OS', 
    guide: '<p>要在 Pop!_OS 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a> 或在终端中运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 22, 
    name: 'elementary OS', 
    guide: '<p>Flatpak 支持已内置于 elementary OS 5 及更高版本中——无需设置！</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 23, 
    name: 'Raspberry Pi OS', 
    guide: '<p>要在 Raspberry Pi OS 10 (Buster) 及更高版本上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 24, 
    name: 'Void Linux', 
    guide: '<p>要在 Void Linux 上安装 Flatpak，请打开终端应用程序并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo xbps-install -S flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 25, 
    name: 'NixOS', 
    guide: '<p>要在 NixOS 上安装 Flatpak，请在终端中运行：</p>' +
           '<pre class="bg-light p-3"><code>nix-shell -p flatpak</code></pre>' +
           '<p>要永久安装 Flatpak，请将以下行添加到 <code>/etc/nixos/configuration.nix</code> 中的 environment.systemPackages：</p>' +
           '<pre class="bg-light p-3"><code>services.flatpak.enable = true;</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 26, 
    name: 'PureOS', 
    guide: '<p>Flatpak 支持已内置于 PureOS 10 及更高版本中——无需设置！</p>' +
           '<p>在 PureOS 10+ 中，您可以<a href="https://apps.flatpak.cn/">安装应用</a>！</p>' +
           '<p>要安装 Flatpak 命令行工具，请打开终端并运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请下载并安装 <a class="btn btn-default" href="https://dl.flathub.org/repo/flathub.flatpakrepo">Flathub 仓库文件</a>。</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 27, 
    name: 'Zorin OS', 
    guide: '<p>Flatpak 支持已内置于 Zorin OS 中</p><p>您可以使用 Software Store 应用来下载 Flatpak 应用。</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 28, 
    name: 'Deepin', 
    guide: '<p>要在 Deepin 上安装 Flatpak，请在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           '<p>要安装浅色和深色主题，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak install flathub org.gtk.Gtk3theme.deepin<br>flatpak install flathub org.gtk.Gtk3theme.deepin-dark</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 29, 
    name: 'Pardus', 
    guide: '<p>Flatpak 包在 Pardus 2019 及更高版本中可用。要安装它，请以 root 身份运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install flatpak</code></pre>' +
           '<p>如果您运行的是 GNOME，还建议安装 GNOME Software 的 Flatpak 插件。要执行此操作，请运行：</p>' +
           '<pre class="bg-light p-3"><code>sudo apt install gnome-software-plugin-flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 30, 
    name: 'MX Linux', 
    guide: '<p>从 MX 18 及更高版本开始，Flatpak 支持已内置。只需按照以下说明激活 Flathub 仓库：</p>' +
           '<p>打开 <strong>MX Package Installer</strong>（打开菜单并在 MX Tools 中查找），选择"Flatpaks"选项卡，要激活仓库，您需要输入 root 密码。</p>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 31, 
    name: 'Pisi GNU/Linux', 
    guide: '<p>Flatpak 包在 Pisi 2.1 及更高版本中可用。要安装它，请以 root 身份运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo pisi it flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>注意：在 Pisi GNU/Linux 上可能无法通过图形界面安装 Flatpak 应用。</p>'
  },
  { 
    id: 32, 
    name: 'EndeavourOS', 
    guide: '<p>要在 EndeavorOS 上安装 Flatpak，您必须首先确保您的安装是最新的，在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>sudo pacman -Syu</code></pre>' +
           '<p>然后安装 Flatpak：</p>' +
           '<pre class="bg-light p-3"><code>sudo pacman -S flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>注意：在 EndeavourOS 上可能无法通过图形界面安装 Flatpak 应用。</p>'
  },
  { 
    id: 33, 
    name: 'KDE neon', 
    guide: '<p>Flatpak 支持已内置于 KDE neon 19 及更高版本中——无需设置！</p>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 34, 
    name: 'GNU Guix', 
    guide: '<p>要在 GNU Guix 上安装 Flatpak，请在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>guix install flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak --user remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>' +
           '<p>注意：在 GNU Guix 上可能无法通过图形界面安装 Flatpak 应用。</p>'
  },
  { 
    id: 35, 
    name: 'Crystal Linux', 
    guide: '<p>Flatpak 在 Crystal Linux 上默认安装。</p>' +
           '<p>如果您没有使用 jade_gui 安装 crystal 或选择了不安装它，可以通过以下步骤设置 Flatpak。</p>' +
           '<p>要在 Crystal Linux 中安装 Flatpak，您必须首先确保您的软件包是最新的。在终端中运行以下命令：</p>' +
           '<pre class="bg-light p-3"><code>ame upg</code></pre>' +
           '<p>然后安装 Flatpak：</p>' +
           '<pre class="bg-light p-3"><code>ame ins flatpak</code></pre>' +
           '<p>要添加 Flathub 仓库，请运行：</p>' +
           '<pre class="bg-light p-3"><code>flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>要完成设置，请重启系统。现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  },
  { 
    id: 36, 
    name: 'Vanilla OS', 
    guide: '<p>Flatpak 在 Vanilla OS 上默认安装。</p>' +
           '<p>您可以使用 Software 应用或浏览 <a href="https://apps.flatpak.cn/">Flathub</a> 来安装应用。</p>' +
           '<p>如果由于某种原因 Flathub 不可用，您可以使用以下命令手动配置它：</p>' +
           '<pre class="bg-light p-3"><code>host-shell flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo</code></pre>' +
           MIRROR_GUIDE +
           '<p>现在您可以<a href="https://apps.flatpak.cn/">安装应用</a>了！</p>'
  }
];
