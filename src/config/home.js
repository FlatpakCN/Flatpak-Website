// 首页与构建期静态 HTML 共用同一份内容。
export const homeHeading = ['用 Flatpak 安装', 'Linux 应用']
export const homeIntro = '选择你的 Linux 发行版，按指南配置 Flatpak 和 Flathub，然后到应用商店安装软件。'

export const homeQuestions = [
  {
    question: 'Flatpak 和 Flathub 有什么区别？',
    answer: 'Flatpak 是在不同 Linux 发行版上安装和运行应用的工具。Flathub 是一个应用仓库，Flatpak 可以从中下载应用和更新。',
    path: '/docs/02.1-basic-concepts',
    label: '了解应用、运行时和仓库'
  },
  {
    question: '怎么确认系统已经安装了 Flatpak？',
    answer: '在终端运行 flatpak --version。如果显示版本号，就可以继续检查 Flathub 仓库配置。如果提示找不到命令，请按发行版指南安装。',
    path: '/distro',
    label: '查看各发行版的配置步骤'
  },
  {
    question: '怎样更新已安装的 Flatpak 应用？',
    answer: '在终端运行 flatpak update，查看可用的应用和运行时更新，确认后按提示继续。',
    path: '/docs/02.2-using-flatpak',
    label: '查看安装、更新和卸载命令'
  }
]
