# 站点导航专项规范 · nav-spec-structure

> 站点：青藤量化（TradingView 暗色终端风）· 参照 `_data/navigation.yml` 单源结构
> 状态：频道树补全项均标注「待确认」；本文件只定结构与权限，不涉及图标命名。

---

## 1. 频道树形结构

顶层 7 频道，顺序固定：**产品 → 指数 → 市场 → 策略 → 知识库 → 下载 → 关于**。

```
产品 products                      [order 1]
├── 筛选器 screener                （用户给定）
├── 日历 calendar                  （用户给定）
├── 宏观地图 macro-map             （用户给定）
├── 热力图 heatmap                 【待确认】
└── 预警中心 alerts-center         【待确认】

指数 indices                       [order 2]
├── 全球 global
├── 亚洲 asia
├── 美洲 americas
├── 欧洲 europe
└── 其他 others

市场 markets                       [order 3]
├── 股票 stocks
├── ETF etf
├── 加密 crypto
├── 外汇 forex
├── 指数行情 index-quotes          （区别于顶层「指数」目录，见 §3）
├── 期货 futures
├── 债券 bonds
└── 经济 economy

策略 strategies                    [order 4]
├── 策略回测 backtest              【待确认】
├── 因子研究 factor-research       【待确认】
├── 策略市场 strategy-marketplace   【待确认】
└── 信号提醒 signal-alerts         【待确认】

知识库 knowledge                   [order 5]  15 子项，建议渲染时分 4 组（见 §6）
├── 图标 icons
├── 指标 indicators
├── 绘图 drawing
├── 交易 trading
├── 警报 alerts
├── 筛选器 screener
├── 财务指标 financial-metrics
├── 策略 strategies
├── 期权 options
├── 自选表 watchlists
├── 投资组合 portfolios
├── 热图 heatmaps
├── 数据 data
├── 账单 billing
└── 收益曲线 returns-curve

下载 downloads                     [order 6]
├── 数据下载 dataset               【待确认】
├── 客户端 client                  【待确认】
├── API 文档 api-docs              【待确认】
└── 更新日志 changelog             【待确认】

关于 about                         [order 7]
├── 关于我们 about-us              【待确认】
├── 联系我们 contact               【待确认】
├── 隐私政策 privacy               【待确认】
├── 服务条款 terms                 【待确认】
└── 定价 pricing                   【待确认】
```

补全依据：产品频道子项 = 功能型入口（与 TradingView「产品/工具」心智一致）；策略频道按「研究 → 生产 → 分发 → 提醒」链路补全；下载/关于按金融平台惯例补全。

---

## 2. 扁平导航配置表

字段：频道 | 子项 | 路径（小写短横线）| 排序（顶层 1–7，子项 1..n）| 权限（公开 / 登录 / 付费）

