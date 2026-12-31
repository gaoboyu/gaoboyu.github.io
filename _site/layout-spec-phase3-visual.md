# 视觉方向调研 · Phase 3：TradingView Terminal · 冷色终端风

上游：layout-spec-phase1.md（布局架构）、layout-spec-phase2.md（交互/无障碍）。本文件只做**视觉语言重设计**规格，Phase 3 落地时只换 token 与纹理，不动布局结构。

现状主题：Dot Matrix（暖近黑 #080706 / 奶油墨 #f0dfbf / 沙金 #a89474 / Songti SC 衬线 / radial-gradient 点阵 / dotted 分隔线 / scanline）。
目标主题：**TradingView Terminal · 冷色终端风**（冷蓝黑底 / hairline 分隔 / 无衬线正文 + tabular-nums / 蓝交互强调）。

---

## 0. 调研结论：TradingView 暗色终端的核心视觉语言

抓取 tradingview.com 暗色模式提炼（经典深色体系，值高度稳定）：

| 维度 | TradingView 做法 | 提炼要点 |
|---|---|---|
| 背景层级 | `#131722` 页面底 → `#1E222D` 表面 → `#2A2E39` 抬升 → `#363A45` 控件面，4 级、每级明度差仅 8–15 RGB | **低对比度表面抬升**，靠明度差分区，几乎不用阴影 |
| 边框 | 1px solid hairline（`#2A2E39`），内描边 `rgba(255,255,255,.06)` | **细实线**，无圆角胶囊、无粗边框 |
| 文字层级 | `#D1D4DC` 主 / `#9598A1` 次 / `#787B86` 弱 | 正文不是纯白，次要信息中性灰 |
| 强调色 | 交互蓝 `#2962FF`（按钮/链接/选中/focus） | **蓝 = 交互**，绿红 = 行情语义 |
| 字体 | Inter 无衬线正文，**数字 tabular-nums** 等宽对齐 | 密集数字列对齐是终端感的核心 |
| 密度 | 4px 微网格，行高 36–44px，内边距 8–16px | 高密度但靠 hairline 节奏而非留白 |
| 动效 | 仅状态过渡（hover 变色），无装饰动画 | 克制到几乎无动画 |
| 圆角 | 4–6px 小圆角 | 终端感来自「紧」，不来自「圆」 |

**一句话提炼：TradingView 的终端感 = 冷色低对比表面层级 + 1px hairline + 无衬线 + tabular 数字 + 高密度微网格 + 零装饰动画。**

---

## 1. 关键设计判断：混合风验证（验证主理人判断 ✅）

主理人判断：「冷色终端骨架 + 保留衬线大标题」的混合风。**验证通过**，理由如下：

1. **终端感不由「全 sans」决定，由色彩/边框/密度/数字决定。** 把 Dot Matrix 的暖色板换成冷色终端色板、把点阵换成 hairline 网格、正文换 Inter、数字加 tabular-nums——「终端感」已经成立。此时若连大标题也改 sans，页面会退化成「又一个深色 dashboard」，失去「野美笔记」的编辑身份。
2. **博客是编辑媒体，不是数据终端。** 衬线大标题（h1/h2、卡片标题、图谱序号、档案行标题）在 24–40px 尺寸上与无衬线正文形成**编辑层级对比**——这是金融出版物（如 FT、Economist 暗色版）的通行手法：终端骨架 + 衬线 display。
3. **衬线标题恰好补偿冷色底的「冷」。** 全冷色 + 全 sans 会过冷；保留 Songti SC 衬线大标题是「冷骨架 + 暖标题」的温度平衡，与「野美笔记」的笔记气质一致。
4. **混用的边界**：衬线**只用于 display 尺寸**（≥20px 的标题/序号），UI 微文本（12–13px 大写标签）一律无衬线——小字号衬线在暗底上可读性差且破坏终端感。

**结论：采用混合风。** 冷色终端骨架（色板/边框/密度/数字/动效）+ 保留衬线大标题（Songti SC display 层）。

---

## 2. 色彩 token 表

### 2.1 色板（HEX + CSS 变量 + SCSS 变量映射）

