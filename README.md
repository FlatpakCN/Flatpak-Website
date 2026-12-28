# FlatpakCN 官网（flatpak.cn）

Flatpak 中文社区站点：首页、38 篇 Flatpak 中文文档、39 个 Linux 发行版安装配置指南，以及关于/协议等静态页。

## 技术栈

- Nuxt 4 + Vue 3 + Nitro（SSR）
- Bootstrap 6（`6.0.0-alpha.2`）+ Bootstrap Icons
- markdown-it + sanitize-html（文档渲染与消毒）

> src/plugins/bootstrap.client.js 按需加载 Bootstrap 6 的 Dialog、Drawer、Menu 和 Collapse。搜索结果、文档索引和发行版筛选由 Vue 管理。浏览器基线为 Chrome/Edge 138+、Firefox 147+、Safari 26+，低于基线时 `src/assets/browser-check.js` 会显示升级提示。

## 主题与样式

- `src/styles/theme.css`：品牌主题层，基于 Bootstrap 6 的 token 体系（`--bs-bg-body`、`--bs-fg-body`、`--bs-bg-1..3`、`--bs-primary-*` 角色色、`--bs-radius-*` 等），按钮使用 `btn-solid` / `btn-outline` + `theme-*` 组合，明暗模式跟随系统 `prefers-color-scheme`。
- `src/styles/base.css`：主站布局骨架（`fp-shell`、`fp-lattice`、阅读面板、页脚、Cookie 提示等），断点统一为 1024px。
- Bootstrap 6 样式位于 `@layer`，组件自定义样式未分层，会覆盖 v6 组件与工具类；需要响应式隐藏元素时优先使用组件自有样式或 `lg:d-none` 等工具类，避免在未分层样式中写死 `display`。

## 服务端渲染与 SEO

Nuxt 根据 src/pages/ 下的页面处理请求。src/app.vue 提供共用导航、公告和页脚。首页、文档、发行版指南与政策页面均在服务端输出正文。src/composables/useSiteMeta.js 管理标题、描述、canonical、分享标签和 JSON-LD。

- 构建时，scripts/markdown.js 将 docs/ 下的 Markdown 转换为经过过滤的 HTML。文档页通过 useFetch 加载对应章节，全文搜索在浏览器中按需建立索引。
- /docs 和 /docs/00-index 共用 /docs 作为规范网址。发行版旧地址重定向到小写连字符地址。不存在的页面返回 HTTP 404 和 noindex。
- server/routes/sitemap.xml.get.js 生成站点地图，构建时输出到 .output/public/sitemap.xml。

## 本地开发

推荐使用 Node.js 22.22.3 或 24.15.0 以上的对应 LTS 版本。

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # 构建 Nitro 服务和静态资源
npm start         # 启动生产服务
npm run test:ssr  # 在另一个终端检查站点地图、正文、SEO、重定向和 404
```

## 环境变量

仅 `VITE_API_BASE`（全局搜索使用的后端地址，默认 `https://api.flatpak.cn`），见 `.env.example`。

## 部署

CNB 流水线通过 EdgeOne Makers 构建 Nuxt，检查 SSR 云函数、静态资源和站点地图，再将 .edgeone 目录部署到 flatpakcn 站点。

## 许可证

MITNC-1.0（MIT + NO CLAUDE License，源码可用许可），见 [LICENSE](LICENSE)。
