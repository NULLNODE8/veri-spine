// Shared Engine Core — web builder（DOM 骨架）與 scene builder（Canvas 場景）的共同引擎。
// 共同方向：決策層選元件 → 元件層負責長相 → token 層負責數值 → 渲染層分 DOM/Canvas。
// 本檔零依賴、瀏覽器/Node 相容、單行 import/export（可被兩邊 build 內嵌成單檔）。
// 不含品味：骨架長相、場景主題、配色選擇留在各系統；這裡只有機制。

export const ENGINE_VERSION = '1.0.0';
export const clone = v => (v == null ? v : JSON.parse(JSON.stringify(v)));
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ---------- Registry：元件/場景唯一指向表（決策層選元件的入口） ---------- */
// kind 例：web builder skeleton/effect/template/palette/font；scene builder skeleton/element/scene/effect/palette（場景只套骨架＋數據）。
export function createRegistry(kinds = {}) {
  const store = new Map();
  for (const [kind, items] of Object.entries(kinds)) {
    const map = new Map();
    for (const item of items ?? []) {
      if (!item?.id) throw new Error(`registry ${kind} 有項目缺 id`);
      if (map.has(item.id)) throw new Error(`registry ${kind} 重複 id: ${item.id}`);
      map.set(item.id, item);
    }
    store.set(kind, map);
  }
  const plural = k => (store.has(k) ? k : store.has(k + 's') ? k + 's' : k);
  return {
    kinds: () => [...store.keys()],
    list: kind => { const m = store.get(plural(kind)); return m ? [...m.values()] : null; },
    get: (kind, id) => store.get(plural(kind))?.get(id) ?? null,
    has: (kind, id) => !!store.get(plural(kind))?.has(id),
    summary: () => Object.fromEntries([...store].map(([k, m]) => [k, m.size])),
    search: (q, kind) => {
      const needle = String(q ?? '').trim().toLowerCase();
      const pools = kind ? [[plural(kind), store.get(plural(kind))]] : [...store];
      const out = [];
      for (const [k, m] of pools) for (const item of m?.values() ?? []) {
        const hay = `${item.id} ${item.label ?? ''} ${item.category ?? ''}`.toLowerCase();
        if (!needle || hay.includes(needle)) out.push({ kind: k, ...item });
      }
      return out;
    },
    validate: () => {
      const errors = [];
      for (const [k, m] of store) for (const item of m.values()) {
        if (!item.label && k !== 'palettes') errors.push(`${k}/${item.id} 缺 label`);
        if (item.variants && !item.variants.length) errors.push(`${k}/${item.id} variants 空`);
      }
      return { ok: !errors.length, errors };
    }
  };
}

/* ---------- History：undo/redo（快照式，兩邊編輯器共用） ---------- */
export function createHistory(limit = 60) {
  let past = [], future = [], present = null;
  return {
    init(state) { present = clone(state); past = []; future = []; },
    push(state) {
      if (present != null) { past.push(present); if (past.length > limit) past.shift(); }
      present = clone(state); future = [];
    },
    undo() { if (!past.length) return null; future.push(present); present = past.pop(); return clone(present); },
    redo() { if (!future.length) return null; past.push(present); present = future.pop(); return clone(present); },
    canUndo: () => past.length > 0,
    canRedo: () => future.length > 0,
    depth: () => ({ past: past.length, future: future.length, limit })
  };
}

/* ---------- Layers：圖層/場景清單（搜尋、換序、選取、隱藏鎖定） ---------- */
export function createLayers(items = []) {
  let list = clone(items), selectedId = list[0]?.id ?? null;
  const idx = id => list.findIndex(x => x.id === id);
  return {
    all: () => clone(list),
    selected: () => clone(list.find(x => x.id === selectedId) ?? null),
    select(id) { if (idx(id) < 0) return false; selectedId = id; return true; },
    search: q => { const n = String(q ?? '').toLowerCase();
      return clone(list.filter(x => !n || `${x.id} ${x.label ?? ''} ${x.group ?? ''}`.toLowerCase().includes(n))); },
    move(id, toIndex) { const from = idx(id); if (from < 0) return false;
      const [item] = list.splice(from, 1); list.splice(clamp(toIndex, 0, list.length), 0, item); return true; },
    toggle(id, field) { const i = idx(id); if (i < 0 || !['hidden', 'locked'].includes(field)) return false;
      list[i][field] = !list[i][field]; return list[i][field]; },
    replace(items2) { list = clone(items2); if (idx(selectedId) < 0) selectedId = list[0]?.id ?? null; }
  };
}

