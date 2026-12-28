import MarkdownIt from 'markdown-it'
import sanitizeHtml from 'sanitize-html'

const md = new MarkdownIt({ html: true, linkify: true, typographer: true })

const defaultImageRender = md.renderer.rules.image || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const srcIndex = token.attrIndex('src')
  if (srcIndex >= 0) {
    const src = token.attrs[srcIndex][1]
    if (src.startsWith('images/')) token.attrs[srcIndex][1] = '/docs/' + src
  }
  return defaultImageRender(tokens, idx, options, env, self)
}

md.renderer.rules.table_open = () => '<div class="table-responsive"><table class="table mb-0">'
md.renderer.rules.table_close = () => '</table></div>'

const defaultLinkRender = md.renderer.rules.link_open || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const hrefIndex = token.attrIndex('href')
  if (hrefIndex >= 0) {
    const href = token.attrs[hrefIndex][1]
    const local = href.match(/^\.?\/*([\w.-]+)\.md(#.*)?$/)
    if (local) token.attrSet('href', '/docs/' + local[1] + (local[2] || ''))
    if (/^https?:\/\//i.test(href) && !/\.md$/i.test(href)) {
      token.attrPush(['target', '_blank'])
      token.attrPush(['rel', 'noopener noreferrer'])
    }
  }
  return defaultLinkRender(tokens, idx, options, env, self)
}

function docDescription(content) {
  const plain = String(content || '')
    .replace(/```[\s\S]*?(```|$)/g, ' ')
    .split('\n')
    .filter((line) => {
      const t = line.trim()
      return t && !/^#{1,6}\s/.test(t) && !/^\|/.test(t) && !/^([-*+]|\d+\.)\s/.test(t) && !/^>/.test(t)
    })
    .join(' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_~>#|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return plain.slice(0, 150)
}

export function renderArticle(content) {
  const html = sanitizeHtml(md.render(content), {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'details', 'summary'],
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      a: ['href', 'target', 'rel', 'title'],
      div: ['class'], table: ['class'], code: ['class'], ol: ['start'], th: ['align'], td: ['align']
    }
  })
  return { html, description: docDescription(content) }
}
