# 野美笔记

个人博客站点，由 VuePress (vuepress-theme-hope) 迁移至 Jekyll。

## 技术栈

- **静态站点生成器**：Jekyll 4.x
- **主题**：minima 2.5
- **Markdown 引擎**：kramdown (GFM input)
- **依赖管理**：Bundler（Gemfile）

## 目录结构

```
├── _config.yml          # 站点配置
├── Gemfile              # Ruby 依赖声明
├── index.md             # 首页（layout: home）
├── Me.md                # 简历页
├── _posts/              # 博客文章（layout: post，带日期）
├── AIGC/                # AIGC 分区索引
├── Document/            # 产品笔记分区
├── Novel/               # 小说分区
├── demo/                # 功能演示页
├── guide/               # 指南页
├── assets/              # 静态资源（图标、插图、示例图片）
├── favicon.ico / logo.svg / logo.png
├── _build.bat           # 构建脚本
└── _start.bat           # 本地预览脚本
```

## 构建与运行

前置条件：Ruby >= 3.1（含 DevKit），Bundler。

```bash
bundle install        # 安装依赖（首次）
bundle exec jekyll build     # 构建，产物在 _site/
bundle exec jekyll serve     # 本地预览 http://localhost:4000
```

Windows 下可直接双击 `_build.bat` / `_start.bat`。

## 部署

推送到 `master` 分支后，`.github/workflows/deploy-docs.yml`
自动构建并部署到 `gh-pages` 分支（GitHub Pages）。
