// 51.la 统计：关闭屏幕回放（隐私合规，见 /privacy 披露）
(function () {
  function initLa() {
    if (typeof LA !== 'undefined' && LA.init) {
      LA.init({ id: "3R3LIAcfuAwpUjun", ck: "3R3LIAcfuAwpUjun", autoTrack: true, hashMode: true, screenRecord: false })
      return true
    }
    return false
  }
  window.addEventListener('load', function () {
    if (initLa()) return
    var tries = 0
    var timer = setInterval(function () {
      if (initLa() || ++tries > 20) clearInterval(timer)
    }, 500)
  })
})();

window.addEventListener('load', function () {
  setTimeout(function () {
    var s = document.createElement('script')
    s.async = true
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2635924624816790'
    s.crossOrigin = 'anonymous'
    document.head.appendChild(s)
  }, 0)
})