/* ---------- Selection：畫布元素選取（兩邊同一形狀） ---------- */
// web builder 點區塊/slot、scene builder 點標題·封面·清單列·結論，選取都長這樣：
// {kind, id, idx}——kind=元素種類（scene builder title/cover/list/conclusion、web builder section/slot），
// id=實例 id（可空），idx=列序（清單列用，可空）。檢查器與節點圖 Target 只認這個形狀。
export function createSelection() {
  let cur = null; const subs = new Set();
  const emit = () => subs.forEach(f => f(clone(cur)));
  return {
    get: () => clone(cur),
    select(sel) {
      if (!sel || !sel.kind) return false;
      cur = { kind: sel.kind, id: sel.id ?? null, idx: sel.idx ?? null };
      emit(); return true;
    },
    clear() { if (!cur) return false; cur = null; emit(); return true; },
    is: (kind, idx) => !!cur && cur.kind === kind && (idx === undefined || cur.idx === idx),
    subscribe(f) { subs.add(f); return () => subs.delete(f); }
  };
}

/* ---------- Inspector：schema → 欄位（檢查器只認 schema，不認系統） ---------- */
// field: {key,label,type:'text|number|range|select|color|toggle',min,max,step,options,unit}
export function inspectorFields(schema = [], values = {}) {
  return schema.map(f => ({ ...f, value: values[f.key] ?? f.default ?? null }));
}
export function applyInspectorValue(values, field, raw) {
  const next = { ...values };
  if (field.type === 'number' || field.type === 'range') {
    let v = Number(raw); if (!Number.isFinite(v)) return { ok: false, error: `${field.key} 不是數字` };
    if (field.min != null) v = Math.max(field.min, v);
    if (field.max != null) v = Math.min(field.max, v);
    next[field.key] = v;
  } else if (field.type === 'toggle') next[field.key] = !!raw;
  else if (field.type === 'select') {
    if (field.options && !field.options.includes(raw)) return { ok: false, error: `${field.key} 不在選項內` };
    next[field.key] = raw;
  } else next[field.key] = String(raw);
  return { ok: true, values: next };
}

