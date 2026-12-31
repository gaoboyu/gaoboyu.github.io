# 体验规范 · Phase 3 —— TradingView 冷色终端风重设计（ux-designer-2）

上游：layout-spec-phase1.md（布局架构）、layout-spec-phase2.md（交互/可达性规格，ux-designer-v2）。
本文件 = **换皮不改骨**：布局、断点、交互流、ARIA 全部沿用 Phase 1/2，只重定
**密度边界、暗色对比度、状态色、信息层级、动效降级**五项体验参数。
视觉 token 终稿由 visual-architect 定，本文件给出**经 WCAG 实测计算的候选值**与硬约束。

> ⚠ 数据现状核对（写规范前已核对代码）：`_data/navigation.yml` 现存 **5 个栏目**
> （notes/demo/guide/slides/quant），首页图谱实际渲染 **4 内容格 + 2 空格 = 2×3**
> （index.html 跳过 notes）。若按「3+3」设计会有一格落空——本规范按 **4+2** 写，
> 空格数随 navigation.yml 自动补齐（for 循环已实现），新增栏目零改动。

---

## 1. 高信息密度 vs 阅读舒适度的边界

### 1.1 原则：终端密度只属于「chrome」，不属于「阅读」

TradingView 的密度优势来自**数据面板**（12px 文本、8px 内边距、36px 行、
无圆角无阴影）。博客若全盘照搬，长文阅读会崩。边界划分：

| 区域 | 密度档 | 依据 |
|---|---|---|
| 丝带 chip / 图谱格 / 档案行 / 批注栏（chrome） | **终端密度** | 扫描型任务，快进快出 |
| 首页卡片（中密度） | **折中** | 封面主导，标题是主角 |
| 文章正文 / hero 副标题（阅读） | **舒适密度** | 长时停留，字大行疏 |

### 1.2 具体数值（替换 Phase 2 相应值）

**Chrome 层（终端密度）**
- 文本 12–13px，大写 letter-spacing 1px（沿用 Phase 2，不变）
- 档案行 min-height 56px、行间 1px 分隔（沿用）
- 图谱格 min-height 110px（沿用）；padding 40/20px → **32/16px**（收紧 20%）
- 批注栏兄弟页行距 22px → **20px**，padding 10px → 8px
- 丝带 chip min-height 44px（沿用，触控底线）

**卡片层（中密度）**
- featured：body padding 20px（沿用）；标题 24px/34px（沿用）
- compact/mid：body padding 20px → **16px**（小卡收紧，防「卡片里都是空气」）
- 摘要行高 24px → **22px**（compact）、mid 22px（沿用）
- 封面比 16:10（沿用，终端风下封面是唯一的「色彩事件」，保留）

**阅读层（舒适密度）——本 Phase 唯一建议改动的布局数值**
- 正文行高 26px/16px（1.625）→ **28px/16px（1.75）**：暗色下瞳孔散大、
  对比度高的文本需要更松行距补偿（WCAG 无硬性规定，属暗色阅读最佳实践）
- **行长（measure）**：文章正文 `.content` max-width 740px → **680px**。
  理由：中文每行 40 字是舒适上限，740px @16px ≈ 46 字，超限；680px ≈ 40 字。
  容器仍 740px（栅格不动），只收紧正文列。英文混排不受影响。
- hero 标题 40px（沿用）；hero 副标题 18px/32px（沿用）
- 卡片标题与正文的字重差：标题 serif 700、正文 400（沿用，明度差之外再加字重差）

### 1.3 边界红线（防「终端风做成终端地狱」）

1. chrome 层文本**永不小于 12px**；12px 仅限大写拉丁/数字（中文 12px 不可读，
   批注栏/档案行如出现中文须 ≥14px——现存栏目名均为英文，当前安全，新增栏目时守此规）。
2. 任何区域相邻两行间距 < 8px 即视为密度越界，须加 dotted 分隔或提行距。
3. 圆角维持 $global-radius 3px（终端风=近直角，不做大圆角；也不做 0px 硬边——
   3px 是「终端感」与「柔和感」的平衡点，与 Phase 1 一致）。

---

## 2. 暗色对比度与无障碍（WCAG AA 实测）

### 2.1 候选色板（TradingView 冷色阶梯，visual-architect 终稿前先过本表）

