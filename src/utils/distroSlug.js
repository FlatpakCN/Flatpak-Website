/**
 * 发行版路由 slug（ASCII、小写、连字符分隔）：
 *   "Endless OS" → "endless-os"；"Pisi GNU/Linux" → "pisi-gnu-linux"
 * 旧版直接用显示名小写（含空格与 "/"），会把 %20 / %2F 带进 URL 与预渲染目录名，
 * 这里统一改成语义化 slug，并由 legacyDistroSlug 兼容历史外链跳转。
 */
export function distroSlug(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** 旧版 slug：显示名小写（仅用于识别旧链接并跳转到新地址） */
export function legacyDistroSlug(name) {
  return String(name || '').toLowerCase()
}