/* ---------- Graph：效果節點圖 Trigger → Effect → Target（兩邊同一模型） ---------- */
// 效果節點服務骨架與元素，不服務場景/頁面：圖存骨架層，場景/頁面只套骨架＋數據。
// node: {id,type:'trigger|effect',kind?,fx?,strength?,durationMs?,x?,y?,keep?}
// edge: {from,to,target,targetKind:'skeleton|element',skeleton,element?}
//   targetKind=skeleton → 效果掛整個骨架（web builder 區塊骨架／scene builder 場景骨架，跨幕/跨頁複用）
//   targetKind=element  → 效果掛骨架內元素（web builder slot／scene builder 標題·封面·清單·結論元件實例）
//   無 targetKind 為舊格式（target=區塊 id），仍可讀、衍生維持扁平形狀。
export const GRAPH_RULES = { strongMax: 1, weakMax: 4, uiMs: [140, 240], narrativeMs: [400, 800] };
export function graphValidate(graph, opts = {}) {
  const errors = [], warnings = [];
  const nodes = graph?.nodes ?? [], edges = graph?.edges ?? [];
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const targets = opts.targets ? new Set(opts.targets) : null;
  for (const e of edges) {
    if (!byId[e.from]) errors.push(`邊起點不存在: ${e.from}`);
    if (!byId[e.to]) errors.push(`邊終點不存在: ${e.to}`);
    if (byId[e.from] && byId[e.from].type !== 'trigger') errors.push(`邊起點須為 trigger: ${e.from}`);
    if (byId[e.to] && byId[e.to].type !== 'effect') errors.push(`邊終點須為 effect: ${e.to}`);
    if (targets && e.target && !targets.has(e.target)) errors.push(`目標不存在: ${e.target}`);
    if (e.targetKind && !['skeleton', 'element'].includes(e.targetKind))
      errors.push(`targetKind 只能 skeleton/element: ${e.targetKind}`);
    if (e.targetKind === 'element' && !e.skeleton) errors.push(`元素目標缺所屬骨架: ${e.target}`);
  }
  const seen = new Set();
  for (const e of edges) { const k = `${e.from}->${e.to}`; if (seen.has(k)) errors.push(`重複邊: ${k}`); seen.add(k); }
  const wired = new Set(edges.map(e => e.to));
  for (const n of nodes) if (n.type === 'effect' && !wired.has(n.id) && !n.keep)
    warnings.push(`效果節點未連線，不會生效: ${n.id}`);
  // 一屏 1 強 + 2–4 弱（依骨架分組——一屏＝一個骨架實例；舊格式依 target；strength>=4 為強）
  const byTarget = {};
  for (const e of edges) { const n = byId[e.to]; if (n) (byTarget[e.skeleton ?? e.target ?? '_'] ??= []).push(n); }
  for (const [t, ns] of Object.entries(byTarget)) {
    const strong = ns.filter(n => (n.strength ?? 2) >= 4).length;
    if (strong > GRAPH_RULES.strongMax) warnings.push(`${t} 強效果 ${strong} 支，超過一屏 1 強`);
    if (ns.length - strong > GRAPH_RULES.weakMax) warnings.push(`${t} 弱效果 ${ns.length - strong} 支，超過 4`);
  }
  return { ok: !errors.length, errors, warnings };
}
export function graphConnect(graph, source, dest, opts = {}) {
  // source/dest: {kind:'trigger|effect|target', id}；回傳 {ok,graph,edge} 或 {ok:false,errors}，不改原圖
  const g = clone(graph); g.nodes ??= []; g.edges ??= [];
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]));
  const fail = errors => ({ ok: false, errors });
  const newId = p => { let i = 1; while (byId[`${p}${i}`]) i++; return `${p}${i}`; };
  let edge = null;
  if (source.kind === 'trigger' && dest.kind === 'effect') {
    if (!byId[source.id] || !byId[dest.id]) return fail(['節點不存在']);
    if (g.edges.some(e => e.from === source.id && e.to === dest.id)) return fail(['這條線已經存在']);
    const existing = g.edges.find(e => e.to === dest.id);
    edge = { from: source.id, to: dest.id, target: opts.target || existing?.target || opts.defaultTarget || null,
      targetKind: opts.targetKind || existing?.targetKind || null,
      skeleton: opts.skeleton || existing?.skeleton || null, element: opts.element || existing?.element || null };
    g.edges.push(edge);
  } else if (source.kind === 'effect' && dest.kind === 'target') {
    if (!byId[source.id]) return fail(['效果節點不存在']);
    edge = g.edges.find(e => e.to === source.id);
    if (edge) { if (edge.target === dest.id) return fail(['已經連到這個目標']);
      edge.target = dest.id; edge.targetKind = opts.targetKind || edge.targetKind || null;
      edge.skeleton = opts.skeleton || edge.skeleton || null; edge.element = opts.element ?? null; }
    else {
      const tid = newId('t');
      g.nodes.push({ id: tid, type: 'trigger', kind: opts.defaultTrigger || 'enter' });
      edge = { from: tid, to: source.id, target: dest.id, targetKind: opts.targetKind || null,
        skeleton: opts.skeleton || null, element: opts.element || null }; g.edges.push(edge);
    }
  } else if (source.kind === 'trigger' && dest.kind === 'target') {
    if (!byId[source.id]) return fail(['觸發節點不存在']);
    const fid = newId('fx');
    g.nodes.push({ id: fid, type: 'effect', fx: opts.fx || 'reveal-up',
      strength: opts.strength ?? 2, durationMs: opts.durationMs ?? 220 });
    edge = { from: source.id, to: fid, target: dest.id, targetKind: opts.targetKind || null,
      skeleton: opts.skeleton || null, element: opts.element || null }; g.edges.push(edge);
  } else return fail([`不能從 ${source.kind} 連到 ${dest.kind}`]);
  const v = graphValidate(g, opts);
  if (!v.ok) return fail(v.errors);
  return { ok: true, graph: g, edge, warnings: v.warnings };
}
export function graphDeleteEdge(graph, index) {
  const g = clone(graph); const [gone] = (g.edges ?? []).splice(index, 1);
  if (!gone) return { ok: false, graph: g };
  const used = new Set(g.edges.flatMap(e => [e.from, e.to]));
  g.nodes = g.nodes.filter(n => used.has(n.id) || n.keep);
  return { ok: true, graph: g, removed: gone };
}
export function graphEffectSlots(graph) {
  // 衍生 effectSlots（骨架/元素分層）：{skeleton:{target:[...]},element:{target:[...]}}
  // 舊格式邊（無 targetKind）維持扁平 {target:[...]}，web builder 既有匯出不破。
  const byId = Object.fromEntries((graph?.nodes ?? []).map(n => [n.id, n]));
  const edges = graph?.edges ?? [];
  const layered = edges.some(e => e.targetKind);
  const slots = layered ? { skeleton: {}, element: {} } : {};
  for (const e of edges) {
    const fx = byId[e.to], tr = byId[e.from]; if (!fx) continue;
    const item = { fx: fx.fx ?? fx.mahou ?? fx.id, strength: fx.strength ?? 2,
      durationMs: fx.durationMs ?? 220, trigger: tr?.kind ?? null,
      ...(e.skeleton ? { skeleton: e.skeleton } : {}), ...(e.element ? { element: e.element } : {}) };
    const bucket = layered ? slots[e.targetKind ?? 'skeleton'] : slots;
    (bucket[e.target ?? '_'] ??= []).push(item);
  }
  return slots;
}