| Token | 候选值 | 用途 | 对比度（实测） | 判定 |
|---|---|---|---|---|
| `$bg-base` | `#131722` | 页面底 | — | TV 图表底原色 |
| `$bg-panel` | `#1E222D` | 卡片/抽屉/面板 | — | L=0.0161 |
| `$bg-raised` | `#2A2E39` | hover 填充 | — | L=0.0274 |
| `$bg-elevated` | `#363A45` | 激活态填充 | — | L=0.0424 |
| `$text-primary` | `#D1D4DC` | 正文 | 对 base **12.07:1** / panel **10.71:1** | AA+ |
| `$text-secondary` | `#B7BCC6` | 次级文字 | 对 base **9.39:1** / panel **8.34:1** | AA+ |
| `$text-muted` | `#8E95A4` | meta/序号/页数 | 对 base **5.95:1** / panel **5.28:1** | **AA 通过（双底）** |
| `$text-heading` | `#EAECEF` | 标题 | 对 base **15.12:1** / elevated **9.60:1** | AAA |
| `$accent` | `#5B9BFF` | 链接/焦点环/激活 | 对 base **6.46:1** / panel **5.73:1** | AA（正文级） |
| `$accent-hi` | `#7FB1FF` | elevated 底上的强调文字 | 对 elevated **5.21:1** | AA（专用，见 §3.4） |
| `$border` | `rgba(255,255,255,.16)` | 装饰线（dotted 分隔/leader） | 合成 1.63:1 | **装饰豁免**（非信息承载） |
| `$border-ui` | `rgba(255,255,255,.34)` | 组件边界（卡片框/图谱格框） | 合成 **3.11:1**（base）/ 3.08（panel） | **AA 3:1 通过（UI 组件）** |
| `$border-strong` | `rgba(255,255,255,.42)` | focus/激活边框 | 合成 4.08:1 | AA 3:1 通过，留余量 |

> 计算方法：WCAG 相对亮度公式（sRGB 分量线性化后 0.2126/0.7152/0.0722 加权），
> 比值 = (L1+0.05)/(L2+0.05)。alpha 色按合成色计算。上表数值经脚本逐 token 验算。

### 2.2 三个硬约束（写进 _variables.scss 注释，供前端自查）

1. **`$text-muted` 禁止用 TradingView 原版 `#787B86`**——实测对 panel 仅
   ≈3.9:1，不达标正文级。本表 `#8E95A4`（5.28:1）是下限，再暗即违规。
2. **`$accent` 文字只允许出现在 base/panel 底上**。对 elevated `#363A45` 仅
   4.10:1，不达标——凡 elevated 填充上的强调文字一律换 `$accent-hi #7FB1FF`。
3. **装饰线与组件线分家**：dotted 分隔/leader 用 `$border`（1.63:1，信息豁免，
   WCAG 1.4.11 不适用于纯装饰）；卡片框/图谱格框/抽屉边用 `$border-ui`（3.1:1，
   组件边界必须过 3:1）。两套变量，禁止混用。

### 2.3 大字与边框豁免的利用

- 图谱序号 28px 衬线：≥24px 粗体即 WCAG 大字阈值 3:1，$text-muted 5.95:1 富余。
- 丝带 chip 文字 13px 不享受大字豁免 → 用 $text-secondary（9.39:1）而非 muted。
- 档案行标题 17px 不享受豁免 → $text-heading（15.12:1）。

---

## 3. 交互状态色（暗色终端式表达）

### 3.1 总原则：明度阶梯 + 单一蓝色强调，**禁用涨跌色**

TradingView 的语义色（涨 `#26A69A` 绿 / 跌 `#EF5350` 红）是**金融数据语义**，
博客没有涨跌语义——误用会让用户脑补「这篇涨了」。全站的「变化」表达统一为：

- **hover = 明度升一级**（panel → raised → elevated 阶梯上爬）
- **激活/当前 = 蓝色强调 + 填充升一级**（`$accent` 文字 + `$bg-elevated` 底）
- 蓝只此一个强调色，全站一致（终端风的「单色高亮」纪律）

### 3.2 状态矩阵

