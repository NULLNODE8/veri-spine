// input-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { INPUT_NODE, FORM_NODE } from '../web/input-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const INPUT_TOKEN_THEMES = {
  '冷石灰森林綠': { '--input-bg': '#ffffff', '--input-ink': '#1d2420',
    '--input-muted': '#55615a', '--input-accent': '#2e5c3f', '--input-radius': '8px',
    '--input-border': '#b9beb2', '--input-error': '#b3261e', '--input-field-bg': '#f4f5f1' },
  '湖青磚紅': { '--input-bg': '#fffdf8', '--input-ink': '#1e2a2b',
    '--input-muted': '#5d6b6c', '--input-accent': '#a75154', '--input-radius': '8px',
    '--input-border': '#cfc6b4', '--input-error': '#b3261e', '--input-field-bg': '#fffdf8' },
};
export const inputTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* ---------- 渲染：同一節點組 variant ---------- */
const TEXT_TYPES = ['text', 'email', 'tel', 'password', 'url'];
let uidSeq = 0;

function labelHtml(field, id, { legend = false } = {}) {
  const mark = field.required
    ? '<span class="input-required" aria-hidden="true"> *</span>'
    : '<span class="input-optional">（選填）</span>';
  const inner = `${esc(field.label ?? '')}${mark}`;
  return legend
    ? `<legend class="input-label" data-node="input.label">${inner}</legend>`
    : `<label class="input-label" data-node="input.label" for="${id}">${inner}</label>`;
}

function footHtml(field, id, state) {
  const bits = [];
  if (state === 'error' && field.error)
    bits.push(`<p class="input-error" data-node="input.error" id="${id}-error">`
      + `<span aria-hidden="true">✗</span> ${esc(field.error)}</p>`);
  else if (state === 'success')
    bits.push(`<p class="input-helper is-success" data-node="input.helper" id="${id}-helper">`
      + `<span aria-hidden="true">✓</span> ${esc(field.helper ?? '格式正確')}</p>`);
  else if (field.helper)
    bits.push(`<p class="input-helper" data-node="input.helper" id="${id}-helper">${esc(field.helper)}</p>`);
  if (field.maxLength != null) {
    const n = String(field.value ?? '').length;
    bits.push(`<p class="input-counter${n > field.maxLength ? ' is-over' : ''}"`
      + ` data-node="input.counter">${n}/${field.maxLength}</p>`);
  }
  return bits.length ? `<div class="input-foot">${bits.join('')}</div>` : '';
}

const describedBy = (field, id, state) =>
  state === 'error' && field.error ? `${id}-error`
  : (field.helper || state === 'success') ? `${id}-helper` : '';

function affixHtml(field, variant, state) {
  const prefix = variant === 'search'
    ? '<span class="input-prefix" data-node="input.prefix" aria-hidden="true">⌕</span>'
    : field.prefix
      ? `<span class="input-prefix" data-node="input.prefix" aria-hidden="true">${esc(field.prefix)}</span>` : '';
  const suffixBits = [];
  if (state === 'loading')
    suffixBits.push('<span class="input-suffix-text">驗證中…</span>');
  else if (state === 'success')
    suffixBits.push('<span class="input-suffix-text" aria-hidden="true">✓</span>');
  if (field.suffix) suffixBits.push(`<span class="input-suffix-text">${esc(field.suffix)}</span>`);
  // 清除鈕：有值且非 disabled/readonly 才出現（E2 Ant）；suffix ≤2 件（E4，超量截斷）
  if ((variant === 'search' || field.clearable) && field.value
      && state !== 'disabled' && state !== 'readonly')
    suffixBits.push(`<button type="button" class="input-suffix-btn" data-event="clear"`
      + ` aria-label="清除${esc(field.label ?? '')}">✕</button>`);
  if (field.type === 'password' && state !== 'disabled')
    suffixBits.push(`<button type="button" class="input-suffix-btn" data-event="toggle-visibility"`
      + ` aria-label="顯示或隱藏密碼">顯示</button>`);
  const suffix = suffixBits.length
    ? `<span class="input-suffix" data-node="input.suffix">${suffixBits.slice(0, 2).join('')}</span>` : '';
  return { prefix, suffix };
}