```css
:root {
  /* 背景层级（冷色低对比抬升） */
  --bg-page:        #131722;   /* 页面底（原 $background-color #080706 → 冷蓝黑） */
  --bg-surface:     #1E222D;   /* 卡片/面板/抽屉底（原 $surface-color #0d0b09） */
  --bg-surface-raised: #2A2E39;/* 悬停面板/输入框（原 $surface-color-raised #14110d） */
  --bg-control:     #363A45;   /* 控件面：按钮底、选中行（原无，新增） */

  /* 边框（hairline 实线体系，替代 dotted） */
  --line:           #2A2E39;   /* 标准分隔线（原 $border-color rgba(226,205,165,.22)） */
  --line-strong:    #363A45;   /* 强边框：focus/active/外框（原 $line-strong） */
  --line-inner:     rgba(255, 255, 255, 0.06); /* 卡片内描边（新增） */

  /* 文字层级 */
  --text-primary:   #D1D4DC;   /* 正文（原 $dark #f0dfbf 奶油墨 → 冷灰白） */
  --text-strong:    #F0F3FA;   /* 标题/激活（原 $white） */
  --text-secondary: #9598A1;   /* 次要文字/日期/meta（原 $gray） */
  --text-muted:     #8B8E99;   /* 弱文字（比 TradingView 的 #787B86 提亮，见 §2.3） */
  --text-faint:     #787B86;   /* 仅装饰用途：分隔线、空底格（非文字） */

  /* 交互强调（蓝） */
  --accent:         #2962FF;   /* 交互主色：选中态/按钮/focus ring/边框激活 */
  --accent-hover:   #1E53E5;   /* hover 加深 */
  --accent-active:  #163DCC;   /* active 按下 */
  --link:           #5C9DFF;   /* 链接文字（提亮版，保证 AA，见 §2.3） */
  --link-hover:     #7FB2FF;

  /* 行情语义色（边界严格受限，见 §2.2） */
  --positive:       #26A69A;   /* 上涨 */
  --negative:       #EF5350;   /* 下跌 */
}
```

SCSS 侧映射（`_variables.scss` 替换值，变量名不变，`_folio.scss` 零改动即可换肤）：

| SCSS 变量 | 现值（Dot Matrix） | 新值（Terminal） |
|---|---|---|
| `$background-color` | `#080706` | `#131722` |
| `$surface-color` | `#0d0b09` | `#1E222D` |
| `$surface-color-raised` | `#14110d` | `#2A2E39` |
| `$dark` / `$text-color` | `#f0dfbf` | `#D1D4DC` |
| `$white` / `$heading-font-color` | `#f0dfbf` | `#F0F3FA` |
| `$gray` | `rgba(240,223,191,.62)` | `#9598A1` |
| `$light-gray` / `$border-color` | `rgba(226,205,165,.22)` | `#2A2E39` |
| `$line-strong` | `rgba(226,205,165,.45)` | `#363A45` |
| `$brand-color` / `$link-color` | `#a89474` | `#2962FF`（交互）/ `#5C9DFF`（链接文字） |
| `$link-color-hover` | `#d8c49c` | `#7FB2FF` |
| `$sand-bright` | `#d8c49c` | `#F0F3FA`（hover/active 文字提亮） |
| `$button-background-color` | `#a89474` | `#2962FF`，按钮文字改 `#FFFFFF` |

### 2.2 绿涨红跌边界规则（必须写入实现约束）

TradingView 的 `#26A69A`（涨）/`#EF5350`（跌）是**金融行情语义色**。博客中：

- ❌ **禁止**用作内容语义色：不表示「成功/失败/错误/警告」，不用于正文状态、提示条、图标着色。
- ✅ **仅允许**作交互强调：hover/active 态、链接强调、选中态、focus ring。
- 现实落点：当前博客无行情内容，`--positive/--negative` **定义但不使用**；仅当 quant/demo 栏目未来渲染金融图表时，涨跌语义色才在**图表内部**生效（图表是「终端内容」，语义色回归其本职）。
- 日常交互强调统一用蓝 `--accent`，绿红不进入常规组件。

### 2.3 对比度承诺（WCAG AA）