| 组件 | 默认 | hover | 激活/当前（aria-current） |
|---|---|---|---|
| 丝带 chip | $text-secondary 13px | 底 raised、文字 heading、**左侧 2px `$accent` 竖条**（终端式「光标」） | 底 elevated + 文字 `$accent-hi`（elevated 底，特批 §2.2-2）+ 竖条常亮 |
| 首页卡片 | 底 panel、框 $border-ui | 框转 `$border-strong`、底 raised、标题转 `$accent`、featured/mid 上浮 2px | —（卡片无持久态） |
| 图谱格 | 框 dotted $border | 框转 solid $border-ui+raised 底、序号+名转 `$accent` | — |
| 档案行 | 分隔 dotted、行透明 | 底 raised、标题+序号转 `$accent` | —（索引行无持久态；当前页在批注栏表达） |
| 批注栏当前页 | — | — | 底 elevated + `$accent-hi` 文字 + 左 2px `$accent` 条 |
| 链接（正文内） | `$accent`、**下划线**（暗色下链接必须有下划线或加粗，光靠蓝色不够——WCAG 1.4.1 用颜色传达信息禁令） | `$accent-hi` + 下划线加深 | — |
| 按钮（订阅等） | 底 `$accent`、字 `#131722`（6.46:1） | 底 `$accent-hi`、字 base | — |

### 3.3 hover 的「终端光标」语言

丝带 chip 与批注栏当前项的**左侧 2px `$accent` 竖条**是本风格的状态签名：
hover 时竖条浮现（终端光标移动），激活时竖条常亮。替代 Phase 2 的 dot-field
显影层（点阵是 Dot Matrix 的签名，TradingView 风下退场——**点阵 mixin 保留
代码但默认停用**，visual-architect 若保留点阵纹理作底纹则只作背景装饰、不参与状态表达）。

### 3.4 高风险：elevated 底上的文字色

`$accent` 对 elevated 4.10:1 < 4.5。**规则**：任何 `$bg-elevated` 填充上的文字
一律 `$accent-hi`（5.21:1）或 `$text-heading`；`$accent` 只允许在 base/panel 上。
前端实现时用「填充与文字成对」的 modifier 约定（`.is-active` 同时声明底与字色），
禁止拆开写。

---

## 4. 信息层级：暗色高对比下的视觉漏斗

暗色 + 高对比的陷阱：**什么都亮 = 什么都不突出**（brightness ceiling effect）。
漏斗靠四级明度阶梯 + 字阶 + 留白维持，**不靠再加更多颜色**：

```
L5  #EAECEF  hero 标题 40px serif          ← 漏斗口：最亮最大
L4  #D1D4DC  卡片标题 18-24px serif         ← 内容主角
L3  #B7BCC6  正文/图谱栏目名              ← 阅读层
L2  #8E95A4  meta/序号/页数/标签          ← 结构层（5.28:1 压线通过，故意压暗）
L1  蓝色 $accent  只用于「可交互且当前」   ← 唯一的跳色
```

**漏斗节奏（首页纵向，与 Phase 2 §2.3 节奏一致，数值微调）**：

```
hero（80px 上下留白，标题 L5）
 ↓ seam 48px（hairline $border-ui 1px + 24px 留白，替代点阵带）
LATEST POSTS 标签（L2，12px 大写衬线）
 ↓ 40px
杂志网格（featured col-8 L4 主导 + compact/mid/row 递减）
 ↓ seam 48px
SECTIONS ATLAS 标签（L2）
 ↓ 40px
图谱 2×3（序号 L2 大衬线 28px + 名 L3 + 页数 L2——纯结构信息，无封面无摘要）
 ↓ 80px
pager（L2）
```

手段清单：
1. **明度差**：相邻层级 ≥1.5 步（L5→L4→L3 每级亮度差肉眼可辨）。
2. **字重差**：标题 serif 700 / 正文 400，层级再加固一层。
3. **留白差**：主轴缝 80px、区块内 40px、元素间 16-20px——三级留白即三级层级。
4. **色彩克制**：L1 蓝色全站每屏 ≤2 处（当前 chip + 当前批注项），
   多一处即层级噪音。
5. 图谱与文章流**内容形态分离**（Phase 2 风险 #4 延续）：图谱无封面无摘要，
   纯结构；暗色下这种「无图区」反而是层级锚点，保留。

---

## 5. 响应式与动效

### 5.1 断点沿用确认（不动）

| 断点 | 行为 | 状态 |
|---|---|---|
| >992px | 丝带全展示、阅读栏 740+批注栏 220 | 沿用 |
| 769–992px | 丝带压缩态、图谱 2×3、批注栏隐藏 | 沿用 |
| ≤768px | 抽屉、图谱单列、档案行两行降级、slides 纵堆 | 沿用 |

