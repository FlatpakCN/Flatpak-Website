/** 发行版安装命令提取：从指南 HTML 中解析「安装 Flatpak」与「添加 Flathub 仓库」两条命令 */

const CODE_BLOCK_RE = /<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g
const INSTALL_CMD_RE = /(install|pacman -S|eopkg|emerge|apk add|xbps-install|guix install|nix-shell|ame ins)/
const BUILTIN_RE = /(内置|默认安装|无需设置)/

/** 从发行版指南 HTML 中提取首页四步上手所需信息 */
export function extractDistroCommands(guide) {
  const blocks = [...String(guide || '').matchAll(CODE_BLOCK_RE)].map((m) =>
    m[1].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').trim()
  )

  const installCmd = blocks.find((c) =>
    c.includes('flatpak')
    && !c.includes('remote-add')
    && !c.includes('flathub')
    && !c.includes('Gtk3theme')
    && INSTALL_CMD_RE.test(c)
  ) || null

  const repoCmd = blocks.find((c) => c.includes('remote-add')) || null
  const builtin = BUILTIN_RE.test(guide)

  return { installCmd, repoCmd, builtin }
}

/** 国内镜像（中科大，未命中自动回源） */
export const MIRROR_URL = 'https://mirrors.ustc.edu.cn/flathub'

/** 生成镜像加速命令，保留原指南中的 --user 或 host-shell 前缀 */
export function buildMirrorCommand(repoCmd) {
  const cmd = repoCmd || ''
  const userFlag = /(^|\s)--user(\s|$)/.test(cmd) ? ' --user' : ''
  const hostPrefix = cmd.startsWith('host-shell ') ? 'host-shell ' : ''
  return `${hostPrefix}flatpak remote-modify${userFlag} flathub --url=${MIRROR_URL}`
}
