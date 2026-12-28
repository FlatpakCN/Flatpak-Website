const preferredDark = window.matchMedia('(prefers-color-scheme: dark)')
const applyTheme = ({ matches }) => {
  document.documentElement.dataset.bsTheme = matches ? 'dark' : 'light'
}

applyTheme(preferredDark)
preferredDark.addEventListener('change', applyTheme)
