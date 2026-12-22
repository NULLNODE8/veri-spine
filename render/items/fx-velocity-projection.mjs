// VERI render item fx:velocity-projection（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'velocity-projection';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'速度投影慣性', strength:3, defDuration:240, source:'fxliba:velocity-projection 核心候選（衰減.92/投影208ms）', wire:'velocity',
    params:[{key:'step',label:'吸附格',min:24,max:160,step:4,def:60,unit:'px'}],
    css:'.fx-velocity-projection{--fx-velocity-step:var(--p-step,60)} .fx-velocity-projection .tiles,.fx-velocity-projection .carousel-viewport{cursor:grab;touch-action:pan-y} .fx-velocity-projection.fx-dragging .tiles,.fx-velocity-projection.fx-dragging .carousel-viewport{cursor:grabbing}' }/*ENTRY-END*/;