**溢出风险降级**：Phase 2 §7.1 的丝带溢出预算按 11 chip 估的；现存 5 chip
≈ 420px，769px 视口内容宽 ≈730px，**余量充足，压缩态保留作保险但不再是
高风险项**（风险清单降级为中低）。新增栏目到 8+ 个时重估。

### 5.2 prefers-reduced-motion 降级清单（逐项确认）

| 项 | 降级 | 现状 |
|---|---|---|
| 全局 transition/animation | duration 0.01ms | ✅ `_dot-matrix.scss` 已覆盖 |
| 卡片 hover 上浮 translateY | 停用（静态 raised 底保留） | 需 CSS：reduce 块内 `.card:hover { transform:none }` |
| 丝带竖条浮现 | 停用（hover 即常亮静态） | 需 CSS |
| slides 滚轮横向翻译 JS | handler 直接 return，纵向原生滚动 | 需 JS 一行 |
| slides scroll-snap + 横向 flex | 纵堆 + snap none + 箭头隐藏 | ✅ `_folio.scss` reduce 块已有 |
| 抽屉 transform 滑入 | 改 visibility 直切（transform 过渡 0.5s 属动效） | 需 CSS：reduce 块内 transition-duration 已全局覆盖即达成，**无需改**（全局 duration 覆盖已生效） |
| 焦点环 | **不动**（焦点环是可达性不是动效，reduce 下必须保留） | ✅ |
| 点阵纹理 | 静态图案保留（若 visual-architect 保留底纹） | ✅ mixin 本身无动画 |
| 顶栏 scroll 阴影/渐变 | 静态 | ✅ 无动效 |

新增需要动的只有两处 CSS（卡片 transform、竖条）+ 一处 JS（slides wheel），
均一行级。

### 5.3 动效预算（终端风纪律）

- 过渡时长统一 **150ms**（Phase 2 的 350ms 偏「杂志感」，终端风收紧至 150ms，
  ease-out）；reduced-motion 下被全局覆盖。
- 全站无 spring/elastic/bounce；无 >300ms 的任何过渡。
- hover 反馈即时（150ms 内完成色变），「响应感」靠速度不靠弹跳。

---

## 6. 易用性清单（Phase 3 验收用）

### 6.1 键盘焦点环

- 保留 `@include dot-focus-ring` 机制，**色换 `$accent`**：2px solid + offset 2px。
- 实测：`$accent` 对 raised 4.89:1、对 elevated 4.10:1——均过 1.4.11 非文本
  3:1（焦点环属 UI 组件边界，3:1 即合规，4.5 是文字标准不适用）。
- focus-visible 才显示（`:focus` 不显示，鼠标点击不出现光环）。
- 覆盖组件清单：丝带 chip、卡片、图谱格、档案行、批注栏链接、抽屉行、
  slides 箭头/dots、搜索弹层、skip link——逐个过一遍 Tab。

### 6.2 触控目标 ≥44px

| 组件 | 目标 | 现状 | 判定 |
|---|---|---|---|
| 丝带 chip | 44px 高 | min-height 44px | ✅ |
| 图谱格（移动单列） | 44px 高 | min-height 110px | ✅ |
| 抽屉行 | 44px | min-height 44px | ✅ |
| 档案行 | 44px | min-height 56px | ✅ |
| slides 箭头 | 44×44 | 44×44 | ✅ |
| **slides dots** | 44px | **28×28** | ⚠ **不达标（AAA 2.5.5）**；WCAG 2.5.8 底线 24px 达标。补救：dots 保留 28px 视觉、伪元素扩 hit-area 至 44px（`::before { inset:-8px }`），一行 CSS |
| 移动「本栏目」块行 | 44px | 44px | ✅ |
| 搜索图标/汉堡 | 44px | 现状 40px 区 | ⚠ 建议 padding 补足 44px |

### 6.3 抽屉 ARIA 确认点（common.js + header.html 已实现，Phase 3 复核）

- [x] `#menu-toggle`：`role="button"` `tabindex="0"` `aria-controls="docs-sidebar"`
      `aria-expanded` 开/关切换（header.html L25）
