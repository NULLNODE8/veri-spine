// scene builder 骨架規格（工具化）：槽位／數據綁定／variant 路由／版面座標／效果預設／門禁。
// 時間一律秒數與 ms，不用敘事段落名。registry.threeAct 為 legacy 唯讀相容欄，
// 新規格不依賴它；場景時長/獎項/敘事不由此檔決定。
// v17（段2）：新增 9 骨架 + 24 variant 定義在 spec-v17.mjs（共用層 scene/）（模組化，
// 不往本檔塞 33 段）；本檔只做合併、layout 推導與門禁。renderer 在
// modules/canvas/*.js，build 組單檔。
import { EXTRA_VARIANTS, NEW_SKELETONS } from './spec-v17.mjs';
const slot = (id, kind, label, required, dataBinding, emptyState) =>
  ({ id, kind, label, required, dataBinding, emptyState });
// 直式：槽位上下堆疊（weights 為高度比）；橫式：首槽通欄、其餘分欄。
function layouts(slots, weights, wideFirst = false) {
  const gap = 0.018, top = 0.045, bottom = 0.94;
  const totalW = weights.reduce((a, b) => a + b, 0);
  const portrait = {}; let y = top;
  slots.forEach((s, i) => {
    const h = (bottom - top - gap * (slots.length - 1)) * weights[i] / totalW;
    portrait[s.id] = [0.07, +y.toFixed(3), 0.86, +h.toFixed(3)]; y += h + gap;
  });
  const landscape = {};
  const headH = wideFirst ? 0.2 : 0.15;
  landscape[slots[0].id] = [0.05, 0.05, 0.9, headH];
  const rest = slots.slice(1), colW = (0.9 - gap * (rest.length - 1)) / rest.length;
  rest.forEach((s, i) => {
    landscape[s.id] = [+(0.05 + i * (colW + gap)).toFixed(3), +(0.07 + headH).toFixed(3),
      +colW.toFixed(3), +(0.93 - 0.07 - headH).toFixed(3)];
  });
  return { portrait, landscape };
}
const variant = (id, label, when, _slots, weights, timing) =>
  ({ id, label, when, layoutWeights: weights, timing });
const fx = (id, effect, slotId, strength, durationMs, delayMs, trigger = 'enter') =>
  ({ id, effect, slotId, strength, durationMs, delayMs, trigger });

