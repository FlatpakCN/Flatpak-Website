# FlatpakCN 官网（flatpak.cn）

Flatpak 中文社区站点：首页、38 篇 Flatpak 中文文档、39 个 Linux 发行版安装配置指南，以及关于/协议等静态页。

## 技术栈

- Vue 3 + Vue Router + Vite 7
- Bootstrap 5（仅 CSS）+ Bootstrap Icons
- markdown-it + DOMPurify（文档渲染与消毒）

## 构建与预渲染

`npm run build` 在 `vite build` 结束后由 `vite.config.js` 中的 `flatpak-prerender` 插件做静态化（SSG）：

- `/docs`、`/docs/<id>`：Markdown 预渲染进 HTML，带 title / description / canonical / og / TechArticle 结构化数据
- `/distro`、`/distro/<slug>`：发行版指南预渲染（slug 为 ASCII 连字符形式，如 `endless-os`、`pisi-gnu-linux`；旧地址由 `src/utils/distroSlug.js` 兼容跳转）
- `/`、`/about`、`/privacy`、`/terms`、`/copyright`、`/infringement`：静态输出首页内容与页面级 meta
- 生成 `dist/sitemap.xml`（不再手工维护）

运行时各页面标题/描述/canonical 由 `src/config/meta.js` 的 `updatePageMeta` 更新（文档页见 `views/Docs.vue`，发行版页见 `views/Distro.vue`）。

## 目录

```
src/
├── components/      # 导航、页脚、搜索、代码块、QuickStart 等
├── config/          # apps.js（发行版与热门应用配置）、meta.js（页面 meta）
├── services/        # docsIndex.js（文档索引与搜索）
├── utils/           # distroSetup.js、distroSlug.js
├── views/           # Home / Distro / Docs / About / Privacy / Terms / Copyright / Infringement / NotFound
├── assets/          # 发行版图标等
├── App.vue
├── main.js
└── flatpak-theme.css / site.css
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

MIT，见 [LICENSE](LICENSE)。
