---
version: alpha
name: coachchou-design
description: 周教練桌球教室網站的設計系統。日式雜誌留白風格：暖和紙底（#faf8f5）、墨色文字（#1c1917）、單一深綠主色（#166534），標題用 Noto Serif TC 襯線字、內文用 Noto Sans TC。版面靠留白、虛線分隔與照片撐起層次，不靠陰影和色塊。按鈕一律膠囊形，人物照用拱門形相框，首頁主視覺是像桌上疊放的實體相片。

colors:
  canvas: "#faf8f5"        # --bg 和紙底，整站背景
  surface: "#ffffff"       # --surface 卡片、表格底
  soft: "#f3efe8"          # --soft 淺米色色帶（家長評價、頁尾）
  ink: "#1c1917"           # --text 主要文字
  muted: "#57534e"         # --muted 次要文字、引言
  faint: "#78716c"         # --faint 日期、註腳、版權
  line: "#e7e5e4"          # --line 卡片外框、頁首下緣
  rule: "#d6d3d1"          # --rule 虛線分隔
  primary: "#166534"       # --accent 深綠：按鈕、連結、h2、品牌字
  primary-soft: "#ecf3ec"  # --accent-soft 次要按鈕 hover 底色
  on-primary: "#ffffff"
  todo: "#a16207"          # --todo 待補內容標籤文字與虛線框
  todo-bg: "#fef6e0"       # --todo-bg 待補內容標籤底
  paper: "#fffdf8"         # 首頁疊放相片的相紙
  placeholder: "#e7e5e4"   # 照片未放時的底色
  video-bg: "#171717"      # 影片播放器底
  star: "#b45309"          # Google 評價星星
  scrim: "rgb(0 0 0 / 0.65)" # 照片上的小徽章底

typography:
  sans: "'Noto Sans TC', -apple-system, BlinkMacSystemFont, 'PingFang TC', 'Microsoft JhengHei', sans-serif"
  serif: "'Noto Serif TC', 'Songti TC', 'PMingLiU', serif"
  display-h1:
    fontFamily: "{typography.serif}"
    fontSize: "clamp(1.7rem, 4.6vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0.02em
  section-h2:
    fontFamily: "{typography.serif}"
    fontSize: 1.4rem
    fontWeight: 700
    letterSpacing: 0.02em
    color: "{colors.primary}"
    mobileFontSize: 1.25rem   # ≤640px
    decoration: "前後加「— 」「 —」，置中"
  card-h3:
    fontFamily: "{typography.serif}"
    fontSize: 1.1rem
    fontWeight: 700
  stat:
    fontFamily: "{typography.serif}"
    fontSize: 1.8rem
    fontWeight: 700
    color: "{colors.primary}"
  body:
    fontFamily: "{typography.sans}"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.85
  lead:
    fontSize: 1.02rem
    color: "{colors.muted}"
  eyebrow:
    fontSize: 0.82rem
    fontWeight: 700
    letterSpacing: 0.12em
    color: "{colors.primary}"
  nav-link:
    fontSize: 0.92rem
    letterSpacing: 0.04em
  button:
    fontSize: 0.95rem
    fontWeight: 700
    letterSpacing: 0.04em
  button-sm:
    fontSize: 0.85rem
    fontWeight: 700
  meta:
    fontSize: 0.85rem
    color: "{colors.faint}"
  caption:
    fontSize: 0.82rem
    lineHeight: 1.6
    color: "{colors.muted}"

spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  card-gap: 18px
  card-pad: 22px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px        # 手機（≤640px）改 48px
  page-head-top: 56px
  container: 960px     # 左右 padding 24px，≤860px 改 20px
  narrow: 720px        # 純文字段落（理念、FAQ、收費說明）

rounded:
  sm: 8px              # 焦點外框
  md: 12px             # 影片、地圖 iframe
  lg: 16px             # --radius：所有卡片、相簿格、動態卡、榮譽照片框、成績表格
  arch: "240px 240px 16px 16px"  # 拱門形照片框 .photo-slot
  full: 999px          # 按鈕、選單、分頁籤、徽章

