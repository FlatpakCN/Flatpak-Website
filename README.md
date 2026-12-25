# FlatpakCN 官网（flatpak.cn）

Flatpak 中文社区站点：首页、38 篇 Flatpak 中文文档、39 个 Linux 发行版安装配置指南，以及关于/协议等静态页。

## 技术栈

- Vue 3 + Vue Router + Vite 7
- Bootstrap 6（`6.0.0-alpha.2`，仅 CSS）+ Bootstrap Icons
- markdown-it + DOMPurify（文档渲染与消毒）

> 站点不使用 Bootstrap JS：全局搜索、移动端抽屉、发行版下拉、提示弹窗（原生 `<dialog class="dialog">`）均由 Vue 自行实现。浏览器基线为 Chrome/Edge 138+、Firefox 147+、Safari 26+，低于基线时 `index.html` 会显示升级提示。

## 主题与样式

- `src/styles/theme.css`：品牌主题层，基于 Bootstrap 6 的 token 体系（`--bs-bg-body`、`--bs-fg-body`、`--bs-bg-1..3`、`--bs-primary-*` 角色色、`--bs-radius-*` 等），按钮使用 `btn-solid` / `btn-outline` + `theme-*` 组合，明暗模式跟随系统 `prefers-color-scheme`。
- `src/styles/base.css`：主站布局骨架（`fp-shell`、`fp-lattice`、阅读面板、页脚、Cookie 提示等），断点统一为 1024px。
- Bootstrap 6 样式位于 `@layer`，组件自定义样式未分层，会覆盖 v6 组件与工具类；需要响应式隐藏元素时优先使用组件自有样式或 `lg:d-none` 等工具类，避免在未分层样式中写死 `display`。

## 构建与预渲染

`npm run build` 在 `vite build` 结束后由 `vite.config.js` 中的 `flatpak-prerender` 插件做静态化（SSG），共生成 85 个页面：

- `/docs`、`/docs/<id>`：Markdown 预渲染进 HTML，带 title / description / canonical / og / TechArticle 结构化数据
- `/distro`、`/distro/<slug>`：发行版指南预渲染（slug 为 ASCII 连字符形式，如 `endless-os`、`pisi-gnu-linux`；旧地址由 `src/utils/distroSlug.js` 兼容跳转）
- `/`、`/about`、`/privacy`、`/terms`、`/copyright`、`/infringement`：静态输出首页内容与页面级 meta
- 生成 `dist/sitemap.xml`（不再手工维护）

运行时各页面标题/描述/canonical 由 `src/config/meta.js` 的 `updatePageMeta` 更新（文档页见 `views/DocsView.vue`，发行版页见 `views/DistroView.vue`）。

## 目录

```
src/
├── components/      # SiteHeader / SiteFooter / GlobalSearch / AlertDialog / NoticeBanner / PageHeader / QuickStart / CodeBlock / AppShowcase
├── config/          # apps.js（发行版与热门应用配置）、meta.js（页面 meta）、notice.js（站点公告）
├── services/        # docsIndex.js（文档索引与搜索）、alertModal.js（全局提示弹窗状态）
├── utils/           # distroSetup.js、distroSlug.js
├── styles/          # theme.css（Bootstrap 6 主题 token）、base.css（布局骨架）
├── views/           # HomeView / DistroView / DocsView / AboutView / PrivacyView / TermsView / CopyrightView / InfringementView / NotFoundView
├── assets/          # 发行版图标、徽章等
├── App.vue
└── main.js
docs/                # Flatpak 中文文档（Markdown，构建时生成导航与预渲染页面）
public/              # favicon、robots.txt 等原样拷贝的静态文件
```

## 本地开发

环境要求：Node.js >= 20（CI 使用 node22）。

```bash
npm ci
npm run dev       # 本地开发（http://localhost:5173）
npm run build     # 构建 + 预渲染 + 生成 sitemap → dist/
npm run preview   # 预览构建产物
```

## 环境变量

仅 `VITE_API_BASE`（全局搜索使用的后端地址，默认 `https://api.flatpak.cn`），见 `.env.example`。

## 部署

CNB 流水线（`.cnb.yml`）执行 `npm ci` → `npm run build` → 把 `edgeone.json` 拷入 `dist` → 通过 `edgeone pages deploy` 发布到腾讯云 EdgeOne Pages（站点 `flatpakcn`）。

## 许可证

MITNC-1.0（MIT + NO CLAUDE License，源码可用许可），见 [LICENSE](LICENSE)。