- [x] 打开时焦点入抽屉首个可聚焦元素（common.js menuOpen）
- [x] Tab 陷阱：首尾回绕（keydown.drawerTrap）
- [x] Esc 关闭 + 焦点回汉堡（menuClose returnFocus）
- [x] resize >768 自动关（150ms 防抖）
- [x] body scroll-lock + 关时回滚原 scrollY
- [x] 关闭时 `visibility:hidden` 移出 Tab 序
- [ ] **Phase 3 新增复核**：抽屉开时搜索弹层 z-index 关系（Phase 2 §8.3 双补救
      已落地：searchOpen 先关抽屉 + `.search.is-visible{z-index:120}`）——换皮后
      层级数值若调整，须保持 抽屉 110 < 搜索 120
- [ ] **Phase 3 新增复核**：skip link `#main` scroll-margin-top 80px 在新顶栏
      高度下仍成立（顶栏若从 64px 变高，改 80px 为 顶栏高+16px）

### 6.4 其他

- skip link 文案「跳到正文」保留（DOM 首位）。
- 抽屉内容 = 首页链接 + 5 chip 纵列（现状 5 栏目，随 navigation.yml 自动）。
- `aria-current="page"`：丝带 chip（当前栏目）、批注栏当前页、图谱无（格子非页）。
- 正文链接下划线常显（§3.2），visited 态可降饱和但保持 ≥4.5:1。

---

## 7. 任务流程图（核心路径，换皮后不变）

```
首页
 ├─ hero → 点击社交/订阅（外围任务）
 ├─ LATEST POSTS 网格 → 点卡片 → 文章页（740→680px 阅读栏）
 │     └─ 文章页：面包屑 → 标题 → 正文 → tags → 批注栏(桌面) / 本栏目块(移动)
 └─ SECTIONS ATLAS → 点格 → 栏目索引页
       └─ 索引页：档案行 → 点行 → 子页（740+220 批注栏）→ ← 返回图谱

任意页
 ├─ 丝带 chip → 直达栏目（1 跳）
 ├─ 汉堡(≤768) → 抽屉 → 焦点陷阱内任选 → Esc 回汉堡
 └─ 搜索 → 弹层（抽屉开时先关抽屉）
```

抽屉焦点流（键盘）：汉堡(Tab) → 开 → 抽屉首项(自动) → Tab 循环 → Esc/关闭 → 回汉堡 → main。

## 8. 高风险交互与降级方案

| # | 风险 | 等级 | 缓解 |
|---|---|---|---|
| 1 | muted 色用 TradingView 原版 `#787B86`（panel 上 ≈3.9:1 不达标） | **高** | §2.2-1 硬约束 `#8E95A4` 起步，_variables.scss 注释标注 |
| 2 | `$accent` 误用在 elevated 底（4.10:1 不达标） | **高** | §3.4 成对 modifier 约定 + §2.2-2 |
| 3 | 暗色下「全亮」导致漏斗失效 | 中 | §4 五级明度阶梯，蓝色每屏 ≤2 处 |
| 4 | slides dots 28px 触控不达标 | 中 | §6.2 伪元素扩 hit-area |
| 5 | 正文行高 1.625 暗色下偏挤 | 中 | §1.2 改 1.75（唯一布局数值改动） |
| 6 | 中文 12px chrome 文本（新增栏目时） | 低 | §1.3 红线 1：中文 chrome ≥14px |
| 7 | 断点行为回归 | 低 | §5.1 沿用 Phase 1/2 表格，验收按 §6 清单逐断点过 |
| 8 | 点阵 mixin 残留状态表达（换皮不换干净） | 低 | §3.3：mixin 保留作底纹选项，状态表达全部改明度阶梯 |

## 9. 与视觉/前端对齐要点

- **给 visual-architect**：§2.1 色表是「对比度达标版候选」，TV 原版色
  （`#787B86` muted、`#2962FF` brand blue）**不可直接用**；brand blue 若坚持用，
  链接色须另提亮一档（`#5B9BFF` 即「提亮达标版」）。点阵是否保留作底纹二选一，
  定了之后 §3.3 状态语言随之确认。
- **给 frontend-engineer**：改动面极小——`_variables.scss` 换色值（token 名不变，
  Phase 2 类名全部沿用）、行高/measure 两处数值、focus ring 色、dots hit-area、
  slides wheel reduce 分支、过渡时长 350→150ms。**布局类、断点、ARIA、JS 逻辑零改动**。
- 类名契约不变（Phase 2 §10 清单继续有效），本 Phase 不新增类名。
