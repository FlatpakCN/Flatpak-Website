// 页面头部配置
export const pageMeta = {
  home: {
    title: 'FlatpakCN - Linux 应用 - 扁平包',
    description: 'FlatpakCN 提供全面的 Linux Flatpak 应用安装指南，支持主流发行版如 Ubuntu、Fedora、Arch、Debian 等。轻松获取和管理 Linux 应用程序。',
    keywords: 'Flatpak,Linux,应用,扁平包,Ubuntu,Fedora,Arch,Debian,应用安装,Linux发行版',
    ogTitle: 'FlatpakCN - Linux 应用 - 扁平包',
    ogDescription: 'FlatpakCN 提供全面的 Linux Flatpak 应用安装指南，支持主流发行版如 Ubuntu、Fedora、Arch、Debian 等。轻松获取和管理 Linux 应用程序。',
    ogUrl: 'https://flatpak.cn/',
    ogType: 'website'
  },
  about: {
    title: '关于我们 - FlatpakCN',
    description: '了解 FlatpakCN。我们致力于为 Linux 用户提供最便捷的 Flatpak 应用安装体验。',
    keywords: 'FlatpakCN,关于,项目介绍,Linux应用,扁平包,开源项目',
    ogTitle: '关于我们 - FlatpakCN',
    ogDescription: '了解 FlatpakCN。我们致力于为 Linux 用户提供最便捷的 Flatpak 应用安装体验。',
    ogUrl: 'https://flatpak.cn/about',
    ogType: 'website'
  },
  distro: {
    title: '发行版配置指南 - FlatpakCN',
    description: '详细的 Linux 发行版 Flatpak 安装配置指南，涵盖 Ubuntu、Fedora、Arch、Debian 等 36+ 主流发行版的安装步骤和注意事项。',
    keywords: 'Flatpak安装,Linux发行版,Ubuntu,Fedora,Arch,Debian,配置指南,安装教程',
    ogTitle: '发行版配置指南 - FlatpakCN',
    ogDescription: '详细的 Linux 发行版 Flatpak 安装配置指南，涵盖 Ubuntu、Fedora、Arch、Debian 等 36+ 主流发行版的安装步骤和注意事项。',
    ogUrl: 'https://flatpak.cn/distro',
    ogType: 'website'
  }
}

// 更新页面头部的函数
export function updatePageMeta(pageName) {
  const meta = pageMeta[pageName]
  if (!meta) return

  // 更新页面标题
  document.title = meta.title

  // 更新或创建 meta 标签
  function updateMeta(name, content, property = null) {
    const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
    let metaTag = document.querySelector(selector)
    
    if (!metaTag) {
      metaTag = document.createElement('meta')
      if (property) {
        metaTag.setAttribute('property', name)
      } else {
        metaTag.setAttribute('name', name)
      }
      document.head.appendChild(metaTag)
    }
    
    metaTag.setAttribute('content', content)
  }

  // 更新基本 SEO 标签
  updateMeta('description', meta.description)
  updateMeta('keywords', meta.keywords)

  // 更新 Open Graph 标签
  updateMeta('og:type', meta.ogType, true)
  updateMeta('og:url', meta.ogUrl, true)
  updateMeta('og:title', meta.ogTitle, true)
  updateMeta('og:description', meta.ogDescription, true)
  updateMeta('og:site_name', 'FlatpakCN - Linux 应用 - 扁平包', true)

  // 更新 Twitter Card 标签
  updateMeta('twitter:card', 'summary_large_image')
  updateMeta('twitter:url', meta.ogUrl)
  updateMeta('twitter:title', meta.ogTitle)
  updateMeta('twitter:description', meta.ogDescription)
}