export const SKELETON_SPEC = {
  cover: {
    slots: [
      slot('title', 'title', '筆記本標題', true, 'meta.title', '顯示年度標題佔位'),
      slot('stamp-wall', 'list', '封面郵票牆', true, 'months[].cover', '無封面時雙墨佔位磚'),
      slot('month-top1', 'list', '月份第一名清單', true, 'months[].topTrack', '空白月顯示空白標記'),
      slot('cover-art', 'cover', '封面圖', false, 'months[].cover[0]', '雙墨佔位，不留空框'),
      slot('conclusion', 'conclusion', '結論', true, 'meta.note', '顯示總幕數與總時長'),
    ],
    variants: [variant('notebook', '筆記本封面', '預設', null, [1, 3.2, 2.2, 1.6, 1], { inMs: 500, holdMs: 4200, outMs: 500 })],
    fx: [fx('fx1', 'tracking-title', 'title', 1, 700, 0), fx('fx2', 'cascade-enter', 'stamp-wall', 1, 750, 200)],
  },
  'month-theme': {
    slots: [
      slot('header', 'title', '月份標題', true, 'month.label+month.badge', '顯示月份'),
      slot('chart', 'list', '榜單', true, 'month.tracks[]', '空白月顯示無播放紀錄'),
      slot('cover', 'cover', '第一名封面', false, 'month.tracks[0].cover', '雙墨佔位，不留空框'),
      slot('badge', 'conclusion', '月份徽章', false, 'month.badge', '隱藏徽章列'),
      slot('conclusion', 'conclusion', '結論', true, 'month.note', '由數據形狀生成一句'),
    ],
    variants: [
      variant('standard', '標準榜單', '其餘形狀', null, [1.1, 4.6, 2, 0.7, 1.2], { inMs: 600, holdMs: 13200, outMs: 600 }),
      variant('empty', '空白月', 'tracks.length===0', null, [1.2, 2, 2.6, 0.7, 1.6], { inMs: 400, holdMs: 4200, outMs: 400 }),
      variant('dominant', '單人包榜', 'artistShare>=0.60', null, [1.1, 3.4, 3, 0.7, 1.2], { inMs: 600, holdMs: 13200, outMs: 600 }),
      variant('close-race', '並列榜首', 'top1===top2（同分）', null, [1.1, 4.2, 1.6, 0.9, 1.4], { inMs: 600, holdMs: 13200, outMs: 600 }),
      variant('overload', '暴表溢出', 'total>=2.2*medianTotal 或 top1>=3*medianTop1', null, [1, 5.6, 1.2, 0.6, 1], { inMs: 500, holdMs: 13500, outMs: 500 }),
      variant('long-tail', '長尾分散', 'tracks>=20 且 11名後佔比>=0.45', null, [1, 5.2, 1.4, 0.6, 1], { inMs: 600, holdMs: 13200, outMs: 600 }),
    ],
    fx: [fx('fx1', 'mask-text-reveal', 'header', 4, 600, 0), fx('fx2', 'cascade-enter', 'chart', 1, 750, 250),
      fx('fx3', 'highlighter-sweep', 'conclusion', 1, 450, 0, 'data-reveal')],
  },
  concert: {
    slots: [
      slot('poster', 'cover', '海報', true, 'concert.poster', '雙墨佔位海報'),
      slot('ticket', 'title', '票根資訊', true, 'concert.date+concert.venue', '顯示日期場館佔位'),
      slot('segments', 'list', '場次段落', true, 'concert.stageMoments[]', '顯示段落佔位列'),
      slot('conclusion', 'conclusion', '結論', true, 'concert.note', '顯示場次一句'),
    ],
    variants: [
      variant('poster', '海報幕', 'act===0（幕id _0），durationSec<=6 為 fallback', null, [4.6, 1.2, 1.4, 1.2], { inMs: 400, holdMs: 3200, outMs: 400 }),
      variant('segment', '段落幕', 'durationSec>6', null, [1.8, 1, 4.4, 1.4], { inMs: 600, holdMs: 0, outMs: 600 }),
    ],
    fx: [fx('fx1', 'tracking-title', 'ticket', 1, 700, 0), fx('fx2', 'cascade-enter', 'segments', 1, 750, 250),
      fx('fx3', 'bayer-dither-cover', 'poster', 3, 600, 0, 'data-reveal')],
    variantFx: { poster: [] }, // 真配置 poster 三幕零效果
  },
  'awards-open': {
    slots: [
      slot('marquee', 'title', '頒獎標題', true, 'awards.title', '顯示獎項總數'),
      slot('award-list', 'list', '獎項清單', true, 'awards[]', '顯示獎項佔位列'),
      slot('seal', 'cover', '印章', false, 'awards.seal', '雙墨印章佔位'),
      slot('conclusion', 'conclusion', '結論', true, 'awards.note', '顯示分類一句'),
    ],
    variants: [variant('marquee', '頒獎開幕', '預設', null, [1.4, 4.6, 1.8, 1.2], { inMs: 500, holdMs: 0, outMs: 500 })],
    fx: [fx('fx1', 'tracking-title', 'marquee', 1, 700, 0), fx('fx2', 'cascade-enter', 'award-list', 1, 750, 250)],
  },
  award: {
    slots: [
      slot('seal', 'cover', '獎項印章', true, 'award.chip', '雙墨印章佔位'),
      slot('winner', 'title', '得主', true, 'award.winner', '揭曉前遮罩'),
      slot('nominees', 'list', '入圍／數據', false, 'award.nominees[]', '隱藏入圍列'),
      slot('conclusion', 'conclusion', '結論', true, 'award.note', '顯示獎項一句'),
    ],
    variants: [
      variant('reveal', '揭曉', '預設', null, [2.2, 1.8, 2.6, 1.4], { inMs: 500, holdMs: 800, outMs: 500 }),
      variant('close-call', '一票之差', '生成獎項 bars 前二差<=2 或 <=5%（無 margin 數據不自動路由）', null, [1.6, 1.6, 3.6, 1.4], { inMs: 500, holdMs: 1000, outMs: 500 }),
    ],
    fx: [fx('fx1', 'enter-badge-pop', 'seal', 1, 380, 0), fx('fx2', 'mask-text-reveal', 'winner', 4, 600, 600, 'data-reveal')],
  },
  identity: {
    slots: [
      slot('title', 'title', '標題（佔位）', true, 'identity.title', '保留舊版標題'),
      slot('data-blob', 'cover', '數據生物（佔位，不重設計）', false, 'identity.blob', '舊版佔位圖形'),
      slot('stats', 'list', '統計列', false, 'identity.stats[]', '隱藏統計列'),
      slot('conclusion', 'conclusion', '結論', true, 'identity.note', '顯示一句'),
    ],
    variants: [variant('placeholder', '佔位（保留舊版）', '使用者舊令：之後再做', null, [1.2, 3.6, 2.4, 1.2], { inMs: 500, holdMs: 0, outMs: 500 })],
    fx: [], // 真配置零效果＋佔位保留舊版，不配菜冒充
  },
  'ear-age': {
    slots: [
      slot('title', 'title', '標題', true, 'earAge.title', '顯示標題'),
      slot('gauge', 'cover', '年齡儀表', true, 'earAge.value', '儀表佔位'),
      slot('era-list', 'list', '年代清單', true, 'earAge.eras[]', '顯示年代佔位列'),
      slot('conclusion', 'conclusion', '結論', true, 'earAge.note', '顯示一句'),
    ],
    variants: [variant('gauge', '儀表', '預設', null, [1.2, 3, 3.2, 1.2], { inMs: 500, holdMs: 0, outMs: 500 })],
    fx: [fx('fx1', 'counter-roll', 'gauge', 1, 1600, 200), fx('fx2', 'cascade-enter', 'era-list', 1, 750, 400)],
  },
  stickerbook: {
    slots: [
      slot('title', 'title', '收藏頁標題', true, 'stickers.title', '顯示標題'),
      slot('sticker-grid', 'list', '貼紙格', true, 'months[].badge', '空白月貼紙佔位'),
      slot('cover', 'cover', '封面貼紙', false, 'stickers.cover', '雙墨佔位'),
      slot('conclusion', 'conclusion', '結論', true, 'stickers.note', '顯示一句'),
    ],
    variants: [variant('grid', '貼紙格', '預設', null, [1.1, 5, 1.4, 1.1], { inMs: 500, holdMs: 0, outMs: 500 })],
    fx: [fx('fx1', 'cascade-enter', 'sticker-grid', 1, 750, 150), fx('fx2', 'enter-badge-pop', 'cover', 1, 380, 500)],
  },
  albums: {
    slots: [
      slot('title', 'title', '專輯標題', true, 'albums.title', '顯示標題'),
      slot('cover-wall', 'cover', '封面牆', true, 'albums[].cover', '雙墨佔位磚'),
      slot('album-list', 'list', '專輯清單', true, 'albums[]', '顯示專輯佔位列'),
      slot('conclusion', 'conclusion', '結論', true, 'albums.note', '顯示一句'),
    ],
    variants: [variant('wall', '封面牆', '預設', null, [1.1, 3.2, 3.6, 1.1], { inMs: 500, holdMs: 0, outMs: 500 })],
    fx: [fx('fx1', 'photo-reel', 'cover-wall', 2, 600, 0), fx('fx2', 'cascade-enter', 'album-list', 1, 750, 300)],
  },
  outro: {
    slots: [
      slot('windshield', 'cover', '擋風玻璃視角', true, 'outro.scene', '夜車佔位場景'),
      slot('road', 'title', '路面／儀表', false, 'outro.dashboard', '儀表佔位'),
      slot('credits', 'list', '字幕列', false, 'outro.credits[]', '隱藏字幕列'),
      slot('conclusion', 'conclusion', '結尾句', true, 'outro.note', '顯示結尾句'),
    ],
    variants: [variant('night-drive', '夜車第一人稱', '預設', null, [4.8, 1.4, 1.6, 1.2], { inMs: 800, holdMs: 0, outMs: 800 })],
    fx: [fx('fx1', 'edge-fade-mask', 'windshield', 2, 900, 0), fx('fx2', 'caption-karaoke', 'credits', 2, 1600, 600)], // edge-fade duration 偏離目錄 200ms：場景尺度裁決，待判
  },
};
for (const spec of Object.values(SKELETON_SPEC))
  for (const v of spec.variants) v.layout = layouts(spec.slots, v.layoutWeights);


