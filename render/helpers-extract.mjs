// VERI render helpers（extract，由 gen-items.mjs 自 skeletons-extract.mjs 原文切片生成）
// 專案抽白模型（2026-12-22）：COMMERCE/MEME/scene builder範例版抽9件，去個人化、容量鎖死、吃token。
// 來源實查：COMMERCE末五碼145/查單153/限量67、MEME貼紙26/字幕19/風格11、scene builder郵票51/獎140/時間軸12。
export const escE = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const listE = (a, fn) => (Array.isArray(a) ? a : []).map(fn).join('');
export const headE = (s, cls, title) => `<section class="sec cm-root ex-root ${cls}" id="${s.id}" data-component="${s.skeleton}"><h3>${escE(title)}</h3>`;
export const tmList=(s,x,arr,main,sub)=>headE(s,'ex-tm',x.title)+'<div class="ex-row">'+listE(arr,t=>`<button type="button" class="g52-item" data-ex-check aria-pressed="false"><b>${escE(main(t))}</b> <span class="cb-small">${escE(sub(t))}</span></button>`)+`</div><p class="cb-small" data-ex-status role="status">已處理 0／${(arr??[]).length}</p></section>`;
export const tmItems=(label,items)=>({label,slots:['title','items'],defaults:{title:label,items},render:(s,x)=>tmList(s,x,x.items,t=>t.label,t=>[t.meta,t.status].filter(Boolean).join('・'))});
export const jkPick=(label,items)=>({label,slots:['title','items'],defaults:{title:label,items},render:(s,x)=>headE(s,'ex-tm',x.title)+'<div class="ex-row">'+listE(x.items,(t,i)=>`<button type="button" class="cm-btn" data-ex-pick aria-pressed="${i===0}">${escE(t.label)}</button>`)+'</div><p class="cb-small" data-ex-status role="status"></p></section>'});
