# 野美笔记

个人博客站点，由 VuePress (vuepress-theme-hope) 迁移至 Jekyll，主题使用 [Zolan](https://github.com/artemsheludko/zolan)（极简个人博客主题，MIT 协议）。

## 技术栈

- **静态站点生成器**：Jekyll 4.x
- **主题**：Zolan（`_layouts/` + `_includes/` + `_sass/` + `js/`，自带布局与样式）
- **Markdown 引擎**：kramdown (GFM input)
- **依赖管理**：Bundler（Gemfile）
- **插件**：jekyll-feed、jekyll-sitemap、jekyll-paginate（首页分页）、jekyll-tagging（标签页）

## 目录结构

```
├── _config.yml          # 站点配置（permalink: pretty、分页、标签页）
├── _data/settings.yml   # 主题设置（站名、作者、社交链接、Disqus 等）
├── Gemfile              # Ruby 依赖声明
├── index.html           # 首页（hero + Sections Atlas 图谱 + 最新文章杂志网格分页）
├── slides.md            # 幻灯片演示页（permalink /slides.html，scroll-snap 舞台）
├── quant/               # 青藤量化展示页（独立静态站，/quant/，同源读取 macro-data.json）
├── scripts/             # macro_fetch.py（AKShare 宏观数据抓取，供 Actions 定时调用）
├── _data/navigation.yml # 栏目导航唯一数据源（丝带/抽屉/首页图谱/栏目序号同源）
├── _posts/              # 博客文章（layout: post，带 image/tags）
├── demo/                # 功能演示页
├── guide/               # 指南页
├── images/              # 文章封面图与 logo（主题引用 /images/）
├── js/                  # 主题脚本（搜索、移动端抽屉焦点陷阱等）
├── _includes/           # 布局组件（栏目丝带、档案行、批注栏等 folio-*）
├── _layouts/            # 页面布局（default/page/post，page 三分支分派）
├── _sass/               # 样式（Dot Matrix 点阵编辑风 + folio 布局系统）
├── search.json          # 站内搜索数据
├── 404.html             # 404 页
├── favicon.ico / logo.svg / logo.png
├── _build.bat           # 构建脚本
└── _start.bat           # 本地预览脚本
```

> 2026-12-31：清空旧文档站栏目（AIGC / Document / Novel / Real / Operate /
> Data / Manage / Share 共 17 个页面），站点收敛为「笔记（首页文章流）+
> demo + guide + slides」四栏目入口，另加 quant（青藤量化 `/quant/`）独立展示页入口，
> 共 5 个 chip；栏目导航统一由 `_data/navigation.yml` 驱动，栏目丝带、移动端抽屉、
> 首页图谱三处自动同步（新增栏目只需追加一项）。

## 构建与运行

前置条件：Ruby >= 3.1（含 DevKit），Bundler。

```bash
bundle install        # 安装依赖（首次）
bundle exec jekyll build     # 构建，产物在 _site/
bundle exec jekyll serve     # 本地预览 http://localhost:4000
```

Windows 下可直接双击 `_build.bat` / `_start.bat`。

## 常用定制

- 站名 / 作者 / 简介 / 社交链接：编辑 `_data/settings.yml`
- 文章封面与标签：文章 front matter 的 `image`（放 `images/`）与 `tags`
- Disqus 评论：`_data/settings.yml` 的 `disqus-identifier`
- 分页数量：`_config.yml` 的 `paginate`

## 部署

推送到 `master` 分支后，`.github/workflows/deploy-docs.yml`
自动构建并把产物提交到 `gh-pages` 分支；GitHub Pages 以
**Deploy from a branch → gh-pages → / (root)** 模式发布到 https://gaoboyu.github.io。

> 已知问题：peaceiris/actions-gh-pages 的 force-push 偶发不触发 Pages 重建
> （部署记录无新条目、线上仍是旧内容）。若推送后线上未更新，向 `gh-pages`
> 推一个空 commit 即可手动触发：
> `git push origin gh-pages`（在 gh-pages 分支上 `git commit --allow-empty`）。
> 实测 2026-12-30 有效。
