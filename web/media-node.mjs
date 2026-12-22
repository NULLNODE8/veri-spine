// 媒體白模型節點（2026-12-22 109 件未掛歸類升母：同族 13 件）。
// 圖像/影片載體：frame＋media＋caption＋controls，alt 必填、無圖誠實佔位。
// 證據：容量 E3（carousel 1–12、hotspot 1–12、lightbox≤12、stamp≤12）；切分 E4 排 BACKLOG。

export const MEDIA_NODE = {
  id: 'media', kind: 'node', category: '白模型節點', label: '媒體（母節點）',
  hint: '媒體載體：frame 比例鎖＋media＋caption＋controls；圖片 data:image/https＋alt 必填（E3），'
    + '無圖中性佔位不冒充（E3 gallery-grid）；影片點擊才載入（E3 video-embed）；左線禁用（E1）。',
  upstream: 'data{title,src,alt,caption,items[]} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['typography', 'button'], source: { kind: 'self-research', license: 'self', evidence: 'E3 自家骨架門禁實查＋E4 切分' },
  files: [{ path: 'media-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'title', type: 'string', required: false, scope: 'data' },
    { name: 'src', type: 'string', required: false, scope: 'data' },
    { name: 'alt', type: 'string', required: false, scope: 'data' },
    { name: 'caption', type: 'string', required: false, scope: 'data' },
    { name: 'items', type: 'array', required: false, scope: 'data' },
    { name: 'items[].label', type: 'string', required: false, scope: 'data' },
    { name: 'items[].src', type: 'string', required: false, scope: 'data' },
    { name: 'items[].alt', type: 'string', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'wall' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'placeholder' },
  ],
  downstream: ['open', 'play', 'select'],
  variants: ['video', 'carousel', 'compare', 'hotspot', 'lightbox', 'wall'],
  states: ['placeholder', 'loaded', 'open', 'paused'],
  gates: ['圖片來源 data:image/https＋alt（E3）', '牆/輪播/熱點 ≤12（E3）',
    '影片點擊才載入（E3）', '字級 ≥13px（E1）', '左線禁用（E1）', 'registry 外媒體擋'],
  evidence: '容量門禁 E3 自家實查；variant 切分/槽位命名 E4',
  cli: { inspect: 'registry node media', list: 'registry nodes' },
};
export const MEDIA_SUBNODES = [
  ['frame', '框槽', '比例鎖 4/5、1/1、3/4（E3 shop-grid）', ['static']],
  ['media', '媒體槽', '圖/影片 1 件，alt 必填（E3）', ['placeholder', 'loaded']],
  ['caption', '圖說槽', '圖說 1 行（E4）', ['static', 'empty']],
  ['controls', '控制槽', '播放/前後/關閉，觸控 ≥44px（E1）', ['default', 'paused']],
  ['state', '狀態槽', 'placeholder/loaded/open（E3）', ['placeholder', 'loaded', 'open']],
].map(([slot, label, capacity, states]) => ({
  id: `media.${slot}`, kind: 'node', category: '白模型節點', label: `媒體・${label}`,
  parent: 'media', slot, capacity, hint: 'media 母節點子槽位，寫法統一。', states,
  gates: ['字級 ≥13px'], cli: { inspect: `registry node media.${slot}` },
}));
export const MEDIA_VARIANT_DEFS = [
  { variant: 'video', label: '影片門面', slots: ['frame', 'media', 'caption', 'controls', 'state'],
    note: 'video-embed 掛此，點擊才載入（E3）' },
  { variant: 'carousel', label: '輪播', slots: ['frame', 'media', 'caption', 'controls', 'state'],
    note: 'carousel 掛此，投影片1–12（E3）' },
  { variant: 'compare', label: '前後對比', slots: ['frame', 'media', 'caption', 'controls', 'state'],
    note: 'before-after 掛此，起始0–100（E3）' },
  { variant: 'hotspot', label: '熱點圖', slots: ['frame', 'media', 'caption', 'controls', 'state'],
    note: 'hotspot-image 掛此，熱點1–12（E3）' },
  { variant: 'lightbox', label: '燈箱', slots: ['frame', 'media', 'caption', 'controls', 'state'],
    note: 'gallery-lightbox 掛此，圖≤12（E3），與 modal 共用' },
  { variant: 'wall', label: '媒體牆', slots: ['frame', 'media', 'caption', 'state'],
    note: 'logo-wall/sponsor-wall/trust-badges/badge-wall/social-links/icon-row/manga-panels/scenebuilder-stamp-wall 掛此' },
];
export const MEDIA_VARIANT_NODES = MEDIA_VARIANT_DEFS.map(d => ({
  id: `media-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `媒體・${d.label} variant`, parent: 'media', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderMedia(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node media-variant-${d.variant}` },
}));
export const MEDIA_NODES = [MEDIA_NODE, ...MEDIA_SUBNODES, ...MEDIA_VARIANT_NODES];
export const MEDIA_SKELETON_MAP = {
  'video-embed': 'video', 'carousel': 'carousel', 'before-after': 'compare',
  'hotspot-image': 'hotspot', 'gallery-lightbox': 'lightbox',
  'logo-wall': 'wall', 'sponsor-wall': 'wall', 'trust-badges': 'wall', 'badge-wall': 'wall',
  'social-links': 'wall', 'icon-row': 'wall', 'manga-panels': 'wall', 'scenebuilder-stamp-wall': 'wall',
};
// render/css/token themes 已移 ../render/media-node-render.mjs（批2）；facade 保既有 import
export * from '../render/media-node-render.mjs';
