/**
 * 评论 Markdown 渲染（安全 HTML，供 v-html 使用）
 * - marked：GFM 语法 + 单换行转 <br>（评论场景更友好）
 * - highlight.js：代码块语法高亮（常用语言子集，控制打包体积）
 * - 图片：包一层原链接（点击查看原图），尺寸限制交给组件样式
 * - DOMPurify：净化输出防 XSS（仅保留 http(s) / 相对路径资源）
 */
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js/lib/common';
import 'highlight.js/styles/github.css';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

marked.use({
  gfm: true,
  breaks: true,
  renderer: {
    // 代码块：按标记语言高亮，未识别时自动检测
    code({ text, lang }) {
      const language = String(lang || '').trim().split(/\s+/)[0];
      let body;
      try {
        body = language && hljs.getLanguage(language)
          ? hljs.highlight(text, { language }).value
          : hljs.highlightAuto(text).value;
      } catch {
        body = escapeHtml(text);
      }
      const cls = language ? `hljs language-${language}` : 'hljs';
      return `<pre><code class="${cls}">${body}</code></pre>`;
    },
    // 图片：仅允许 http(s)/站内绝对路径；包链接支持点击查看原图
    image({ href, title, text }) {
      if (!href || !/^(https?:\/\/|\/)/i.test(href)) return escapeHtml(text || '');
      const alt = escapeHtml(title || text || '');
      return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener nofollow"><img src="${escapeHtml(href)}" alt="${alt}" title="${alt}" loading="lazy"></a>`;
    },
    // 链接：统一新窗口打开
    link({ href, title, tokens }) {
      const label = this.parser.parseInline(tokens);
      const t = title ? ` title="${escapeHtml(title)}"` : '';
      return `<a href="${escapeHtml(href || '')}"${t} target="_blank" rel="noopener nofollow">${label}</a>`;
    },
  },
});

/** 渲染 Markdown 为安全 HTML */
export function renderMarkdown(content) {
  const raw = marked.parse(String(content || ''), { async: false });
  return DOMPurify.sanitize(raw, { ADD_ATTR: ['target'] });
}