/* ---------- Commands：Cmd+K 命令面板（註冊 + 模糊搜尋） ---------- */
export function createCommands() {
  const cmds = [];
  return {
    register(cmd) { if (!cmd?.label || typeof cmd.run !== 'function') throw new Error('command 需 label+run');
      cmds.push(cmd); return cmd; },
    list: () => cmds.map(({ label, hint }) => ({ label, hint: hint ?? '' })),
    search(q) { const n = String(q ?? '').trim().toLowerCase();
      if (!n) return [...cmds];
      return cmds.map(c => ({ c, s: `${c.label} ${c.hint ?? ''}`.toLowerCase().indexOf(n) }))
        .filter(x => x.s >= 0).sort((a, b) => a.s - b.s).map(x => x.c); },
    run(label) { const c = cmds.find(x => x.label === label);
      if (!c) return { ok: false, error: `未知指令: ${label}` }; return { ok: true, result: c.run() }; }
  };
}

/* ---------- Timeline：播放/時間軸（scene builder 場景、web builder 效果預覽共用） ---------- */
// segments: [{id,label,durationSec}]；scheduler 可注入（瀏覽器 rAF / 測試手動 tick），閒置零排程。
export function createTimeline(segments = [], opts = {}) {
  let cursor = 0;
  const segs = segments.map(s => { const r = { ...s, start: cursor, end: cursor + s.durationSec };
    cursor += s.durationSec; return r; });
  const total = cursor;
  let time = 0, playing = false, handle = null, lastTs = null;
  const now = opts.now ?? (() => (typeof performance !== 'undefined' ? performance.now() : Date.now()));
  const schedule = opts.schedule ?? (cb => (typeof requestAnimationFrame !== 'undefined'
    ? requestAnimationFrame(cb) : setTimeout(() => cb(now()), 16)));
  const cancel = opts.cancel ?? (h => (typeof cancelAnimationFrame !== 'undefined'
    ? cancelAnimationFrame(h) : clearTimeout(h)));
  const emit = () => opts.onTick?.(api.state());
  const loop = ts => {
    if (!playing) return;
    if (lastTs != null) time = Math.min(total, time + (ts - lastTs) / 1000 * (opts.rate ?? 1));
    lastTs = ts; emit();
    if (time >= total) { api.pause(); opts.onEnd?.(api.state()); return; }
    handle = schedule(loop);
  };
  const api = {
    segments: () => clone(segs), totalSec: () => total,
    state() { const seg = segs.find(s => time >= s.start && time < s.end) ?? segs[segs.length - 1] ?? null;
      return { time, total, playing, segment: seg ? { ...seg } : null,
        segmentTime: seg ? time - seg.start : 0,
        progress: total ? time / total : 0 }; },
    play() { if (playing || total === 0) return api.state();
      if (time >= total) time = 0;
      playing = true; lastTs = null; handle = schedule(loop); emit(); return api.state(); },
    pause() { playing = false; lastTs = null;
      if (handle != null) { cancel(handle); handle = null; } emit(); return api.state(); },
    toggle() { return playing ? api.pause() : api.play(); },
    seek(sec) { time = clamp(Number(sec) || 0, 0, total); emit(); return api.state(); },
    seekSegment(id) { const s = segs.find(x => x.id === id);
      return s ? api.seek(s.start) : api.state(); },
    next() { const s = segs.find(x => x.start > time + 0.001); return api.seek(s ? s.start : total); },
    prev() { const cur = [...segs].reverse().find(x => x.start < time - 0.001);
      const segStart = [...segs].reverse().find(x => x.start <= time)?.start ?? 0;
      return api.seek(time - segStart > 1 ? segStart : (cur?.start ?? 0)); },
    dispose() { api.pause(); }
  };
  return api;
}
// 三幕節奏（場景級）：登場→醞釀→峰值停頓→揭曉；比例是參數不是品味，預設依規範中值。
export function threeActPhase(t01, ratios = { enter: 0.25, build: 0.35, peakHold: 0.15 }) {
  const t = clamp(t01, 0, 1), a = ratios.enter, b = a + ratios.build, c = b + ratios.peakHold;
  if (t < a) return { phase: 'enter', local: a ? t / a : 1 };
  if (t < b) return { phase: 'build', local: (t - a) / ratios.build };
  if (t < c) return { phase: 'peak', local: ratios.peakHold ? (t - b) / ratios.peakHold : 1 };
  return { phase: 'reveal', local: c < 1 ? (t - c) / (1 - c) : 1 };
}