| 频道 | 子项 | 路径 | 排序 | 权限 |
|---|---|---|---|---|
| 产品 | 筛选器 | /products/screener | 1 | 公开（高级条件付费） |
| 产品 | 日历 | /products/calendar | 2 | 公开 |
| 产品 | 宏观地图 | /products/macro-map | 3 | 公开 |
| 产品 | 热力图 | /products/heatmap | 4 | 公开【待确认】 |
| 产品 | 预警中心 | /products/alerts-center | 5 | 登录【待确认】 |
| 指数 | 全球 | /indices/global | 1 | 公开 |
| 指数 | 亚洲 | /indices/asia | 2 | 公开 |
| 指数 | 美洲 | /indices/americas | 3 | 公开 |
| 指数 | 欧洲 | /indices/europe | 4 | 公开 |
| 指数 | 其他 | /indices/others | 5 | 公开 |
| 市场 | 股票 | /markets/stocks | 1 | 公开 |
| 市场 | ETF | /markets/etf | 2 | 公开 |
| 市场 | 加密 | /markets/crypto | 3 | 公开 |
| 市场 | 外汇 | /markets/forex | 4 | 公开 |
| 市场 | 指数行情 | /markets/index-quotes | 5 | 公开 |
| 市场 | 期货 | /markets/futures | 6 | 公开 |
| 市场 | 债券 | /markets/bonds | 7 | 公开 |
| 市场 | 经济 | /markets/economy | 8 | 公开 |
| 策略 | 策略回测 | /strategies/backtest | 1 | 登录 + 部分付费【待确认】 |
| 策略 | 因子研究 | /strategies/factor-research | 2 | 登录【待确认】 |
| 策略 | 策略市场 | /strategies/marketplace | 3 | 公开浏览 / 登录发布【待确认】 |
| 策略 | 信号提醒 | /strategies/signal-alerts | 4 | 登录【待确认】 |
| 知识库 | 图标 | /knowledge/icons | 1 | 公开 |
| 知识库 | 指标 | /knowledge/indicators | 2 | 公开 |
| 知识库 | 绘图 | /knowledge/drawing | 3 | 公开 |
| 知识库 | 交易 | /knowledge/trading | 4 | 公开 |
| 知识库 | 警报 | /knowledge/alerts | 5 | 公开 |
| 知识库 | 筛选器 | /knowledge/screener | 6 | 公开 |
| 知识库 | 财务指标 | /knowledge/financial-metrics | 7 | 公开 |
| 知识库 | 策略 | /knowledge/strategies | 8 | 公开 |
| 知识库 | 期权 | /knowledge/options | 9 | 公开 |
| 知识库 | 自选表 | /knowledge/watchlists | 10 | 公开 |
| 知识库 | 投资组合 | /knowledge/portfolios | 11 | 公开 |
| 知识库 | 热图 | /knowledge/heatmaps | 12 | 公开 |
| 知识库 | 数据 | /knowledge/data | 13 | 公开 |
| 知识库 | 账单 | /knowledge/billing | 14 | 公开 |
| 知识库 | 收益曲线 | /knowledge/returns-curve | 15 | 公开 |
| 下载 | 数据下载 | /downloads/dataset | 1 | 登录【待确认】 |
| 下载 | 客户端 | /downloads/client | 2 | 公开【待确认】 |
| 下载 | API 文档 | /downloads/api-docs | 3 | 公开【待确认】 |
| 下载 | 更新日志 | /downloads/changelog | 4 | 公开【待确认】 |
| 关于 | 关于我们 | /about/about-us | 1 | 公开【待确认】 |
| 关于 | 联系我们 | /about/contact | 2 | 公开【待确认】 |
| 关于 | 隐私政策 | /about/privacy | 3 | 公开【待确认】 |
| 关于 | 服务条款 | /about/terms | 4 | 公开【待确认】 |
| 关于 | 定价 | /about/pricing | 5 | 公开【待确认】 |

> 注：现有 `navigation.yml` 实际字段为 `label / key / url`（非 key/name/path/order），映射方案见 §5。

---

## 3. 重复项归属与差异

| 重复概念 | 归属 A | 归属 B | 差异定位 |
|---|---|---|---|
| 筛选器 | 产品 `/products/screener` | 知识库 `/knowledge/screener` | **产品 = 功能入口**（交互式筛选工具本体）；**知识库 = 使用文档**（条件语法、字段说明、示例）。路径不同，不算冲突。 |
| 策略 | 顶层 `/strategies/*` | 知识库 `/knowledge/strategies` | **顶层 = 策略工作台**（回测/因子/市场/信号，研究生产链路）；**知识库 = 静态文档**（策略编写指南、模板说明）。 |
| 指数 | 顶层 `/indices/*` | 市场 `/markets/index-quotes` | **顶层 = 全球指数目录**（按地区浏览指数列表与成分）；**市场/指数 = 指数行情**（实时报价、K线、对比）。两者是「目录浏览」与「行情数据」两种心智。 |
| 警报 / 热图（连带） | 产品 `/products/alerts-center`、`/products/heatmap` | 知识库 `/knowledge/alerts`、`/knowledge/heatmaps` | 同上：产品=功能入口，知识库=文档。key 建议区分命名（alerts-center vs alerts），避免数据源里 key 撞名。 |

原则：**同一概念允许双入口，路径必须不同，key 必须可区分；导航数据用 `parent` 字段消歧，不合并。**

---

## 4. 频道定位 · 目标用户 · 权限判断

| 频道 | 用途定位 | 目标用户 | 权限判断 | 依据 |
|---|---|---|---|---|
| 产品 | 功能工具入口（筛选/日历/宏观地图/热力图/预警） | 量化研究者、行情浏览者 | **混合**：基础公开，筛选器高级条件与预警中心登录 | 筛选是核心获客工具，不能设墙；高级条件与推送涉及账号体系，付费转化点 |
| 指数 | 全球指数目录浏览 | 全球配置研究者 | **公开** | 纯目录内容，公开利于 SEO 与外链 |
| 市场 | 多资产行情（股/ETF/加密/外汇/期货/债券/经济） | 全类型投资者 | **公开** | 行情是站点门面，TradingView 同策略；行情页公开、深度数据（逐笔/历史）可后置付费 |
| 策略 | 回测/因子/策略市场/信号 | 量化开发者、策略使用者 | **登录 + 部分付费** | 回测算力与数据成本高；策略市场浏览公开、发布与下载需登录；因子研究含数据导出建议付费 |
| 知识库 | 使用文档（15 类） | 新用户、客服 deflect | **公开** | 文档公开是行业惯例（TradingView Academy 公开），降低支持成本 |
| 下载 | 数据/客户端/API/日志 | 开发者、重度用户 | **数据下载登录，其余公开** | 数据下载涉及配额与版权；客户端安装包与 API 文档公开引流 |
| 关于 | 公司/法律/定价 | 访客、采购 | **公开** | 定价公开是转化前提；法律页必须公开且不可登录 |

