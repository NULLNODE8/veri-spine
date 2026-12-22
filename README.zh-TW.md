<p align="center">
  <img src="icon.svg" width="112" height="112" alt="VERI Spine 圖示">
</p>

<h1 align="center">VERI Spine</h1>

<p align="center">
  <strong>給 AI 做介面的白模型脊椎。</strong><br>
  662 件預先寫好的 UI 積木，容量鎖死、狀態齊全、引用可驗證——拼裝，不用猜。
</p>

<p align="center">
  <a href="https://github.com/NULLNODE8/veri-spine/stargazers"><img src="https://img.shields.io/github/stars/NULLNODE8/veri-spine?style=flat&color=1E4D35" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/tests-79%2F79%20passing-1E4D35" alt="79 of 79 tests passing">
  <img src="https://img.shields.io/badge/blocks-662-1E4D35" alt="662 blocks">
  <img src="https://img.shields.io/badge/mothers-74%2F74-76A688" alt="74 of 74 mothers">
  <img src="https://img.shields.io/badge/node-%3E%3D18-76A688" alt="Node.js 18 or later">
  <img src="https://img.shields.io/badge/dependencies-0-1E4D35" alt="Zero dependencies">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1E4D35" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://nullnode8.github.io/veri-spine/examples/canvas.html"><img src="https://img.shields.io/badge/▶%20線上互動體驗-開啟%20Canvas-1E4D35?style=for-the-badge" alt="線上互動體驗"></a>
  &nbsp;
  <a href="https://nullnode8.github.io/veri-spine/stress/stress-wall.html"><img src="https://img.shields.io/badge/🧱%20天花板實測牆-662%20積木樣本-76A688?style=for-the-badge" alt="天花板實測牆"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>繁體中文</strong> ·
  <a href="#快速開始">快速開始</a> ·
  <a href="#運作架構">運作架構</a> ·
  <a href="#門禁實戰示範">門禁示範</a> ·
  <a href="#裡面有什麼">裡面有什麼</a> ·
  <a href="#cli-參考">CLI</a> ·
  <a href="#常見問題">常見問題</a>
</p>

<p align="center">
  <img src="examples/intro.webp" width="760" alt="VERI Spine 介紹動畫：脊椎組裝、溢出、662 積木、容量三段、nodeRef、換 token 換皮">
</p>

---

> [!IMPORTANT]
> **先白模型，再風格。**
> 結構由積木決定，長相由 token 決定。
> 白模型守住下限——齊全、對齊、不溢出；風格與品味決定上限。

**VERI Spine** 是一座零依賴的 **662 件預先寫好 UI 積木**登記庫——涵蓋頁面骨架、動效、場景載體，以及串起它們的節點文法。每件積木都事先宣告槽位、狀態、型別化數據欄位，以及**精確的容量上限**。

程式與 AI agent 不再現場發明元件，而是從唯一真值拼裝並通過合約門禁。改一件積木，網站編輯器、場景播放器、特效預覽全部同步。

