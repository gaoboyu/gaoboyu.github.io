# 导航命名一致性 + 图标占位规范 · nav-spec-icons.md

上游：`layout-spec-phase3-visual.md`（TradingView 冷色终端风视觉基线）、`_data/navigation.yml`（导航唯一数据源，现字段 label/key/url）。
本文件只定**命名规则、重复项归属、图标占位、key 映射**；导航数据表由 ux-designer 落 `_data/navigation.yml`，本文件不改动任何代码。

现状数据源字段为 `label`（英文小写）/ `key` / `url`。**新增中文显示名字段 `name`（zh-CN）**，`key` 继续承担目录名与 URL 段，两者分离——显示名可随时改文案，key 一旦上线不改（改 key = 改 URL = 断链）。

---

## 1. 频道命名一致性规则

### 1.1 五条硬规则

1. **顶层频道名 ≤ 4 汉字，纯名词，无修饰词。** 禁止「我的产品」「产品中心」「知识库中心」类堆叠。对照 TradingView 顶栏：Markets / Screener / Calendar / Academy——全部单词、无「我的」。
2. **子项名 ≤ 4 汉字，品类全称优先于缩写。** 唯一例外：行业通用缩写保留大写原样（ETF、API、PIP）。「加密」→「加密货币」，「债」→「债券」——中文金融语境里 2 字缩写会产生歧义（「加密」可被读成「加密技术」）。
3. **功能名词 vs 数据名词分离：同一事物在「功能入口」叫功能名，在「行情页」叫品类名。** 「指数」顶层频道 = 指数目录（浏览入口），「市场/指数」= 指数行情（数据页）——同词不同职，不算重复，规则见 §2.3。
4. **知识库子项一律用「功能名」，不用「内容名」。** 图标/指标/绘图/交易/警报/筛选器/财务指标/策略/期权/自选表/投资组合/热图/数据/账单/收益曲线——全部是「教人用某个功能」，不出现「入门/指南/教程」后缀（后缀是文档站思维，终端思维是功能即入口）。「自选表」而非「自选股」：表是功能名（对齐 TV 中文站「自选列表」语义），股是内容名；正文叙述里可写「自选股」，菜单名保持「自选表」。
5. **路径 key 全小写短横线，与中文名一一映射，一处一词。** 同一概念全站只用一个 key；跨频道重名按 §2 的 `-guide` 后缀规则消歧。禁止拼音 key（`suixuan` ❌）、禁止驼峰（`watchList` ❌）、禁止下划线（`watch_list` ❌）。

### 1.2 逐处命名判定表

| 位置 | 原稿候选 | 采用 | key | 理由 |
|---|---|---|---|---|
| 产品/子项 | 宏观地图 vs 宏观数据 | **宏观地图** | `macro-map` | 「地图」是 TV 原生概念（TV 顶栏有 Market Map），指可视化探索产品；「宏观数据」是数据页语义，会与「市场/经济」数据页职能重叠。地图=产品，数据=行情，分工清晰 |
| 市场/子项 | 加密 vs 加密货币 | **加密货币** | `crypto` | TV 中文站即「加密货币」，消除「加密技术」歧义；菜单密度代价（4 字）远小于歧义代价 |
| 知识库/子项 | 自选表 vs 自选股 | **自选表** | `watchlist` | 见规则 4：知识库子项是功能名。key 用 `watchlist` 而非 `watchlist-stocks`，与功能名对齐 |
| 市场/子项 | 经济 vs 经济数据 | **经济** | `economy` | TV 顶栏即 Economy；「经济数据」冗余 |
| 知识库/子项 | 收益曲线 vs 收益图 | **收益曲线** | `returns-curve` | 「曲线」精确描述图表形态（line chart），「图」过泛，与热图（heatmap）撞语义 |
| 知识库/子项 | 财务指标 vs 财务 | **财务指标** | `financial-metrics` | 「财务」过泛（会被读成财报新闻），「指标」对齐 TV 的 Financials/Metrics 职能 |
| 指数/子项 | 其他 vs 其他地区 | **其他** | `others` | region bucket 不加后缀；key `others`（不用 `rest-of-world`，短优先） |
| 指数/子项 | 全球/亚洲/美洲/欧洲 | 保留 | `global` / `asia` / `americas` / `europe` | region 枚举，TV 分区惯例 |
| 市场/子项 | 股票、ETF、外汇、指数、期货、债券 | 保留 | `stocks` / `etf` / `forex` / `indices` / `futures` / `bonds` | 均 ≤4 字、品类全称 |
| 顶层 | 产品、指数、市场、策略、知识库、下载、关于 | 保留原名 | 见 §4 | 全部 ≤4 字纯名词，符合规则 1 |

