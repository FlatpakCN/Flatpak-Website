# 04. 调试

本节包含关于如何调试 Flatpak 应用的文档。

## 调试包

在调试之前，必须安装应用程序使用的调试包。可以通过以下方式完成：

```bash
$ flatpak install --include-sdk --include-debug $FLATPAK_ID
```

这将安装 SDK、Debug SDK 和应用程序的 Debug 扩展。

如果是图形栈崩溃，还需要 GL 调试扩展。

首先，记下应用程序使用的运行时分支：

```bash
$ flatpak info --show-runtime $FLATPAK_ID
org.freedesktop.Platform/x86_64/24.08
```

然后安装上述分支的 `GL.debug` 扩展：

```bash
$ flatpak install org.freedesktop.Platform.{GL,GL32}.Debug.default//24.08
```

## 调试 Shell

可以通过在沙箱内启动一个 shell 来创建调试环境：

```bash
$ flatpak run --command=sh --devel --filesystem=$(pwd) $FLATPAK_ID
```

也可以不用安装应用就能进入应用沙箱的 shell。这通过 `flatpak-builder` 的 `--run` 选项完成：

```bash
$ flatpak-builder --run <构建目录> <清单文件> sh
```

## 在沙箱中使用 GDB

```bash
$ gdb /app/bin/<应用程序二进制文件>
```

传递参数：

```bash
$ gdb --args /app/bin/<应用程序二进制文件> <参数>
$ (gdb) run
```

设置断点：

```bash
$ (gdb) break main
  (gdb) run
  (gdb) list
```

启用日志记录到文件：

```bash
$ (gdb) set logging enabled on
```

获取回溯：

```bash
$ (gdb) bt full
```

或者对于所有线程：

```bash
$ (gdb) thread apply all backtrace
```

## 从崩溃中获取堆栈跟踪

如果应用程序崩溃并且系统启用了 coredump 和 systemd-coredump，将会记录一个 coredump：

```bash
$ coredumpctl list
```

然后运行 `flatpak-coredumpctl`：

```bash
$ flatpak-coredumpctl -m <PID> $FLATPAK_ID
(gdb) bt full
```

## 使用其他调试工具

`org.freedesktop.Sdk` 还包括其他调试工具，如 [Valgrind](https://valgrind.org/)（用于查找内存泄漏）和 [Strace](https://strace.io/)（用于检查应用程序正在做什么）。

## 一个沙箱中的多个调试 Shell

有时在一个沙箱中同时拥有多个调试 shell 会很有用。

要完成这一点，使用以下命令定位现有调试 shell 的实例或进程 ID：

```bash
$ flatpak ps
```

然后从新的终端窗口进入同一个沙箱：

```bash
$ flatpak enter <实例 ID> /bin/bash
```

## 创建调试扩展

`flatpak-builder` 会自动创建一个 Debug 扩展。可以通过 `no-debuginfo` 选项禁用它。

## 覆盖沙箱权限

调试时有时需要沙箱中的额外权限：

```bash
$ flatpak run --devel --command=sh --system-talk-name=org.freedesktop.login1 <application-id>
```

## 检查 Portal 权限

查看应用程序的所有 portal 权限：

```bash
$ flatpak permission-show <应用程序 ID>
```

重置应用程序的所有 portal 权限：

```bash
$ flatpak permission-reset <应用程序 ID>
```

## 与运行中的沙箱交互

查看所有当前在 Flatpak 沙箱中运行的应用（自 1.2 起）：

```bash
$ flatpak ps
```

强制终止一个（自 1.2 起）：

```bash
$ flatpak kill <应用程序 ID>
```

## 审计会话或系统总线流量

将会话总线流量传递给 `flatpak run` 进行审计：

```bash
flatpak run --log-session-bus <应用程序 ID>
```

同样地，系统总线流量可以通过传递 `--log-system-bus` 进行审计。