对主理人倾向的验证：**基本成立**，两处修正——①「预警中心」建议从公开改为**登录**（推送需账号）；②「策略市场」建议**浏览公开、发布/下载登录**，不要整频道设墙，避免目录页失去 SEO 价值。

---

## 5. 与 `_data/navigation.yml` 的映射建议

现有结构（真实字段）：

```yaml
sections:
  - label: notes      # 显示名
    key: notes       # 目录名
    url: /           # 站点内路径（特殊：slides 为 /slides.html）
```

建议扩展为「顶层 + children 嵌套」，保持单源：

```yaml
sections:
  - label: 产品
    key: products
    url: /products/
    order: 1                # 新增，缺省 = 插入序（向后兼容）
    permission: public      # 新增：public / login / paid
    children:               # 新增：子项同构，可再嵌一层（预留）
      - label: 筛选器
        key: screener
        url: /products/screener
        order: 1
        permission: public  # 付费粒度下沉到子项
```

映射规则：
1. `label` → 显示名（中文），`key` → 目录名（英文小写短横线），`url` → 路径，**三字段语义不变**，现有 5 个旧栏目（notes/demo/guide/slides/quant）零改动即可共存。
2. 新增 `order` 控制顶层排序（替代手插顺序），新增 `permission` 控制权限渲染（`public` 正常渲染；`login` 渲染登录 CTA；`paid` 渲染付费徽章）。
3. 子项用 `children` 嵌套而非扁平 `parent` 字段：树渲染（桌面 mega-menu）直接遍历；扁平渲染（移动端抽屉、搜索索引）用 Liquid 一行展平，两种视图共用单源。
4. `slides.html` 这类非目录 URL 保持原样，children 不强制有目录。
5. `search.json` 生成脚本需同步纳入 children 条目，否则文档页不进站内搜索。

---

## 6. 落地风险与降级方案

| 风险 | 说明 | 降级方案 |
|---|---|---|
| 知识库 15 子项过载 | 桌面 mega-menu 一行放不下，移动端抽屉过长 | 桌面端按 4 组渲染：图表工具（图标/绘图/热图）、数据指标（指标/财务指标/数据/收益曲线）、交易工具（交易/期权/自选表/投资组合）、系统（警报/筛选器/策略/账单）；分组名不进 URL，仅渲染层概念 |
| 未建栏目占位 | 产品/策略/下载/关于大量子项页面未开发 | 数据先入库，渲染层对无对应页面的子项降级为「禁用态 + 敬请期待」；不渲染死链，避免 404 噪音 |
| 付费墙跳转 | 付费/登录项被点击 | 跳登录/定价页时携带 `?next=<原路径>`，登录后回跳；付费项 hover 显示权益摘要，不直接 403 |
| key 撞名 | alerts 在产品与知识库并存 | key 前缀化：`alerts-center` vs `alerts`；路径已天然区分，双保险 |
| 权限误配 | 公开页误标 login | permission 字段缺省 = public，lint 脚本校验「login/paid 项必须有对应账号体系接口」 |

### 导航交互要点（供前端对齐）

- **桌面**：顶栏 7 频道平铺；hover 弹出 mega-menu（知识库分 4 组）；当前频道高亮 teal underline（与现 quant 页 hover 态一致）。
- **移动（≤768px）**：汉堡 → 抽屉，按频道分组手风琴展开；子项缩进 24px；点击外部/Esc 关闭。
- **键盘与读屏**：mega-menu 用 `role="menu"`/`menuitem`，方向键遍历；抽屉 `role="dialog"` + `aria-modal`，焦点圈定；频道链接 `aria-current="page"` 标记当前项；纯图标项（如热力图）必须有 `aria-label`（命名由 visual-architect 提供后接入）。
- **焦点顺序**：Logo → 频道 1..7 → CTA（登录/定价）→ 抽屉开关，与视觉顺序一致。
