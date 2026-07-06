# 欢迎阅读 Flatpak 文档

本文档涵盖了使用 Flatpak 构建和分发应用程序所需了解的所有内容。从 Flatpak 的基本介绍开始，然后是基本概念的背景信息以及 Flatpak 命令行界面指南。后续章节提供了关于构建和分发应用程序的详细信息。

本文档主要面向应用程序开发人员和分发者。其内容也适用于对 Flatpak 有一般兴趣的人。

如果您正在寻找关于如何使用 Flatpak 安装和运行应用程序的信息，请参考 [发行版配置](/distro) 和 [浏览应用](//apps.flatpak.cn)。

## 目录

1. [Flatpak 简介](./01-introduction.md)
2. [入门指南](./02-getting-started.md)
    - [2.1 基本概念](./02.1-basic-concepts.md)
    - [2.2 使用 Flatpak](./02.2-using-flatpak.md)
    - [2.3 构建你的第一个 Flatpak](./02.3-first-build.md)
3. [构建](./03-building.md)
    - [3.1 构建介绍](./03.1-building-introduction.md)
    - [3.2 要求与约定](./03.2-conventions.md)
    - [3.3 依赖项](./03.3-dependencies.md)
    - [3.4 Flatpak Builder](./03.4-flatpak-builder.md)
    - [3.5 清单文件](./03.5-manifests.md)
    - [3.6 模块源](./03.6-module-sources.md)
    - [3.7 沙箱权限](./03.7-sandbox-permissions.md)
    - [3.8 指南](./03.8-guides.md)
        - [3.8.1 Python](./03.8.1-python.md)
        - [3.8.2 Electron](./03.8.2-electron.md)
        - [3.8.3 Dotnet](./03.8.3-dotnet.md)
        - [3.8.4 Qt](./03.8.4-qt.md)
        - [3.8.5 多架构支持](./03.8.5-multiarch.md)
        - [3.8.6 扩展](./03.8.6-extension.md)
4. [调试](./04-debugging.md)
5. [发布](./05-publishing.md)
    - [5.1 仓库](./05.1-repositories.md)
    - [5.2 托管仓库](./05.2-hosting-a-repository.md)
    - [5.3 单文件包](./05.3-single-file-bundles.md)
    - [5.4 USB 驱动器](./05.4-usb-drives.md)
6. [桌面集成](./06-desktop-integration.md)
    - [6.1 GTK 和 Qt 中的 Portal 支持](./06.1-portals.md)
7. [Flatpak 作为开发者平台](./07-flatpak-devel.md)
8. [技巧与窍门](./08-tips-and-tricks.md)
9. [参考文档](./09-reference.md)
    - [9.1 Flatpak 命令参考](./09.1-flatpak-command-reference.md)
    - [9.2 Flatpak Builder 命令参考](./09.2-flatpak-builder-command-reference.md)
    - [9.3 可用运行时](./09.3-available-runtimes.md)
    - [9.4 内部原理](./09.4-under-the-hood.md)
    - [9.5 libflatpak API 参考](./09.5-libflatpak-api-reference.md)
    - [9.6 Portal API 参考](./09.6-portal-api-reference.md)
