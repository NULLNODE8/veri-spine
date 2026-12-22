# VERI Spine — 白模型脊椎

<p align="center"><img src="icon.svg" width="96" height="96" alt="VERI 圖示"></p>

[English](README.md) · **繁體中文**

> VERI（Veritate，拉丁文 *veritas*「真」）是一盒預先寫好的 UI 積木：
> 容量鎖死、狀態齊全、數據欄位有型別。程式不自己發明元件，
> 從 VERI 拿積木拼裝。先白模型、再套風格——結構由積木決定，
> 長相由 token 決定。

VERI 是任何渲染 UI 的程式共用的唯一真值：組網站、組場景、看特效，
都讀同一份 registry。一份定義、多邊渲染；改一處，全邊同步。

作者：**NULLNODE8**。

## 為什麼

UI 程式最常見的死法都一樣：為 6 件寫的元件被塞 60 件、狀態邊做邊發明、
每頁重新猜間距字級與溢出行為。VERI 把這些決定搬進積木定義裡，
寫一次、量測過、門禁擋：

- **容量鎖死。** 每塊積木宣告能裝多少；超量門禁擋下，
  並指名改用哪一塊。
- **狀態齊全。** 空、載入、錯誤、售完、達上限——先宣告，
  不在上線後才發現。
- **風格是 token 層。** 換皮只換 token，不動結構。
  白模型決定下限（齊全、對齊、不溢出），風格與品味決定上限。

## 裡面有什麼 — 662 筆

| 域 | 數量 | 是什麼 |
|---|---:|---|
| 網站骨架 | 183 | 頁面段落與元件（卡片、格狀、抽屜、表格…） |
| 特效 | 185 | 動效積木（進場、按壓、揭曉、儀式…） |
| 節點 | 195 | 母節點、槽位、variant——文法本身 |
| 場景骨架 | 19 | 敘事播放的定時場景載體 |
| 預備→實作 | 80 | 原空缺母 24＋藍圖 56，已全做出 |
| **總實作** | **662** | 582 正本＋80，母節點空缺歸零（74/74） |

同一 registry 上再疊：

- **74 支母節點**（骨架 36＋特效 38）——每塊積木掛一支母，
  variant 只寫差異。
- **31 支特效母體**——所有動效收斂成最簡單的 FX 拉強度；
  節奏套公式，不寫死毫秒。
- **645 條公式**——緩動／彈簧／節奏表達式，全部 node 化。
- **61 張配方基底**（共 236 張）——有順序有時間的組合；
  變體以基底＋公式＋節奏現場生成。
- **證據分級**——每個參數標 E1–E4（裁決／設計系統規格／
  逐件量測／歸納）。非 E4 覆蓋 **554/582＝95.2%**，
  其餘誠實標明。

## 容量三段 — 防 overflow

機制借來的，數值量出來的。每塊積木宣告：

```jsonc
"capacity": {
  "axis": "item",              // item | row | col | cell | line
  "sweet": 3,                  // 最好看的負載
  "soft": 12,                  // 還可以——超過門禁警告
  "hard": 24,                  // 天花板——超過門禁硬擋
  "escalateTo": ["web:ledger-list", "web:data-table"],
  "density": { "soft": 24, "hard": 48, "unit": "字/件" },
  "stressDoc": "stress/stress-wall.html#web:shop-grid"
}
```

- 超過 **soft**：警告，點名哪塊、溢出多少。
- 超過 **hard**：硬擋，`escalateTo` 指名改用哪塊更大的積木。
- 每個容量宣稱附 **stress 樣本**——天花板長什麼樣，渲染給你看。
- web 三段逐件量測（183/183，headless Chrome 雙視口）；
  門檻定義公開寫明，不藏。

## nodeRef — 引用只有一種寫法

引用一律 typed uid。裸 id、母 id 混寫被門禁擋下
（1,547/1,547 全解析、懸空 0）：

```
node:<母id>               母節點        例 node:card
fx:<特效id>               特效母體      例 fx:fx-spring
node:recipe-<id>          配方基底      例 node:recipe-boss-smite
node:formula-<id>         公式          例 node:formula-bounce-decay
web:<id> / scene:<id>     域積木        例 web:shop-grid
```

特效保持簡單：挑最簡單的 FX 母體、拉**強度**、套**節奏公式**。
複雜度放在組合，不放在一次性特效程式碼。

## 快速開始

零依賴，只要 Node.js。

```bash
# 計數對帳＋白模型覆蓋＋容量三段
node veri.mjs stats --json

# 列 74 支母節點／全部實作積木
node veri.mjs list mother --json
node veri.mjs list implemented --json

# 查一塊積木（槽位、狀態、容量三段、escalateTo）
node veri.mjs get web:shop-grid --json

# 照合約 v2.3 驗證整個 registry
node veri.mjs validate --json

# 可複製範例
node veri.mjs example

# 全測試
node test.mjs
```

exit code：`0` 成功 · `1` 判定不過或查無 · `2` 用法錯誤。
全部指令支援 `--json`。

## 程式怎麼裝上 VERI

1. **盤點**程式的元件。
2. **註冊**成白模型（槽位／狀態／容量三段／escalateTo／stress 樣本）
   ——既有積木直接沿用，只補缺口；VERI 本身不被接手方改寫。
3. **組裝**：程式只引用 registry 積木，門禁擋 registry 外元件與超量。
4. **套風格**：只換 token。

實績：兩個既有程式（19 件與 14 件）以此接手，
功能零刪減——是組裝，不是重寫。

## 誠實的限制

- 逐件 render 精修進行中；部分特效是母體層近似，已標明。
- 約 160 塊積木的容量上限仍靠歸納（E4），排真站量測。
- 品味由人判，不由測試判。測試全過代表下限守住，不代表好看。
- 真機／iOS Safari 未驗。

## 授權

待定——尚未選定。授權檔落地前，保留所有權利。
