// VERI render item web:settings-panel（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'settings-panel';
export const entry =
/*ENTRY-BEGIN*/{
    label: '設定與偏好', variants: ['standard'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"group":"通知","label":"訂單成立通知","detail":"核銷完成後寄信通知，預設開啟","control":"switch","value":"on","modified":"no"},{"group":"通知","label":"group-buy提醒","detail":"新團上架時通知，預設關閉","control":"switch","value":"off","modified":"yes"},{"group":"顯示","label":"列表密度","detail":"疏／中／密三檔互斥","control":"segmented","value":"中","modified":"no"},{"group":"顯示","label":"深色模式","detail":"跟隨系統或手動切換","control":"segmented","value":"跟隨系統","modified":"no"},{"group":"帳號","label":"刪除帳號","detail":"刪除後訂單紀錄保留 30 天，逾期無法回復","control":"danger","value":"刪除","modified":"no"}],"note":"示範設定：switch 即時生效、segmented 互斥全貌、危險操作獨立分組；未接後端不儲存。","title":"設定"},
    render: (s, x) => { let g = ''; return `<section class="sec settings-sec" id="${s.id}"><h2>${esc(x.title)}</h2><div class="settings-list">${list(x.items, it => (it.group !== g ? `<h3 class="settings-group">${esc(g = it.group)}</h3>` : '')
      + `<div class="settings-row${it.control === 'danger' ? ' is-danger' : ''}"><div class="settings-main"><b>${esc(it.label)}${it.modified === 'yes' ? '<i class="settings-dot" aria-label="已修改"></i>' : ''}</b><small>${esc(it.detail)}</small></div>`
      + (it.control === 'switch' ? `<button type="button" class="wfs-switch" role="switch" aria-checked="${it.value === 'on'}" aria-label="${esc(it.label)}"><i></i></button>`
        : it.control === 'segmented' ? `<span class="settings-seg" role="group" aria-label="${esc(it.label)}">${['疏','中','密'].includes(it.value) ? list(['疏','中','密'], o => `<button type="button" aria-pressed="${o === it.value}">${o}</button>`) : list(['跟隨系統','淺色','深色'], o => `<button type="button" aria-pressed="${o === it.value}">${o}</button>`)}</span>`
        : `<button type="button" class="settings-danger-btn">${esc(it.value)}</button>`) + '</div>')}</div><p class="note">${esc(x.note)}</p></section>`; }
  }/*ENTRY-END*/;
