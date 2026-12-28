import articles from '#articles'

export default defineEventHandler(event => {
  const id = getRouterParam(event, 'id')
  if (!Object.hasOwn(articles, id)) throw createError({ statusCode: 404 })
  setHeader(event, 'X-Robots-Tag', 'noindex')
  return articles[id]
})