/* ---------- v15 實測座標（v627 靜態量測，2026-12-22） ----------
   來源：month roles ‰ 宣告中位（side/wide/center）、drawIntroNotebookFlow、
   computeConcertStageLayout、renderAwardsOpen、awxStage/EvidenceCard/Stamp、
   renderIdentity/EarAge/StickerBook/Outro、drawOutroNightCarFlow。
   compositionZones/drawSceneConclusion 在 v627 零呼叫，不作證據。
   巢狀/重疊槽標 nested（cover-art 右 margin、winner/seal 嵌證據卡等）。
   量不到：每月專屬畫家逐幕框、award Flow 系逐獎框、poster 上傳圖框。 */
const NESTED = { cover: ['cover-art'], 'month-theme': ['cover', 'badge'],
  award: ['seal', 'winner'], identity: ['data-blob'], 'ear-age': ['title', 'conclusion'],
  stickerbook: ['cover'], albums: ['album-list'], outro: ['road', 'credits', 'conclusion'] };
for (const [skId, ids] of Object.entries(NESTED))
  for (const sl of SKELETON_SPEC[skId].slots) if (ids.includes(sl.id)) sl.nested = true;
const L = (portrait, landscape) => ({ portrait, landscape });
export const MEASURED_LAYOUTS = {
  cover: { notebook: L(
    { title: [.138,.074,.575,.029], 'stamp-wall': [.138,.455,.575,.195],
      'month-top1': [.138,.115,.575,.311], 'cover-art': [.781,.166,.165,.132],
      conclusion: [.138,.662,.575,.038] },
    { title: [.297,.093,.323,.036], 'stamp-wall': [.297,.568,.323,.244],
      'month-top1': [.297,.143,.323,.389], 'cover-art': [.658,.207,.093,.165],
      conclusion: [.297,.827,.323,.048] }) },
  'month-theme': {
    standard: L( // roles side 中位
      { header: [.06,.04,.88,.10], chart: [.06,.15,.88,.32], cover: [.60,.49,.34,.30],
        badge: [.06,.805,.88,.075], conclusion: [.06,.895,.88,.07] },
      { header: [.045,.055,.58,.12], chart: [.045,.19,.58,.63], cover: [.65,.12,.305,.50],
        badge: [.65,.71,.305,.11], conclusion: [.045,.845,.91,.11] }),
    overload: L( // roles wide：main .37 + growth .35
      { header: [.06,.04,.88,.09], chart: [.06,.14,.88,.27], cover: [.60,.43,.34,.35],
        badge: [.06,.795,.88,.085], conclusion: [.06,.895,.88,.07] },
      { header: [.045,.055,.91,.10], chart: [.045,.17,.91,.40], cover: [.045,.595,.62,.225],
        badge: [.69,.595,.265,.225], conclusion: [.045,.845,.91,.11] }),
    'long-tail': L(
      { header: [.06,.04,.88,.09], chart: [.06,.14,.88,.27], cover: [.60,.43,.34,.35],
        badge: [.06,.795,.88,.085], conclusion: [.06,.895,.88,.07] },
      { header: [.045,.055,.91,.10], chart: [.045,.17,.91,.40], cover: [.045,.595,.62,.225],
        badge: [.69,.595,.265,.225], conclusion: [.045,.845,.91,.11] }),
    'close-race': L(
      { header: [.06,.04,.88,.09], chart: [.06,.14,.88,.27], cover: [.60,.43,.34,.35],
        badge: [.06,.795,.88,.085], conclusion: [.06,.895,.88,.07] },
      { header: [.045,.055,.91,.10], chart: [.045,.17,.91,.40], cover: [.045,.595,.62,.225],
        badge: [.69,.595,.265,.225], conclusion: [.045,.845,.91,.11] }),
    dominant: L( // roles center：main .52
      { header: [.06,.04,.88,.10], chart: [.06,.15,.88,.41], cover: [.30,.575,.40,.205],
        badge: [.06,.805,.88,.075], conclusion: [.06,.895,.88,.07] },
      { header: [.275,.04,.45,.10], chart: [.275,.15,.45,.67], cover: [.75,.12,.205,.50],
        badge: [.75,.66,.205,.16], conclusion: [.045,.845,.91,.11] }),
    empty: L(
      { header: [.06,.04,.88,.10], chart: [.06,.15,.88,.41], cover: [.30,.575,.40,.205],
        badge: [.06,.805,.88,.075], conclusion: [.06,.895,.88,.07] },
      { header: [.275,.04,.45,.10], chart: [.275,.15,.45,.67], cover: [.75,.12,.205,.50],
        badge: [.75,.66,.205,.16], conclusion: [.045,.845,.91,.11] }),
  },
  concert: {
    poster: L(
      { poster: [.04,.05,.92,.72], ticket: [.04,.79,.92,.09],
        segments: [.04,.885,.92,.045], conclusion: [.04,.935,.92,.045] },
      { poster: [.19,.09,.62,.68], ticket: [.19,.785,.62,.07],
        segments: [.19,.865,.62,.04], conclusion: [.19,.915,.62,.05] }),
    segment: L( // computeConcertStageLayout Act1 直/橫
      { poster: [.049,.114,.902,.309], ticket: [.035,.031,.93,.071],
        segments: [.035,.435,.93,.451], conclusion: [.035,.895,.93,.067] },
      { poster: [.028,.143,.491,.715], ticket: [.028,.046,.944,.081],
        segments: [.53,.143,.442,.715], conclusion: [.028,.869,.944,.083] }),
  },
  'awards-open': { marquee: L(
    { marquee: [.07,.06,.86,.10], 'award-list': [.07,.57,.86,.36],
      seal: [.207,.178,.585,.351], conclusion: [.07,.945,.86,.04] },
    { marquee: [.07,.05,.86,.09], 'award-list': [.07,.86,.86,.05],
      seal: [.215,.181,.569,.62], conclusion: [.07,.925,.86,.045] }) },
  award: {
    reveal: L(
      { seal: [.785,.755,.134,.107], winner: [.086,.518,.60,.20],
        nominees: [.055,.453,.89,.346], conclusion: [.06,.845,.88,.07] },
      { seal: [.86,.72,.10,.16], winner: [.671,.282,.27,.20],
        nominees: [.656,.218,.287,.478], conclusion: [.094,.845,.812,.07] }),
    'close-call': L(
      { seal: [.785,.755,.134,.107], winner: [.086,.518,.60,.20],
        nominees: [.055,.453,.89,.346], conclusion: [.06,.845,.88,.07] },
      { seal: [.86,.72,.10,.16], winner: [.671,.282,.27,.20],
        nominees: [.656,.218,.287,.478], conclusion: [.094,.845,.812,.07] }),
  },
  identity: { placeholder: L(
    { title: [.046,.037,.907,.16], 'data-blob': [.38,.259,.241,.236],
      stats: [.098,.612,.804,.25], conclusion: [.098,.90,.804,.05] },
    { title: [.036,.052,.927,.13], 'data-blob': [.066,.185,.204,.417],
      stats: [.303,.20,.631,.62], conclusion: [.303,.86,.631,.06] }) },
  'ear-age': { gauge: L(
    { title: [.382,.086,.235,.032], gauge: [.178,.07,.645,.316],
      'era-list': [.056,.39,.889,.49], conclusion: [.148,.839,.704,.05] },
    { title: [.383,.09,.235,.04], gauge: [.285,.078,.431,.469],
      'era-list': [.312,.555,.376,.375], conclusion: [.35,.859,.30,.05] }) },
  stickerbook: { grid: L(
    { title: [.065,.05,.87,.10], 'sticker-grid': [.065,.187,.87,.627],
      cover: [.065,.187,.29,.157], conclusion: [.065,.845,.87,.06] },
    { title: [.099,.06,.802,.10], 'sticker-grid': [.099,.199,.802,.69],
      cover: [.099,.199,.20,.23], conclusion: [.099,.91,.802,.05] }) },
  albums: { wall: L(
    { title: [.048,.04,.904,.06], 'cover-wall': [.048,.111,.904,.77],
      'album-list': [.048,.70,.904,.19], conclusion: [.048,.886,.904,.043] },
    { title: [.04,.04,.921,.06], 'cover-wall': [.04,.117,.921,.728],
      'album-list': [.04,.66,.921,.18], conclusion: [.04,.854,.921,.063] }) },
  outro: { 'night-drive': L(
    { windshield: [.043,.134,.914,.714], road: [.043,.444,.914,.405],
      credits: [.141,.553,.719,.037], conclusion: [.141,.90,.719,.05] },
    { windshield: [.243,.043,.514,.893], road: [.243,.50,.514,.436],
      credits: [.298,.566,.404,.047], conclusion: [.298,.90,.404,.05] }) },
};
export const LAYOUT_SOURCE = 'v627 靜態量測（roles ‰ 宣告中位＋各 render 函數常數，2026-12-22）；' +
  '每月專屬畫家逐幕框、award Flow 系逐獎框、poster 上傳圖框量不到，屬猜測';
