# 08. 技巧与窍门

本页面解释了 Flatpak CLI 的一些有用功能。

## 使用不同的运行时测试应用

您可以（为了测试）使用与应用程序通常使用的不同的运行时来运行它。例如，要用最新的不稳定 gnome 运行时运行稳定的 gedit：

```bash
$ flatpak run --runtime-version=master org.gnome.gedit
```

您也可以使用完全不同的运行时（但版本号相同）：

```bash
$ flatpak run --runtime=org.gnome.Sdk org.gnome.gedit
```

> **警告：**
>
> 使用 ABI 完全不同的运行时运行是未定义且不受支持的行为。

## 降级

可以将已安装的应用程序（或运行时）降级到较旧的构建。

首先查找您感兴趣的提交：

```bash
$ flatpak remote-info --log flathub org.gnome.Recipes
```

然后部署该提交：

```bash
$ sudo flatpak update \
  --commit=ec07ad6c54e803d1428e5580426a41315e50a14376af033458e7a65bfb2b64f0 \
  org.gnome.Recipes
```

> **注意：**
>
> 此示例使用 `sudo` 进行系统安装，因为与普通更新不同，降级被视为特权操作。如果应用程序是按用户安装的，则应使用该用户身份运行。

## 屏蔽

Flatpak 1.5.0 或更高版本允许屏蔽一个 ref，以防止其被自动更新或安装。

列出当前屏蔽的模式：

```bash
# 系统
$ flatpak mask

# 用户
$ flatpak mask --user
```

屏蔽一个 ref 模式：

```bash
$ flatpak mask org.example.brokenapp
```

移除屏蔽的模式：

```bash
$ flatpak mask --remove org.example.brokenapp
```

## 回归二分查找

如果应用程序的最新构建引入了回归，您可以使用 `flatpak-bisect` 来发现哪个提交引入了回归。它的工作方式类似于 `git bisect`。

```bash
$ flatpak-bisect org.gnome.gedit start
$ flatpak-bisect org.gnome.gedit bad
$ flatpak-bisect org.gnome.gedit log
$ flatpak-bisect org.gnome.gedit checkout 5cd2b064...
$ flatpak-bisect org.gnome.gedit good
```

## 添加自定义安装位置

默认情况下，Flatpak 系统范围安装应用程序，也可以通过大多数命令接受的 `--user` 选项按用户安装。第三个选项是设置自定义安装位置，例如可以存储在外部硬盘上。

首先确保配置目录存在：

```bash
$ sudo mkdir -p /etc/flatpak/installations.d
```

然后在该目录中创建一个文件：

```bash
$ sudoedit /etc/flatpak/installations.d/extra.conf
```

写入如下内容：

```ini
[Installation "extra"]
Path=/run/media/mwleeds/ext4_4tb/flatpak/
DisplayName=Extra Installation
StorageType=harddisk
```

然后添加远程仓库：

```bash
$ flatpak --installation=extra remote-add flathub https://dl.flathub.org/repo/flathub.flatpakrepo
```

安装到该位置：

```bash
$ flatpak --installation=extra install flathub org.inkscape.Inkscape
```

## 配置应用程序的资源限制

当 systemd 可用时，Flatpak 尝试将应用进程放入一个 scope 中，如 `app-flatpak-com.brave.Browser-*.scope`。这意味着您可以创建一个文件如 `~/.config/systemd/user/app-flatpak-com.brave.Browser-.scope.d/memory.conf`，内容如下：

```ini
[Scope]
MemoryHigh=1G
```

然后执行 `systemctl --user daemon-reload` 后，这些 `systemd.resource-control(5)` 参数将应用于该应用的所有实例。