components:
  button-primary:     # .cta
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 11px 26px
    hover: "opacity 0.88"
  button-ghost:       # .cta.ghost
    backgroundColor: transparent
    textColor: "{colors.primary}"
    border: "1px solid {colors.primary}"
    rounded: "{rounded.full}"
    hover: "背景 {colors.primary-soft}"
  focus-ring:         # 全站 :focus-visible
    outline: "2px solid {colors.primary}"
    outlineOffset: 3px
    rounded: "{rounded.sm}"
  button-sm:          # .cta.small（頁首「預約免費試上」）
    padding: 7px 18px
    typography: "{typography.button-sm}"
  card:               # .card
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-pad}"
  photo-arch:         # .photo-slot
    rounded: "{rounded.arch}"
    aspectRatio: "4 / 3（教練照 3 / 4）"
  photo-print:        # 首頁疊放相片 .print
    backgroundColor: "{colors.paper}"
    padding: 10px 10px 34px
    shadow: "0 1px 2px rgba(41,37,36,.12), 0 14px 30px -12px rgba(41,37,36,.35)"
    rotate: "-2deg / 4deg / -7deg"
  site-header:
    backgroundColor: "color-mix(canvas 94%, transparent) + blur(8px)"
    borderBottom: "1px solid {colors.line}"
    height: 68px
    sticky: true
  tab-pill:           # Google 評價分館分頁
    border: "1px solid {colors.primary}"
    rounded: "{rounded.full}"
    padding: 7px 20px
    selected: "背景 {colors.primary}、白字"
  todo-tag:           # .todo
    backgroundColor: "{colors.todo-bg}"
    textColor: "{colors.todo}"
    border: "1px dashed {colors.todo}"
    rounded: "{rounded.full}"
  step-number:        # 試上流程圓形編號 .n
    size: 32px
    backgroundColor: "{colors.primary}"
    fontFamily: "{typography.serif}"
  mobile-bar:         # 手機底部固定列
    columns: "打電話（白底）｜加 LINE（深綠底白字）"
    padding: 14px 0
---

## Overview

周教練桌球教室的網站是給**家長**看的：他們想知道孩子在這裡學得好不好、教練可不可靠、怎麼預約試上。視覺上借用**日式雜誌**的語言，讓一間社區型球館看起來安靜、可信、有質感，而不是促銷傳單。

底色是溫暖的**和紙米白**（`{colors.canvas}` #faf8f5），文字是接近墨色的暖黑（`{colors.ink}` #1c1917），全站只有**一個品牌色：深綠**（`{colors.primary}` #166534）。深綠只出現在需要被看見的地方：主要按鈕、連結、段落標題、品牌字、目前所在頁。

標題用 **Noto Serif TC** 襯線字，帶出雜誌感；內文用 **Noto Sans TC**，行高拉到 1.85，中文長段落讀起來不擠。層次靠**留白和虛線**（`1px dashed {colors.rule}`）分出來，幾乎沒有陰影。

**主要特徵：**
- 單一主色深綠，其餘都是米、白、灰、墨的暖色中性色。
- 段落標題 h2 置中、深綠、前後加「— 」「 —」，像雜誌的欄目名。
- 段落之間用虛線分隔（`section + section`），不用色塊切割；只有「家長評價」和「孩子放學後…」兩段用 `{colors.soft}` 淺米色帶。
- 按鈕一律膠囊形（`{rounded.full}`），實心深綠為主要動作，深綠外框為次要動作。
- 照片有兩種專屬框：拱門形（`{rounded.arch}`）和首頁的疊放相紙（`{component.photo-print}`）。
- 手機版底部固定「打電話／加 LINE」列，任何頁面都能一鍵聯絡。
- 不放課程價格，只介紹方案和收費方式（買卡、來才扣課）。

## Colors

### Brand
- **深綠**（`{colors.primary}` #166534）：主要按鈕、連結、h2、品牌字、目前頁的導覽、表格標題、試上流程編號、選中的分頁籤。白字放在深綠上對比 7.1:1。
- **淡綠**（`{colors.primary-soft}` #ecf3ec）：次要按鈕（`.cta.ghost`）的 hover 底色。

### Surface
- **和紙底**（`{colors.canvas}` #faf8f5）：整站背景、頁首（94% 不透明 + 模糊）。
- **白**（`{colors.surface}` #ffffff）：卡片、成績表格、動態卡、手機底部列。
- **淺米**（`{colors.soft}` #f3efe8）：特別想強調的整段色帶、頁尾。
- **相紙**（`{colors.paper}` #fffdf8）：首頁疊放照片的白邊。

