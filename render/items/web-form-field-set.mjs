// VERI render item web:form-field-set（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'form-field-set';
export const entry =
/*ENTRY-BEGIN*/{
    label: '表單欄位組', slots: ['title', 'submitLabel', 'fields'],
    defaults: { title: '聯絡資料', submitLabel: '送出',
      fields: [{ label: '姓名', type: 'text', required: 'yes', placeholder: '王小明', hint: '必填' },
        { label: '手機', type: 'tel', required: 'yes', placeholder: '0912345678', hint: '出貨通知用' },
        { label: '信箱', type: 'email', required: 'no', placeholder: 'you@example.com', hint: '寄收據用' }] },
    render: (s, x) => `<section class="sec cb-root cb-form-sec" id="${s.id}"><h2>${escC(x.title)}</h2>`
      + `<form data-cb-form naminglidate>`
      + listC(x.fields, (f, i) => `<label class="cb-field"><span>${escC(f.label)}${f.required === 'yes' ? '（必填）' : ''}</span>`
        + `<input name="f${i}" type="${escC(f.type || 'text')}" placeholder="${escC(f.placeholder)}" data-required="${f.required === 'yes' ? '1' : ''}" data-kind="${escC(f.type || 'text')}">`
        + (f.hint ? `<small class="cb-small">${escC(f.hint)}</small>` : '')
        + `<small class="cb-error" data-cb-error hidden></small></label>`)
      + `<button type="submit" class="cb-cta">${escC(x.submitLabel)}</button>`
      + `<p class="cb-small" data-cb-form-status></p></form></section>`
  }/*ENTRY-END*/;