**避免清单（返工高发点）：**
- ❌ 「宏观数据」「加密」（菜单名）
- ❌ 「知识库」下出现「XX入门/XX指南/使用教程」后缀
- ❌ key 与中文名不一一对应（如 name=宏观地图 而 key=macro-data）
- ❌ 同一 key 出现在两个频道（见 §2 消歧）

---

## 2. 重复项归属判断

主理人倾向：**产品=功能入口，知识库=使用文档/教学；指数顶层=全球指数目录，市场/指数=指数行情数据页。验证如下——三案全部成立**，但各需一条落地约束。

### 2.1 「筛选器」：产品 vs 知识库 ✅ 成立

- **产品/筛选器**：筛选器工具的功能入口页（交互式 screener：条件面板 + 结果表）。用户是「来用的」。
- **知识库/筛选器**：筛选器的使用文档（字段说明、条件组合教学、公式语法）。用户是「来学的」。
- **约束**：key 必须消歧——产品侧 `screener`，知识库侧 `screener-guide`（路径 `/knowledge/screener-guide/`）。**禁止两处同 key**：搜索索引与 sitemap 会产出两条 `/screener`，SEO 打架。
- 判定依据：TV 自身即此结构——Screener 是产品，Academy 是文档，同一事物双入口双 key。

### 2.2 「策略」：顶层 vs 知识库 ✅ 成立

- **顶层/策略**：策略库/策略市场（策略目录、浏览、评级、订阅——对标 TV Ideas 的「策略广场」职能）。是内容市场。
- **知识库/策略**：策略类教学文档（策略怎么构建、回测怎么读）。是方法论。
- **约束**：顶层 `strategies`，知识库侧 `strategies-guide`。顶层频道需尽快补子项（原稿待补充）——建议首批子项：`策略广场`（`strategy-hub`）、`策略模板`（`strategy-templates`），避免顶层频道只有一个落地页。

### 2.3 「指数」：顶层频道 vs 市场子项 ✅ 成立（同词不同职）

- **顶层/指数**：全球指数目录——按地区（全球/亚洲/美洲/欧洲/其他）浏览所有指数元信息的**目录型**频道，是导航里的「索引」。
- **市场/指数**：指数行情页——具体指数的实时报价、K线、成分股，是「数据页」。
- **约束**：两者 key 同为 `indices` **不冲突**（key 作用域在各自父频道内，路径分别为 `/indices/` 与 `/markets/indices/`），但**映射表必须写全路径**消歧；若未来做扁平搜索索引，建议顶层目录频道 key 改为 `index-directory` 以彻底隔离。判定依据：TV 顶栏 Markets 下有 Indices，同时站内另有指数目录页——目录与数据双入口是行业惯例，不是重复。

### 2.4 归属总原则（一句话）

> **产品频道回答「有什么工具」，知识库回答「工具怎么用」，市场频道回答「行情在哪」。** 同一名字出现在不同频道时，按「用户此刻是来用、来学、还是来看数据」定归属，key 用 `-guide` 后缀区分文档侧。

---

## 3. 图标占位规范

### 3.1 视觉原则（暗色终端风，硬约束）