for (const [skId, spec] of Object.entries(SKELETON_SPEC))
  for (const v of spec.variants) {
    const m = MEASURED_LAYOUTS[skId]?.[v.id];
    if (m) { v.layout = structuredClone(m); v.layoutSource = LAYOUT_SOURCE; }
  }

/* ---------- v17 合併（spec-v17.mjs（共用層 scene/）） ----------
   新 variant 帶專屬槽位，layout 由權重推導（猜測，未逐幕量測，明標）；
   新骨架 sceneIds 為空（51 幕掛載不變），demoScene 只是預覽路由。 */
for (const [skId, spec] of Object.entries(NEW_SKELETONS)) {
  if (SKELETON_SPEC[skId]) throw new Error('v17 骨架 id 衝突 ' + skId);
  SKELETON_SPEC[skId] = spec;
}
for (const [skId, vars] of Object.entries(EXTRA_VARIANTS)) {
  const spec = SKELETON_SPEC[skId];
  if (!spec) throw new Error('v17 variant 掛載骨架不存在 ' + skId);
  for (const v of vars) {
    if (spec.variants.some(x => x.id === v.id)) throw new Error('v17 variant id 衝突 ' + v.id);
    spec.variants.push(v);
  }
}
for (const spec of Object.values(SKELETON_SPEC))
  for (const v of spec.variants) if (v.added === 'v17') {
    v.layout = layouts(v.slots, v.layoutWeights);
    v.layoutSource = 'v17 模組規格權重推導（猜測，未逐幕量測；直式上下堆疊、橫式首槽通欄）';
  }