*VERI* 源自 *Veritate*（拉丁文 *veritas*，「真」）——唯一真值，形狀是脊椎。作者 [**NULLNODE8**](https://github.com/NULLNODE8)。

---

## 為什麼需要 VERI Spine？

多數 UI 程式的死法都一樣：為 6 件資料寫的版面被餵進 60 件、邊界狀態（`empty`、`loading`、`error`、`sold-out`）上線後才補、每一頁都重猜間距與溢出行為。AI 生成的介面更放大這個問題——**看起來合理，底下卻沒有合約**。

| | 直接讓 AI 生成 UI | 元件庫（shadcn / MUI） | **VERI Spine** |
|---|---|---|---|
| **出貨內容** | 一次性 JSX / HTML | 帶樣式的元件（「皮膚」） | **結構合約（「脊椎」）** |
| **容量與溢出** | 每次靠猜，資料一多就爆版 | 靠開發者自己防 | **鎖死三段容量（`sweet / soft / hard`）＋`escalateTo`** |
| **邊界狀態** | 經常漏寫，出事才補 | 每頁手動處理 | **每件積木事先宣告齊全** |
| **換皮／改風格** | 重寫 CSS 與版面 | 覆寫主題與 class | **只換 token，結構完全不動** |
| **AI Agent 串接** | 無驗證的自由輸出 | 讀文件與範例 | **全 `--json` CLI ＋ 型別化 `nodeRef` ＋ 自動門禁** |

### 門禁執法的五項保證

- **容量鎖死。** 每件積木宣告 `sweet / soft / hard` 三段。超過 `soft` 警告，超過 `hard` 直接擋下——並指名改用哪支更大的積木（`escalateTo`）。
- **狀態齊全。** 空狀態、載入、錯誤、售完、達上限——事先宣告，不在正式環境才發現。
- **風格純粹是 token 層。** 換皮只換 token，永遠不碰結構，整個產品換裝不用重排一頁。
- **統一引用語法（`nodeRef`）。** 全部採用型別化 UID（`node:card`、`fx:fx-spring`、`web:shop-grid`）。裸 id 與跨類混寫一律攔截；**1,547 / 1,547** 條引用全解析、零懸空。
- **證據誠實分級。** 每個參數標記 **E1–E4**（E1 裁決 · E2 設計系統規格 · E3 逐件實測 · E4 歸納）。非 E4 覆蓋率達 **554 / 582（95.2%）**，其餘誠實標明、絕不隱藏。

---

## 運作架構

```mermaid
flowchart LR
  A["AI Agent / 應用程式"] -->|"透過 CLI (--json) 或 JS API 拼裝"| B["合約門禁 v2.3"]
  B -->|"擋下無效 nodeRef、缺狀態、超 hard 容量"| X["攔截並回傳 escalateTo 替代積木"]
  B -->|"驗證通過"| C["VERI Spine 登記庫\n662 積木 · 74 母節點 · 645 公式"]
  C --> D["各類渲染器\nWeb · 場景 · 特效"]
  T["Token 風格層\n配色 · 字體 · 密度"] --> D
  D --> E["齊全、對齊、不溢出的介面\n（只換 token 即可換皮）"]
```

---

## 快速開始

零外部依賴，只需要 Node.js ≥ 18。

```bash
git clone https://github.com/NULLNODE8/veri-spine.git
cd veri-spine

node veri.mjs stats              # 計數對帳＋覆蓋率
node veri.mjs list mother        # 列出 74 支母節點
node veri.mjs get web:shop-grid  # 查看單一積木合約
node veri.mjs validate           # 執行合約 v2.3 門禁＋超量示範
node test.mjs                    # 執行全測試（79 項檢查）
```

> [!TIP]
> **想直接看互動畫面？完全不用 build：**
> - 互動體驗：[**直接開啟線上 Canvas →**](https://nullnode8.github.io/veri-spine/examples/canvas.html)（或在本機開 [`examples/canvas.html`](examples/canvas.html)），可即時操作容量三段、`nodeRef` 檢查與 FX 強度。
> - 天花板實測牆：[**直接開啟線上 Stress Wall →**](https://nullnode8.github.io/veri-spine/stress/stress-wall.html)（或在本機開 [`stress/stress-wall.html`](stress/stress-wall.html)），查看各積木在容量極限下的渲染樣本。

---

## 門禁實戰示範

執行 `node veri.mjs validate`，直接看門禁如何攔截超量資料並指出替代積木：

```text
合約 v2.3.0 驗證 662 筆（582＋實作 80）錯誤 0／壞範例擋 30/30 類／好範例 通／容量超量 擋
soft 警告示範：容量過 soft items 13 > soft 12（hard 24）開始擠，改用 web:ledger-list／web:data-table
hard 硬擋示範：容量超天花板 items 25 > hard 24，改用 web:ledger-list／web:data-table
```

每件積木都附帶這份三段容量合約，Web 骨架全數經由 headless Chrome 雙視口逐件實測（`183 / 183`）：

```jsonc
"capacity": {
  "axis": "item",              // item | row | col | cell | line
  "sweet": 3,                  // 最好看的理想負載
  "soft": 12,                  // 還可以——超過門禁警告
  "hard": 24,                  // 天花板——超過門禁直接擋下
  "escalateTo": ["web:ledger-list", "web:data-table"],
  "density": { "soft": 10, "hard": 32, "unit": "chars/item" },
  "stressDoc": "stress/stress-wall.html#web:shop-grid"
}
```

---

## 裡面有什麼

| 領域 | 件數 | 內容 |
|---|---:|---|
| **Web 骨架** | 183 | 頁面段落與元件——卡片、格線、抽屜、表格… |
| **特效** | 185 | 動效積木——進場、按壓、揭曉、儀式… |
| **節點** | 195 | 母節點、槽位、變體（variant）——結構文法本身 |
| **場景骨架** | 19 | 敘事播放用的定時場景載體 |
| **預備 → 已實作** | 80 | 原先預留的 24 支母節點＋56 份藍圖，現已全部實作 |
| **實作總計** | **662** | 582 核心＋80 · 零空缺母節點（`74/74`） |

疊在同一座登記庫上的組成：

- **74 支母節點**（36 骨架＋38 特效）——每件積木都掛在母節點下，變體只需宣告差異。
- **31 支特效母體**——所有動效收斂成最簡 FX 搭配強度參數；節奏用公式計算，永遠不寫死毫秒。
- **645 條公式**——緩動、彈簧、節奏表達式全部節點化。
- **61 張配方基底（236 張配方）**——有順序、有時間軸的組合，由「基底＋公式＋節奏」現場生成變體。

---

## `nodeRef`——統一的引用寫法

```text
node:<母id>               母節點        例 node:card
fx:<特效id>               特效母體      例 fx:fx-spring
node:recipe-<id>          配方基底      例 node:recipe-boss-smite
node:formula-<id>         公式          例 node:formula-bounce-decay
web:<id> / scene:<id>     領域積木      例 web:shop-grid
```

讓複雜度住在「組合」裡，而不是一次性特效程式裡：挑最簡單的 FX 母體、拉**強度**、套**節奏公式**。

---

## 用法

### 當作 JavaScript 函式庫

```js
import { DEFINITIONS, registrySummary } from './index.mjs';

console.log(registrySummary());
// { skeletons: 183, effects: 185, templates: 6, palettes: 46, fonts: 4, nodes: 195 }

const grid = DEFINITIONS.find(d => d.uid === 'web:shop-grid');
console.log(grid.capacity.sweet, grid.capacity.soft, grid.capacity.hard);
// 3 12 24
console.log(grid.capacity.escalateTo);
// [ 'web:ledger-list', 'web:data-table' ]
```

### 給 AI Agent 呼叫（全支援 `--json`）

```bash
node veri.mjs stats --json              # 計數、覆蓋率、容量三段
node veri.mjs list mother --json        # 74 支母節點
node veri.mjs list implemented --json   # 全部 662 件積木
node veri.mjs get web:shop-grid --json  # 槽位、狀態、容量、escalateTo
node veri.mjs validate --json           # 合約 v2.3 門禁檢查
node veri.mjs example                   # 可複製範例
```

<details>
<summary><strong>如何導入既有的程式專案</strong></summary>

1. **盤點**現有專案的所有元件。
2. **註冊**成白模型（槽位、狀態、容量三段、`escalateTo`、stress 樣本）。既有積木直接重用，只補缺口，不改寫脊椎本體。
3. **拼裝**畫面改吃登記庫積木，讓門禁自動擋下未註冊元件與超容量用法。
4. **風格**只透過切換 token 處理。

*實績：* 兩個既有專案（19 件與 14 件積木）已照此流程接手，功能零刪減——拼裝，不是重寫。

</details>

---

## CLI 參考

<details open>
<summary><strong>完整指令與 Exit Code</strong></summary>

| 指令 | 說明 |
|---|---|
| `veri stats [--json]` | 計數對帳、白模型覆蓋、容量三段 |
| `veri list [web\|fx\|node\|scene\|mother\|prepared\|implemented] [--json]` | 依領域列出定義 |
| `veri get <uid\|id\|canonicalId> [--json]` | 查詢單件積木（alias 自動解析） |
| `veri coverage [--json]` | CLI 覆蓋清單 |
| `veri validate [--json]` | 合約 v2.3 驗證＋門禁壞範例檢查 |
| `veri example [--json]` | 可複製範例 |
| `veri help [--json]` | 說明 |

Exit code：`0` 成功 · `1` 檢查失敗／查不到 · `2` 用法錯誤。全部指令皆支援 `--json`。

</details>

---

## 專案結構

<details>
<summary><strong>展開資料夾結構</strong></summary>

```text
veri-spine/
├── icon.svg              # 脊椎標記
├── veri.mjs              # CLI 入口
├── index.mjs             # 函式庫入口
├── definitions.mjs       # 582 核心定義（唯一真值）
├── contract.mjs          # 白模型合約 v2.3＋門禁
├── capacity.mjs          # 容量三段＋實測值
├── prepared.mjs          # 80 件預備→實作
├── formula-nodes.mjs     # 645 條公式
├── fx81-nodes.mjs        # 31 支特效母體
├── recipes-recipes.mjs   # 61 張配方基底／236 張配方
├── web/                  # web 登記
├── scene/                # 場景骨架
├── render/               # 逐件渲染器（368 件）
├── stress/               # 天花板樣本（渲染版）
├── examples/             # 互動 canvas.html＋介紹動畫
└── test.mjs              # 79 項檢查
```

定義檔不帶任何 render 程式、CSS 或色碼——只保留結構。渲染器讀取定義，token 負責外觀。

</details>

---

## 常見問題

<details>
<summary><strong>這是 shadcn 或 MUI 那種元件庫嗎？</strong></summary>

不是。那些出貨的是帶風格的元件；VERI Spine 出貨的是底下的*合約*——槽位、狀態、容量、證據——任何渲染器或風格層都能坐上去。**它是脊椎，不是皮膚。**

</details>

<details>
<summary><strong>為什麼叫「白模型」？</strong></summary>

就像建築白模型：先確定形體與比例，再談材質與配色。白模型對了，風格只是換 token；白模型錯了，再多裝飾也救不回。

</details>

<details>
<summary><strong>AI agent 可以直接用嗎？</strong></summary>

可以——這正是設計初衷。CLI 全部支援 `--json`，引用是門禁可驗的型別化 UID，容量違規會直接報錯並指名替代積木（`escalateTo`），不會默默爆版。

</details>

<details>
<summary><strong>內容裝不下積木怎麼辦？</strong></summary>

那是訊號，不是該硬蓋過去的錯誤。要嘛精簡內容，要嘛照 `escalateTo` 換成裝得下的積木。硬塞超過天花板正是這套系統要防止的死法。

</details>

<details>
<summary><strong>能用在正式產品嗎？</strong></summary>

登記庫、合約、門禁已經完整且通過測試（`79/79`）。逐件 render 精修持續進行中，而最終品味由人決定、不由測試決定。詳見下方[誠實限制](#誠實限制)。

</details>

---

## 誠實限制

- 逐件 render 精修進行中；部分特效目前為母體層近似實作，皆有標明。
- 約 160 件積木的容量天花板仍基於歸納（`E4`），已排程真站實測。
- 測試全過代表下限守住——不代表好看。品味永遠是人的裁決。
- 真機／iOS Safari 驗證待完成。

## 貢獻

歡迎開 Issue 與 PR，兩條家規：

1. **給證據或誠實標明。** 新參數需附來源與 E1–E4 等級。歸納可以——假裝不是歸納，不行。
2. **容量必須附證明。** 新積木需附三段容量、`escalateTo` 與 stress 樣本。沒有渲染出來的天花板，就沒有天花板宣稱。

開 PR 前請先執行 `node test.mjs`，維持 `79/79` 通過（或讓它繼續成長）。

## 授權

MIT 授權——詳見 [`LICENSE`](LICENSE)。

---

<p align="center">
  <sub>由 <a href="https://github.com/NULLNODE8">NULLNODE8</a> 製作 · 先白模型，再風格。</sub>
</p>
