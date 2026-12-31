# 自由布局重设计 · Phase 2 体验规范（ux-designer-v2）

上游：layout-spec-phase1.md（布局架构已锁定）。本文件只做交互/可达性/响应式/无障碍规格，供 Phase 3 直接落地。
视觉语言不变：Dot Matrix（#080706 / #f0dfbf / #a89474 / 衬线 / 点阵 / dotted / WCAG AA / reduced-motion）。

---

## 1. 架构验证：退役侧栏后的导航可达性

### 1.1 结论（总体判定：可达性不受损，但需 3 处补救）

| 维度 | 原侧栏（分组折叠） | 新栏目丝带（chip 横排） | 判定 |
|---|---|---|---|
| 栏目级跳转（11 栏目） | 1 次点击（展开分组） | 1 次点击（chip 直达） | **持平** |
| 多页栏目内子页（Document 8 / demo 5 / guide 5 / Novel 3） | 侧栏常驻，展开后 1 次点击 | 丝带→栏目索引页→档案行，2 次点击 | **+1 跳，需补救** |
| 单页栏目（Real/Operate/Data/Manage/Share/AIGC） | 1 次点击 | 1 次点击（chip 即页面） | **持平** |
| 首页全局目录 | 侧栏即目录 | 首页「栏目图谱」承担 | **可承担，需补救** |
| 跨栏目切换 | 目视常驻侧栏 | 目视顶部丝带 | **持平** |

### 1.2 三处补救（必须落地）

1. **栏目索引页升级为「半级目录」**：Document/demo/guide/Novel 的索引页档案行本身就是子页直达（1 跳），且批注栏列出同栏目兄弟页——多页栏目的实际路径是「丝带 → 索引页 → 目标页」，索引页必须信息完整（标题+日期+页数），不能让用户在索引页再迷路。guide 的嵌套子目录分组标题必须清晰（见 §4.4）。
2. **首页图谱 = 全局目录，不需要额外「全部栏目」入口**：图谱 3×4 已一屏呈现全部 11 栏目 + 页数，天然承担全局 TOC 职能。但需补两个细节：
   - 图谱区块标题旁加一行 12px 大写灰字说明「点击进入栏目档案」，首次使用者不误解为装饰；
   - 图谱每格链接直达栏目索引页（单页栏目直达页面），保证从首页 2 跳内到达任意内页。
3. **丝带不需要下拉**：11 个栏目名均为短词（AIGC/demo/Real…），桌面全展示可读；下拉会引入第三层交互且破坏「信号条」语义。**补救改为断点内压缩**（见 §7.1），不引入下拉组件。

### 1.3 丝带 chip 规格（section-ribbon）

- 结构：`<nav class="section-ribbon" aria-label="栏目导航">` 内 11 个 `<a class="ribbon__chip">`，chip 间 1px dotted 分隔（`border-left: 1px dotted $border-color`，首个无前缀）。
- 文字 13px 大写 letter-spacing 1px；内边距 `$space-s`（20px）纵向、桌面 12px 横向。
- 当前栏目：`aria-current="page"` + 沙金文字 + dot-field 底（复用 `dot-field` mixin）。文章页（post 布局）无栏目 chip 激活态——面包屑承担上下文。
- hover/focus-visible：底色 surface + 文字提亮；`@include dot-focus-ring`。
- chip 最小高度 40px（桌面指针）/ 抽屉内 44px（触摸）。

---

## 2. 首页杂志网格交互规格

### 2.1 三类卡片信息层级（取舍原则：featured 封面主导，compact 封面+标题，row 标题主导）

| 卡片 | 列宽 | 封面 | 标题 | 摘要 | meta | 其他 |
|---|---|---|---|---|---|---|
| featured | col-8 | 16:10 全宽 | 衬线 24px | 2 行（clamp 2） | 日期 + tags | hover 点阵显影 + 上浮 2px |
| compact | col-4 | 16:10（卡内） | 衬线 18px | 1 行 | 仅日期 | hover 点阵显影 |
| mid | col-6 | 16:10（卡内） | 衬线 20px | 2 行 | 仅日期 | hover 点阵显影 |
| row（横排行） | col-12 | 96×60 缩略图左置 | 衬线 18px | 1 行 | 日期右下 | 无点阵显影（横排不点阵） |

