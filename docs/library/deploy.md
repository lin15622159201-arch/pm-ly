# 部署与更新

站点用 VitePress 构建，托管在 GitHub Pages，推送到 `main` 自动发布。内容在 `docs/`，一篇 `.md` 就是一个页面。

## 目录与写作

| 目录 | 放什么 |
| --- | --- |
| `docs/methodology/` | 方法论：拆解框架、笔记模板、项目管理、UML、需求分析 |
| `docs/projects/` | 项目集：行业通用模型 → 系统框架 → 单系统详解 |
| `docs/library/` | 资料库：视觉规范、待验证问题、本页 |
| `docs/public/` | 图片与静态文件，构建后按根路径访问 |

新增页面两步：在对应目录建 `.md`，再到 `docs/.vitepress/config.mjs` 的 `sidebar` 挂一行链接。不加侧边栏也能访问，只是导航里找不到。

## 更新方式

| 方式 | 适合 | 操作 |
| --- | --- | --- |
| 本地写作 | 长文、调结构 | `npm run dev` 边写边看，完成后 `git push` |
| 网页编辑 | 改错字、补一段 | GitHub 仓库里打开文件，编辑并提交 |
| Obsidian | 日常笔记、双链 | 把 `docs/` 作为 vault，装 Obsidian Git 插件并开自动提交 |

推送到 `main` 后由 GitHub Actions 构建，两分钟左右生效，不需要手动传文件。

## 首次部署

1. 仓库已建好，远程为 `github.com/lin15622159201-arch/pm-ly`，分支 `main`，首次推送用 `git push -u origin main`；
2. 仓库 **Settings → Pages → Source** 选 **GitHub Actions**；
3. 站点地址为 `https://lin15622159201-arch.github.io/pm-ly/`，`base` 由工作流按仓库名自动注入。

绑定自定义域名时，把工作流里的 `BASE_PATH` 改成 `/`，并在 `docs/public/` 放 `CNAME` 文件写域名。

## 部署约定

- 图片放 `docs/public/`，正文引用写根路径，构建自动加 base 前缀。
- 站内链接用相对路径，不写死域名，换域名不用改正文。
- `lastUpdated` 依赖 git 历史，工作流用完整克隆，不要改成浅克隆。
