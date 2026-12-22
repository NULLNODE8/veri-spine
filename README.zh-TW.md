<p align="center">
  <img src="icon.svg" width="112" height="112" alt="VERI Spine 圖示">
</p>

<h1 align="center">VERI Spine</h1>

<p align="center">
  <strong>給 AI 做介面的白模型脊椎。</strong><br>
  預先寫好的 UI 積木，容量鎖死——拼裝，不用猜。
</p>

<p align="center">
  <a href="https://github.com/NULLNODE8/veri-spine/stargazers"><img src="https://img.shields.io/github/stars/NULLNODE8/veri-spine?style=flat&color=1E4D35" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/blocks-662-1E4D35" alt="662 blocks">
  <img src="https://img.shields.io/badge/mothers-74%2F74-76A688" alt="74 of 74 mothers">
  <img src="https://img.shields.io/badge/node-%3E%3D18-76A688" alt="Node.js 18 or later">
  <img src="https://img.shields.io/badge/dependencies-0-1E4D35" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/license-TBD-lightgrey" alt="License to be decided">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>繁體中文</strong> ·
  <a href="#快速開始">快速開始</a> ·
  <a href="#裡面有什麼">裡面有什麼</a> ·
  <a href="#cli-參考">CLI</a> ·
  <a href="#常見問題">常見問題</a>
</p>


<p align="center">
  <img src="examples/intro.webp" width="720" alt="VERI Spine 介紹動畫：脊椎組裝、溢出、662 積木、容量三段、nodeRef、換 token 換皮">
</p>

---

**VERI Spine** 是一座 **662 件預先寫好的 UI 積木**登記庫——頁面骨架、
特效、場景載體，加上把他們串起來的節點文法。每件積木都宣告槽位、
狀態、型別化數據欄位，以及**能裝多少**。程式（和 AI agent）不現場
發明元件，從登記庫拼裝。

> **先白模型，再風格。** 結構由積木決定，長相由 token 決定。
> 白模型決定下限——齊全、對齊、不溢出；風格與品味決定上限。

同一座登記庫可以餵很多渲染器：網站編輯器、場景播放器、特效預覽
讀同一份定義。改一件積木，所有消費者同步。*VERI* 源自 *Veritate*
（拉丁文 *veritas*「真」）——唯一真值，形狀是脊椎。