/* ---------- Tokens：數值層（解析、範圍、顏色紅線） ---------- */
export const BANNED_COLORS = ['#FFE800'];       // 使用者裁決排除（歷史作品不追溯）
export const FLUORESCENT_COLORS = ['#FFE900']; // 螢光上限管：慶祝峰值一處 ≤5%
export function resolveTokens(defs = {}, overrides = {}) {
  const values = {}, errors = [], warnings = [];
  for (const [key, def] of Object.entries(defs)) {
    let v = overrides[key] ?? def.def ?? def.default ?? null;
    if (typeof v === 'number' && Array.isArray(def.range)) {
      const [lo, hi] = def.range;
      if (lo != null && v < lo) { warnings.push(`${key}=${v} 低於下限 ${lo}，夾回`); v = lo; }
      if (hi != null && v > hi) { warnings.push(`${key}=${v} 高於上限 ${hi}，夾回`); v = hi; }
    }
    values[key] = v;
  }
  for (const [key, v] of Object.entries(overrides)) if (!(key in defs)) errors.push(`未知 token: ${key}`);
  return { values, errors, warnings };
}
export function checkColors(values = {}, opts = {}) {
  const errors = [], warnings = [];
  for (const [key, v] of Object.entries(values)) {
    if (typeof v !== 'string') continue;
    const hex = v.toUpperCase();
    if (BANNED_COLORS.includes(hex) && !opts.historical) errors.push(`${key} 用了已排除色 ${hex}`);
    if (FLUORESCENT_COLORS.includes(hex)) warnings.push(`${key} 螢光色 ${hex}：慶祝峰值一處 ≤5%、不當大面積底`);
  }
  return { ok: !errors.length, errors, warnings };
}
export function tokensToCssVars(defs = {}, values = {}) {
  return Object.entries(defs).filter(([, d]) => d.css)
    .map(([k, d]) => `${d.css}:${values[k]}${d.unit === 'px' || d.unit === 'ms' ? d.unit : ''}`).join(';');
}