export function monthShape(tracks = []) {
  const total = tracks.reduce((s, t) => s + (t.p ?? t.plays ?? 0), 0);
  const byArtist = {};
  for (const t of tracks) byArtist[t.a ?? t.artist] = (byArtist[t.a ?? t.artist] ?? 0) + (t.p ?? t.plays ?? 0);
  const tail = tracks.slice(10).reduce((s, t) => s + (t.p ?? t.plays ?? 0), 0);
  return { n: tracks.length, total, top1: tracks[0]?.p ?? tracks[0]?.plays ?? 0,
    top2: tracks[1]?.p ?? tracks[1]?.plays ?? 0, tailShare: total ? tail / total : 0,
    artistShare: total ? Math.max(0, ...Object.values(byArtist)) / total : 0 };
}
export function routeMonthVariant(tracks = [], allMonths = []) {
  const s = monthShape(tracks);
  if (!s.n) return 'empty';
  const shapes = allMonths.map(m => monthShape(m.tracks ?? m)).filter(x => x.n);
  const median = a => { if (!a.length) return 0; const v = [...a].sort((x, y) => x - y);
    return v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2; };
  const medTotal = median(shapes.map(x => x.total)), medTop = median(shapes.map(x => x.top1));
  if ((medTotal && s.total >= 2.2 * medTotal) || (medTop && s.top1 >= 3 * medTop)) return 'overload';
  if (s.artistShare >= 0.60) return 'dominant';
  if (s.top1 === s.top2) return 'close-race';
  if (s.n >= 20 && s.tailShare >= 0.45) return 'long-tail';
  return 'standard';
}
export function validateSkeletonSpec(spec = SKELETON_SPEC, fxIds = null) {
  const errors = [];
  for (const [skId, s] of Object.entries(spec)) {
    const ids = s.slots.map(x => x.id);
    if (new Set(ids).size !== ids.length) errors.push(`${skId} 槽位 id 重複`);
    for (const sl of s.slots) {
      if (!sl.role && !sl.kind) errors.push(`${skId}/${sl.id} 缺 kind`);
      if (!sl.dataBinding) errors.push(`${skId}/${sl.id} 缺 dataBinding`);
      if (sl.required && !sl.emptyState) errors.push(`${skId}/${sl.id} 必填槽缺空狀態`);
    }
    if (!s.variants.length) errors.push(`${skId} 無 variant`);
    for (const v of s.variants) {
      const vIds = v.slots ? v.slots.map(x => x.id) : ids;
      if (v.slots) {
        if (new Set(vIds).size !== vIds.length) errors.push(`${skId}/${v.id} 專屬槽位 id 重複`);
        for (const sl of v.slots) {
          if (!sl.dataBinding) errors.push(`${skId}/${v.id}/${sl.id} 缺 dataBinding`);
          if (sl.required && !sl.emptyState) errors.push(`${skId}/${v.id}/${sl.id} 必填槽缺空狀態`);
        }
      }
      if (v.added === 'v17') {
        if (!v.mechanism) errors.push(`${skId}/${v.id} 缺 mechanism`);
        if (!v.source?.style || !v.source?.web || !v.source?.chart)
          errors.push(`${skId}/${v.id} 來源欄不齊（STYLE/web builder/presentation）`);
        if (!v.demoScene) errors.push(`${skId}/${v.id} 缺 demoScene（範例示範掛載）`);
        if ((v.mobileCols ?? 1) > 1 && !v.mobileEvidence)
          errors.push(`${skId}/${v.id} 手機多欄缺範本證據`);
        const vfx = v.fx ?? [];
        if (vfx.filter(f => f.strength >= 4).length > 1)
          errors.push(`${skId}/${v.id} 強效果 > 1（一屏 1 強）`);
        if (vfx.length > 3) errors.push(`${skId}/${v.id} 預設效果 > 3`);
        for (const f of vfx) {
          if (!vIds.includes(f.slotId)) errors.push(`${skId}/${v.id} 效果目標槽不存在 ${f.slotId}`);
          if (fxIds && !fxIds.has(f.effect)) errors.push(`${skId}/${v.id} 效果不在目錄 ${f.effect}`);
        }
      }
    }
    for (const v of s.variants) for (const mode of ['portrait', 'landscape']) {
      const vIds = v.slots ? v.slots.map(x => x.id) : ids;
      const boxes = Object.entries(v.layout[mode]);
      for (const [id, [x, y, w, h]] of boxes) {
        if (!vIds.includes(id)) errors.push(`${skId}/${v.id} layout 未知槽 ${id}`);
        if (x < 0 || y < 0 || x + w > 1.001 || y + h > 1.001 || w <= 0 || h <= 0)
          errors.push(`${skId}/${v.id}/${mode}/${id} 出界 [${[x, y, w, h]}]`);
      }
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const [a, A] = boxes[i], [b, B] = boxes[j];
        const nested = id => s.slots.find(x => x.id === id)?.nested;
        if (!nested(a) && !nested(b) &&
            A[0] < B[0] + B[2] && B[0] < A[0] + A[2] && A[1] < B[1] + B[3] && B[1] < A[1] + A[3])
          errors.push(`${skId}/${v.id}/${mode} 槽位重疊 ${a}/${b}`);
      }
      for (const id of vIds) if (!v.layout[mode][id]) errors.push(`${skId}/${v.id}/${mode} 缺槽座標 ${id}`);
    }
    const strong = s.fx.filter(f => f.strength >= 4).length;
    if (strong > 1) errors.push(`${skId} 強效果 ${strong} > 1（一屏 1 強）`);
    if (s.fx.length > 3) errors.push(`${skId} 預設效果 ${s.fx.length} > 3`);
    for (const f of s.fx) {
      if (!ids.includes(f.slotId)) errors.push(`${skId} 效果 ${f.id} 目標槽不存在 ${f.slotId}`);
      if (fxIds && !fxIds.has(f.effect)) errors.push(`${skId} 效果不在目錄 ${f.effect}`);
      if (!(f.durationMs > 0) || f.delayMs < 0) errors.push(`${skId} 效果 ${f.id} 時長/延遲不合法`);
    }
  }
  const mechs = new Map();
  for (const [skId, s] of Object.entries(spec))
    for (const v of s.variants) if (v.added === 'v17' && v.mechanism) {
      if (mechs.has(v.mechanism))
        errors.push(`mechanism 重複 ${v.mechanism}（${mechs.get(v.mechanism)} / ${skId}/${v.id}）`);
      mechs.set(v.mechanism, `${skId}/${v.id}`);
    }
  return errors;
}
export function fxGraphOf(skId, spec = SKELETON_SPEC, variantId = null) {
  const s = spec[skId];
  const variant = variantId ? s.variants.find(v => v.id === variantId) : null;
  const fxList = (variantId && s.variantFx && variantId in s.variantFx) ? s.variantFx[variantId]
    : (variant?.fx ?? s.fx);
  const triggers = [...new Set(fxList.map(f => f.trigger))];
  return {
    nodes: [
      ...triggers.map(t => ({ id: 't-' + t, type: 'trigger', kind: t })),
      ...fxList.map(f => ({ id: f.id, type: 'effect', fx: f.effect, strength: f.strength,
        durationMs: f.durationMs, delayMs: f.delayMs })),
    ],
    edges: fxList.map(f => ({ from: 't-' + f.trigger, to: f.id,
      target: `el:${skId}/${f.slotId}`, targetKind: 'element', skeleton: skId, element: f.slotId })),
  };
}