export function renderInput(field = {}, { variant = 'text', state = 'default' } = {}) {
  if (!INPUT_NODE.variants.includes(variant))
    throw new Error(`input variant「${variant}」不在白模型（${INPUT_NODE.variants.join('/')}），先入庫註冊再用`);
  if (!field.label) throw new Error('input label 必填（E2 M3/GOV.UK），placeholder 不代替 label');
  const id = field.id ?? `input-${++uidSeq}`;
  const name = field.name ?? id;
  const disabled = state === 'disabled' ? ' disabled' : '';
  const readonly = state === 'readonly' ? ' readonly' : '';
  const required = field.required ? ' required' : '';
  const invalid = state === 'error' ? ' aria-invalid="true"' : '';
  const desc = describedBy(field, id, state);
  const described = desc ? ` aria-describedby="${desc}"` : '';
  const busy = state === 'loading' ? ' aria-busy="true"' : '';
  const wrap = (inner, { legend = false } = {}) =>
    `<div class="input-node is-${variant} is-${state}" data-node="input" data-variant="${variant}"`
    + ` data-state="${state}">${labelHtml(field, id, { legend })}${inner}`
    + `${footHtml(field, id, state)}</div>`;

  if (variant === 'checkbox' || variant === 'radio') {
    // 選項上限 radio ≤6（E2 APG 約 >6 改 select）/checkbox ≤8（E4），超量截斷不擴寫
    const cap = variant === 'radio' ? 6 : 8;
    const options = (field.options ?? []).slice(0, cap);
    const checked = new Set([].concat(field.value ?? []));
    const rows = options.map((o, i) => {
      const oid = `${id}-${i}`;
      return `<label class="input-choice" for="${oid}">`
        + `<input type="${variant}" id="${oid}" name="${esc(name)}" value="${esc(o.value ?? o)}"`
        + `${checked.has(o.value ?? o) ? ' checked' : ''}${disabled}${required}>`
        + `<span>${esc(o.label ?? o)}</span></label>`;
    }).join('');
    // legend 必須是 fieldset 子元素（E2 APG），故 choice 型 fieldset 包 label 槽
    return `<div class="input-node is-${variant} is-${state}" data-node="input" data-variant="${variant}"`
      + ` data-state="${state}"><fieldset class="input-control is-choice" data-node="input.control"`
      + `${invalid}${described}>${labelHtml(field, id, { legend: true })}${rows}</fieldset>`
      + `${footHtml(field, id, state)}</div>`;
  }
  if (variant === 'switch') {
    // switch 即時生效（E2 APG）：原生 checkbox＋role=switch，標籤不隨狀態變
    const on = field.value === true || field.value === 'on';
    return wrap(`<label class="input-switch-row" data-node="input.control">`
      + `<input type="checkbox" role="switch" id="${id}" name="${esc(name)}"`
      + `${on ? ' checked' : ''}${disabled} data-event="change">`
      + `<span class="input-switch-track" aria-hidden="true"></span>`
      + `<span class="input-switch-text">${esc(field.switchLabel ?? (on ? '開啟' : '關閉'))}</span></label>`);
  }
  const { prefix, suffix } = affixHtml(field, variant, state);
  let control;
  if (variant === 'textarea') {
    control = `<textarea class="input-field" id="${id}" name="${esc(name)}" rows="${field.rows ?? 3}"`
      + ` placeholder="${esc(field.placeholder ?? '')}"${disabled}${readonly}${required}${invalid}${described}${busy}`
      + `${field.maxLength != null ? ` maxlength="${field.maxLength}"` : ''}>${esc(field.value ?? '')}</textarea>`;
  } else if (variant === 'select') {
    const opts = (field.options ?? []).map(o =>
      `<option value="${esc(o.value ?? o)}"${(o.value ?? o) === field.value ? ' selected' : ''}>`
      + `${esc(o.label ?? o)}</option>`).join('');
    control = `<select class="input-field" id="${id}" name="${esc(name)}"`
      + `${disabled}${required}${invalid}${described}${busy}>${opts}</select>`;
  } else {
    const type = variant === 'search' ? 'search'
      : variant === 'file' ? 'file'
      : variant === 'number' ? 'number'
      : TEXT_TYPES.includes(field.type) ? field.type : 'text';
    const stepper = variant === 'number' && state !== 'disabled' && state !== 'readonly'
      ? `<span class="input-stepper"><button type="button" data-event="step" data-delta="-1"`
        + ` aria-label="減少${esc(field.label)}">−</button>`
        + `<button type="button" data-event="step" data-delta="1"`
        + ` aria-label="增加${esc(field.label)}">＋</button></span>` : '';
    control = `${prefix}<input class="input-field" type="${type}" id="${id}" name="${esc(name)}"`
      + (variant === 'file' ? ` accept="${esc(field.accept ?? '')}"`
        : ` value="${esc(field.value ?? '')}" placeholder="${esc(field.placeholder ?? '')}"`)
      + `${variant === 'number' ? ' inputmode="numeric"' : ''}`
      + `${field.min != null ? ` min="${field.min}"` : ''}${field.max != null ? ` max="${field.max}"` : ''}`
      + `${field.step != null ? ` step="${field.step}"` : ''}`
      + `${field.autocomplete ? ` autocomplete="${esc(field.autocomplete)}"` : ''}`
      + `${field.maxLength != null ? ` maxlength="${field.maxLength}"` : ''}`
      + `${disabled}${readonly}${required}${invalid}${described}${busy}>${suffix}${stepper}`;
    return wrap(`<div class="input-control" data-node="input.control">${control}</div>`);
  }
  return wrap(`<div class="input-control" data-node="input.control">${prefix}${control}${suffix}</div>`);
}