/* ---------- QA 門禁：靜態紅線掃描（兩邊出貨前同一把尺） ---------- */
export function qaScan(source, opts = {}) {
  const src = String(source ?? ''), errors = [], warnings = [];
  const hit = (re, msg, list = errors) => { if (re.test(src)) list.push(msg); };
  hit(/border-left\s*:\s*(?!0|none)[^;]*?(solid|#[0-9a-f]{3,8})/i, '左線強調禁用（卡片/scrollspy/.note/引用）');
  hit(/user-scalable\s*=\s*no/i, '禁 user-scalable=no');
  hit(/lib-flexible/i, '禁 lib-flexible');
  hit(/100vh\b/, '禁 100vh，改 svh/dvh', warnings);
  hit(/animation[^;]*\binfinite\b/i, '禁無限循環動畫');
  hit(/blur\(\s*(?:[7-9]|\d{2,})px/i, 'blur 超過 6px 上限');
  hit(/#FFE800/i, opts.historical ? '歷史真值 #FFE800（不追溯，僅記錄）' : '#FFE800 已排除不得出現',
    opts.historical ? warnings : errors);
  hit(/#FFE900/i, '#FFE900 螢光上限：慶祝峰值一處 ≤5%', warnings);
  const small = [...src.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/gi)]
    .map(m => Number(m[1])).filter(v => v < 13);
  if (small.length && !opts.allowSmallHud) warnings.push(`首屏 <13px 字級 ${small.length} 處（HUD 豁免需標記）`);
  return { ok: !errors.length, errors, warnings };
}

/* ---------- CLI 核心：--json / exit code 0 成功 1 判定不過 2 用法錯誤 ---------- */
export function parseCliArgs(argv = []) {
  const asJson = argv.includes('--json');
  const args = argv.filter(a => a !== '--json');
  const pos = [], opts = {};
  for (let i = 1; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq > 2) opts[a.slice(2, eq)] = a.slice(eq + 1);
      else opts[a.slice(2)] = (i + 1 < args.length && (args[i + 1] === '' || !args[i + 1].startsWith('--')))
        ? args[++i] : true;
    } else pos.push(a);
  }
  return { command: args[0] ?? 'help', pos, opts, asJson };
}
export function cliResult(command, data = {}, code = 0) {
  return { exitCode: code, payload: { ok: code === 0, command, ...data } };
}

/* ---------- 渲染層介面：DOM / Canvas 雙引擎同合約 ---------- */
// renderer = { kind:'dom|canvas', mount(el,ctx), render(state), resize(w,h), dispose() }
export function assertRenderer(r) {
  const errors = [];
  if (!['dom', 'canvas'].includes(r?.kind)) errors.push('renderer.kind 須為 dom 或 canvas');
  for (const fn of ['mount', 'render', 'dispose'])
    if (typeof r?.[fn] !== 'function') errors.push(`renderer 缺 ${fn}()`);
  return { ok: !errors.length, errors };
}
export function createDomRenderer(renderFn) {
  let el = null;
  return { kind: 'dom',
    mount(target) { el = target; },
    render(state) { if (el) el.innerHTML = renderFn(state); },
    resize() {}, dispose() { if (el) el.innerHTML = ''; el = null; } };
}
export function createCanvasRenderer(drawFn, opts = {}) {
  let canvas = null, ctx = null;
  return { kind: 'canvas',
    mount(target) { canvas = target; ctx = canvas?.getContext?.('2d') ?? null; },
    render(state) { if (!ctx) return;
      const dpr = Math.min(opts.dpr ?? 1, 2);
      drawFn(ctx, state, { width: canvas.width / dpr, height: canvas.height / dpr, dpr }); },
    resize(w, h) { if (!canvas) return; const dpr = Math.min(opts.dpr ?? 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx?.setTransform?.(dpr, 0, 0, dpr, 0, 0); },
    dispose() { canvas = null; ctx = null; } };
}