| 项 | 规范 | 依据 |
|---|---|---|
| 图标库 | **Lucide**（stroke 体系，与终端 hairline 语言同族）；备选 Tabler Icons | 两者 stroke-width 默认 1.5、currentColor、MIT |
| stroke | **1.5px**，viewBox 24，禁用 2px 以上粗描边 | 终端语言靠细线，厚重描边 = 消费级 App 感 |
| 颜色 | **currentColor**，默认继承 `--text-primary` #D1D4DC；激活态继承 `--accent` #2962FF | 图标随文字状态变色，零额外状态样式 |
| 禁彩色 | **禁用彩色 emoji、禁用填充式图标、禁用渐变/双色图标、禁用绿红语义色** | emoji 在暗底上不可控且破坏终端感；绿红仅留给行情图表内部（见 visual spec §2.2） |
| 尺寸 | 丝带内 16px、抽屉/下拉 16px、空底格/hero 占位 24px；图标-文字间距 8px | 微网格 4/8/12 体系（visual spec §4） |
| 对齐 | 像素对齐（pixel-snapped），16px 图标在 36–44px 导航行内垂直居中 | 终端密度下 1px 偏差即显粗糙 |
| 实现 | 命名 `ic-<key>`（如 `ic-screener`），inline SVG sprite 或 Lucide 按需引入；**占位期允许缺图标，用 1px `--line` 描边空框占位**，禁止用 emoji/截图凑数 | 占位可识别、可替换、不阻塞前端 |

### 3.2 图标占位映射表

**顶层频道：**

| 中文名 | key | 图标占位（Lucide） | 备选 |
|---|---|---|---|
| 产品 | `products` | `layout-grid` | `boxes` |
| 指数 | `indices` | `chart-column` | `bar-chart-3` |
| 市场 | `markets` | `chart-candlestick` | `trending-up` |
| 策略 | `strategies` | `lightbulb` | `brain` |
| 知识库 | `knowledge` | `book-open` | `library` |
| 下载 | `downloads` | `download` | `package` |
| 关于 | `about` | `info` | `circle-user` |

**关键子项：**

| 所属 | 中文名 | key | 图标占位（Lucide） |
|---|---|---|---|
| 产品 | 筛选器 | `screener` | `filter` |
| 产品 | 日历 | `calendar` | `calendar-days` |
| 产品 | 宏观地图 | `macro-map` | `globe` |
| 市场 | 股票 | `stocks` | `chart-line` |
| 市场 | ETF | `etf` | `layers` |
| 市场 | 加密货币 | `crypto` | `bitcoin` |
| 市场 | 外汇 | `forex` | `banknote` |
| 市场 | 指数 | `indices` | `chart-column`（与顶层同图标，允许——同概念同图标是识别资产不是重复） |
| 市场 | 期货 | `futures` | `flag` |
| 市场 | 债券 | `bonds` | `landmark` |
| 市场 | 经济 | `economy` | `building` |
| 指数 | 全球/亚洲/美洲/欧洲/其他 | `global`/`asia`/`americas`/`europe`/`others` | `globe` / `globe`（地区图标统一用 `globe` 加地区文字区分，不引入旗帜 emoji） |
| 知识库 | 图标 | `icons` | `shapes` |
| 知识库 | 指标 | `indicators` | `activity` |
| 知识库 | 绘图 | `drawing` | `pen-line` |
| 知识库 | 交易 | `trading` | `arrow-right-left` |
| 知识库 | 警报 | `alerts` | `bell` |
| 知识库 | 筛选器（文档） | `screener-guide` | `filter`（同产品侧图标，`-guide` 后缀已在路径区分） |
| 知识库 | 财务指标 | `financial-metrics` | `calculator` |
| 知识库 | 策略（文档） | `strategies-guide` | `lightbulb`（同顶层图标） |
| 知识库 | 期权 | `options` | `binary` |
| 知识库 | 自选表 | `watchlist` | `star` |
| 知识库 | 投资组合 | `portfolio` | `pie-chart` |
| 知识库 | 热图 | `heatmap` | `grid-3x3` |
| 知识库 | 数据 | `data` | `database` |
| 知识库 | 账单 | `billing` | `receipt` |
| 知识库 | 收益曲线 | `returns-curve` | `trending-up` |

> 「下载」「关于」「策略」「产品」子项原稿待补充：占位按上表先行，图标字段允许 `null`（渲染空框），补内容时只填 name/key/图标，不改本表结构。

---

## 4. 中文菜单名 ↔ 英文 key 映射表（key 全小写短横线）

### 4.1 顶层频道

| 中文菜单名 | key | 路径 |
|---|---|---|
| 产品 | `products` | `/products/` |
| 指数 | `indices` | `/indices/` |
| 市场 | `markets` | `/markets/` |
| 策略 | `strategies` | `/strategies/` |
| 知识库 | `knowledge` | `/knowledge/` |
| 下载 | `downloads` | `/downloads/` |
| 关于 | `about` | `/about/` |