- 卡片整体为 `<a>`（整卡可点），内文层级：封面 → 标题 → 摘要 → meta。**meta 最小化**：compact/row 只留日期，tags 仅 featured 保留——tags 在首页是噪音，在文章页才是档案条。
- hover：点阵显影层（`dot-field-raised` 18px，opacity 0→1，350ms）+ 标题转沙金 + featured/mid `translateY(-2px)`；compact 仅底色+标题变色（不动位移，避免小卡抖动）。
- focus-visible：`@include dot-focus-ring`（沙金 2px outline + offset 2px），与 hover 同色系。
- reduced-motion：位移与透明度过渡停用（`transition-duration: 0.01ms` 已全局覆盖），点阵显影层保留静态。

### 2.2 六篇文章分配（按 paginator.posts 顺序：date desc，同日按文件序）

```
post[0] → featured（col-8）
post[1], post[2] → compact（col-4 ×2）
post[3], post[4] → mid（col-6 ×2）
post[5] → row（col-12）
```

- 当前数据 6 篇全部有封面图，无「无图降级」分支；若将来出现无图 post，featured 降级为 mid 规格（无封面，标题块置顶）。
- **⚠ 与 `_config.yml` 的冲突（高风险）**：`paginate: 5` 会导致第 1 页只有 5 篇、第 2 页仅 1 篇——与「6 篇 = 1+2+2+1」网格冲突。**补救：`_config.yml` 改 `paginate: 10`**（一页装下全部 6 篇）；若坚持 5，则网格必须支持「单卡降级」：第 2 页仅剩 1 篇时渲染为整宽 featured 卡。Phase 3 落地前必须与 team-lead 确认此项。

### 2.3 区块节奏

hero →（点阵带 48px）→ LATEST POSTS 标签（衬线 12px 大写灰）→ 网格 →（点阵带）→ SECTIONS ATLAS 标签 → 图谱 →（80px）→ pager。区块间距取 $space-xl(80px)，网格行距 $space-m(40px)。

---

## 3. 栏目图谱（SECTIONS ATLAS）规格

### 3.1 网格与 chip

- 桌面 3 列 × 4 行（12 格，11 栏目 + 第 12 格**空底格**：1px dotted 边框、无内容，作为「档案尚未完结」的留白信号）；平板 2×6；移动单列档案行。
- 每格 = `<a class="atlas__cell">`，内容三行：
  1. 衬线序号 `01`–`11`（28px，font-family: $heading-font-family）
  2. 栏目名（13px 大写 letter-spacing 1px，奶油墨）
  3. 页数（12px 大写灰，如 `8 PAGES`）
- hover/focus：点阵显影（`dot-field-raised` 24px 铺满格）+ 序号与栏目名转沙金 + 格底 1px sand-bright 边框浮现。
- `aria-label`：「栏目 Document，8 篇」——读屏用户不依赖视觉网格。

### 3.2 对比度实测承诺

| 组合 | 实测 | 判定 |
|---|---|---|
| 沙金 #a89474 on #080706 | **6.9:1** | AA 正文级通过 |
| $gray rgba(240,223,191,.62) on #080706 | **≈6.1:1**（合成色 #978D78） | AA 正文级通过 |
| quiet 色 rgba(240,223,191,.40) on #080706 | **≈3.1:1** | **不达标正文级** |

- **决策：图谱序号与页数一律用 $gray（6.1:1），不用 quiet 色**——若视觉侧坚持 quiet 色的「档案感」，仅限 ≥24px 衬线大字号序号使用（WCAG 大文本阈值 3:1，3.1:1 勉强压线且依赖字号豁免，风险不值）。页数小字绝不可用 quiet。
- 结论：Phase 1 遗留的「3.4:1 待实测」项关闭——实测 3.1:1，不达标，已用 $gray 规避。

---

## 4. 档案行（ledger rows）规格

### 4.1 行结构（桌面）

```
[衬线序号 16px $gray] [标题 衬线 17px 奶油墨, flex:1] ······· [meta 12px 大写灰 右对齐]
```

