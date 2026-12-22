// VERI render item fx:activity-ribbon-scrub（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'activity-ribbon-scrub';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'數據緞帶捲動游標', strength:2, defDuration:600, source:'fxliba:activity-ribbon-scrub 核心候選（數據來自 data-chart points 真值，游標吸附最近數據點不內插假造）', wire:'scrub-ribbon', scrub:true,
    css:'.fx-activity-ribbon-scrub{position:relative} .fx-activity-ribbon-scrub .wfs-ribbon-readout{display:flex;align-items:baseline;gap:10px;margin:2px 0 6px;font-variant-numeric:tabular-nums} .fx-activity-ribbon-scrub .wfs-ribbon-value{font-size:28px;font-weight:800;color:var(--structure);line-height:1.2} .fx-activity-ribbon-scrub .wfs-ribbon-label{font-size:14px;color:var(--muted);font-weight:700} .fx-activity-ribbon-scrub .wfs-ribbon-hair{position:absolute;width:2px;background:var(--accent);opacity:.75;pointer-events:none} .fx-activity-ribbon-scrub .wfs-ribbon-dot{position:absolute;width:10px;height:10px;border-radius:50%;background:var(--accent);transform:translate(-50%,-50%);pointer-events:none}' }/*ENTRY-END*/;
