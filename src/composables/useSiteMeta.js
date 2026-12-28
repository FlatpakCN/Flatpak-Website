import { pageMeta } from '../config/meta.js'

const site = { '@type': 'WebSite', name: 'FlatpakCN', alternateName: '扁平包', url: pageMeta.home.ogUrl }

export function useSiteMeta(key, details = () => ({})) {
  useHead(() => {
    const base = pageMeta[key]
    const { title = base.title, description, headline, ogUrl = base.ogUrl } = details()
    const summary = description || base.description
    const schema = key === 'home' ? site : {
      '@type': key === 'docs' ? 'TechArticle' : key === 'distro' && !headline ? 'CollectionPage' : 'WebPage',
      name: headline || title,
      headline,
      url: ogUrl,
      isPartOf: site
    }
    return {
      title,
      link: [{ rel: 'canonical', href: ogUrl }],
      meta: [
        { name: 'description', content: summary },
        { name: 'keywords', content: base.keywords },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:type', content: headline ? 'article' : 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: summary },
        { property: 'og:url', content: ogUrl },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: summary }
      ],
      script: [{
        key: 'site-schema',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org', ...schema, inLanguage: 'zh-CN', description: summary
        }).replaceAll('<', '\\u003c')
      }]
    }
  })
}
