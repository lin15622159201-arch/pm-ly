# PM林盐 · 系统设计笔记

项目位置：`D:\PM_LY`。基于 VitePress 的个人笔记站，内容在 `docs/`（也是 Obsidian 库目录），构建产物在 `dist/`（在笔记库之外，避免 Obsidian 索引）。

## 目录

```text
docs/
├── index.md                  首页
├── methodology/              方法论：拆解框架、笔记模板、项目管理、UML、需求分析
├── projects/                 项目集：行业通用模型 → 系统框架 → 单系统详解
│   └── apparel/              服装行业样板（index → systems → systems/*）
├── library/                  资料库：视觉规范、待验证问题、部署说明
└── .vitepress/               站点配置与主题
```

## 本地写作

```bash
cd D:\PM_LY
npm install        # 首次
npm run dev        # 预览，改文件自动刷新（http://127.0.0.1:5173/）
npm run build      # 构建静态文件
npm run preview    # 预览构建结果
```

新增一篇笔记两步：在对应目录建 `.md`，再到 `docs/.vitepress/config.mjs` 的 `sidebar` 里挂一行链接。

## 部署：GitHub Pages + Actions

已配好 `.github/workflows/deploy.yml`，推送到 `main` 即自动构建发布。

首次上线只需做一次：

```bash
cd D:\PM_LY
git add .
git commit -m "init: docs site"
git branch -M main
git remote add origin https://github.com/<你的账号>/<仓库名>.git
git push -u origin main
```

然后到仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。

站点地址：`https://<你的账号>.github.io/<仓库名>/`

仓库名不用和目录名一致，`base` 由工作流按仓库名自动注入。

### 改用自定义域名

1. 在仓库 Pages 设置里填 Custom domain，并在 DNS 加一条 CNAME 指向 `<账号>.github.io`。
2. 把 `.github/workflows/deploy.yml` 里的 `BASE_PATH: /${{ github.event.repository.name }}/` 改成 `BASE_PATH: /`。
3. 在 `docs/public/` 放 `CNAME` 文件，内容为域名，避免每次部署被清掉。

## 三种更新方式

| 方式 | 适合场景 | 操作 |
| --- | --- | --- |
| 本地写 + git push | 大段改稿、调结构 | `git add . && git commit -m "..." && git push` |
| GitHub 网页编辑 | 临时改错字、补一段 | 仓库里点开 `.md` → 编辑 → Commit changes |
| Obsidian + Git 插件 | 日常记笔记，想要双链和所见即所得 | 把 `docs/` 作为 vault 打开，装 Obsidian Git 插件，设自动提交间隔（如 10 分钟），自动 push |

Obsidian 方案对笔记库最顺手：`.md` 就是原生文件，双链、标签、大纲都能用，写完自动进仓库、自动发布，不用碰命令行。唯一要注意的是不要用 Obsidian 的附件自动重命名去改 `docs/public/` 里的图片名，会导致引用失效。

### Obsidian 配置要点

1. 打开 vault 时选 `D:\PM_LY\docs`，不要选项目根目录（`node_modules` 有十几万文件）。
2. 安装社区插件 **Git**（作者 Vinzent03），设置自动备份间隔 10 分钟，提交信息用 `vault backup: {{date}}`。
3. 设置 → 文件与链接：关闭「使用 Wiki 链接」，新附件位置指定为 `public`，排除文件加 `.vitepress`。
4. 图片粘贴后把引用改成 `/文件名.png`，VitePress 才认。

## 备选托管

| 方案 | 优点 | 代价 |
| --- | --- | --- |
| Cloudflare Pages | 免费、全球 CDN、国内访问比 GitHub Pages 稳 | 需要 GitHub 授权，域名 `*.pages.dev` 国内偶有波动 |
| Vercel | 部署体验最好、预览环境方便 | `*.vercel.app` 在国内不稳定，需自备域名 |
| 腾讯云 COS + CDN | 国内速度最好、可备案绑域名 | 静态托管按量计费，要配 CDN 刷新 |
| 自建（1Panel / nginx） | 完全可控，可放内网 | 要维护服务器、证书和备份 |

换成 Cloudflare Pages 或 Vercel 时，构建命令填 `npm run build`，输出目录填 `dist`，环境变量加 `BASE_PATH=/`，其余不用改。

## 注意

- 图片放 `docs/public/`，引用写 `/logo.png` 这类根路径，构建时会自动加 base 前缀。写在 `head` 里的资源需要手动拼 `base`（`config.mjs` 已处理 favicon）。
- `vite.build.emptyOutDir` 设为 `false`，构建不会清空旧产物，本地多次构建会在 `dist` 里留旧哈希文件，不影响线上。
- 站点内链用相对路径（`./systems`）或站内绝对路径（`/projects/apparel/`），不要写死域名。