| 组合 | 对比度 | 判定 |
|---|---|---|
| `#D1D4DC` on `#131722` | ≈13:1 | AA 正文 ✓ |
| `#9598A1` on `#131722` | ≈7:1 | AA 正文 ✓ |
| `#8B8E99` on `#131722` | ≈5.2:1 | AA 正文 ✓（meta/日期小字安全） |
| `#787B86` on `#131722` | ≈3.9:1 | **不达标正文级** → 降级为 `--text-faint`，仅装饰线/空底格等非文字用途 |
| `#2962FF` on `#131722` | ≈3.5:1 | UI 组件/大字可；**链接文字不用它** |
| `#5C9DFF` on `#131722` | ≈6.2:1 | AA 链接文字 ✓ |

> 与 TradingView 的一处有意偏离：muted 文字取 `#8B8E99`（比 TV 的 `#787B86` 亮一档）——博客 meta/日期是 12px 小字正文，TV 的 muted 是占位符级装饰，博客必须过 AA。

---

## 3. 字体排印

### 3.1 字体栈

```css
/* 正文/UI：Inter 无衬线（终端感核心） */
$base-font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI',
                   Roboto, 'PingFang SC', 'Microsoft YaHei', sans-serif;

/* 大标题 display：保留衬线（混合风，见 §1） */
$heading-font-family: "Songti SC", "Noto Serif CJK SC", "STSong", "SimSun", serif;
```

- Inter 通过 Google Fonts 引入（`assets/` 或 CDN），加载失败回退 system-ui——**回退链必须保证中文正文不落到宋体**。
- 现有 `$base-font-family: 'Roboto', Helvetica Neue...` 整体替换为上述链；Roboto 移除（Inter 更紧凑、终端感更强）。

### 3.2 字号阶梯（保留现有阶梯，字重与行高调整）

| 层级 | 字号 | 行高 | 字重 | 字体 | 用途 |
|---|---|---|---|---|---|
| h1 文章标题 | 36px | 50px | 700 | 衬线 | post-title |
| h2 分区标题 | 28px | 1.2 | 700 | 衬线 | section-title / slide |
| h3 卡片标题(featured) | 24px | 34px | 700 | 衬线 | card--featured |
| h4 卡片标题(mid) | 20px | 30px | 700 | 衬线 | card--mid |
| h5 卡片标题(compact/row) | 18px | 26px | 700 | 衬线 | card--compact |
| 正文 | 16px | **1.7（26→27px）** | 400 | 无衬线 | 文章正文（阅读舒适度，TV 的 1.45 不适用博客） |
| 摘要 | 14–15px | 1.6 | 400 | 无衬线 | 卡片摘要 |
| UI 标签/meta | 12–13px | 1.4 | **600–700 大写 + letter-spacing 1px** | 无衬线 | 日期/栏目名/批注栏 |
| 微标签 | 11px | 1.3 | 600 大写 | 无衬线 | slides dot 数字 |

- **数字一律 tabular-nums**：`$base-font-variant: tabular-nums`（全局），日期、序号、页数、slides 页码全部等宽对齐——这是终端感的数字签名。
- 正文行高从 26px 固定值改为 1.7 倍数（长文阅读），UI 微文本保持紧凑 1.4。

### 3.3 标题衬线保留的边界（防走样）

- 衬线**仅**出现在上表 display 层；丝带 chip、批注栏链接、meta 行、按钮**一律无衬线**。
- 图谱衬线序号（28px）、档案行衬线序号（16px）与衬线标题同族保留——它们是「档案感」的签名，混合风的一部分。

---

## 4. 间距密度：TradingView 高密度 vs 博客阅读舒适度

**结论：宏观保留编辑呼吸，微观收紧为终端密度。**

| 尺度 | Dot Matrix 现值 | Terminal 新值 | 理由 |
|---|---|---|---|
| 区块主轴距 | $space-xl 80px | **保留 80px** | hero↔posts↔图谱的大节奏是编辑感，不收紧 |
| 卡片行距 | $space-m 40px | **保留 40px** | 同上 |
| 卡片内边距 | $space-s 20px | **16px** | 组件内部收紧（TV 8–16px），卡片更「贴」 |
| 档案行 padding | 20px 0 | **16px 0**（行高 ≈48px） | 档案行是列表，终端密度适用 |
| 微间距 | 无 4px 网格 | **新增 4/8/12px 微网格** | chip 间隙 8px、meta 行距 4px、图标文字 8px |
| 正文行高 | 26px 固定 | **1.7 倍** | 长文阅读舒适度，TV 的 1.45 只适合数据屏 |

