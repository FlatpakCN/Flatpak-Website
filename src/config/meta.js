// 页面头部配置
export const pageMeta = {
  home: {
    title: 'FlatpakCN - Linux 应用的未来 - 扁平包',
    description: '无需再为各种 Linux 发行版应用而烦恼。Linux 独立应用程序时代已经到来！',
    keywords: 'Flatpak,Linux,应用,扁平包,Ubuntu,Fedora,Arch,Debian,应用安装,Linux发行版',
    ogTitle: 'FlatpakCN - Linux 应用的未来 - 扁平包',
    ogDescription: 'Flatpak——应用分发的未来',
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
  },
  account: {
    title: '账号设置 - FlatpakCN',
    description: '管理你的 FlatpakCN 账号资料、收藏与评论。',
    keywords: 'FlatpakCN,账号设置,我的收藏,我的评论',
    ogTitle: '账号设置 - FlatpakCN',
    ogDescription: '管理你的 FlatpakCN 账号',
    ogUrl: 'https://flatpak.cn/account',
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