export function renderForm(form = {}, { variant = 'standard', state = 'idle' } = {}) {
  if (!FORM_NODE.variants.includes(variant))
    throw new Error(`form variant「${variant}」不在白模型（${FORM_NODE.variants.join('/')}），先入庫註冊再用`);
  // 無 id 欄位補穩定 id，錯誤彙總錨點才指得到欄位（不改呼叫端物件）
  let seq = 0;
  const withId = f => (f.id ? f : { ...f, id: `form-field-${++seq}` });
  form = { ...form,
    fields: (form.fields ?? []).map(withId),
    groups: (form.groups ?? []).map(g => ({ ...g, fields: (g.fields ?? []).map(withId) })),
    steps: (form.steps ?? []).map(s => ({ ...s, fields: (s.fields ?? []).map(withId) })) };
  const fieldHtml = f => renderInput(f, {
    variant: f.variant ?? 'text',
    state: f.error ? 'error' : (f.state ?? 'default'),
  });
  const header = variant === 'inline' ? ''
    : `<div class="form-header" data-node="form.header">`
      + (form.title ? `<h3>${esc(form.title)}</h3>` : '')
      + (form.note ? `<p>${esc(form.note)}</p>` : '')
      + (variant === 'steps' && form.steps?.length
        ? `<p class="form-progress">第 ${(form.currentStep ?? 0) + 1} 步，共 ${Math.min(form.steps.length, 4)} 步`
          + `：${esc(form.steps[form.currentStep ?? 0]?.title ?? '')}</p>` : '')
      + '</div>';
  let fields;
  if (variant === 'grouped') {
    // 分組 ≤6 組（E4）、總欄 ≤12（STYLE 24 分組檔，E4），超量截斷不擴寫
    let left = 12;
    fields = (form.groups ?? []).slice(0, 6).map(g => {
      const fs = (g.fields ?? []).slice(0, Math.max(left, 0));
      left -= fs.length;
      return `<fieldset class="form-group" data-node="form.group">`
        + `<legend>${esc(g.title ?? '')}</legend>${fs.map(fieldHtml).join('')}</fieldset>`;
    }).join('');
  } else if (variant === 'steps') {
    // 步數 ≤4、每步 ≤4 欄（STYLE 24，E4）；只渲染目前步，回上一步不清空由呼叫端保值
    const step = (form.steps ?? [])[form.currentStep ?? 0] ?? { fields: form.fields ?? [] };
    fields = `<div class="form-group" data-node="form.group">`
      + (step.fields ?? []).slice(0, 4).map(fieldHtml).join('') + '</div>';
  } else {
    // standard ≤6 欄（E3 form-field-set gate）、inline ≤2 欄（E4）
    const cap = variant === 'inline' ? 2 : 6;
    fields = (form.fields ?? []).slice(0, cap).map(fieldHtml).join('');
  }
  const errorFields = [...(form.fields ?? []),
    ...(form.groups ?? []).flatMap(g => g.fields ?? []),
    ...(form.steps ?? []).flatMap(s => s.fields ?? [])].filter(f => f.error);
  const status = state === 'invalid' && errorFields.length
    ? `<div class="form-status is-invalid" data-node="form.status" role="alert">`
      + `<p>有 ${errorFields.length} 個欄位需要修正：</p><ul>`
      + errorFields.map(f => `<li><a href="#${esc(f.id ?? '')}">${esc(f.label)}：${esc(f.error)}</a></li>`).join('')
      + '</ul></div>'
    : state === 'success'
      ? `<div class="form-status is-success" data-node="form.status" role="status">`
        + `<p>${esc(form.successMsg ?? '已送出')}</p></div>`
      : state === 'error'
        ? `<div class="form-status is-error" data-node="form.status" role="alert">`
          + `<p>${esc(form.errorMsg ?? '送出失敗，請檢查網路後再試一次')}</p></div>`
        : state === 'no-endpoint'
          ? `<div class="form-status" data-node="form.status">`
            + '<p>示範表單：未設 endpoint，不會真的送出資料。</p></div>' : '';
  const submitting = state === 'submitting';
  const actions = `<div class="form-actions" data-node="form.actions">`
    + `<button type="submit" class="form-submit" data-event="submit"${submitting ? ' disabled aria-busy="true"' : ''}>`
    + `${esc(submitting ? '送出中…' : (form.submitLabel ?? '送出'))}</button>`
    + (form.secondaryActions ?? []).slice(0, 2).map(a =>
      `<button type="button" class="form-secondary" data-event="action" data-action="${esc(a.id ?? a)}">`
      + `${esc(a.label ?? a)}</button>`).join('') + '</div>';
  return `<form class="form-node is-${variant}" data-node="form" data-variant="${variant}" data-state="${state}" naminglidate>`
    + header + status
    + `<div class="form-fields" data-node="form.fields">${fields}</div>`
    + actions + '</form>';
}