export function validateRegistryData(reg, fxIds = null) {
  const errors = [];
  const spec = Object.fromEntries((reg.skeletons ?? []).map(sk => [sk.id,
    { slots: sk.slots ?? [], variants: sk.variants ?? [],
      fx: (sk.fxGraph?.nodes ?? []).filter(n => n.type === 'effect').map(n => ({
        id: n.id, effect: n.fx, strength: n.strength, durationMs: n.durationMs,
        delayMs: n.delayMs ?? 0,
        slotId: (sk.fxGraph.edges.find(e => e.to === n.id)?.target ?? '').split('/')[1] })) }]));
  errors.push(...validateSkeletonSpec(spec, fxIds));
  const skById = Object.fromEntries((reg.skeletons ?? []).map(s => [s.id, s]));
  for (const sc of reg.scenes ?? []) {
    const sk = skById[sc.skeleton];
    if (!sk) { errors.push(`${sc.id} 骨架不存在 ${sc.skeleton}`); continue; }
    if (sc.variant !== 'auto' && !sk.variants.some(v => v.id === sc.variant))
      errors.push(`${sc.id} variant 不存在 ${sc.variant}`);
    if (!sc.timing || sc.timing.durationMs !== sc.durationSec * 1000 || sc.timing.delayMs < 0)
      errors.push(`${sc.id} timing 與時長不一致`);
    for (const mode of ['portrait', 'landscape'])
      for (const sl of sk.slots)
        if (!sc.layout?.[mode]?.[sl.id]) errors.push(`${sc.id}/${mode} 缺槽座標 ${sl.id}`);
  }
  return errors;
}
export function exampleScene(skId, spec = SKELETON_SPEC, variantId = null) {
  const s = spec[skId]; if (!s) return null;
  const v = variantId ? s.variants.find(x => x.id === variantId) : s.variants[0];
  if (!v) return null;
  const slots = v.slots ?? s.slots;
  return { skeleton: skId, variant: v.id, label: v.label, group: v.group ?? s.group ?? null,
    mechanism: v.mechanism ?? s.mechanism ?? null, source: v.source ?? s.source ?? null,
    demoScene: v.demoScene ?? s.demoScene ?? null, dataGap: v.dataGap ?? s.dataGap ?? null,
    mobileCols: v.mobileCols ?? 1, mobileEvidence: v.mobileEvidence ?? null,
    durationSec: 15, timing: { delayMs: 0, durationMs: 15000 },
    slots: Object.fromEntries(slots.map(sl => [sl.id,
      { binding: sl.dataBinding, required: sl.required, value: sl.required ? `<${sl.label}>` : null,
        emptyState: sl.emptyState }])),
    layout: v.layout, fxGraph: fxGraphOf(skId, spec, v.id) };
}
export function findVariant(variantId, spec = SKELETON_SPEC) {
  for (const [skId, s] of Object.entries(spec)) {
    const v = s.variants.find(x => x.id === variantId);
    if (v) return { skeleton: skId, variant: v };
  }
  return null;
}

