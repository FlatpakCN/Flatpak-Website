export default {
  scrollBehavior(to, from, savedPosition) {
    if (to.name === 'Home' && to.hash === '#quick-start') {
      const quickStart = document.getElementById('quick-start')
      quickStart?.scrollIntoView({ block: 'start' })
      quickStart?.focus({ preventScroll: true })
      return false
    }
    if (savedPosition) return savedPosition
    if (to.name === from.name && ['Distro', 'Docs'].includes(to.name)) return false
    return new Promise((resolve) => {
      setTimeout(() => {
        const container = document.querySelector('.site-content')
        if (container) container.scrollTo({ top: 0 })
        resolve({ top: 0 })
      }, 100)
    })
  }
}