export const INPUT_CSS = `
.input-node{display:flex;flex-direction:column;gap:5px;color:var(--input-ink,#1d2420)}
.input-label{font-size:13px;font-weight:700}
.input-optional{font-weight:400;color:var(--input-muted,#666)}
.input-required{color:var(--input-error,#b3261e)}
.input-control{display:flex;align-items:center;gap:8px;min-height:48px;padding:0 12px;
 background:var(--input-bg,#fff);border:1px solid var(--input-border,#bbb);
 border-radius:var(--input-radius,8px)}
.input-control:focus-within{outline:3px solid var(--input-accent,#2e5c3f);outline-offset:1px}
.input-node.is-error .input-control{border-color:var(--input-error,#b3261e);border-width:2px}
.input-node.is-disabled{opacity:.55}
.input-node.is-readonly .input-control{background:var(--input-field-bg,#f4f5f1)}
.input-field{flex:1;min-width:0;min-height:44px;border:0;background:transparent;
 font-size:16px;color:var(--input-ink,#1d2420);padding:0}
.input-field:focus{outline:none}
textarea.input-field{padding:12px 0;resize:vertical;line-height:1.6}
.input-prefix,.input-suffix-text{font-size:16px;color:var(--input-muted,#666);flex:none}
.input-suffix{display:inline-flex;align-items:center;gap:4px;flex:none}
.input-suffix-btn{min-width:44px;min-height:44px;border:0;background:transparent;cursor:pointer;
 font-size:13px;color:var(--input-accent,#2e5c3f);padding:0 8px}
.input-stepper{display:inline-flex;gap:4px;flex:none}
.input-stepper button{width:44px;height:44px;border-radius:50%;font-size:16px;cursor:pointer;
 border:1px solid var(--input-border,#bbb);background:var(--input-bg,#fff);color:var(--input-ink,#1d2420)}
.input-foot{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.input-helper,.input-error{font-size:13px;margin:0;line-height:1.6}
.input-helper{color:var(--input-muted,#666)}
.input-helper.is-success{color:var(--input-accent,#2e5c3f);font-weight:700}
.input-error{color:var(--input-error,#b3261e);font-weight:700}
.input-counter{font-size:13px;color:var(--input-muted,#666);margin:0 0 0 auto;flex:none}
.input-counter.is-over{color:var(--input-error,#b3261e);font-weight:700}
.input-control.is-choice{flex-direction:column;align-items:stretch;gap:0;padding:0;margin:0;
 border:0;background:transparent;min-height:0}
.input-control.is-choice legend{padding:0;margin-bottom:4px}
.input-choice{display:flex;align-items:center;gap:10px;min-height:44px;font-size:16px;cursor:pointer}
.input-choice input{width:20px;height:20px;flex:none;accent-color:var(--input-accent,#2e5c3f)}
.input-switch-row{display:flex;align-items:center;gap:12px;min-height:48px;cursor:pointer}
.input-switch-row input{position:absolute;opacity:0;width:44px;height:44px;margin:0;cursor:pointer}
.input-switch-track{width:52px;height:32px;border-radius:999px;flex:none;position:relative;
 background:var(--input-border,#bbb)}
.input-switch-track::after{content:"";position:absolute;top:4px;left:4px;width:24px;height:24px;
 border-radius:50%;background:#fff}
.input-switch-row input:checked + .input-switch-track{background:var(--input-accent,#2e5c3f)}
.input-switch-row input:checked + .input-switch-track::after{left:24px}
.input-switch-row input:focus-visible + .input-switch-track{outline:3px solid var(--input-accent,#2e5c3f);outline-offset:2px}
.input-switch-row input:disabled + .input-switch-track{opacity:.5}
.input-switch-text{font-size:16px}
.form-node{display:flex;flex-direction:column;gap:16px;color:var(--input-ink,#1d2420);
 background:var(--input-field-bg,#f4f5f1);border:1px solid var(--input-border,#bbb);
 border-radius:12px;padding:20px}
.form-header h3{font-size:20px;margin:0 0 4px}
.form-header p{font-size:13px;color:var(--input-muted,#666);margin:0;line-height:1.6}
.form-header .form-progress{font-weight:700;color:var(--input-accent,#2e5c3f)}
.form-fields{display:flex;flex-direction:column;gap:12px}
.form-group{border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.form-group legend{font-size:16px;font-weight:700;padding:0;margin-bottom:4px}
.form-status{font-size:13px;line-height:1.6;border-radius:8px;padding:12px 16px;
 background:var(--input-bg,#fff);border:1px solid var(--input-border,#bbb)}
.form-status p{margin:0}
.form-status ul{margin:4px 0 0;padding-left:20px}
.form-status.is-invalid,.form-status.is-error{border-color:var(--input-error,#b3261e)}
.form-status.is-success{border-color:var(--input-accent,#2e5c3f);font-weight:700}
.form-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.form-submit{min-height:48px;padding:0 24px;border:0;border-radius:8px;cursor:pointer;
 background:var(--input-accent,#2e5c3f);color:#fff;font-size:16px;font-weight:700}
.form-submit:disabled{opacity:.55;cursor:default}
.form-secondary{min-height:44px;padding:0 16px;border-radius:8px;cursor:pointer;font-size:16px;
 border:1px solid var(--input-accent,#2e5c3f);color:var(--input-accent,#2e5c3f);background:transparent}
.form-node.is-inline{flex-direction:row;flex-wrap:wrap;align-items:flex-end}
.form-node.is-inline .form-status{flex-basis:100%}
.form-node.is-inline .form-fields{flex:1;min-width:0}
@media (max-width:640px){
 .form-node{padding:16px}
 .form-node.is-inline{flex-direction:column;align-items:stretch}
 .form-submit{width:100%}
}
`;
