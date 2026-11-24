# Zhijian Shu · 个人主页

首页的可编辑源文件是根目录的 [index.html](index.html)。简介、侧栏、导航和论文卡片都在这个文件中。图片和 PDF 放在 `collections/`，头像和站点图标放在 `images/`。论文布局和首页样式放在 [homepage.css](assets/css/homepage.css)。原 Jekyll 模板和历史构建保存在以下划线开头的目录中。

## 本地更新

双击 `index.html` 可直接查看。需要边改边看时，使用 Node.js 22 或更高版本，在项目根目录运行：

```sh
npm ci
npm run dev
```

首次安装后，每次启动只需 `npm run dev`。浏览器会打开本地首页，默认端口为 4000。保存 HTML、CSS 或替换论文图片后会自动更新。原入口 `bash run_server.sh` 也会启动同一服务。

## 构建

```sh
npm run build
```

此命令只使用 Node.js 标准库，可以离线运行，也无需先运行 `npm ci`。产物在 `dist/`，可直接打开 `dist/index.html`，或在已安装开发依赖的目录运行 `npm run preview`。每次构建都会重新生成部署目录。原有的 `/about/` 和 `/about.html` 链接会跳转到首页。

## GitHub Pages

仓库使用 `projectpage` 分支。在 GitHub 的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。完整工作流见 [pages.yml](.github/workflows/pages.yml)。每次推送到该分支，Actions 都会构建并发布 `dist/`。

在已经跟踪 `origin/projectpage` 的工作副本中，日常修改正文和配图后运行：

```sh
git add index.html collections/
git commit -m "Update homepage publications"
git push
```

修改其他文件时，将对应路径一并加入提交。部署状态在仓库 **Actions → Deploy homepage** 查看。[线上主页](https://garlicba.github.io/)

### 首次从本地 ZIP 副本迁移

当前目录如果没有 `.git`，在该目录运行以下命令。它会在旁边克隆带有原提交历史的工作副本，并把本次重构涉及的文件复制进去。随后在新目录开发。

```sh
npm run connect
cd ../garlicba-homepage
npm run build
git add --all
git diff --cached --stat
git commit -m "Build and deploy the static homepage"
git push
```

## 致谢

页面沿用 AcadHomepage 的主题和 Font Awesome 图标。[AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) · [许可](LICENSE)