作者 [**NULLNODE8**](https://github.com/NULLNODE8)。

## 快速開始

零依賴，只要 Node.js ≥ 18。

```bash
git clone https://github.com/NULLNODE8/veri-spine.git
cd veri-spine

node veri.mjs stats            # 計數對帳＋覆蓋率
node veri.mjs list mother      # 74 支母節點
node veri.mjs get web:shop-grid  # 看一件積木
node test.mjs                  # 全測試（79 項）
```

就這樣。`stats` 印出 662 件實作、`test.mjs` 全過，就是進來了。

想看畫面？瀏覽器開 [`examples/canvas.html`](examples/canvas.html)——
容量三段、nodeRef 檢查、FX 強度，都可操作，零 build。

## 為什麼

多數 UI 程式死法相同：為 6 件寫的元件被餵 60 件，狀態現場發明，
每頁重猜間距、字級、溢出行為。AI 生成的 UI 更糟——看起來合理的
結構，底下沒有合約。

VERI Spine 把這些決定搬進積木定義，寫一次、量測過、門禁執法：

- 🧱 **容量鎖死。** 每件宣告 sweet／soft／hard 三段。過 soft 警告，
  過 hard 擋下——並指名改用哪支更大的積木（`escalateTo`）。
- 🔀 **狀態齊全。** 空、載入、錯誤、售完、達上限——事先宣告，
  不在正式環境才發現。
- 🎨 **風格是 token 層。** 換皮只換 token，永遠不碰結構。
  整個產品換裝不用重排一頁。
- 🔗 **一種引用寫法。** 全部是型別化 UID（`node:card`、
  `fx:fx-spring`、`web:shop-grid`）。裸 id 和混寫被擋；
  1,547/1,547 引用全解析、零懸空。
- 📏 **證據分級。** 每個參數標 E1–E4（裁決／設計系統規格／
  逐件量測／歸納）。非 E4 覆蓋 **554/582 = 95.2%**，
  剩下誠實標明，不藏。

## 裡面有什麼

| 域 | 件數 | 是什麼 |
|---|---:|---|
| Web 骨架 | 183 | 頁面段落與元件——卡片、格線、抽屜、表格… |
| 特效 | 185 | 動效積木——進場、按壓、揭曉、儀式… |
| 節點 | 195 | 母節點、槽位、variant——文法本身 |
| 場景骨架 | 19 | 敘事播放的定時場景載體 |
| 預備 → 已實作 | 80 | 原空缺母 24＋藍圖 56，現已做出 |
| **實作總計** | **662** | 582 核心＋80 · 空缺母歸零（74/74） |

同一座登記庫上再疊：

- **74 支母節點**（36 骨架＋38 特效）——每件積木掛一支母，
  variant 只宣告差異。
- **31 支特效母體**——所有動效收斂成最簡單 FX 拉強度。
  節奏套公式，永遠不寫死毫秒。
- **645 條公式**——緩動／彈簧／節奏表達式，節點化。
- **61 張配方基底**（236 張配方）——有順序、有時間的組合；
  變體由基底＋公式＋節奏現場生成。

## 容量三段

防 overflow，機制借來的，數值量測的。每件宣告：

```jsonc
"capacity": {
  "axis": "item",              // item | row | col | cell | line
  "sweet": 3,                  // 最好看的負載
  "soft": 12,                  // 還可以——超過門禁警告
  "hard": 24,                  // 天花板——超過門禁擋下
  "escalateTo": ["web:ledger-list", "web:data-table"],
  "density": { "soft": 10, "hard": 32, "unit": "chars/item" },
  "stressDoc": "stress/stress-wall.html#web:shop-grid"
}
```

- 過 **soft**：警告，指名積木與溢出量。
- 過 **hard**：擋下，`escalateTo` 指名改用哪支。
- 每個容量宣稱附 **stress 樣本**——天花板，渲染出來在
  [`stress/stress-wall.html`](stress/stress-wall.html)。
- Web 三段逐件量測（183/183、headless Chrome、雙視口）。
  門檻宣告出來，不藏。

## nodeRef——一種引用寫法

```
node:<母id>               母節點        例 node:card
fx:<特效id>               特效母體      例 fx:fx-spring
node:recipe-<id>          配方基底      例 node:recipe-boss-smite
node:formula-<id>         公式          例 node:formula-bounce-decay
web:<id> / scene:<id>     域積木        例 web:shop-grid
```

特效保持簡單：挑最簡單的 FX 母體，拉**強度**，套**節奏公式**。
複雜度住在組合裡，不住在一次性特效程式裡。

## 用法

### CLI

```bash
node veri.mjs stats --json              # 計數、覆蓋、容量三段
node veri.mjs list mother --json        # 74 支母
node veri.mjs list implemented --json   # 全部 662 件
node veri.mjs get web:shop-grid --json  # 槽位、狀態、容量、escalateTo
node veri.mjs validate --json           # 合約 v2.3 門禁檢查
node veri.mjs example                   # 可複製範例
```

### 當函式庫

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

### 接手既有程式

1. **盤點**程式的元件。
2. **註冊**成白模型（槽位／狀態／容量三段／escalateTo／stress 樣本）。
   既有積木重用，只補缺口。脊椎本身不被接手者重寫。
3. **拼裝**程式改吃登記庫積木；門禁擋未註冊元件與超容量用法。
4. **風格**只換 token。

實績：兩個既有程式（19 件與 14 件）這樣接手，功能零刪減——
拼裝，不是重寫。

## CLI 參考

| 指令 | 做什麼 |
|---|---|
| `veri stats [--json]` | 計數對帳、白模型覆蓋、容量三段 |
| `veri list [web\|fx\|node\|scene\|mother\|prepared\|implemented] [--json]` | 依域列定義 |
| `veri get <uid\|id\|canonicalId> [--json]` | 查單件（alias 全通） |
| `veri coverage [--json]` | CLI 覆蓋清單 |
| `veri validate [--json]` | 合約 v2.3 驗證＋門禁壞範例 |
| `veri example [--json]` | 可複製範例 |
| `veri help [--json]` | 說明 |

Exit code：`0` 成功 · `1` 檢查失敗／查不到 · `2` 用法錯誤。
全部指令支援 `--json`，agent 可直接吃登記庫。

## 專案結構

```
veri-spine/
├── icon.svg              # 脊椎標記
├── veri.mjs              # CLI 入口
├── index.mjs             # 函式庫入口
├── definitions.mjs       # 582 核心定義（唯一真值）
├── contract.mjs          # 白模型合約 v2.3＋門禁
├── capacity.mjs          # 容量三段＋量測值
├── prepared.mjs          # 80 件預備→實作
├── formula-nodes.mjs     # 645 公式
├── fx81-nodes.mjs        # 31 特效母體
├── recipes-recipes.mjs   # 61 配方基底／236 配方
├── web/                  # web 登記
├── scene/                # 場景骨架
├── render/               # 逐件渲染（368 件）
├── stress/               # 天花板樣本，渲染版
├── examples/canvas.html  # 可操作示範，零 build
└── test.mjs              # 79 項檢查
```

定義不帶 render 程式、不帶 CSS、不帶色碼——只有結構。
渲染器吃定義，token 帶長相。

## 常見問題

**這是 shadcn 或 MUI 那種元件庫嗎？**
不是。那些出貨帶風格的元件。VERI Spine 出貨底下的*合約*——
槽位、狀態、容量、證據——任何渲染器或風格層都能坐上去。
是脊椎，不是皮膚。

**為什麼叫白模型？**
像建築白模型：先定形體比例，再談材質顏色。白模型對了，
風格只是換 token。白模型錯了，再多風格也救不回。

**AI agent 能直接用嗎？**
能——這就是重點。CLI 全 `--json`，引用是門禁可驗的型別化 UID，
容量違規大聲失敗並指名替代，不默默溢出。

**內容裝不下積木怎麼辦？**
那是資訊，不是拿來遮的錯誤。要嘛砍內容，要嘛 `escalateTo`
指你去裝得下的那支。硬塞過天花板正是這套要防的死法。

**能用在正式產品嗎？**
登記庫、合約、門禁完整且有測試（79/79）。逐件 render 精修
進行中，品味由人判不由測試判。見下方誠實限制。

## 誠實限制

- 逐件 render 精修進行中；部分特效是母體層近似，有標明。
- 約 160 件容量天花板仍靠歸納（E4），排真站量測。
- 測試全過代表下限守住——不代表好看。品味是人的裁決。
- 真機／iOS Safari 驗證待做。

## 貢獻

歡迎 issue 與 PR。兩條家規：

1. **給證據或標明。** 新參數要來源與 E1–E4 等級。
   歸納可以——假裝不是歸納，不行。
2. **容量附證明。** 新積木要三段、`escalateTo`、stress 樣本。
   沒有渲染出來的天花板，就沒有天花板宣稱。

開 PR 前跑 `node test.mjs`，保持 79/79（或讓它長大）。

## 授權

TBD——尚未選定。授權檔落地前，保留所有權利。

---

<p align="center">
  <sub>由 <a href="https://github.com/NULLNODE8">NULLNODE8</a> 製作 ·
  先白模型，再風格。</sub>
</p>
