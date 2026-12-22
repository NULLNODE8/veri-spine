// VERI 逐件量測（2026-12-22 繼續白模型化）
// E4 135 補證據＋capacity 247 複量：web 骨架逐件以 defaults 真跑 render，
// 量 defaults 陣列長度／槽位／variant／render 大小與元素數（E3 逐件量測，
// 只證結構與容量下限，不證美學評分、不證容量上限）。
// RESEARCH 查：母節點對照 recipes-compact 35 類（RESEARCH 學習入 style guide），
// 查不到對應類逐項明寫 null，不硬湊。
import { SKELETONS } from './render/skeletons.mjs';

export const RESEARCH_RECIPE_BY_MOTHER = {
  card: '23 卡片與清單', list: '23 卡片與清單', table: '5 表格帳本與數據新聞',
  form: '24 表單表現方法', input: '24 表單表現方法', checkout: '24 表單表現方法',
  nav: '25 導覽表現方法', search: '26 搜尋與篩選',
  media: '27 無圖佔位磚', wall: '27 無圖佔位磚',
  typography: '17 中文排版', layout: '18 構圖版面進階',
  catalog: '28 無圖菜單排版', voucher: '34 價格與方案', loyalty: '34 價格與方案',
  widget: '15 互動工具與點陣', admin: '4 後台表單與工作台',
  overlay: '31 通知與提示', feedback: '31 通知與提示', progress: '30 載入與進度',
  // button／editor：recipes 無直接對應類，查不到明標 null
};
export const researchRefFor = mother => RESEARCH_RECIPE_BY_MOTHER[mother] ?? null;

const cache = new Map();
export function measureWeb(legacyId) {
  if (cache.has(legacyId)) return cache.get(legacyId);
  const s = SKELETONS[legacyId];
  if (!s) return null;
  const defaultsArrays = {};
  for (const [k, v] of Object.entries(s.defaults ?? {}))
    if (Array.isArray(v)) defaultsArrays[k] = v.length;
  const html = s.render({ id: 'measure', skeleton: legacyId }, structuredClone(s.defaults ?? {}));
  const m = {
    defaultsArrays,
    defaultsMaxItems: Object.values(defaultsArrays).length ? Math.max(...Object.values(defaultsArrays)) : 0,
    slots: s.slots?.length ?? 0,
    variants: s.variants?.length ?? 0,
    renderBytes: Buffer.byteLength(html),
    renderElements: (html.match(/<[a-z][^>]*>/gi) || []).length,
    evidence: 'E3',
    source: 'render/items 逐件 defaults render 量測',
  };
  cache.set(legacyId, m);
  return m;
}
export const measureAllWeb = () => Object.keys(SKELETONS).map(measureWeb);
