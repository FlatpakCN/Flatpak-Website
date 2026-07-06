# 06. 桌面集成

[要求与约定](./03.2-conventions.md)涵盖了 Linux 桌面集成的基本方面。本页面提供了关于可选桌面集成功能的进一步信息。它还提供了关于应用程序如何确保其用户界面适合各种 Linux 桌面和发行版的指导。

此信息主要面向 Linux 新手开发者。然而，它也与寻求覆盖更广泛 Linux 环境范围的特定于桌面的 Linux 应用程序相关。

## 区域检测

应用程序工具包（如 Electron、GTK 和 Qt）提供内置的区域检测支持。否则，可以使用 `setlocale` 函数。

## Portal

Portal 是安全访问应用程序沙箱外部资源的框架。它们为应用程序提供了一系列常用功能，包括：

- 确定网络状态
- 使用文件选择器打开文件
- 打开 URI
- 阻止设备挂起、休眠或关机
- 打印
- 发送电子邮件
- 显示通知
- 截取屏幕截图和屏幕录制

GTK 和 Qt 等工具包提供对 Portal 的透明支持。

如果您没有使用这些工具包，也可以直接访问 Portal API。请参阅 [XDG Desktop Portal](https://flatpak.github.io/xdg-desktop-portal/) 了解更多信息。

## 通知

许多工具包和框架提供对 Linux 桌面通知的透明支持。这些包括 Electron、GTK、KDE 和 QML。

## 状态图标

状态图标类似于 Windows 上的系统托盘或任务栏，或 macOS 上的菜单栏图标。这些在大多数 Linux 发行版上通过 libappindicator 等抽象层得到支持。

### StatusNotifier

StatusNotifier 风格的图标需要额外权限才能运行，因为它们需要与未加固的主机服务通信。风险包括冒充其他软件和利用主机服务中的漏洞（如图像解码器）。

## 系统搜索

基于 GNOME 的发行版（如 CentOS、Fedora、Red Hat Enterprise Linux 和 Ubuntu）提供通过提供[搜索提供程序](https://developer.gnome.org/documentation/tutorials/search-provider.html)与系统搜索集成的选项。

## 窗口控件

窗口控件是用于关闭、最大化和最小化窗口的按钮。这些在不同的 Linux 桌面上有所不同。

在 X11 上，如果应用程序不想绘制自己的窗口控件，可以依赖系统提供的标题栏。为了获得一致的 Wayland 体验，应用程序必须始终提供自己的窗口控件。

## 主题

Flatpak 应用程序不能直接使用主机上的系统主题，因为沙箱内的 `/usr` 目录由运行时保留。解决方案是将主题打包为 flatpak。这些主题作为[扩展](./03.8.6-extension.md)提供给 Freedesktop 运行时（用于 Gtk3 主题）和 KDE 运行时（用于 Qt 主题）。

## 图标

自 Flatpak 0.8.8 起，来自 `/usr/share/icons` 的主机图标在沙箱中通过 `/run/host/share/icons` 暴露，`$XDG_DATA_HOME/icons` 通过 `/run/host/user-share/icons` 暴露。

## 字体

Flatpak 将主机字体暴露给沙箱，运行时附带上游默认的 fontconfig。

来自 `/usr/share/fonts` 的字体在 `/run/host/fonts` 暴露，来自 `/usr/local/share/fonts` 的在 `/run/host/local-fonts` 暴露，来自 `$XDG_DATA_HOME/fonts` 的在 `/run/host/user-fonts` 暴露。
