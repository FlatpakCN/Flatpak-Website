// 浏览器版本检测：低于 Bootstrap 6 支持基线时在页面底部提示升级
// 基线参考 Bootstrap 6.0「Browsers & devices」：
//   Chrome >= 138、Edge >= 138、Firefox >= 147、Safari >= 26（macOS / iOS 26+）
(function () {
  var ua = navigator.userAgent || '';
  var m, ver, low = false, label = '', unsupported = false;
  var MIN = { chrome: 138, edge: 138, firefox: 147, safari: 26 };

  if (/MSIE |Trident\//.test(ua)) {
    low = true; unsupported = true; label = 'Internet Explorer';
  } else if (/Opera Mini|OPiOS/.test(ua)) {
    low = true; unsupported = true; label = 'Opera Mini';
  } else if (/UCBrowser|UBrowser|UCWEB|UC Mini/i.test(ua)) {
    low = true; unsupported = true; label = 'UC 浏览器';
  } else if (/MQQBrowser|QQBrowser/i.test(ua)) {
    low = true; unsupported = true; label = 'QQ 浏览器';
  } else if (/KaiOS/i.test(ua)) {
    low = true; unsupported = true; label = 'KaiOS';
  } else if (/iPhone|iPad|iPod/.test(ua)) {
    m = /OS (\d+)[_.]/.exec(ua);
    ver = m ? parseInt(m[1], 10) || 0 : 0;
    if (ver && ver < MIN.safari) { low = true; label = 'iOS ' + ver + '（WebKit）'; }
  } else if (/Edge\/\d+/.test(ua)) {
    low = true; unsupported = true; label = '旧版 Edge（EdgeHTML）';
  } else if ((m = /Edg(?:e|A)?\/(\d+)/.exec(ua))) {
    ver = parseInt(m[1], 10) || 0;
    if (ver < MIN.edge) { low = true; label = 'Edge ' + ver; }
  } else if ((m = /(?:Chrome|Chromium)\/(\d+)/.exec(ua))) {
    ver = parseInt(m[1], 10) || 0;
    if (ver < MIN.chrome) {
      low = true;
      label = /OPR\//.test(ua) ? 'Opera（Chromium 内核 ' + ver + '）' : 'Chromium 内核 ' + ver;
    }
  } else if ((m = /(?:Firefox|FxiOS)\/(\d+)/.exec(ua))) {
    ver = parseInt(m[1], 10) || 0;
    if (ver < MIN.firefox) { low = true; label = 'Firefox ' + ver; }
  } else if ((m = /Version\/(\d+)(?:\.\d+)*.*Safari\//.exec(ua))) {
    ver = parseInt(m[1], 10) || 0;
    if (ver < MIN.safari) { low = true; label = 'Safari ' + ver; }
  }
  if (!low) return;
  try {
    if (sessionStorage.getItem('browser_upgrade_dismissed') === '1') return;
  } catch (e) { /* 隐私模式下忽略 */ }

  function render() {
    if (!document.body || document.getElementById('browser-upgrade-notice')) return;
    var box = document.createElement('div');
    box.id = 'browser-upgrade-notice';
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fff8e1;border-top:2px solid #ed7d31;box-shadow:0 -4px 16px rgba(15,42,74,.18);padding:12px 16px;color:#5b3a12;font:14px/1.6 "Microsoft YaHei","PingFang SC",Arial,sans-serif;text-align:center;';
    var links = [
      ['Chrome', 'https://www.google.cn/chrome/'],
      ['Edge', 'https://www.microsoft.com/zh-cn/edge/download'],
      ['Firefox', 'https://www.mozilla.org/zh-CN/firefox/new/']
    ];
    var tip = unsupported
      ? '<strong style="color:#8f4508;">当前浏览器不在支持范围内（' + label + '）</strong>，本站不再适配其内核，可能无法正常显示或使用功能。'
      : '<strong style="color:#8f4508;">检测到你的浏览器版本过低（' + label + '）</strong>，可能无法正常显示或使用本站功能。';
    var html = '<div style="max-width:1100px;margin:0 auto;">' + tip +
      '请升级或改用 <b>Chrome 138+</b>、<b>Edge 138+</b>、<b>Firefox 147+</b>、<b>Safari 26+</b>（iOS 26+）后访问。';
    for (var i = 0; i < links.length; i++) {
      html += '<a href="' + links[i][1] + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:4px 2px 0;padding:3px 10px;border-radius:6px;background:#1f4e79;color:#fff;text-decoration:none;font-size:13px;">下载 ' + links[i][0] + '</a>';
    }
    html += '<button type="button" id="browser-upgrade-close" style="margin:4px 0 0 4px;padding:3px 10px;border:1px solid #d9b98a;border-radius:6px;background:#fff;color:#8f4508;font-size:13px;cursor:pointer;">暂不升级</button>' +
      '</div>';
    box.innerHTML = html;
    document.body.appendChild(box);
    var btn = document.getElementById('browser-upgrade-close');
    if (btn) {
      btn.onclick = function () {
        try { sessionStorage.setItem('browser_upgrade_dismissed', '1'); } catch (e) { /* 忽略 */ }
        if (box.parentNode) box.parentNode.removeChild(box);
      };
    }
  }

  if (document.readyState === 'loading' && document.addEventListener) {
    document.addEventListener('DOMContentLoaded', render);
  } else if (document.body) {
    render();
  } else if (window.attachEvent) {
    window.attachEvent('onload', render);
  }
})();
