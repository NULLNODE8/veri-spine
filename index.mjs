// VERI 共用骨架層統一入口（Veritate，three consumers骨架獨立、NAMING 命名）
// Web / scene / effects consumers 都從這裡拿白模型定義（合約 v2，582 筆全欄齊）；渲染各自實作。
// 舊名 shared-skeletons 別名保留。
export * from './definitions.mjs';
export { CONTRACT_VERSION, CONTRACT_FIELDS, TOKEN_KEYS, CAPACITY_AXES, validateDefinition, validateDefinitions, validateUsage, validateUsageDetailed } from './contract.mjs';
export { CAPACITY_SAMPLES, CAPACITY_MEASURED, enrichCapacity } from './capacity.mjs';
export { REGISTRY, registryList, getComponent, registrySummary } from './web/registry.mjs';
export { RENDER_REFINED, TOKEN_MAP, CAPACITY_CHECKS, GRAPHIC_SLOTS, ICON_DEDUP, RESEARCH_UNMAPPED, CALIBRATION_EXTRA_STATS, whiteMoreByKey } from './calibration-white-more.mjs';
export { SKELETONS, EFFECTS, TRIGGER_KINDS } from './render/skeletons.mjs';
export { SKELETON_SPEC, validateSkeletonSpec, routeMonthVariant, exampleScene } from './scene/skeleton-lib.mjs';
export const VERI_VERSION = '2.0.0';
export const SHARED_SKELETONS_VERSION = VERI_VERSION; // 舊名別名，不回收