### 4.2 子项（key 在父频道作用域内，全路径唯一）

| 父频道 | 中文菜单名 | key | 全路径 |
|---|---|---|---|
| 产品 | 筛选器 | `screener` | `/products/screener/` |
| 产品 | 日历 | `calendar` | `/products/calendar/` |
| 产品 | 宏观地图 | `macro-map` | `/products/macro-map/` |
| 指数 | 全球 | `global` | `/indices/global/` |
| 指数 | 亚洲 | `asia` | `/indices/asia/` |
| 指数 | 美洲 | `americas` | `/indices/americas/` |
| 指数 | 欧洲 | `europe` | `/indices/europe/` |
| 指数 | 其他 | `others` | `/indices/others/` |
| 市场 | 股票 | `stocks` | `/markets/stocks/` |
| 市场 | ETF | `etf` | `/markets/etf/` |
| 市场 | 加密货币 | `crypto` | `/markets/crypto/` |
| 市场 | 外汇 | `forex` | `/markets/forex/` |
| 市场 | 指数 | `indices` | `/markets/indices/` |
| 市场 | 期货 | `futures` | `/markets/futures/` |
| 市场 | 债券 | `bonds` | `/markets/bonds/` |
| 市场 | 经济 | `economy` | `/markets/economy/` |
| 知识库 | 图标 | `icons` | `/knowledge/icons/` |
| 知识库 | 指标 | `indicators` | `/knowledge/indicators/` |
| 知识库 | 绘图 | `drawing` | `/knowledge/drawing/` |
| 知识库 | 交易 | `trading` | `/knowledge/trading/` |
| 知识库 | 警报 | `alerts` | `/knowledge/alerts/` |
| 知识库 | 筛选器 | `screener-guide` | `/knowledge/screener-guide/` |
| 知识库 | 财务指标 | `financial-metrics` | `/knowledge/financial-metrics/` |
| 知识库 | 策略 | `strategies-guide` | `/knowledge/strategies-guide/` |
| 知识库 | 期权 | `options` | `/knowledge/options/` |
| 知识库 | 自选表 | `watchlist` | `/knowledge/watchlist/` |
| 知识库 | 投资组合 | `portfolio` | `/knowledge/portfolio/` |
| 知识库 | 热图 | `heatmap` | `/knowledge/heatmap/` |
| 知识库 | 数据 | `data` | `/knowledge/data/` |
| 知识库 | 账单 | `billing` | `/knowledge/billing/` |
| 知识库 | 收益曲线 | `returns-curve` | `/knowledge/returns-curve/` |

### 4.3 待补充项占位

| 父频道 | 中文占位 | key 占位 | 说明 |
|---|---|---|---|
| 产品 | （子项待补充） | — | 首批建议：策略模板 `strategy-templates` |
| 策略 | （子项待补充） | — | 首批建议：策略广场 `strategy-hub` |
| 下载 | （内容待补充） | `downloads` | 顶层已占 key，子项补 `desktop`/`mobile`/`api` 时沿用 |
| 关于 | （内容待补充） | `about` | 同上 |

---

## 5. 落地约束与避免清单（给 ux-designer / frontend）

**navigation.yml 落表要求：**
1. 每项字段：`name`（中文显示名）+ `key` + `url` + `icon`（Lucide 图标名，可为 `null`）；`label` 字段退役或改为 `name` 的英文别名，**显示名与 key 分离**。
2. key 上线后冻结：改 key = 改 URL = 301 断链成本，命名争议在落表前用本表裁决。
3. 全路径唯一性：sitemap / 搜索索引按 §4 全路径校验，重复即报错。

**视觉侧（frontend）：**
4. 图标统一 `currentColor` + stroke 1.5，激活态随 `--accent` 变色；**任何位置出现彩色 emoji 或填充图标即返工**。
5. 占位图标缺失时渲染 1px `--line` 空框（16px），不阻塞页面。

**明确不做：**
- 不引入旗帜 emoji 区分地区（用 `globe` + 文字）。
- 不为「下载」「关于」等空频道编造子项——占位即占位。
- 不把知识库文档侧 key 命名为 `screener`（必须与产品侧 `screener` 隔离）。
