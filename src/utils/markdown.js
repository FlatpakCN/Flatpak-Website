/**
 * 评论 Markdown 渲染（安全 HTML，供 v-html 使用）
 * - markdown-it：GFM 语法 + 单换行转 <br>（评论场景更友好），与文档页共用同一解析器
 * - highlight.js：代码块语法高亮（常用语言子集，控制打包体积）
 * - 图片：包一层原链接（点击查看原图），尺寸限制交给组件样式
 * - DOMPurify：净化输出防 XSS（仅保留 http(s) / 相对路径资源）
 */
import MarkdownIt from 'markdown-it';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js/lib/common';
import 'highlight.js/styles/github.css';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const md = new MarkdownIt({
  html: true,
  linkify: true,
  breaks: true,
  // 代码块：按标记语言高亮，未标记时自动检测，失败回退纯文本
  highlight(code, lang) {
    try {
      const language = String(lang || '').trim().split(/\s+/)[0];
      if (language && hljs.getLanguage(language)) {
        return hljs.highlight(code, { language }).value;
      }
      return hljs.highlightAuto(code).value;
    } catch {
      return escapeHtml(code);
    }
  },
});

// 代码块补 .hljs 类，让 highlight.js 主题背景生效
const defaultFence = md.renderer.rules.fence;
md.renderer.rules.fence = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  // info 只保留语言名，避免附加说明混入 class
  token.info = (token.info || '').trim().split(/\s+/)[0];
  const html = defaultFence(tokens, idx, options, env, self);
  return html.replace('<pre><code class="', '<pre><code class="hljs ')
    .replace('<pre><code>', '<pre><code class="hljs">');
};

// 图片：仅允许 http(s)/站内绝对路径；包链接支持点击查看原图
const defaultImage = md.renderer.rules.image;
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const src = token.attrGet('src') || '';
  if (!/^(https?:\/\/|\/)/i.test(src)) {
    return escapeHtml(token.content || '');
  }
  token.attrSet('loading', 'lazy');
  const rendered = defaultImage(tokens, idx, options, env, self);
  return `<a href="${escapeHtml(src)}" target="_blank" rel="noopener nofollow">${rendered}</a>`;
};

// 链接：http(s)/站内路径统一新窗口打开
const defaultLinkOpen = md.renderer.rules.link_open;
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet('href') || '';
  if (/^(https?:\/\/|\/)/i.test(href)) {
    tokens[idx].attrSet('target', '_blank');
    tokens[idx].attrSet('rel', 'noopener nofollow');
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

/** 渲染 Markdown 为安全 HTML */
export function renderMarkdown(content) {
  const raw = md.render(String(content || ''));
  return DOMPurify.sanitize(raw, { ADD_ATTR: ['target'] });
}