### Text
- **墨**（`{colors.ink}` #1c1917）：標題與內文。
- **次要**（`{colors.muted}` #57534e）：引言 `.lead`、卡片說明、FAQ 回答。
- **淡**（`{colors.faint}` #78716c）：日期、註腳，只放在和紙底或白底上（4.5:1 以上）。放在 `{colors.soft}` 淺米底上只有 4.2:1，不夠 WCAG AA，淺米底上的小字（例如頁尾版權）一律用 `{colors.muted}`。

### Lines
- **外框**（`{colors.line}` #e7e5e4）：卡片、頁首下緣、表格外框，實線。
- **分隔**（`{colors.rule}` #d6d3d1）：段落、FAQ、時段表、選單項目之間，虛線。

### Semantic
- **待補**（`{colors.todo}` #a16207 / `{colors.todo-bg}` #fef6e0）：尚未拿到的資料用 `.todo` 膠囊標出來，上線前應該全部換成真實內容。
- **星星**（`{colors.star}` #b45309）：只用在 Google 評價星等。

## Typography

### Font Family
- **Noto Serif TC**（700）：h1、h2、h3、品牌字、頁尾標題、數字（評分、流程編號）。
- **Noto Sans TC**（400、500、700）：內文、導覽、按鈕、表格。
- 兩者都從 Google Fonts 非同步載入（`preload` + `onload`），`display=swap`，字型到之前先用系統字，不擋住第一次畫面。只載入用到的字重。

### Hierarchy

| Token | 字級 | 字重 | 行高 | 字距 | 用途 |
|---|---|---|---|---|---|
| `{typography.display-h1}` | clamp(1.7rem, 4.6vw, 2.4rem) | 700 serif | 1.45 | 0.02em | 首頁標語、各頁標題（內頁置中深綠） |
| `{typography.section-h2}` | 1.4rem（手機 1.25rem） | 700 serif | — | 0.02em | 段落欄目名，置中、深綠、前後破折號，不加表情符號 |
| `{typography.card-h3}` | 1.1rem | 700 serif | — | 0.02em | 卡片標題、小節標題 |
| `{typography.stat}` | 1.8rem | 700 serif | — | — | Google 評分數字 |
| `{typography.body}` | 1rem | 400 | 1.85 | — | 內文 |
| `{typography.lead}` | 1.02rem | 400 | 1.85 | — | 標題下的引言，次要色 |
| `{typography.eyebrow}` | 0.82rem | 700 | — | 0.12em | 首頁標語上方小字（台中・周教練桌球教室） |
| `{typography.nav-link}` | 0.92rem | 400 | — | 0.04em | 導覽列 |
| `{typography.button}` | 0.95rem | 700 | — | 0.04em | 按鈕 |
| `{typography.meta}` | 0.85rem | 400 | — | — | 動態日期、時段、標籤 |
| `{typography.caption}` | 0.82rem | 400 | 1.6 | — | 照片說明、版權 |

### Principles
- 標題一律襯線字，內文一律黑體，不要混用。
- 段落欄目名（h2）不加表情符號，靠襯線字和破折號撐起雜誌感；表情符號只留在按鈕、卡片小標和手機底部列。
- 文章型內容（例如教練動態的貼文標題）靠左、不加破折號，字級 1.25rem；「— —」只給段落欄目名。
- 中文字距稍微放寬（0.02–0.12em），越小的字放越寬。
- 內文行高 1.85，卡片內的短文字可以降到 1.6–1.8，但不要低於 1.6。
- 最小字級 0.78rem（相簿徽章），一般說明文字不要小於 0.82rem。

## Layout

### Spacing System
- 基本單位 4px，常用 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64。
- **段落上下**：`{spacing.section}` 64px，手機 48px。
- **內頁標題區**：上 56px、下 8px。
- **卡片**：內距 22px，卡片間距 18px（動態跑馬燈 18px、手機 12px）。
- **h2 下方**：32px，手機 24px。

### Grid & Container
- 內容最寬 `{spacing.container}` 960px，置中，左右 24px（≤860px 改 20px）。
- 純文字段落用 `.narrow` 720px。
- 卡片清單用 `repeat(auto-fit, minmax(240px, 1fr))`，自動排 1–4 欄。
- 首頁主視覺兩欄（文字 1.2fr：照片 0.8fr），關於教練兩欄（照片 1fr：介紹 1.4fr），≤760px 都變單欄。
- 相簿 4 欄 → ≤860px 3 欄 → ≤640px 2 欄。

