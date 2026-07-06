# 07. Flatpak 作为开发者平台

本节概述了如何将 Flatpak 用作开发者工作流程的一部分。

## CI 集成

Flatpak 可以与 CI 流水线集成，包可以作为工件生成用于快速测试，或者可以导出到 Web 服务器上的 Flatpak 仓库以提供 Nightly Flatpak 包。

CI 设置将根据代码托管平台和所使用的 CI 服务而有所不同。在[托管仓库](./05.2-hosting-a-repository.md)中提供了一个导出到 Gitlab Pages 的基本工作流程，可以用作起点。

[GNOME](https://gitlab.gnome.org/GNOME/Initiatives/-/wikis/DevOps-with-Flatpak#basic-ci) 和 [KDE](https://develop.kde.org/docs/packaging/flatpak/publishing/#publishing-to-kdes-nightly-repositories) 也有各自的 CI 设置。

[Flatpak Github Actions](https://github.com/flatpak/flatpak-github-actions) 可用于 GitHub。

## 运行测试

Flatpak Builder 也可以使用 `run-tests`、`test-rule`、`test-commands`、`test-args` 运行测试。

`run-tests: true` 在模块中将在安装后运行该模块的测试。

`test-commands` 是一个附加命令数组，将在测试期间运行。

```yaml
run-tests: true
test-rule: ''
test-commands:
   - xvfb-run tests/test_foo
```

`test-args` 用于为测试提供 finish-args。

## 并行 Nightly 和稳定版应用程序

一般来说，稳定版和 Nightly 版本或应用程序的任何两个并行分支应具有不同的应用程序 ID。这可以防止许多潜在冲突，如不兼容的配置文件或重叠的知名 D-Bus 名称。

标准方式是使用 `.Devel` 后缀附加到原始 Flatpak ID。

## 附加工具

- [Electron Builder](https://www.electron.build/flatpak/) 支持导出单文件 Flatpak 包。另请参见 [Electron 应用程序打包指南](./03.8.2-electron.md)。
- [GNOME Builder](https://apps.gnome.org/Builder/) 是一个可以集成 GNOME 应用程序开发工作流程的 IDE。[Qt Creator](https://flathub.org/apps/io.qt.QtCreator) 和 [Qt Design Studio](https://flathub.org/apps/io.qt.qtdesignstudio) 都可以从 Flathub 作为 Flatpak 使用。
- [Freedesktop SDK](https://gitlab.com/freedesktop-sdk/freedesktop-sdk/-/wikis/Freedesktop-SDK-Flatpak-repository) 和 [GNOME Nightly](https://nightly.gnome.org/) 托管运行时和 SDK 的 Nightly 版本。
- [Flathub 托管](https://github.com/flathub?q=org.freedesktop.Sdk.Extension&type=all&language=&sort=) 了许多工具和语言的扩展，可用于构建应用程序。
