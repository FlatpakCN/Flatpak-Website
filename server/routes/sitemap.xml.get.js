import articles from '#articles'
import { distroConfigs } from '~/config/apps.js'
import { distroSlug } from '~/utils/distroSlug.js'
import { pageMeta } from '~/config/meta.js'

export default defineEventHandler(event => {
  const urls = [
    ...Object.values(pageMeta).map(page => page.ogUrl),
    ...Object.keys(articles).filter(id => id !== '00-index').map(id => 'https://flatpak.cn/docs/' + id),
    ...distroConfigs.map(d => 'https://flatpak.cn/distro/' + distroSlug(d.name))
  ]
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n'
})