/* ---------- web builder → scene builder 借用對照（2026-12-22 使用者定：分層拿） ----------
   機制共用：骨架 schema 形狀（id/kind/category/label/slots[{key,type}]/variants/
   hint/gates/example/cli）與 web builder registry.mjs 同形狀；scene builder 擴充只加時間
   （timing delay/duration ms）與直式 layout、fxGraph。
   形狀借用：下表每支標借哪支 web builder 骨架的槽位/版面邏輯、改了什麼。
   渲染不搬：web builder 是 DOM 捲動區塊，scene builder 是定時 Canvas 場景，走轉接層
   （本檔規格 → editor 槽位座標 + 效果秒數），不塞 web builder section HTML。 */
export const WEB_BORROW = {
  cover: { from: ['hero-giant-type', 'manga-panels', 'swiss-grid'],
    took: 'hero 大標題槽位邏輯＋manga-panels 分格貼紙牆＋swiss-grid 網格索引',
    changed: '捲動首屏改定時封面幕；郵票牆格數由 12 個月數據決定、非自由 panels；加直式堆疊座標' },
  'month-theme': { from: ['ledger-list', 'data-chart', 'data-anchor', 'card-list', 'audio-player', 'marquee-notice'],
    took: 'ledger-list 榜單列邏輯（名次/名稱/數值）＋data-chart 形狀路由概念＋data-anchor 大數字＋audio-player tracks 清單形狀',
    changed: 'variant 不由人選、由數據形狀自動路由（空白/壓倒/接近/暴表/長尾）；列數與密度隨 variant；效果照秒數觸發非捲動' },
  concert: { from: ['ticket-pass', 'timeline', 'agenda', 'gallery-grid', 'video-embed'],
    took: 'ticket-pass 票根槽位（holder/items→票面資訊）＋agenda/timeline 場次段落列＋gallery-grid 海報牆',
    changed: '票根不可點、是畫面物件；段落列照幕時長出現；poster/segment variant 依幕長路由' },
  'awards-open': { from: ['marquee-notice', 'badge-wall', 'data-anchor'],
    took: 'marquee-notice 跑馬清單（durationSec 概念→幕時長）＋badge-wall 獎項格',
    changed: '跑馬速度由幕秒數決定；格數=獎項數固定不可增刪' },
  award: { from: ['badge-wall', 'data-anchor', 'quote-wall'],
    took: 'badge-wall 印章格＋data-anchor 得主大字＋quote-wall 結論引言',
    changed: '揭曉照 delay/duration 觸發；close-call variant 依票差（待數據）' },
  identity: { from: ['data-chart', 'comparison-table'],
    took: 'data-chart points 形狀＋comparison-table 對照列（僅槽位佔位）',
    changed: '使用者舊令保留舊版：只給槽位定義，數據生物不重設計' },
  'ear-age': { from: ['data-chart', 'comparison-table', 'data-anchor'],
    took: 'data-anchor 大數字（耳齡）＋comparison-table 年代對照列',
    changed: '儀表槽位為 scene builder 新定義（web builder 無 gauge 骨架）；數值照秒數滾動' },
  stickerbook: { from: ['badge-wall', 'gallery-grid', 'carousel'],
    took: 'badge-wall 圓形徽章格＋gallery-grid 無圖佔位磚邏輯',
    changed: '貼紙格=月份收藏固定 12 格；carousel 自動播放不拿（定時幕不輪播）' },
  albums: { from: ['gallery-grid', 'works-list', 'carousel'],
    took: 'gallery-grid 封面牆＋works-list 清單列（title/category/date）',
    changed: '封面牆格數由專輯數決定；無圖佔位沿用中性紙色階邏輯' },
  outro: { from: ['editorial-split', 'video-embed'],
    took: 'editorial-split 圖文分欄邏輯（image-left→擋風玻璃/路）＋video-embed poster 槽位概念',
    changed: '第一人稱夜車是 scene builder 專屬載體，web builder 無對應；只借分欄比例邏輯，畫法全 Canvas' },
  conclusion: { from: ['quote-wall', 'note-block'],
    took: 'quote-wall 大引號結論＋note-block 淡染標籤（左線禁用同規則）',
    changed: '每骨架共用結論槽；直式底邊距 ≥40px 規範' },
};
export const SCENE_ONLY = ['ear-age 的 gauge 儀表槽位', 'outro 夜車載體', 'month-theme 數據形狀路由規則',
  '全部骨架的時間參數（timing/fx delay·duration）與直式 4:5 座標', 'concert poster/segment 依幕長路由'];
