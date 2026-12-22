// VERI render item web:restaurant-menu（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'restaurant-menu';
export const entry =
/*ENTRY-BEGIN*/{
    label: '餐廳菜單點餐', variants: ['standard', 'compact', 'group-buy', 'group-buy-compact'],
    slots: ['title', 'note', 'mode', 'endpoint', 'items'],
    defaults: { title: '今日菜單', note: '示範菜單與價格：出貨前換真實品項、價格與接單方式；無圖時顯示誠實佔位磚，不假裝照片。', mode: 'browse', endpoint: '', items: [
      { name: '招牌牛肉麵', category: '主食', price: 220, detail: '半筋半肉、手工麵', tags: '微辣', image: '', imageAlt: '', status: 'available', compareAt: 260, groupCap: 20, groupJoined: 12, groupPeople: 10, groupDeadline: '12/25 23:59', groupState: 'open' },
      { name: '季節時蔬拌飯', category: '主食', price: 180, detail: '當季蔬菜與溫泉蛋', tags: '素', image: '', imageAlt: '', status: 'available', groupCap: 15, groupJoined: 6, groupPeople: 5, groupDeadline: '12/25 23:59', groupState: 'open' },
      { name: '酥炸雞翅', category: '小菜', price: 140, detail: '六隻，附檸檬與胡椒鹽', tags: '限量', image: '', imageAlt: '', status: 'available', groupCap: 30, groupJoined: 24, groupPeople: 18, groupDeadline: '12/25 23:59', groupState: 'open' },
      { name: '涼拌小黃瓜', category: '小菜', price: 80, detail: '蒜香微辣', tags: '素', image: '', imageAlt: '', status: 'soldout', groupCap: 20, groupJoined: 20, groupPeople: 16, groupDeadline: '12/25 23:59', groupState: 'open' },
      { name: '冬瓜檸檬茶', category: '飲品', price: 60, detail: '甜度冰量可調', tags: '推薦', image: '', imageAlt: '', status: 'available', groupCap: 40, groupJoined: 10, groupPeople: 8, groupDeadline: '12/25 23:59', groupState: 'open' }] },
    // RESEARCH 無圖菜單 A 過關（2026-12-21）：分類分組不裝盒、菜名—點線—價格成欄、
    // 標籤雙編碼移說明行、售完無 stepper；手機點餐主次＝圖片輔助＋數量數字與 +− 醒目。
    render: (s, x) => {
      const items = x.items ?? [];
      // V16 團購卡片（2026-12-22 使用者評卡片A/B+V16 過關）：歸點菜/下單面，
      // group-buy=卡片A資訊卡（圖上文下4:3、桌機4欄/手機2欄）、
      // group-buy-compact=卡片B緊湊橫卡（左圖96/手機84、桌機2欄/手機1欄）。
      // 進度與數字同真值、到上限轉已滿收 stepper、一卡一徽章、截止寫真日期不自創倒數。
      if (s.variant === 'group-buy' || s.variant === 'group-buy-compact') {
        const compact = s.variant === 'group-buy-compact';
        const label = { open: '進行中', wait: '未開始', full: '已滿', closed: '已截止' };
        const card = (it, i) => {
          const cap = Math.max(0, Math.floor(Number(it.groupCap) || 0));
          const base = Math.max(0, Math.floor(Number(it.groupJoined) || 0));
          const joined = cap ? Math.min(cap, base) : base;
          const remain = cap ? cap - joined : 0;
          const pct = cap ? Math.round(joined / cap * 100) : 0;
          const people = Math.max(0, Math.floor(Number(it.groupPeople) || 0));
          let state = ['wait', 'closed'].includes(it.groupState) ? it.groupState
            : (cap && joined >= cap ? 'full' : 'open');
          if (it.status === 'soldout' && state === 'open') state = 'soldout';
          const compareAt = Math.max(0, Number(it.compareAt) || 0);
          const badge = state !== 'open'
            ? `<span class="group-badge is-${state}">${state === 'soldout' ? '已售完' : label[state]}</span>`
            : compareAt > Number(it.price)
              ? `<span class="group-badge is-sale">-${Math.round((1 - Number(it.price) / compareAt) * 100)}%</span>` : '';
          const media = `<div class="group-media">`
            + (it.image
              ? `<img class="group-thumb" src="${esc(it.image)}" alt="${esc(it.imageAlt)}" loading="lazy" decoding="async">`
              : `<span class="group-thumb group-thumb-empty" aria-hidden="true"><i>${esc(String(it.name ?? '').slice(0, 1))}</i><small>示意</small></span>`)
            + badge + `</div>`;
          const deadline = it.groupDeadline
            ? (state === 'wait' ? `${esc(it.groupDeadline)} 開放`
              : state === 'closed' ? `已於 ${esc(it.groupDeadline)} 截止`
              : state === 'full' ? '已達上限，可候補' : `截止 ${esc(it.groupDeadline)}`)
            : { open: '', wait: '尚未開放', full: '已達上限，可候補', closed: '已截止', soldout: '已售完' }[state];
          const prog = `<div class="group-prog${pct >= 80 && state === 'open' ? ' hot' : ''}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(it.name)} 團購進度"><i style="transform:scaleX(${pct / 100})"></i></div>`
            + `<p class="group-nums" data-group-nums>已訂 ${joined}／上限 ${cap}・剩 ${remain}・跟團 ${people} 人・${pct}%</p>`;
          const price = `<span class="group-price">${money(it.price)}`
            + (compareAt > Number(it.price) ? `<span class="group-compare">${money(compareAt)}</span><span class="group-off">省 ${Math.round((1 - Number(it.price) / compareAt) * 100)}%</span>` : '')
            + `</span>`;
          const action = state === 'open'
            ? stepperHtml({ name: it.name })
            : `<span class="group-state-txt">${{ wait: '尚未開放', full: '已滿額', closed: '已截止', soldout: '已售完' }[state]}</span>`;
          const attrs = `data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + (it.detail ?? '') + ' ' + it.category)}" data-name="${esc(it.name)}" data-price="${Number(it.price)}" data-group-cap="${cap}" data-group-joined="${base}" data-group-people="${people}" data-group-state="${state}"`;
          if (compact) return `<article class="menu-item group-card group-card-b${state === 'full' || state === 'closed' || state === 'soldout' ? ' is-off' : ''}" ${attrs}>`
            + media
            + `<div class="group-body"><div class="group-top"><b>${esc(it.name)}</b>${state === 'open' ? '<span class="group-chip">進行中</span>' : ''}</div>`
            + prog
            + `<div class="group-foot">${price}${action}</div>`
            + (deadline ? `<p class="group-deadline">${deadline}</p>` : '')
            + `</div></article>`;
          return `<article class="menu-item group-card group-card-a${state === 'full' || state === 'closed' || state === 'soldout' ? ' is-off' : ''}" ${attrs}>`
            + media
            + `<b class="group-name">${esc(it.name)}</b>${price}` + prog
            + (deadline ? `<p class="group-deadline">${deadline}</p>` : '')
            + `<div class="group-foot"><span class="group-nums">${esc(it.category)}</span>${action}</div></article>`;
        };
        return `<section class="sec menu-sec group-sec" id="${s.id}" data-wfs-menu data-mode="ordering" data-endpoint="${esc(x.endpoint || '')}">`
          + `<div class="menu-head"><h2>${esc(x.title)}</h2></div>`
          + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
          + `<div class="${compact ? 'group-grid-b' : 'group-grid-a'}">${items.map(card).join('')}</div>`
          + `<div class="menu-bar"><p class="menu-summary" aria-live="polite">尚未點餐</p>`
          + `<button type="button" class="cta cta-inline menu-order" disabled>送出點餐</button></div>`
          + `<p class="menu-status note" role="status" aria-live="polite">${x.endpoint ? '選好後送出，店家確認後成立。' : '示範模式：點餐不會真的送出或扣款。'}</p></section>`;
      }
      const mode = x.mode === 'ordering' ? 'ordering' : 'browse';
      const cats = [...new Set(items.map(it => it.category))];
      const mark = t => /素/.test(t) ? '●' : /辣/.test(t) ? '▲' : /限量|限/.test(t) ? '■' : '○';
      const tags = it => String(it.tags ?? '').split(/[,、\s]+/).filter(Boolean)
        .map(t => `<span class="menu-tag"><i aria-hidden="true">${mark(t)}</i>${esc(t)}</span>`).join('');
      const item = (it, i) => `<li class="menu-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.detail + ' ' + it.category + ' ' + (it.tags ?? ''))}" data-name="${esc(it.name)}" data-price="${Number(it.price)}">`
        + (it.image
          ? `<img class="menu-thumb" src="${esc(it.image)}" alt="${esc(it.imageAlt)}" width="72" height="72" loading="lazy" decoding="async">`
          : `<span class="menu-thumb menu-thumb-empty" aria-hidden="true"><i>${esc(String(it.name ?? '').slice(0, 1))}</i><small>${String(i + 1).padStart(2, '0')}</small></span>`)
        + `<div class="menu-body"><div class="menu-line"><b>${esc(it.name)}</b><span class="menu-leader" aria-hidden="true"></span>`
        + `<span class="menu-price"><small>NT$</small> ${Number(it.price).toLocaleString('zh-TW')}</span></div>`
        + `<p class="menu-detail">${esc(it.detail)}${tags(it) ? `<span class="menu-tags">${tags(it)}</span>` : ''}</p>`
        + `<div class="menu-actions">`
        + (it.status === 'soldout' ? `<span class="menu-state">已售完</span>`
          : stepperHtml({ name: it.name }))
        + `</div></div></li>`;
      return `<section class="sec menu-sec" id="${s.id}" data-wfs-menu data-mode="${mode}" data-endpoint="${esc(x.endpoint || '')}">`
        + `<div class="menu-head"><h2>${esc(x.title)}</h2>`
        + `<button type="button" class="menu-mode-toggle" aria-pressed="${mode === 'ordering'}">${mode === 'ordering' ? '看菜單' : '點餐模式'}</button></div>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<div class="menu-groups">${list(cats, cat => {
            const rows = items.map((it, i) => [it, i]).filter(([it]) => it.category === cat);
            return `<div class="menu-group"><h3 class="menu-cat"><span>${esc(cat)}</span><small>${rows.length} 道</small></h3>`
              + `<ul class="menu-list">${rows.map(([it, i]) => item(it, i)).join('')}</ul></div>`;
          })}</div>`
        + `<div class="menu-bar"><p class="menu-summary" aria-live="polite">尚未點餐</p>`
        + `<button type="button" class="cta cta-inline menu-order" disabled>送出點餐</button></div>`
        + `<p class="menu-status note" role="status" aria-live="polite">${x.endpoint ? '選好餐點後送出，店家確認後成立。' : '示範模式：點餐不會真的送出或扣款。'}</p></section>`;
    }
  }/*ENTRY-END*/;