- 行 = 整行 `<a class="ledger__row">`，padding 20px 0，行高 ≈56px；行间 1px dotted 分隔（`border-top`，首行无）。
- **dotted leader 实现**：flex + `::after` 方案——标题 `flex:1; min-width:0; border-bottom:1px dotted $border-color; margin:0 10px; transform:translateY(-4px)`。**不用渐变点**（渐变点缩放/高 DPI 下密度不均，且无法跟随标题宽度）。标题超长：`text-overflow:ellipsis` 单行截断（现有标题均短，截断是保险）。
- hover/focus：行底 surface 色 + 标题转沙金 + 序号转沙金；`@include dot-focus-ring`。
- meta：日期（12px 大写灰）。Document 页 meta 可加「分组」提示（commodity/user），见 4.4。

### 4.2 guide 嵌套子目录分组

guide 实际结构：`guide/index.md` + `foo/{index,ray}.md` + `bar/{index,baz}.md`（两级嵌套）。
- 分组标题行：`<h2 class="ledger__group">`（非链接），衬线 13px 大写 letter-spacing 2px 沙金 + 左侧 12px 点阵缩进线（`border-left:1px dotted` + padding-left:12px），上下各 20px。
- 组内档案行缩进 24px（`padding-left:24px`），序号在组内重新计数（01/02）。
- Novel 同理由 `00/` 子目录生成一个分组；demo 5 页平铺无分组；Document 按 commodity/user 两组。

### 4.3 ≤768px 两行降级

- leader 撤销：标题第一行（序号+标题），meta 第二行右对齐（12px），行间 dotted 分隔保留。
- 行 padding 16px 0，行高自适应；触摸目标 ≥44px。

---

## 5. 批注栏（marginalia）规格

### 5.1 桌面（>992px）

- 定位：阅读栏（740px）右侧 220px 列，两列间 **40px 留白**（不用粗线——Phase 1 锁定），批注栏自身 1px dotted 左边框。
- `position: sticky; top: 84px`（64px 顶栏 + 20px）；max-height 计算域内滚动（`overflow-y:auto`），Document 8 条不会溢出，但保留保险。
- 内容自上而下：
  1. 标签「本期目录」12px 大写灰
  2. 同栏目兄弟页列表（衬线 14px；当前页：沙金 + dot-field 底 + `aria-current="page"`）
  3. 分隔后「← 返回栏目图谱」链接（12px 沙金，指向首页）——单页栏目无此栏，此链接是多页栏目的回访补偿。
- 兄弟页排序与丝带 docs_order 一致（按 path）。

### 5.2 ≤768px「本栏目」块

- **插入位置**：面包屑 → 标题块 → **「本栏目」块** → 档案行列表（内容顶部，不在底部——移动端拇指区上方先给导航）。
- 形态：1px dotted 上边框包裹的块，标题「本栏目」12px 大写灰 + 当前页置顶（沙金高亮）+ 兄弟页纵向列表（44px 行距，dotted 分隔）。当前页高亮与桌面同语义（`aria-current="page"`）。
- 769–992px：批注栏隐藏（与 Phase 1 表格一致），不插入移动端块。

---

## 6. 幻灯片页交互规格

### 6.1 舞台结构

```
.slides-stage  flex + overflow-x:auto + scroll-snap-type:x mandatory
  .slide ×N    min-width:100% + scroll-snap-align:start + aspect-ratio:16/9
               底 surface + dot-field 场（每页内容）
.slides-arrow--prev/next   锚点 <a>，固定于舞台左右垂直居中
.slides-dots                底部居中，N 个锚点
```

### 6.2 交互行为矩阵

| 输入 | 行为 | 实现 |
|---|---|---|
| 触摸滑动 | 原生 swipe + snap 吸附 | 纯 CSS |
| 鼠标拖拽 | 原生 drag-scroll（Chrome/FF） | 纯 CSS |
| 滚轮 | **纵向滚轮 → 横向翻页**（10 行内联 JS：`wheel` 事件 `scrollLeft += deltaY`，`passive:false` 仅 preventDefault 当 deltaY 主导） | 最小 JS（允许，不引库） |
| 键盘 | 左右箭头按钮聚焦后 Enter 触发锚点跳转；页码锚点同样可达 | 锚点 `<a href="#slide-N">`，零 JS |
| 边界箭头 | 首页隐藏 prev、末页隐藏 next | **Liquid 服务端计算**（slide 总数构建期已知），渲染为 `aria-disabled` 视觉态或直接不渲染 |