export const NOT_TAKEN = '結帳/登入/訂房/表單等交易骨架不拿：scene builder 是定時場景，無點擊交易流程。';

/* web builder 同形狀包裝：registry 骨架條目 = web builder 形狀欄位 + scene builder 擴充（layout/timing/fxGraph）。
   slots 同時帶 key（web builder 形狀）與 id/kind/required/dataBinding/emptyState（scene builder 擴充）。 */
export function webShape(id, spec, exampleScene) {
  return {
    kind: 'skeleton',
    category: spec.group ?? '場景',
    group: spec.group ?? null, mechanism: spec.mechanism ?? null,
    source: spec.source ?? null, demoScene: spec.demoScene ?? null,
    dataGap: spec.dataGap ?? null, added: spec.added ?? null,
    hint: spec.hint ?? '',
    slots: spec.slots.map(s => ({ key: s.id, type: s.kind === 'list' ? 'list' : 'string', ...s })),
    variantIds: spec.variants.map(v => v.id ?? v),
    gates: ['必填槽位須有 dataBinding 與 emptyState', 'layout 不重疊不出界（橫/直）',
      '效果強 ≤1/骨架、總數 ≤3', 'variant 路由條件可檢查', '幕時長不變（timing 與 durationSec 一致）'],
    example: { variant: spec.variants[0].id ?? spec.variants[0], slots: Object.fromEntries(
      spec.slots.map(s => [s.id, s.emptyState])) },
    cli: { list: 'list skeletons', inspect: `inspect skeleton:${id}`, example: `example ${id}` },
    webBorrow: WEB_BORROW[id] ?? null,
  };
}
