// 页面头部配置（运行时；构建期预渲染的标题/描述/canonical/og 口径与此保持一致）
export const pageMeta = {
  home: {
    title: 'Flatpak 安装指南、Flathub 配置与中文文档 - FlatpakCN',
    description: '在 Ubuntu、Fedora、Debian 等 Linux 发行版上安装 Flatpak，配置 Flathub 仓库，学习如何搜索、安装和更新应用。提供中文文档和应用打包指南。',
    keywords: 'Flatpak,Linux,应用,扁平包,Ubuntu,Fedora,Arch,Debian,应用安装,Linux发行版',
    ogTitle: 'Flatpak 安装指南、Flathub 配置与中文文档 - FlatpakCN',
    ogDescription: '在 Ubuntu、Fedora、Debian 等 Linux 发行版上安装 Flatpak，配置 Flathub 仓库，学习如何搜索、安装和更新应用。提供中文文档和应用打包指南。',
    ogUrl: 'https://flatpak.cn/',
    ogType: 'website'
  },
  about: {
    title: '关于我们 - FlatpakCN',
    description: '了解 FlatpakCN。',
    keywords: 'FlatpakCN,关于,项目介绍,Linux应用,扁平包,开源项目',
    ogTitle: '关于我们 - FlatpakCN',
    ogDescription: 'Flatpak——应用分发的未来',
    ogUrl: 'https://flatpak.cn/about',
    ogType: 'website'
  },
  privacy: {
    title: '隐私政策 - FlatpakCN',
    description: 'FlatpakCN 隐私政策：说明本站收集哪些信息、如何使用 Cookie 与本地存储，以及您享有的权利。',
    keywords: 'FlatpakCN,隐私政策,隐私,Cookie,数据保护',
    ogTitle: '隐私政策 - FlatpakCN',
    ogDescription: 'Flatpak——应用分发的未来',
    ogUrl: 'https://flatpak.cn/privacy',
    ogType: 'website'
  },
  terms: {
    title: '用户协议 - FlatpakCN',
    description: 'FlatpakCN 用户协议（服务条款）：约定您使用本站服务时的权利与义务。',
    keywords: 'FlatpakCN,用户协议,服务条款,条款',
    ogTitle: '用户协议 - FlatpakCN',
    ogDescription: 'Flatpak——应用分发的未来',
    ogUrl: 'https://flatpak.cn/terms',
    ogType: 'website'
  },
  copyright: {
    title: '版权声明 - FlatpakCN',
    description: 'FlatpakCN 版权声明：原创内容转载规范、Flatpak 官方内容许可与应用图标版权归属。',
    keywords: 'FlatpakCN,版权声明,版权,知识产权,CC BY-SA',
    ogTitle: '版权声明 - FlatpakCN',
    ogDescription: 'Flatpak——应用分发的未来',
    ogUrl: 'https://flatpak.cn/copyright',
    ogType: 'website'
  },
  infringement: {
    title: '侵权投诉 - FlatpakCN',
    description: 'FlatpakCN 侵权投诉：投诉邮箱、"通知—删除"机制说明与处理流程。',
    keywords: 'FlatpakCN,侵权投诉,通知删除,版权投诉,DMCA',
    ogTitle: '侵权投诉 - FlatpakCN',
    ogDescription: 'Flatpak——应用分发的未来',
    ogUrl: 'https://flatpak.cn/infringement',
    ogType: 'website'
  },
  distro: {
    title: '发行版配置指南 - FlatpakCN',
    description: 'Linux 发行版 Flatpak 安装配置指南。',
    keywords: 'Flatpak安装,Linux发行版,Ubuntu,Fedora,Arch,Debian,配置指南,安装教程',
    ogTitle: '发行版配置指南 - FlatpakCN',
    ogDescription: 'Flatpak——应用分发的未来',
    ogUrl: 'https://flatpak.cn/distro',
    ogType: 'website'
  },
  docs: {
    title: '官方文档 - FlatpakCN',
    description: 'Flatpak 官方文档中文版，涵盖从入门到发布应用的完整指南。',
    keywords: 'Flatpak文档,Flatpak教程,Flatpak指南,Flatpak中文文档,Flatpak开发,Flatpak打包',
    ogTitle: '官方文档 - FlatpakCN',
    ogDescription: 'Flatpak 官方文档中文版',
    ogUrl: 'https://flatpak.cn/docs',
    ogType: 'website'
  }
}

/**
 * 更新页面头部信息（title / description / canonical / robots / og / twitter）
 * @param {string} pageName  pageMeta 的键
 * @param {object} [overrides] 覆盖字段：title/description/ogTitle/ogDescription/ogUrl/ogType/noindex
 */
export function updatePageMeta(pageName, overrides = {}) {
  const base = pageMeta[pageName]
  if (!base) return
  const meta = { ...base, ...overrides }

  document.title = meta.title

  function updateMeta(name, content, property = false) {
    if (content === undefined || content === null) return
    const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
    let metaTag = document.querySelector(selector)
    if (!metaTag) {
      metaTag = document.createElement('meta')
      metaTag.setAttribute(property ? 'property' : 'name', name)
      document.head.appendChild(metaTag)
    }
    metaTag.setAttribute('content', content)
  }

  // 基本 SEO 标签
  updateMeta('description', meta.description)
  updateMeta('keywords', meta.keywords)
  updateMeta('robots', meta.noindex ? 'noindex, follow' : 'index, follow')

  // canonical（与 og:url 一致，且不含查询串）
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', meta.ogUrl || 'https://flatpak.cn/')

  // Open Graph
  updateMeta('og:type', meta.ogType || 'website', true)
  updateMeta('og:url', meta.ogUrl, true)
  updateMeta('og:title', meta.ogTitle || meta.title, true)
  updateMeta('og:description', meta.ogDescription || meta.description, true)
  updateMeta('og:site_name', 'FlatpakCN - Linux 应用 - 扁平包', true)

  // Twitter Card
  updateMeta('twitter:card', 'summary')
  updateMeta('twitter:url', meta.ogUrl)
  updateMeta('twitter:title', meta.ogTitle || meta.title)
  updateMeta('twitter:description', meta.ogDescription || meta.description)
}
