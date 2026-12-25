/** 发行版路由 slug：ASCII、小写、连字符分隔（"Endless OS" → "endless-os"） */
export function distroSlug(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** 旧版 slug（显示名小写），仅用于识别历史外链并跳转到新地址 */
export function legacyDistroSlug(name) {
  return String(name || '').toLowerCase()
}
