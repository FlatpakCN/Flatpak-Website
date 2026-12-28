import assert from 'node:assert/strict'

const base = process.argv[2] || 'http://127.0.0.1:3000'
const request = path => fetch(new URL(path, base), {
  headers: { accept: 'text/html' },
  redirect: 'manual'
})

const sitemap = await (await request('/sitemap.xml')).text()
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
assert.ok(urls.includes('https://flatpak.cn/'))
assert.equal(new Set(urls).size, urls.length)
const links = new Set()
const titles = new Set()
for (const url of urls) {
  const path = new URL(url).pathname
  const response = await request(path)
  assert.equal(response.status, 200, path)
  const html = await response.text()
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title), path + ' title')
  titles.add(title)
  if (path === '/') assert.equal(title, 'FlatpakCN - Linux 应用的未来 - 扁平包')
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path + ' h1')
  assert.match(html, /<meta name="description" content="[^"]+"/, path)
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path)
  assert.ok(html.includes('property="og:url" content="' + url + '"'), path)
  const schema = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)
  assert.equal(JSON.parse(schema[1]).url, url)
  if (path.startsWith('/docs')) assert.match(html, /class="markdown-body"[^>]*><h1>/, path)
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"/#?][^"#?]*)/g)) links.add(href)
}
for (const url of urls) {
  const path = new URL(url).pathname
  if (path !== '/') assert.ok(links.has(path), 'Missing internal link ' + path)
}
for (const path of ['/missing', '/docs/missing', '/distro/missing']) {
  const response = await request(path)
  assert.equal(response.status, 404)
  assert.match(await response.text(), /name="robots" content="noindex/)
}
const legacy = await request('/distro/linux%20mint')
assert.equal(legacy.status, 301)
assert.equal(legacy.headers.get('location'), '/distro/linux-mint')
console.log('SSR and SEO checks passed for', urls.length, 'canonical URLs')