### 6.3 页码与 aria

- 每个 dot：`<a href="#slide-N" aria-label="第 N 页">`；激活页 JS（IntersectionObserver，~15 行）加 `aria-current="true"` + 沙金放大。**无 JS 降级**：dots 全部可点，aria-current 缺失但不影响导航。
- 箭头 `aria-label="上一页/下一页"`；舞台容器 `aria-label="幻灯片演示"`。
- 底部备注条：当前页标题（JS 同步，无 JS 时静态显示首页标题）。

### 6.4 reduced-motion 降级

- `scroll-snap-type: none` + `flex-direction: column`（每页 min-height 100vw 宽度全宽堆叠，aspect-ratio 保留）；
- 箭头隐藏（纵向无 prev/next 语义），dots 转为左侧纵向列表或保留底部（保留，锚点仍有效）；
- 滚轮 JS 在 reduce 下直接 return（纵向原生滚动）。

---

## 7. 响应式总表（四页面类型 × 断点）

> Phase 1 表格对 769–992px 的丝带行为留白（只写了 >992 全展示 / ≤768 抽屉），本表补全：**769–992 = 压缩丝带可见**。

| 页面类型 | ≥992 | 769–992 | ≤768 |
|---|---|---|---|
| 首页 | hero 6/6；网格 8/4/4 → 6/6 → 12；图谱 3×4；丝带全展示 | hero 12 叠放；网格 12 / 6+6 / 12；图谱 2×6；**丝带压缩可见**（chip 12px 字、横向 padding 10px、去 dotted 分隔） | 全单列；丝带收抽屉；图谱单列档案行 |
| 分区索引 | 阅读栏 740 + 批注栏 220（40px 留白） | 阅读栏 740 居中（max-width 740），批注栏隐藏 | 阅读栏 100%（padding 16px），「本栏目」块置顶，档案行两行降级 |
| 文章页 | 740 单栏，plate 16:10 | 740 单栏（padding 24px） | 100%（padding 16px），plate 56vw 高，标题 28px |
| 单页分区 | 740 单栏 + 栏目序号标题块 | 同左 | 同文章页移动形态 |
| slides | 16:9 横向 snap + 箭头 + dots | 同左（箭头常显） | 纵向堆叠（reduce 同） |

### 7.1 丝带溢出专项（992–1200 视口）

- 预算：logo ≈120px + 搜索 40px + 汉堡 40px ≈ 200px 固定；11 chip 压缩态 ≈ 11×(文字 30–60px + padding 20px) ≈ 600–800px → 992px 视口内容宽 ≈950px，**临界通过但无余量**。
- 规则：≤1200px 时 chip 进入压缩态（12px 字、横向 padding 10px、分隔线隐藏）；**禁止**横向滚动丝带（破坏「一屏全览」承诺）；若 992px 实测溢出，降级顺序：压缩态 → 隐藏 slides chip（slides 从图谱与抽屉仍可达）→ 仍溢出则 769–992 也收抽屉（最后手段，需 team-lead 批准）。

---

## 8. 无障碍复审

### 8.1 skip link

- 保留 `href="#main"`；`<main id="main">` 仍在 folio-main 壳内，**新增** `#main { scroll-margin-top: 80px }`（sticky 顶栏 64px + 16px 缓冲），否则跳转落点被顶栏遮住。
- skip link 视觉隐藏-聚焦显现沿用现有实现。

### 8.2 丝带与 aria-current

- `<nav class="section-ribbon" aria-label="栏目导航">`；当前栏目 chip `aria-current="page"`（多页栏目内任意子页均激活栏目级 chip；文章页无激活）。
- 移动抽屉内容 = 首页链接 + 11 chip 纵列（44px 行），复用现有 `.docs-sidebar` 容器 + common.js 焦点陷阱 + scroll-lock + Esc 关闭 + resize>768 自动关（机制零改动，只换渲染内容）。

### 8.3 抽屉 × 搜索弹层叠加（Phase 2 老风险 #2，新架构下状态）