- 间距体系变量名不变（`$space-xs/s/m/l/xl`），仅组件内部取值收紧；`_folio.scss` 的区块间距引用零改动。
- 信息密度原则：**密度体现在「行」里（档案行 48px、卡片 16px 内边距、微网格 4px），呼吸体现在「区」里（80px 主轴距）**。两者不冲突。

---

## 5. Dot Matrix → Terminal 映射

### 5.1 token 替换（值替换，结构零改动）

上表 §2.1 的 SCSS 变量映射即全部 token 替换——`_variables.scss` 改值，`_folio.scss` / `_article.scss` 等布局文件**一行不改**即可整体换肤。这是本方案最大的工程红利：布局 Phase 1/2 的成果全部保留。

### 5.2 纹理：点阵 → 细网格线（判断：改，保留「显影」交互签名）

`dot-field` radial-gradient 点阵**替换为 hairline 网格纹理**：

```scss
// _dot-matrix.scss 重写为 grid-field（变量名保留，减少引用改动）
@mixin grid-field($size: 24px, $color: rgba(255, 255, 255, 0.03)) {
  background-image:
    linear-gradient(to right, $color 1px, transparent 1px),
    linear-gradient(to bottom, $color 1px, transparent 1px);
  background-size: $size $size;
}
@mixin grid-field-raised($size: 24px, $color: rgba(255, 255, 255, 0.06)) {
  @include grid-field($size, $color);
}
```

判断理由：
- radial-gradient 圆点在冷蓝黑底上呈现「暖纸颗粒」感，与终端语言冲突；1px 直线网格是 TradingView/终端屏幕的本底纹理（terminal grid）。
- **但保留「hover 显影」交互模式**：卡片/图谱格 hover 时网格线从 3% 提到 6% 透明度浮现（opacity 过渡不变）——`_folio.scss` 里所有 `@include dot-field` 调用点（丝带激活 chip、卡片 ::before、图谱格 ::before、slides 舞台 ::before、批注栏激活链接）只需 mixin 重命名，行为完全继承。
- 点阵网格尺寸 24px 保留（终端网格常用 24/48）。

### 5.3 分隔线：dotted → solid hairline（判断：全改实线）

- dotted leader（档案行标题点线）、dotted 分隔线、dotted 空底格边框**全部改 1px solid `--line`**。
- 理由：dotted 在暗底小尺寸下是噪点；hairline 实线是终端的分隔母语。档案行的「点线引导线」改为「标题下 1px hairline + 右侧 meta」，视觉上仍是「标题—页码」的档案行签名，只是语言换成冷色。
- `dotted-rule` mixin 改为 `border-top: 1px solid $border-color`（调用点不变）。

### 5.4 scanline：移除

hero 图区的 scanline 扫描线移除——scanline 是 CRT 显示器遗迹，TradingView 终端无此元素；冷色底 + hairline 已足够承载「屏幕感」。

### 5.5 保留的结构签名（不换）

| 结构 | 保留理由 |
|---|---|
| 丝带 chip 导航 + 激活态底纹 | 导航模式与终端 tab 栏同构，仅换色 |
| 杂志网格 featured/compact/mid/row 四级 | 布局 Phase 2 成果，视觉规格（封面比例/摘要行数）不变 |
| 图谱 3×4 + 空底格「档案未完结」信号 | 结构语义保留，空底格边框改 solid hairline |
| 档案行 ledger + 衬线序号 + leader | 「档案」是站点身份，终端化只换线型 |
| 批注栏 220px sticky | 杂志批注结构保留，链接激活态底纹换网格 |
| slides scroll-snap 舞台 | 功能结构不变，舞台底纹换网格 |
| 移动端抽屉 | 结构不变，面板底换 --bg-surface |

---

