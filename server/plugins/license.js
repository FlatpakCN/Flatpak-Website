import notice from '#license'

export default defineNitroPlugin(nitro => {
  nitro.hooks.hook('render:html', html => {
    html.head.unshift(notice)
  })
})
