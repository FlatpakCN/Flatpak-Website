/**
 * 发行版安装命令提取
 *
 * distroConfigs 的指南是整段 HTML 字符串（含 <pre><code> 命令块），
 * 首页「三步上手」卡片只需要其中两条命令：安装 Flatpak 与添加 Flathub 仓库。
 * 这里从同一数据源解析，保证与 /distro 配置页始终一致，不额外维护副本。
 */

const CODE_BLOCK_RE = /<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g

/** 判定为“安装 Flatpak 本体”的命令：包含 flatpak、为安装动作，且不是仓库/主题/应用安装 */
const INSTALL_CMD_RE = /(install|pacman -S|eopkg|emerge|apk add|xbps-install|guix install|nix-shell|ame ins)/

/** 指南文本中出现这些描述即视为 Flatpak 已内置/默认安装 */
const BUILTIN_RE = /(内置|默认安装|无需设置)/

/**
 * 从发行版指南 HTML 中提取三步上手所需信息
 * @param {string} guide distroConfigs[].guide
 * @returns {{ installCmd: ?string, repoCmd: ?string, builtin: boolean }}
 */
export function extractDistroCommands(guide) {
  const blocks = [...guide.matchAll(CODE_BLOCK_RE)].map((m) =>
    m[1]
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .trim()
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

/** 国内镜像（中科大，flathub 仓库镜像，未命中自动回源） */
export const MIRROR_URL = 'https://mirrors.ustc.edu.cn/flathub'

/**
 * 生成镜像加速命令：用 remote-modify 把 flathub 源的下载地址切到国内镜像，
 * GPG 信任沿用第三步导入的官方密钥。指南命令带 --user（如 Chrome OS）
 * 或 host-shell 前缀（如 Vanilla OS）时一并保留。
 * @param {?string} repoCmd distroConfigs 指南中的 remote-add 命令（可为空）
 */
export function buildMirrorCommand(repoCmd) {
  const cmd = repoCmd || ''
  const userFlag = /(^|\s)--user(\s|$)/.test(cmd) ? ' --user' : ''
  const hostPrefix = cmd.startsWith('host-shell ') ? 'host-shell ' : ''
  return `${hostPrefix}flatpak remote-modify${userFlag} flathub --url=${MIRROR_URL}`
}