## 6. 组件视觉规范（Terminal 皮肤）

### 6.1 按钮

- 主按钮：底 `--accent` #2962FF、文字 #FFF、radius 3px、padding 10px 20px、字重 600；hover 底 #1E53E5；active 底 #163DCC；focus ring `2px solid rgba(41,98,255,.65)` + offset 2px。
- 次按钮（ghost）：transparent 底、1px solid `--line-strong`、文字 `--text-primary`；hover 底 `--bg-surface-raised`。
- 禁用：文字 `--text-faint`、边框 `--line`、cursor not-allowed。

### 6.2 卡片

- 底 `--bg-surface`，1px solid `--line`，radius 3px，**无阴影**（终端靠表面差分区）。
- hover：边框 `--accent`、底纹网格显影（6%）、标题转 `--text-strong`；**取消 translateY(-2px) 上浮**（装饰位移，终端不位移）。
- 封面 16:10 占位底 `--bg-surface-raised`。

### 6.3 表单/输入

- 底 `--bg-control` #363A45、1px solid `--line`、radius 3px、padding 10px 12px；focus 边框 `--accent` + focus ring；错误态边框 `--negative`（唯一允许语义色的场景——表单错误，交互语境）。

### 6.4 导航激活态

- 丝带当前 chip：文字 `--text-strong` + 网格底纹显影 + 底部 2px `--accent` 下划线（替代点阵显影的「选中」信号）。
- 抽屉激活项：左 3px `--accent` 竖条 + 底 `--bg-surface-raised`。

### 6.5 链接

- 文字 `--link` #5C9DFF（AA），hover `#7FB2FF` + 下划线 1px `--accent`；正文内链接保持同色，密度页面（档案行）hover 才出现下划线。

### 6.6 焦点可见性

- 全局 focus-visible：`2px solid rgba(41,98,255,.65)` + offset 2px（替换现沙金 outline），所有交互元素统一。

---

## 7. 动效克制原则

- **只允许状态过渡**：color / background / border-color / opacity，时长 **180ms ease-out**（现 350ms 偏慢，终端要干脆）。
- **禁止**：transform 位移（卡片上浮、chip 抖动）、装饰性 keyframes、脉冲、渐变动画、scroll 驱动视差。
- slides scroll-snap 保留（功能性滚动，非装饰）；reduced-motion 下已有全局 `transition-duration: 0.01ms` 覆盖，网格显影层保留静态。
- 页面加载不加入场动画——终端是「一直在那里」的。

---

## 8. Phase 3 落地清单（供 frontend-engineer）

1. `_variables.scss`：按 §2.1 表替换全部色值（变量名不变）；`$base-font-family` 换 Inter 链；`$base-font-variant: tabular-nums`；`$global-transition: all .18s ease-out`。
2. `_dot-matrix.scss`：`dot-field` → `grid-field`（linear-gradient 网格，显影 opacity 模式保留）；`dotted-rule` 改 solid；删除 scanline 相关；focus ring 改蓝。
3. `_folio.scss` / `_article.scss`：mixin 调用点重命名（`dot-field`→`grid-field`、`dot-field-raised`→`grid-field-raised`）；卡片 hover 删 `translateY(-2px)`；档案行 leader 改 solid；其余零改动。
4. 字体引入：Inter（Google Fonts 或本地 woff2 放 `assets/`）。
5. 语法高亮 token 色（`_syntax-highlighting.scss`）：随冷色底微调 keywords/strings 的色相，向终端配色靠拢（蓝/青/灰），保持 AA。
6. 验证：暗色底四组文字对比度实测（§2.3 表）；移动端抽屉、slides、图谱空底格三处视觉回归。

---

## 9. 边界与风险

- **最大风险**：「全 sans」 temptation——任何把衬线标题也换掉的改动都违背 §1 混合风判定，需 team-lead 把关。
- **第二风险**：muted 色若沿用 TV 原值 #787B86 做 12px meta 文字，不达 AA——必须用 #8B8E99。
- **不做的事**：不引入阴影体系（终端无阴影）、不引入大圆角（保持 3px）、不引入毛玻璃/渐变按钮、不把绿红用于任何常规组件。