### Whitespace Philosophy
留白就是這個網站的「設計」。段落之間給足 64px，用細虛線輕輕分開，讓每一段像雜誌的一頁。寧可內容少一點、留白多一點，也不要把卡片塞滿。

## Elevation & Depth

- **平面**：幾乎所有東西都沒有陰影，靠 1px 外框和底色差分出層次。
- **唯一的陰影**：首頁疊放相紙 `{component.photo-print}`，模擬真實照片放在桌上。
- **頁首**：半透明 + `backdrop-filter: blur(8px)`，捲動時壓在內容上。
- 照片上的文字徽章用 `{colors.scrim}` 或 92% 和紙底的膠囊。

## Shapes

| Token | 值 | 用途 |
|---|---|---|
| `{rounded.full}` | 999px | 按鈕、選單鈕、分頁籤、待補標籤、照片徽章 |
| `{rounded.arch}` | 240px 240px 16px 16px | 拱門形照片框（教練照） |
| `{rounded.lg}` | 16px | 所有卡片（`.card`）、相簿格、動態卡、教練動態文章、榮譽照片框、成績表格、得獎大照 |
| `{rounded.md}` | 12px | 影片、地圖 |
| `{rounded.sm}` | 8px | 焦點外框 |
| 圓形 | 50% | 流程編號、評論頭像、影片播放鈕 |

## Components

### Buttons
- **`button-primary`**（`.cta`）：深綠底白字膠囊，主要動作只有一種：「預約免費 30 分鐘試上」。hover 時透明度 0.88。
- **`button-ghost`**（`.cta.ghost`）：深綠外框，次要動作（看課程）。
- **`button-sm`**（`.cta.small`）：頁首右上的預約按鈕，≤860px 隱藏（由手機底部列取代）。

### Cards
- **`card`**：白底、1px 實線外框、16px 圓角（`--radius`）、22px 內距。標題用 serif h3，說明用 `{colors.muted}`。
- **動態卡**（`ThreadsFeed`）：無內距，上方照片（正方形，跑馬燈內 4:3），下方文字最多 6 行（跑馬燈 4 行），底部日期與「在 Threads 查看」。
- **教練動態文章**（`.training-post`）：左影片（最寬 280px）右文字，白底 16px 圓角，≤600px 改上下排；沒有影片照片或橫式圖表時用單欄（`.stacked`）。
- **教室卡**（`Venue`）：教室名 + 區、地址、Google 地圖連結、虛線分隔的時段表；聯絡頁額外嵌入地圖。

### Photos
- **拱門框**（`.photo-slot`）：教練照等人物照片，沒照片時顯示灰底提示文字。
- **疊放相紙**（`.photo-stack`）：首頁主視覺，三張微旋轉疊放，每 5 秒換張、點擊換下一張，滑鼠停留時暫停，尊重 `prefers-reduced-motion`。
- **相簿格**：正方形裁切、16px 圓角，可在底部疊一個和紙底的賽事名稱膠囊。

### Photos & Video files
- 照片一律轉成 **WebP**，長邊不超過實際顯示需要：卡片／相簿 600–800px、教練照 900px、得獎大照 1200px。
- 首頁疊放相片每張準備 `-480.webp` 與 `-900.webp`，用 `srcset` 讓瀏覽器挑；看得到的前三張立刻載入，其他 `loading="lazy"`。
- 照片與標題說明（figcaption）相同時，`alt` 留空，避免螢幕閱讀器念兩次。
- 影片一律加封面圖 `poster`（`node scripts/make-posters.mjs` 產生同檔名 .jpg），`preload="none"`。
- Threads 圖片由同步腳本自動縮到長邊 800px。

### Navigation
- **頁首**：sticky，高 68px。左邊 🏓 + 品牌字（serif、深綠），右邊導覽 + 預約按鈕。目前頁：深綠粗體 + 虛線底線。
- **手機選單**（≤860px）：`<details>` 膠囊「選單」鈕，展開後整列下拉，項目之間虛線分隔。
- **手機底部列**（≤640px）：固定在底部，左「📞 打電話」白底、右「💬 加 LINE」深綠底。
- **分頁列**（`Pagination`）：置中，頁碼與上一頁／下一頁都是至少 44px 的膠囊，深綠粗體；目前頁加 1px 深綠外框，hover 用 `{colors.primary-soft}`。≤640px 頁碼獨立一行。