- 现状：抽屉 z-index 110 > 搜索层 z-index 100 → 抽屉开时按搜索，搜索层**沉底不可见**。
- **补救（两条都做）**：
  1. `searchOpen()` 内先调 `menuClose()`（common.js 一行改动）；
  2. `.search.is-visible { z-index: 120 }`（高于抽屉，双保险）。
- Esc 已同时关闭两者（现有 handler 保留）。

### 8.4 焦点路径重排

| 场景 | Tab 顺序 |
|---|---|
| 桌面 | skip → logo → 11 chip → 搜索图标 → main 内容 |
| 移动 | skip → logo → 搜索图标 → 汉堡 →（开抽屉）抽屉内 12 链接 → Esc/关闭回汉堡 → main |
| 抽屉陷阱 | 沿用现有 Tab 循环（first/last 回绕），无需改动 |
| 图谱/档案行/批注栏/卡片 | 均为原生 `<a>`，DOM 序即焦点序，无 positive tabindex |

### 8.5 其他

- 对比度：全部正文组合 ≥4.5:1（§3.2 实测表）；交互组件 focus ring 沙金 2px（`dot-focus-ring` mixin 已有）。
- reduced-motion：全局 transition/animation 停用已覆盖；slides 纵向堆叠为**布局级**降级（媒体查询内改 flex-direction，非动画）。
- 触摸目标：抽屉 44px、图谱移动行 44px、批注移动块 44px、丝带桌面 40px（AA 2.5.8 的 24px 底线之上）。

---

## 9. 风险清单（新架构特有翻车点）

| # | 风险 | 等级 | 缓解 |
|---|---|---|---|
| 1 | `paginate: 5` 与「6 篇网格」冲突，第 2 页单卡塌陷 | **高** | 改 `paginate: 10`（首选）或网格支持单卡降级；Phase 3 前确认 |
| 2 | 丝带 992–1200px 视口溢出 | 中 | §7.1 压缩态 + 实测 992/1024/1100/1200 四档 |
| 3 | 抽屉开时搜索层沉底 | 中 | §8.3 双补救 |
| 4 | 图谱与 Latest Posts 内容重复感 | 低 | 两者语义分离（时间流 vs 结构图）：不同标签 + 点阵带隔开 + 图谱无摘要无封面，纯结构信息 |
| 5 | 单页分区无 pager 的回访路径 | 低 | 丝带 + 面包屑 + 图谱 + 搜索四路径已覆盖；可选增强：单页分区标题块下加「← 返回栏目图谱」弱链接（建议做，成本一行） |
| 6 | 图谱第 12 空格被误认为坏布局 | 低 | 空格用 dotted 边框 + 无内容，明确「留白」语义 |
| 7 | quiet 色序号 3.1:1 依赖大字号豁免 | 低 | 已决策改用 $gray（6.1:1），豁免路径不启用 |
| 8 | slides 滚轮横向翻译 JS 与 reduced-motion 冲突 | 低 | reduce 下 wheel handler 直接 return |
| 9 | guide 两级嵌套档案行缩进过深（24px×2） | 低 | 实测；若拥挤，组间用分组标题行打断而非继续缩进 |
| 10 | 文章页面包crumb「Latest Posts」与首页分区名不一致 | 低 | 保留 Phase 1 文案（文章流不属于栏目）；如需统一可改「首页 / AIGC / 标题」用 post.categories——**留给 team-lead 决策** |

---

## 10. Phase 3 落地对齐要点（给前端）

- 新增类名约定：`.section-ribbon` `.ribbon__chip` `.atlas` `.atlas__cell` `.ledger` `.ledger__row` `.ledger__group` `.marginalia` `.slides-stage` `.slide` `.slides-arrow` `.slides-dots`；首页卡片修饰类 `.card--featured` `.card--compact` `.card--mid` `.card--row`（article-content include 复用）。
- Liquid 复用：`docs_order` 常量、`where_exp` 分组、`is_open` 计算逻辑全部平移到 section-ribbon.html；guide 嵌套分组需第二层 `group_by_exp`（按 `path | split: '/' | slice: 2 | first`）。
- 间距变量新增：`$space-xs/s/m/l/xl`（10/20/40/60/80px）写入 _variables.scss。
- slides 箭头边界态：Liquid 数 slide 数（`content | split: '## ' | size`）渲染首末禁用。