### Lists & Tables
- **成績表**：白底容器、深綠表頭、虛線列分隔，手機可橫向捲動（最小寬 560px）。
- **FAQ**：`<details>`，問題粗體，展開符號深綠，回答次要色，項目間虛線。
- **試上流程**：卡片 + 深綠圓形編號。

### Badges
- **待補**（`.todo`）：黃色虛線膠囊，只在開發中標示暫定資料；正式上線的頁面不應出現，資料補不到就先拿掉該段。

### Favicon
- `public/favicon.svg`：深綠圓角方塊、和紙色球拍與球；`apple-touch-icon.png` 180px 由同一個 SVG 產生。

## Do's and Don'ts

### Do
- 只用 `{colors.primary}` 深綠當強調色，一頁裡深綠的面積要小。
- 標題用 serif，內文用 sans；h2 保持置中加破折號。
- 用留白和虛線分段，不要用色塊或陰影。
- 按鈕一律膠囊形；主要動作永遠是「預約試上」，一個畫面最多一顆實心按鈕。
- 照片要放真實的教室、學員、比賽照（教練 FB 或已授權來源），附上具體的 alt 說明。
- 新頁面沿用 `Base.astro` 的 CSS 變數，不要寫死色碼。
- 小字放在淺米底上時用 `{colors.muted}`，確保對比 ≥ 4.5:1。
- 新照片先轉 WebP、縮到需要的尺寸再放進 `public/photos/`；影片要有封面圖。
- 只有圖片的連結要加 `aria-label` 說明會去哪裡。

### Don't
- 不要加第二個品牌色（例如紅、橘、藍）；星星的 `{colors.star}` 只限評價使用。
- 不要用重陰影、漸層、霓虹或大面積深色背景。
- 不要用直角按鈕或方形大圖框。
- 不要顯示課程價格，只說明方案與收費方式（導覽列叫「課程方案」）。
- 段落欄目名（h2）不要加表情符號。
- 不要把原尺寸手機照片（JPG/PNG 數 MB）直接放上網站。
- 不要放 AI 生成的海報或得獎圖，也不要放有身分證字號的證書照片。
- 不要用圖庫照片或卡通插圖取代真實照片。
- 不要為了「改風格」而改版面；版面調整要先經過 Chuck 同意。

## Responsive Behavior

| 名稱 | 寬度 | 主要變化 |
|---|---|---|
| Mobile | ≤ 640px | 段落 48px；h2 下距 24px；底部固定「打電話／加 LINE」列；動態卡改橫向滑動（每張 80% 寬）；相簿 2 欄 |
| Small tablet | ≤ 760px | 首頁主視覺、關於教練改單欄；疊放相片改 1:1 |
| Tablet | ≤ 860px | 導覽收進「選單」；頁首預約按鈕隱藏；榮譽照片 2 欄、相簿 3 欄；左右留白 20px |
| Desktop | > 860px | 完整導覽 + 預約按鈕；內容最寬 960px |

### Touch Targets
- 手機底部列每格高約 52px，選單項目上下 12px 內距。
- 按鈕最小高度約 44px（`.cta`）；`.cta.small` 約 36px，只在桌機出現。

## Iteration Guide

1. 一次只改一個元件，直接引用上面的 token 名稱（例如 `{colors.primary}`、`{rounded.full}`）。
2. 顏色、字型、圓角都先找 `src/layouts/Base.astro` 的 `:root` 變數，沒有才新增，並同步更新本文件。
3. 新的段落沿用 `<section><div class="container">` + h2 的結構。
4. 新的卡片沿用 `.card` / `.cards`，不要另寫一套。
5. 改完用手機（390px）和桌機（1280px）各看一次，確認底部列沒有蓋住內容。
6. 只改風格配色時，不動 HTML 結構與區塊順序。

## Known Gaps

- 沒有深色模式（`color-scheme: light` 固定淺色）。
- 品牌字前的 🏓 仍是表情符號，各平台長相不同；之後可改用 favicon 同款的 SVG 球拍。
- 聯絡頁的聯絡方式卡片用 h3，但前面沒有 h2，標題層級跳了一階。
