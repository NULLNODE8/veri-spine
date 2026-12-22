// VERI 批3 污染 142 重寫定義（2026-12-22 使用者 18:02 解除擱置、直接重寫）
// 由 veri-batch3/src/build.mjs 從 node-v8-pollution/污染清單.json 生成，勿手改；改清單後重跑生成。
// 必拆 93：composes 組合登記（≥2 母），定義層不再複合；去污 49：去專案前綴、語意歸母。
// 主鍵 canonicalId／乾淨 id，舊 id 走 ALIAS_368 保行為；render 實作保留、renderRef 指舊實作。
export const REWRITE_STATS = {
  "total368": 368,
  "split": 93,
  "decouple": 49,
  "renameOnly": 176,
  "clean": 50,
  "rewritten": 142,
  "splitWeb": 27,
  "splitFx": 66,
  "decoupleWeb": 20,
  "decoupleFx": 29,
  "aliasCount": 368
};
export const REWRITE_142 = [
  {
    "legacyId": "narrative-boss-smite",
    "cleanId": "boss-smite",
    "canonicalId": "fx-qte.combat.boss-smite",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-combat",
    "level": "split",
    "pollutionType": "三特效複合＋專案污染",
    "composes": [
      "fx-qte",
      "fx-camera",
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "narrative-counter-parry",
    "cleanId": "counter-parry",
    "canonicalId": "fx-qte.combat.counter-parry",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-combat",
    "level": "split",
    "pollutionType": "三特效複合＋專案污染",
    "composes": [
      "fx-qte",
      "fx-spring",
      "fx-error"
    ]
  },
  {
    "legacyId": "sphere-galaxy-orbit-inertia",
    "cleanId": "galaxy-orbit-inertia",
    "canonicalId": "fx-magnet.gesture.galaxy-orbit-inertia",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-magnet",
    "variant": "fx-magnet-variant-gesture",
    "level": "split",
    "pollutionType": "三特效複合＋專案污染",
    "composes": [
      "fx-magnet",
      "fx-3d",
      "fx-spring"
    ]
  },
  {
    "legacyId": "sphere-pure-mode",
    "cleanId": "pure-mode",
    "canonicalId": "fx-hud.mode.pure-mode",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-mode",
    "level": "split",
    "pollutionType": "外殼模式誤入特效",
    "composes": [
      "shell",
      "fx-exit"
    ]
  },
  {
    "legacyId": "state-block",
    "cleanId": "state-block",
    "canonicalId": "feedback.state.state-block",
    "domain": "web",
    "kind": "骨架",
    "mother": "feedback",
    "variant": "feedback-variant-state",
    "level": "split",
    "pollutionType": "多狀態複合骨架",
    "composes": [
      "feedback",
      "fx-loading",
      "fx-error"
    ]
  },
  {
    "legacyId": "article-list",
    "cleanId": "article-list",
    "canonicalId": "card.list.article-list",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-list",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "layout"
    ]
  },
  {
    "legacyId": "back-to-top",
    "cleanId": "back-to-top",
    "canonicalId": "button.icon-only.back-to-top",
    "domain": "web",
    "kind": "骨架",
    "mother": "button",
    "variant": "button-variant-icon-only",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "button",
      "layout"
    ]
  },
  {
    "legacyId": "card-list",
    "cleanId": "list",
    "canonicalId": "card.list.list",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-list",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "layout"
    ]
  },
  {
    "legacyId": "checkout-steps",
    "cleanId": "checkout-steps",
    "canonicalId": "layout.steps.checkout-steps",
    "domain": "web",
    "kind": "骨架",
    "mother": "layout",
    "variant": "layout-variant-steps",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "layout",
      "progress",
      "form"
    ]
  },
  {
    "legacyId": "dietary-filter",
    "cleanId": "dietary-filter",
    "canonicalId": "search.with-filter.dietary-filter",
    "domain": "web",
    "kind": "骨架",
    "mother": "search",
    "variant": "search-variant-with-filter",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "search",
      "form"
    ]
  },
  {
    "legacyId": "filter-sidebar",
    "cleanId": "filter-sidebar",
    "canonicalId": "search.with-filter.filter-sidebar",
    "domain": "web",
    "kind": "骨架",
    "mother": "search",
    "variant": "search-variant-with-filter",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "search",
      "layout",
      "form"
    ]
  },
  {
    "legacyId": "hero-giant-type",
    "cleanId": "hero-giant-type",
    "canonicalId": "typography.display.hero-giant-type",
    "domain": "web",
    "kind": "骨架",
    "mother": "typography",
    "variant": "typography-variant-display",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "layout",
      "typography",
      "media"
    ]
  },
  {
    "legacyId": "member-center",
    "cleanId": "member-center",
    "canonicalId": "loyalty.member.member-center",
    "domain": "web",
    "kind": "骨架",
    "mother": "loyalty",
    "variant": "loyalty-variant-member",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "loyalty",
      "layout",
      "avatar"
    ]
  },
  {
    "legacyId": "menu-category-nav",
    "cleanId": "menu-category-nav",
    "canonicalId": "nav.tabs.menu-category-nav",
    "domain": "web",
    "kind": "骨架",
    "mother": "nav",
    "variant": "nav-variant-tabs",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "nav",
      "layout"
    ]
  },
  {
    "legacyId": "newsletter",
    "cleanId": "newsletter",
    "canonicalId": "form.inline.newsletter",
    "domain": "web",
    "kind": "骨架",
    "mother": "form",
    "variant": "form-variant-inline",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "form",
      "layout"
    ]
  },
  {
    "legacyId": "order-tracking",
    "cleanId": "order-tracking",
    "canonicalId": "list.order.order-tracking",
    "domain": "web",
    "kind": "骨架",
    "mother": "list",
    "variant": "list-variant-order",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "list",
      "progress"
    ]
  },
  {
    "legacyId": "page-toc",
    "cleanId": "page-toc",
    "canonicalId": "nav.sidebar.page-toc",
    "domain": "web",
    "kind": "骨架",
    "mother": "nav",
    "variant": "nav-variant-sidebar",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "nav",
      "layout"
    ]
  },
  {
    "legacyId": "price-range-filter",
    "cleanId": "price-range-filter",
    "canonicalId": "search.with-filter.price-range-filter",
    "domain": "web",
    "kind": "骨架",
    "mother": "search",
    "variant": "search-variant-with-filter",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "search",
      "checkout"
    ]
  },
  {
    "legacyId": "quick-view",
    "cleanId": "quick-view",
    "canonicalId": "card.product.quick-view",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-product",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "overlay",
      "catalog"
    ]
  },
  {
    "legacyId": "restaurant-menu",
    "cleanId": "restaurant-menu",
    "canonicalId": "card.list.restaurant-menu",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-list",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "layout"
    ]
  },
  {
    "legacyId": "room-booking",
    "cleanId": "room-booking",
    "canonicalId": "card.product.room-booking",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-product",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "layout"
    ]
  },
  {
    "legacyId": "search-suggest",
    "cleanId": "suggest",
    "canonicalId": "search.with-suggest.suggest",
    "domain": "web",
    "kind": "骨架",
    "mother": "search",
    "variant": "search-variant-with-suggest",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "search",
      "form"
    ]
  },
  {
    "legacyId": "shop-grid",
    "cleanId": "shop-grid",
    "canonicalId": "card.product.shop-grid",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-product",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "checkout",
      "overlay"
    ]
  },
  {
    "legacyId": "site-search",
    "cleanId": "site-search",
    "canonicalId": "search.simple.site-search",
    "domain": "web",
    "kind": "骨架",
    "mother": "search",
    "variant": "search-variant-simple",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "search",
      "form"
    ]
  },
  {
    "legacyId": "sticky-cta-bar",
    "cleanId": "sticky-cta-bar",
    "canonicalId": "button.primary.sticky-cta-bar",
    "domain": "web",
    "kind": "骨架",
    "mother": "button",
    "variant": "button-variant-primary",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "button",
      "layout"
    ]
  },
  {
    "legacyId": "wishlist-grid",
    "cleanId": "wishlist-grid",
    "canonicalId": "card.product.wishlist-grid",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-product",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "wall",
      "catalog"
    ]
  },
  {
    "legacyId": "works-list",
    "cleanId": "works-list",
    "canonicalId": "card.media.works-list",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-media",
    "level": "split",
    "pollutionType": "多骨架 1+1 複合",
    "composes": [
      "card",
      "layout"
    ]
  },
  {
    "legacyId": "narrative-chibi-cast",
    "cleanId": "chibi-cast",
    "canonicalId": "fx-frame-layout.frame.chibi-cast",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-frame-layout",
    "variant": "fx-frame-layout-variant-frame",
    "level": "split",
    "pollutionType": "多骨架＋特效＋專案污染",
    "composes": [
      "wall",
      "avatar",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "avatar-tooltip-tilt",
    "cleanId": "avatar-tooltip-tilt",
    "canonicalId": "fx-hover.lift.avatar-tooltip-tilt",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hover",
    "variant": "fx-hover-variant-lift",
    "level": "split",
    "pollutionType": "多骨架＋雙特效 1+1 污染",
    "composes": [
      "avatar",
      "popover",
      "fx-hover",
      "fx-3d"
    ]
  },
  {
    "legacyId": "sphere-card-formats",
    "cleanId": "card-formats",
    "canonicalId": "fx-frame-layout.frame.card-formats",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-frame-layout",
    "variant": "fx-frame-layout-variant-frame",
    "level": "split",
    "pollutionType": "骨架＋版型系統耦合",
    "composes": [
      "card",
      "fx-frame-layout"
    ]
  },
  {
    "legacyId": "card-stack-scroll",
    "cleanId": "card-stack-scroll",
    "canonicalId": "fx-scroll.parallax.card-stack-scroll",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-scroll",
    "variant": "fx-scroll-variant-parallax",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "card",
      "fx-scroll"
    ]
  },
  {
    "legacyId": "command-palette-enter",
    "cleanId": "command-palette-enter",
    "canonicalId": "fx-morph.panel.command-palette-enter",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-panel",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "command",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "delete-undo-pill",
    "cleanId": "delete-undo-pill",
    "canonicalId": "fx-indicator.action.delete-undo-pill",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-action",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "feedback",
      "button",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "eye-visibility-toggle",
    "cleanId": "eye-visibility-toggle",
    "canonicalId": "fx-indicator.action.eye-visibility-toggle",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-action",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "input",
      "fx-indicator"
    ]
  },
  {
    "legacyId": "grid-density-toggle",
    "cleanId": "grid-density-toggle",
    "canonicalId": "fx-morph.flip.grid-density-toggle",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-flip",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "layout",
      "fx-morph"
    ]
  },
  {
    "legacyId": "grid-waterfall-enter",
    "cleanId": "grid-waterfall-enter",
    "canonicalId": "fx-entrance.stagger.grid-waterfall-enter",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-entrance",
    "variant": "fx-entrance-variant-stagger",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "wall",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "hotspot-marker-info",
    "cleanId": "hotspot-marker-info",
    "canonicalId": "fx-indicator.action.hotspot-marker-info",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-action",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "popover",
      "badge",
      "fx-indicator"
    ]
  },
  {
    "legacyId": "image-luma-label",
    "cleanId": "image-luma-label",
    "canonicalId": "fx-palette.theme.image-luma-label",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-palette",
    "variant": "fx-palette-variant-theme",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "badge",
      "fx-palette"
    ]
  },
  {
    "legacyId": "panel-egg-fan-layout",
    "cleanId": "panel-egg-fan-layout",
    "canonicalId": "fx-frame-layout.frame.panel-egg-fan-layout",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-frame-layout",
    "variant": "fx-frame-layout-variant-frame",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "card",
      "fx-frame-layout",
      "fx-hover"
    ]
  },
  {
    "legacyId": "photo-reel",
    "cleanId": "photo-reel",
    "canonicalId": "fx-scroll.parallax.photo-reel",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-scroll",
    "variant": "fx-scroll-variant-parallax",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "media",
      "fx-scroll"
    ]
  },
  {
    "legacyId": "receipt-checkout",
    "cleanId": "receipt-checkout",
    "canonicalId": "checkout.summary.receipt-checkout",
    "domain": "web",
    "kind": "骨架",
    "mother": "checkout",
    "variant": "checkout-variant-summary",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "checkout",
      "fx-receipt"
    ]
  },
  {
    "legacyId": "route-progress-bar",
    "cleanId": "route-progress-bar",
    "canonicalId": "fx-loading.progress.route-progress-bar",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-loading",
    "variant": "fx-loading-variant-progress",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "progress",
      "fx-loading"
    ]
  },
  {
    "legacyId": "scroll-expand-media",
    "cleanId": "scroll-expand-media",
    "canonicalId": "fx-scroll.parallax.scroll-expand-media",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-scroll",
    "variant": "fx-scroll-variant-parallax",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "media",
      "fx-scroll",
      "fx-morph"
    ]
  },
  {
    "legacyId": "search-expand-icon",
    "cleanId": "search-expand-icon",
    "canonicalId": "fx-indicator.action.search-expand-icon",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-action",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "search",
      "fx-morph"
    ]
  },
  {
    "legacyId": "skeleton-screen",
    "cleanId": "skeleton-screen",
    "canonicalId": "fx-loading.skeleton.skeleton-screen",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-loading",
    "variant": "fx-loading-variant-skeleton",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "card",
      "fx-loading"
    ]
  },
  {
    "legacyId": "skeleton-shimmer",
    "cleanId": "skeleton-shimmer",
    "canonicalId": "fx-loading.skeleton.skeleton-shimmer",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-loading",
    "variant": "fx-loading-variant-skeleton",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "card",
      "fx-loading"
    ]
  },
  {
    "legacyId": "sticky-scoreboard",
    "cleanId": "sticky-scoreboard",
    "canonicalId": "fx-hud.scoreboard.sticky-scoreboard",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-scoreboard",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "widget",
      "fx-scroll"
    ]
  },
  {
    "legacyId": "tab-indicator",
    "cleanId": "tab-indicator",
    "canonicalId": "fx-indicator.glider.tab-indicator",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-glider",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "nav",
      "fx-indicator"
    ]
  },
  {
    "legacyId": "thermal-receipt",
    "cleanId": "thermal-receipt",
    "canonicalId": "fx-receipt.print.thermal-receipt",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-receipt",
    "variant": "fx-receipt-variant-print",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "checkout",
      "fx-receipt"
    ]
  },
  {
    "legacyId": "toast-rise",
    "cleanId": "toast-rise",
    "canonicalId": "fx-entrance.basic.toast-rise",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-entrance",
    "variant": "fx-entrance-variant-basic",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "feedback",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "toolbar-flip",
    "cleanId": "toolbar-flip",
    "canonicalId": "fx-morph.flip.toolbar-flip",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-flip",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "nav",
      "fx-morph"
    ]
  },
  {
    "legacyId": "watch-stack",
    "cleanId": "watch-stack",
    "canonicalId": "fx-scroll.parallax.watch-stack",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-scroll",
    "variant": "fx-scroll-variant-parallax",
    "level": "split",
    "pollutionType": "骨架＋特效 1+1 耦合",
    "composes": [
      "list",
      "fx-scroll"
    ]
  },
  {
    "legacyId": "awesome-intent-browse",
    "cleanId": "intent-browse",
    "canonicalId": "fx-camera.focus.intent-browse",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-camera",
    "variant": "fx-camera-variant-focus",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "search",
      "fx-camera"
    ]
  },
  {
    "legacyId": "narrative-caster-subtitle",
    "cleanId": "caster-subtitle",
    "canonicalId": "fx-typo-motion.caption.caster-subtitle",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "overlay",
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "narrative-event-dot-preview",
    "cleanId": "event-dot-preview",
    "canonicalId": "fx-indicator.glider.event-dot-preview",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-glider",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "popover",
      "fx-indicator"
    ]
  },
  {
    "legacyId": "narrative-hud-score",
    "cleanId": "hud-score",
    "canonicalId": "fx-hud.scoreboard.hud-score",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-scoreboard",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "widget",
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "narrative-player-quote",
    "cleanId": "player-quote",
    "canonicalId": "fx-typo-motion.caption.player-quote",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "chat",
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "team-winrate-line",
    "cleanId": "winrate-line",
    "canonicalId": "fx-hud.scoreboard.winrate-line",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-scoreboard",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "widget",
      "fx-data-morph"
    ]
  },
  {
    "legacyId": "x-fisheye-dock",
    "cleanId": "fisheye-dock",
    "canonicalId": "fx-morph.panel.fisheye-dock",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-panel",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "nav",
      "fx-morph",
      "fx-magnet"
    ]
  },
  {
    "legacyId": "x-receipt-eject",
    "cleanId": "receipt-eject",
    "canonicalId": "fx-receipt.print.receipt-eject",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-receipt",
    "variant": "fx-receipt-variant-print",
    "level": "split",
    "pollutionType": "骨架＋特效＋專案污染",
    "composes": [
      "checkout",
      "fx-receipt"
    ]
  },
  {
    "legacyId": "pricing-toggle",
    "cleanId": "pricing-toggle",
    "canonicalId": "button.ghost.pricing-toggle",
    "domain": "web",
    "kind": "骨架",
    "mother": "button",
    "variant": "button-variant-ghost",
    "level": "split",
    "pollutionType": "骨架＋商務邏輯耦合",
    "composes": [
      "button",
      "checkout"
    ]
  },
  {
    "legacyId": "typo-axis-label",
    "cleanId": "axis-label",
    "canonicalId": "fx-type-micro.micro.axis-label",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-type-micro",
    "variant": "fx-type-micro-variant-micro",
    "level": "split",
    "pollutionType": "骨架＋排版 1+1 耦合",
    "composes": [
      "widget",
      "fx-type-micro"
    ]
  },
  {
    "legacyId": "typo-badge-text",
    "cleanId": "badge-text",
    "canonicalId": "fx-type-micro.micro.badge-text",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-type-micro",
    "variant": "fx-type-micro-variant-micro",
    "level": "split",
    "pollutionType": "骨架＋排版 1+1 耦合",
    "composes": [
      "badge",
      "fx-type-micro"
    ]
  },
  {
    "legacyId": "typo-breadcrumb",
    "cleanId": "breadcrumb",
    "canonicalId": "fx-type-micro.micro.breadcrumb",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-type-micro",
    "variant": "fx-type-micro-variant-micro",
    "level": "split",
    "pollutionType": "骨架＋排版 1+1 耦合",
    "composes": [
      "nav",
      "fx-type-micro"
    ]
  },
  {
    "legacyId": "vertical-signage",
    "cleanId": "vertical-signage",
    "canonicalId": "typography.display.vertical-signage",
    "domain": "web",
    "kind": "骨架",
    "mother": "typography",
    "variant": "typography-variant-display",
    "level": "split",
    "pollutionType": "骨架＋排版規則耦合",
    "composes": [
      "typography",
      "fx-type-grid"
    ]
  },
  {
    "legacyId": "focus-return-dialog",
    "cleanId": "focus-return-dialog",
    "canonicalId": "fx-morph.panel.focus-return-dialog",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-panel",
    "level": "split",
    "pollutionType": "骨架＋無障礙邏輯耦合",
    "composes": [
      "overlay",
      "fx-indicator"
    ]
  },
  {
    "legacyId": "sphere-poster-export",
    "cleanId": "poster-export",
    "canonicalId": "fx-frame-layout.frame.poster-export",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-frame-layout",
    "variant": "fx-frame-layout-variant-frame",
    "level": "split",
    "pollutionType": "骨架＋匯出邏輯耦合",
    "composes": [
      "card",
      "button",
      "fx-frame-layout"
    ]
  },
  {
    "legacyId": "data-anchor",
    "cleanId": "data-anchor",
    "canonicalId": "typography.numeric.data-anchor",
    "domain": "web",
    "kind": "骨架",
    "mother": "typography",
    "variant": "typography-variant-numeric",
    "level": "split",
    "pollutionType": "骨架＋微字動效耦合",
    "composes": [
      "typography",
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "chip-invert-hover",
    "cleanId": "chip-invert-hover",
    "canonicalId": "fx-hover.accent.chip-invert-hover",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hover",
    "variant": "fx-hover-variant-accent",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "badge",
      "fx-hover",
      "fx-palette"
    ]
  },
  {
    "legacyId": "delete-swallow-undo",
    "cleanId": "delete-swallow-undo",
    "canonicalId": "fx-indicator.action.delete-swallow-undo",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-action",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "feedback",
      "fx-exit",
      "fx-morph"
    ]
  },
  {
    "legacyId": "enter-caption-bar",
    "cleanId": "enter-caption-bar",
    "canonicalId": "fx-typo-motion.caption.enter-caption-bar",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "overlay",
      "fx-entrance",
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "fluid-sheet",
    "cleanId": "fluid-sheet",
    "canonicalId": "fx-morph.panel.fluid-sheet",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-panel",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "overlay",
      "fx-spring",
      "fx-gesture"
    ]
  },
  {
    "legacyId": "hero-glass-header",
    "cleanId": "hero-glass-header",
    "canonicalId": "fx-glass.degrade.hero-glass-header",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-glass",
    "variant": "fx-glass-variant-degrade",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "nav",
      "fx-glass",
      "fx-scroll"
    ]
  },
  {
    "legacyId": "island-copy",
    "cleanId": "island-copy",
    "canonicalId": "fx-indicator.action.island-copy",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-indicator",
    "variant": "fx-indicator-variant-action",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "feedback",
      "fx-morph",
      "fx-success"
    ]
  },
  {
    "legacyId": "notification-bell-swing",
    "cleanId": "notification-bell-swing",
    "canonicalId": "fx-press.morph.notification-bell-swing",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-press",
    "variant": "fx-press-variant-morph",
    "level": "split",
    "pollutionType": "骨架＋雙特效 1+1 耦合",
    "composes": [
      "button",
      "badge",
      "fx-press",
      "fx-spring"
    ]
  },
  {
    "legacyId": "narrative-heart-thump-btn",
    "cleanId": "heart-thump-btn",
    "canonicalId": "fx-press.morph.heart-thump-btn",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-press",
    "variant": "fx-press-variant-morph",
    "level": "split",
    "pollutionType": "骨架＋雙特效＋專案污染",
    "composes": [
      "button",
      "fx-press",
      "fx-idle"
    ]
  },
  {
    "legacyId": "narrative-polaroid-highlight",
    "cleanId": "polaroid-highlight",
    "canonicalId": "fx-frame-layout.frame.polaroid-highlight",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-frame-layout",
    "variant": "fx-frame-layout-variant-frame",
    "level": "split",
    "pollutionType": "骨架＋雙特效＋專案污染",
    "composes": [
      "card",
      "fx-photo-fx",
      "fx-hover"
    ]
  },
  {
    "legacyId": "sphere-emotion-dot-glow",
    "cleanId": "emotion-dot-glow",
    "canonicalId": "fx-palette.theme.emotion-dot-glow",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-palette",
    "variant": "fx-palette-variant-theme",
    "level": "split",
    "pollutionType": "骨架＋雙特效＋專案污染",
    "composes": [
      "badge",
      "fx-palette",
      "fx-glass"
    ]
  },
  {
    "legacyId": "narrative-codex-tabs",
    "cleanId": "codex-tabs",
    "canonicalId": "fx-hud.scoreboard.codex-tabs",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-scoreboard",
    "level": "split",
    "pollutionType": "骨架誤入特效＋專案污染",
    "composes": [
      "nav",
      "wall",
      "fx-indicator"
    ]
  },
  {
    "legacyId": "narrative-honors-wall",
    "cleanId": "honors-wall",
    "canonicalId": "fx-hud.scoreboard.honors-wall",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-scoreboard",
    "level": "split",
    "pollutionType": "骨架誤入特效＋專案污染",
    "composes": [
      "wall",
      "card",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "sphere-memory-note",
    "cleanId": "memory-note",
    "canonicalId": "fx-hud.mode.memory-note",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-mode",
    "level": "split",
    "pollutionType": "骨架誤入特效＋專案污染",
    "composes": [
      "card",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "sphere-shortcut-hud",
    "cleanId": "shortcut-hud",
    "canonicalId": "fx-hud.mode.shortcut-hud",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-mode",
    "level": "split",
    "pollutionType": "骨架誤入特效＋專案污染",
    "composes": [
      "popover",
      "command",
      "fx-entrance"
    ]
  },
  {
    "legacyId": "sphere-workshop-drawer",
    "cleanId": "workshop-drawer",
    "canonicalId": "fx-hud.mode.workshop-drawer",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-hud",
    "variant": "fx-hud-variant-mode",
    "level": "split",
    "pollutionType": "骨架誤入特效＋專案污染",
    "composes": [
      "overlay",
      "fx-morph"
    ]
  },
  {
    "legacyId": "narrative-synth-audio",
    "cleanId": "synth-audio",
    "canonicalId": "fx-ceremony.reveal.synth-audio",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-ceremony",
    "variant": "fx-ceremony-variant-reveal",
    "level": "split",
    "pollutionType": "跨母節點錯置＋專案污染",
    "composes": [
      "fx-audio",
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "particle-rays-aperture-limited",
    "cleanId": "particle-rays-aperture-limited",
    "canonicalId": "fx-particle.emitter.particle-rays-aperture-limited",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-particle",
    "variant": "fx-particle-variant-emitter",
    "level": "split",
    "pollutionType": "雙特效＋版位寫死污染",
    "composes": [
      "fx-particle",
      "fx-vignette"
    ]
  },
  {
    "legacyId": "narrative-crossfade-celebration",
    "cleanId": "crossfade-celebration",
    "canonicalId": "fx-route.page.crossfade-celebration",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-route",
    "variant": "fx-route-variant-page",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-route",
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "narrative-diagonal-wipe",
    "cleanId": "diagonal-wipe",
    "canonicalId": "fx-route.wipe.diagonal-wipe",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-route",
    "variant": "fx-route-variant-wipe",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-route",
      "fx-glass"
    ]
  },
  {
    "legacyId": "narrative-haptic-patterns",
    "cleanId": "haptic-patterns",
    "canonicalId": "fx-qte.combat.haptic-patterns",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-combat",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-qte",
      "fx-audio"
    ]
  },
  {
    "legacyId": "narrative-heartbeat-bpm",
    "cleanId": "heartbeat-bpm",
    "canonicalId": "fx-qte.combat.heartbeat-bpm",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-combat",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-qte",
      "fx-idle"
    ]
  },
  {
    "legacyId": "sphere-gyro-parallax",
    "cleanId": "gyro-parallax",
    "canonicalId": "fx-magnet.gesture.gyro-parallax",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-magnet",
    "variant": "fx-magnet-variant-gesture",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-magnet",
      "fx-3d",
      "fx-scroll"
    ]
  },
  {
    "legacyId": "sphere-media-sphere",
    "cleanId": "media-sphere",
    "canonicalId": "fx-photo-fx.projection.media-sphere",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-photo-fx",
    "variant": "fx-photo-fx-variant-projection",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-photo-fx",
      "fx-3d"
    ]
  },
  {
    "legacyId": "sphere-photo-25d",
    "cleanId": "photo-25d",
    "canonicalId": "fx-photo-fx.projection.photo-25d",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-photo-fx",
    "variant": "fx-photo-fx-variant-projection",
    "level": "split",
    "pollutionType": "雙特效複合＋專案污染",
    "composes": [
      "fx-photo-fx",
      "fx-3d"
    ]
  },
  {
    "legacyId": "event-growth-mask",
    "cleanId": "event-growth-mask",
    "canonicalId": "fx-entrance.mask.event-growth-mask",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-entrance",
    "variant": "fx-entrance-variant-mask",
    "level": "split",
    "pollutionType": "雙特效複合＋業務耦合",
    "composes": [
      "fx-entrance",
      "fx-morph"
    ]
  },
  {
    "legacyId": "anime-scroll-observer",
    "cleanId": "scroll-observer",
    "canonicalId": "fx-scroll.track.scroll-observer",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-scroll",
    "variant": "fx-scroll-variant-track",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（anime-）",
    "composes": [
      "fx-scroll"
    ]
  },
  {
    "legacyId": "anime-stagger-center",
    "cleanId": "stagger-center",
    "canonicalId": "fx-entrance.stagger.stagger-center",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-entrance",
    "variant": "fx-entrance-variant-stagger",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（anime-）",
    "composes": [
      "fx-entrance"
    ]
  },
  {
    "legacyId": "anime-svg-morph",
    "cleanId": "svg-morph",
    "canonicalId": "fx-morph.flip.svg-morph",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-morph",
    "variant": "fx-morph-variant-flip",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（anime-）",
    "composes": [
      "fx-morph"
    ]
  },
  {
    "legacyId": "meme-caption-editor",
    "cleanId": "caption-editor",
    "canonicalId": "editor.tools.caption-editor",
    "domain": "web",
    "kind": "骨架",
    "mother": "editor",
    "variant": "editor-variant-tools",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "editor"
    ]
  },
  {
    "legacyId": "meme-export-sheet",
    "cleanId": "export-sheet",
    "canonicalId": "overlay.drawer.export-sheet",
    "domain": "web",
    "kind": "骨架",
    "mother": "overlay",
    "variant": "overlay-variant-drawer",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "overlay"
    ]
  },
  {
    "legacyId": "meme-layer-list",
    "cleanId": "layer-list",
    "canonicalId": "editor.layers.layer-list",
    "domain": "web",
    "kind": "骨架",
    "mother": "editor",
    "variant": "editor-variant-layers",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "editor"
    ]
  },
  {
    "legacyId": "meme-sticker-picker",
    "cleanId": "sticker-picker",
    "canonicalId": "input.preset.sticker-picker",
    "domain": "web",
    "kind": "骨架",
    "mother": "input",
    "variant": "input-variant-preset",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "input"
    ]
  },
  {
    "legacyId": "meme-style-presets",
    "cleanId": "style-presets",
    "canonicalId": "input.preset.style-presets",
    "domain": "web",
    "kind": "骨架",
    "mother": "input",
    "variant": "input-variant-preset",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "input"
    ]
  },
  {
    "legacyId": "meme-tool-drawer",
    "cleanId": "tool-drawer",
    "canonicalId": "overlay.drawer.tool-drawer",
    "domain": "web",
    "kind": "骨架",
    "mother": "overlay",
    "variant": "overlay-variant-drawer",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "overlay"
    ]
  },
  {
    "legacyId": "meme-toolbar",
    "cleanId": "toolbar",
    "canonicalId": "editor.tools.toolbar",
    "domain": "web",
    "kind": "骨架",
    "mother": "editor",
    "variant": "editor-variant-tools",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（meme-）",
    "composes": [
      "editor"
    ]
  },
  {
    "legacyId": "narrative-chapter-letterbox",
    "cleanId": "chapter-letterbox",
    "canonicalId": "fx-typo-motion.caption.chapter-letterbox",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "narrative-chapter-rail",
    "cleanId": "chapter-rail",
    "canonicalId": "fx-scroll.track.chapter-rail",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-scroll",
    "variant": "fx-scroll-variant-track",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-scroll"
    ]
  },
  {
    "legacyId": "narrative-crowd-barrage",
    "cleanId": "crowd-barrage",
    "canonicalId": "fx-danmaku.lane.crowd-barrage",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-danmaku",
    "variant": "fx-danmaku-variant-lane",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-danmaku"
    ]
  },
  {
    "legacyId": "narrative-cutin-title",
    "cleanId": "cutin-title",
    "canonicalId": "fx-typo-motion.caption.cutin-title",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "narrative-damage-popup",
    "cleanId": "damage-popup",
    "canonicalId": "fx-typo-motion.caption.damage-popup",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "narrative-egg-unlock",
    "cleanId": "egg-unlock",
    "canonicalId": "fx-ceremony.reveal.egg-unlock",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-ceremony",
    "variant": "fx-ceremony-variant-reveal",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "narrative-golden-rain",
    "cleanId": "golden-rain",
    "canonicalId": "fx-particle.emitter.golden-rain",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-particle",
    "variant": "fx-particle-variant-emitter",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-particle"
    ]
  },
  {
    "legacyId": "narrative-grade-reveal",
    "cleanId": "grade-reveal",
    "canonicalId": "fx-ceremony.reveal.grade-reveal",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-ceremony",
    "variant": "fx-ceremony-variant-reveal",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "narrative-hold-sweetspot",
    "cleanId": "hold-sweetspot",
    "canonicalId": "fx-qte.hold.hold-sweetspot",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-hold",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-qte"
    ]
  },
  {
    "legacyId": "narrative-iris-heartbeat",
    "cleanId": "iris-heartbeat",
    "canonicalId": "fx-route.wipe.iris-heartbeat",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-route",
    "variant": "fx-route-variant-wipe",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-route"
    ]
  },
  {
    "legacyId": "narrative-pointer-trail",
    "cleanId": "pointer-trail",
    "canonicalId": "fx-magnet.gesture.pointer-trail",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-magnet",
    "variant": "fx-magnet-variant-gesture",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-magnet"
    ]
  },
  {
    "legacyId": "narrative-rhythm-golden",
    "cleanId": "rhythm-golden",
    "canonicalId": "fx-qte.hold.rhythm-golden",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-hold",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-qte"
    ]
  },
  {
    "legacyId": "narrative-season-flip",
    "cleanId": "season-flip",
    "canonicalId": "fx-route.wipe.season-flip",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-route",
    "variant": "fx-route-variant-wipe",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-route"
    ]
  },
  {
    "legacyId": "narrative-share-quote",
    "cleanId": "share-quote",
    "canonicalId": "fx-typo-motion.caption.share-quote",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-typo-motion",
    "variant": "fx-typo-motion-variant-caption",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-typo-motion"
    ]
  },
  {
    "legacyId": "narrative-showcase-hop",
    "cleanId": "showcase-hop",
    "canonicalId": "fx-ceremony.reveal.showcase-hop",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-ceremony",
    "variant": "fx-ceremony-variant-reveal",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "narrative-stabilize-compass",
    "cleanId": "stabilize-compass",
    "canonicalId": "fx-qte.combat.stabilize-compass",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-combat",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-qte"
    ]
  },
  {
    "legacyId": "narrative-swipe-slash",
    "cleanId": "swipe-slash",
    "canonicalId": "fx-magnet.gesture.swipe-slash",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-magnet",
    "variant": "fx-magnet-variant-gesture",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-magnet"
    ]
  },
  {
    "legacyId": "narrative-theme-palettes",
    "cleanId": "theme-palettes",
    "canonicalId": "fx-palette.theme.theme-palettes",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-palette",
    "variant": "fx-palette-variant-theme",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-palette"
    ]
  },
  {
    "legacyId": "narrative-wax-seal-hold",
    "cleanId": "wax-seal-hold",
    "canonicalId": "fx-qte.hold.wax-seal-hold",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-qte",
    "variant": "fx-qte-variant-hold",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（narrative-）",
    "composes": [
      "fx-qte"
    ]
  },
  {
    "legacyId": "scenebuilder-award-reveal",
    "cleanId": "award-reveal",
    "canonicalId": "card.summary.award-reveal",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-summary",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（scenebuilder-）",
    "composes": [
      "card"
    ]
  },
  {
    "legacyId": "scenebuilder-scene-timeline",
    "cleanId": "scene-timeline",
    "canonicalId": "layout.timeline.scene-timeline",
    "domain": "web",
    "kind": "骨架",
    "mother": "layout",
    "variant": "layout-variant-timeline",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（scenebuilder-）",
    "composes": [
      "layout"
    ]
  },
  {
    "legacyId": "scenebuilder-stamp-wall",
    "cleanId": "stamp-wall",
    "canonicalId": "media.gallery.stamp-wall",
    "domain": "web",
    "kind": "骨架",
    "mother": "media",
    "variant": "media-variant-gallery",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（scenebuilder-）",
    "composes": [
      "media"
    ]
  },
  {
    "legacyId": "rea-font-proportion",
    "cleanId": "font-proportion",
    "canonicalId": "fx-type-scale.scale.font-proportion",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-type-scale",
    "variant": "fx-type-scale-variant-scale",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（rea-）",
    "composes": [
      "fx-type-scale"
    ]
  },
  {
    "legacyId": "sphere-galaxy-focus-push",
    "cleanId": "galaxy-focus-push",
    "canonicalId": "fx-camera.focus.galaxy-focus-push",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-camera",
    "variant": "fx-camera-variant-focus",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（sphere-）",
    "composes": [
      "fx-camera"
    ]
  },
  {
    "legacyId": "sphere-galaxy-hover-dim",
    "cleanId": "galaxy-hover-dim",
    "canonicalId": "fx-camera.focus.galaxy-hover-dim",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-camera",
    "variant": "fx-camera-variant-focus",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（sphere-）",
    "composes": [
      "fx-camera"
    ]
  },
  {
    "legacyId": "sphere-reticle-framing",
    "cleanId": "reticle-framing",
    "canonicalId": "fx-photo-fx.projection.reticle-framing",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-photo-fx",
    "variant": "fx-photo-fx-variant-projection",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（sphere-）",
    "composes": [
      "fx-photo-fx"
    ]
  },
  {
    "legacyId": "sphere-seal-entrance",
    "cleanId": "seal-entrance",
    "canonicalId": "fx-ceremony.reveal.seal-entrance",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-ceremony",
    "variant": "fx-ceremony-variant-reveal",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（sphere-）",
    "composes": [
      "fx-ceremony"
    ]
  },
  {
    "legacyId": "sphere-smart-crop",
    "cleanId": "smart-crop",
    "canonicalId": "fx-photo-fx.projection.smart-crop",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-photo-fx",
    "variant": "fx-photo-fx-variant-projection",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（sphere-）",
    "composes": [
      "fx-photo-fx"
    ]
  },
  {
    "legacyId": "commerce-admin-queue",
    "cleanId": "queue",
    "canonicalId": "admin.queue.queue",
    "domain": "web",
    "kind": "骨架",
    "mother": "admin",
    "variant": "admin-variant-queue",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "admin"
    ]
  },
  {
    "legacyId": "commerce-last5-verify",
    "cleanId": "last5-verify",
    "canonicalId": "form.inline.last5-verify",
    "domain": "web",
    "kind": "骨架",
    "mother": "form",
    "variant": "form-variant-inline",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "form"
    ]
  },
  {
    "legacyId": "commerce-limit-meter",
    "cleanId": "limit-meter",
    "canonicalId": "progress.standard.limit-meter",
    "domain": "web",
    "kind": "骨架",
    "mother": "progress",
    "variant": "progress-variant-standard",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "progress"
    ]
  },
  {
    "legacyId": "commerce-order-lookup",
    "cleanId": "order-lookup",
    "canonicalId": "search.simple.order-lookup",
    "domain": "web",
    "kind": "骨架",
    "mother": "search",
    "variant": "search-variant-simple",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "search"
    ]
  },
  {
    "legacyId": "commerce-order-status-list",
    "cleanId": "order-status-list",
    "canonicalId": "list.order.order-status-list",
    "domain": "web",
    "kind": "骨架",
    "mother": "list",
    "variant": "list-variant-order",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "list"
    ]
  },
  {
    "legacyId": "commerce-payment-reconcile",
    "cleanId": "payment-reconcile",
    "canonicalId": "table.matrix.payment-reconcile",
    "domain": "web",
    "kind": "骨架",
    "mother": "table",
    "variant": "table-variant-matrix",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "table"
    ]
  },
  {
    "legacyId": "commerce-purchase-list",
    "cleanId": "purchase-list",
    "canonicalId": "list.order.purchase-list",
    "domain": "web",
    "kind": "骨架",
    "mother": "list",
    "variant": "list-variant-order",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "list"
    ]
  },
  {
    "legacyId": "commerce-shipping-export",
    "cleanId": "shipping-export",
    "canonicalId": "admin.ops.shipping-export",
    "domain": "web",
    "kind": "骨架",
    "mother": "admin",
    "variant": "admin-variant-ops",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "admin"
    ]
  },
  {
    "legacyId": "commerce-shortage-refund",
    "cleanId": "shortage-refund",
    "canonicalId": "form.inline.shortage-refund",
    "domain": "web",
    "kind": "骨架",
    "mother": "form",
    "variant": "form-variant-inline",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（commerce-）",
    "composes": [
      "form"
    ]
  },
  {
    "legacyId": "team-font-scale-system",
    "cleanId": "font-scale-system",
    "canonicalId": "fx-type-scale.scale.font-scale-system",
    "domain": "fx",
    "kind": "特效",
    "mother": "fx-type-scale",
    "variant": "fx-type-scale-variant-scale",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（team-）",
    "composes": [
      "fx-type-scale"
    ]
  },
  {
    "legacyId": "team-members",
    "cleanId": "team-members",
    "canonicalId": "card.person.team-members",
    "domain": "web",
    "kind": "骨架",
    "mother": "card",
    "variant": "card-variant-person",
    "level": "decouple",
    "pollutionType": "專案前綴與語意污染（team-）",
    "composes": [
      "card"
    ]
  }
];
export const REWRITE_BY_LEGACY = Object.fromEntries(REWRITE_142.map(r => [`${r.domain}:${r.legacyId}`, r]));
export const ALIAS_368 = {
  "fx:narrative-boss-smite": "fx-qte.combat.boss-smite",
  "fx:narrative-counter-parry": "fx-qte.combat.counter-parry",
  "fx:sphere-galaxy-orbit-inertia": "fx-magnet.gesture.galaxy-orbit-inertia",
  "fx:sphere-pure-mode": "fx-hud.mode.pure-mode",
  "web:state-block": "feedback.state.state-block",
  "web:article-list": "card.list.article-list",
  "web:back-to-top": "button.icon-only.back-to-top",
  "web:card-list": "card.list.list",
  "web:checkout-steps": "layout.steps.checkout-steps",
  "web:dietary-filter": "search.with-filter.dietary-filter",
  "web:filter-sidebar": "search.with-filter.filter-sidebar",
  "web:hero-giant-type": "typography.display.hero-giant-type",
  "web:member-center": "loyalty.member.member-center",
  "web:menu-category-nav": "nav.tabs.menu-category-nav",
  "web:newsletter": "form.inline.newsletter",
  "web:order-tracking": "list.order.order-tracking",
  "web:page-toc": "nav.sidebar.page-toc",
  "web:price-range-filter": "search.with-filter.price-range-filter",
  "web:quick-view": "card.product.quick-view",
  "web:restaurant-menu": "card.list.restaurant-menu",
  "web:room-booking": "card.product.room-booking",
  "web:search-suggest": "search.with-suggest.suggest",
  "web:shop-grid": "card.product.shop-grid",
  "web:site-search": "search.simple.site-search",
  "web:sticky-cta-bar": "button.primary.sticky-cta-bar",
  "web:wishlist-grid": "card.product.wishlist-grid",
  "web:works-list": "card.media.works-list",
  "fx:narrative-chibi-cast": "fx-frame-layout.frame.chibi-cast",
  "fx:avatar-tooltip-tilt": "fx-hover.lift.avatar-tooltip-tilt",
  "fx:sphere-card-formats": "fx-frame-layout.frame.card-formats",
  "fx:card-stack-scroll": "fx-scroll.parallax.card-stack-scroll",
  "fx:command-palette-enter": "fx-morph.panel.command-palette-enter",
  "fx:delete-undo-pill": "fx-indicator.action.delete-undo-pill",
  "fx:eye-visibility-toggle": "fx-indicator.action.eye-visibility-toggle",
  "fx:grid-density-toggle": "fx-morph.flip.grid-density-toggle",
  "fx:grid-waterfall-enter": "fx-entrance.stagger.grid-waterfall-enter",
  "fx:hotspot-marker-info": "fx-indicator.action.hotspot-marker-info",
  "fx:image-luma-label": "fx-palette.theme.image-luma-label",
  "fx:panel-egg-fan-layout": "fx-frame-layout.frame.panel-egg-fan-layout",
  "fx:photo-reel": "fx-scroll.parallax.photo-reel",
  "web:receipt-checkout": "checkout.summary.receipt-checkout",
  "fx:route-progress-bar": "fx-loading.progress.route-progress-bar",
  "fx:scroll-expand-media": "fx-scroll.parallax.scroll-expand-media",
  "fx:search-expand-icon": "fx-indicator.action.search-expand-icon",
  "fx:skeleton-screen": "fx-loading.skeleton.skeleton-screen",
  "fx:skeleton-shimmer": "fx-loading.skeleton.skeleton-shimmer",
  "fx:sticky-scoreboard": "fx-hud.scoreboard.sticky-scoreboard",
  "fx:tab-indicator": "fx-indicator.glider.tab-indicator",
  "fx:thermal-receipt": "fx-receipt.print.thermal-receipt",
  "fx:toast-rise": "fx-entrance.basic.toast-rise",
  "fx:toolbar-flip": "fx-morph.flip.toolbar-flip",
  "fx:watch-stack": "fx-scroll.parallax.watch-stack",
  "fx:awesome-intent-browse": "fx-camera.focus.intent-browse",
  "fx:narrative-caster-subtitle": "fx-typo-motion.caption.caster-subtitle",
  "fx:narrative-event-dot-preview": "fx-indicator.glider.event-dot-preview",
  "fx:narrative-hud-score": "fx-hud.scoreboard.hud-score",
  "fx:narrative-player-quote": "fx-typo-motion.caption.player-quote",
  "fx:team-winrate-line": "fx-hud.scoreboard.winrate-line",
  "fx:x-fisheye-dock": "fx-morph.panel.fisheye-dock",
  "fx:x-receipt-eject": "fx-receipt.print.receipt-eject",
  "web:pricing-toggle": "button.ghost.pricing-toggle",
  "fx:typo-axis-label": "fx-type-micro.micro.axis-label",
  "fx:typo-badge-text": "fx-type-micro.micro.badge-text",
  "fx:typo-breadcrumb": "fx-type-micro.micro.breadcrumb",
  "web:vertical-signage": "typography.display.vertical-signage",
  "fx:focus-return-dialog": "fx-morph.panel.focus-return-dialog",
  "fx:sphere-poster-export": "fx-frame-layout.frame.poster-export",
  "web:data-anchor": "typography.numeric.data-anchor",
  "fx:chip-invert-hover": "fx-hover.accent.chip-invert-hover",
  "fx:delete-swallow-undo": "fx-indicator.action.delete-swallow-undo",
  "fx:enter-caption-bar": "fx-typo-motion.caption.enter-caption-bar",
  "fx:fluid-sheet": "fx-morph.panel.fluid-sheet",
  "fx:hero-glass-header": "fx-glass.degrade.hero-glass-header",
  "fx:island-copy": "fx-indicator.action.island-copy",
  "fx:notification-bell-swing": "fx-press.morph.notification-bell-swing",
  "fx:narrative-heart-thump-btn": "fx-press.morph.heart-thump-btn",
  "fx:narrative-polaroid-highlight": "fx-frame-layout.frame.polaroid-highlight",
  "fx:sphere-emotion-dot-glow": "fx-palette.theme.emotion-dot-glow",
  "fx:narrative-codex-tabs": "fx-hud.scoreboard.codex-tabs",
  "fx:narrative-honors-wall": "fx-hud.scoreboard.honors-wall",
  "fx:sphere-memory-note": "fx-hud.mode.memory-note",
  "fx:sphere-shortcut-hud": "fx-hud.mode.shortcut-hud",
  "fx:sphere-workshop-drawer": "fx-hud.mode.workshop-drawer",
  "fx:narrative-synth-audio": "fx-ceremony.reveal.synth-audio",
  "fx:particle-rays-aperture-limited": "fx-particle.emitter.particle-rays-aperture-limited",
  "fx:narrative-crossfade-celebration": "fx-route.page.crossfade-celebration",
  "fx:narrative-diagonal-wipe": "fx-route.wipe.diagonal-wipe",
  "fx:narrative-haptic-patterns": "fx-qte.combat.haptic-patterns",
  "fx:narrative-heartbeat-bpm": "fx-qte.combat.heartbeat-bpm",
  "fx:sphere-gyro-parallax": "fx-magnet.gesture.gyro-parallax",
  "fx:sphere-media-sphere": "fx-photo-fx.projection.media-sphere",
  "fx:sphere-photo-25d": "fx-photo-fx.projection.photo-25d",
  "fx:event-growth-mask": "fx-entrance.mask.event-growth-mask",
  "fx:anime-scroll-observer": "fx-scroll.track.scroll-observer",
  "fx:anime-stagger-center": "fx-entrance.stagger.stagger-center",
  "fx:anime-svg-morph": "fx-morph.flip.svg-morph",
  "web:meme-caption-editor": "editor.tools.caption-editor",
  "web:meme-export-sheet": "overlay.drawer.export-sheet",
  "web:meme-layer-list": "editor.layers.layer-list",
  "web:meme-sticker-picker": "input.preset.sticker-picker",
  "web:meme-style-presets": "input.preset.style-presets",
  "web:meme-tool-drawer": "overlay.drawer.tool-drawer",
  "web:meme-toolbar": "editor.tools.toolbar",
  "fx:narrative-chapter-letterbox": "fx-typo-motion.caption.chapter-letterbox",
  "fx:narrative-chapter-rail": "fx-scroll.track.chapter-rail",
  "fx:narrative-crowd-barrage": "fx-danmaku.lane.crowd-barrage",
  "fx:narrative-cutin-title": "fx-typo-motion.caption.cutin-title",
  "fx:narrative-damage-popup": "fx-typo-motion.caption.damage-popup",
  "fx:narrative-egg-unlock": "fx-ceremony.reveal.egg-unlock",
  "fx:narrative-golden-rain": "fx-particle.emitter.golden-rain",
  "fx:narrative-grade-reveal": "fx-ceremony.reveal.grade-reveal",
  "fx:narrative-hold-sweetspot": "fx-qte.hold.hold-sweetspot",
  "fx:narrative-iris-heartbeat": "fx-route.wipe.iris-heartbeat",
  "fx:narrative-pointer-trail": "fx-magnet.gesture.pointer-trail",
  "fx:narrative-rhythm-golden": "fx-qte.hold.rhythm-golden",
  "fx:narrative-season-flip": "fx-route.wipe.season-flip",
  "fx:narrative-share-quote": "fx-typo-motion.caption.share-quote",
  "fx:narrative-showcase-hop": "fx-ceremony.reveal.showcase-hop",
  "fx:narrative-stabilize-compass": "fx-qte.combat.stabilize-compass",
  "fx:narrative-swipe-slash": "fx-magnet.gesture.swipe-slash",
  "fx:narrative-theme-palettes": "fx-palette.theme.theme-palettes",
  "fx:narrative-wax-seal-hold": "fx-qte.hold.wax-seal-hold",
  "web:scenebuilder-award-reveal": "card.summary.award-reveal",
  "web:scenebuilder-scene-timeline": "layout.timeline.scene-timeline",
  "web:scenebuilder-stamp-wall": "media.gallery.stamp-wall",
  "fx:rea-font-proportion": "fx-type-scale.scale.font-proportion",
  "fx:sphere-galaxy-focus-push": "fx-camera.focus.galaxy-focus-push",
  "fx:sphere-galaxy-hover-dim": "fx-camera.focus.galaxy-hover-dim",
  "fx:sphere-reticle-framing": "fx-photo-fx.projection.reticle-framing",
  "fx:sphere-seal-entrance": "fx-ceremony.reveal.seal-entrance",
  "fx:sphere-smart-crop": "fx-photo-fx.projection.smart-crop",
  "web:commerce-admin-queue": "admin.queue.queue",
  "web:commerce-last5-verify": "form.inline.last5-verify",
  "web:commerce-limit-meter": "progress.standard.limit-meter",
  "web:commerce-order-lookup": "search.simple.order-lookup",
  "web:commerce-order-status-list": "list.order.order-status-list",
  "web:commerce-payment-reconcile": "table.matrix.payment-reconcile",
  "web:commerce-purchase-list": "list.order.purchase-list",
  "web:commerce-shipping-export": "admin.ops.shipping-export",
  "web:commerce-shortage-refund": "form.inline.shortage-refund",
  "fx:team-font-scale-system": "fx-type-scale.scale.font-scale-system",
  "web:team-members": "card.person.team-members",
  "fx:activity-ribbon-scrub": "fx-scroll.track.activity-ribbon-scrub",
  "web:address-book": "form.standard.address-book",
  "web:agenda": "layout.timeline.agenda",
  "web:approval-queue": "admin.queue.approval-queue",
  "web:audit-log": "admin.ops.audit-log",
  "fx:back-to-top": "fx-scroll.track.back-to-top",
  "web:badge-wall": "wall.badge.badge-wall",
  "web:before-after": "media.interactive.before-after",
  "fx:blur-in": "fx-entrance.basic.blur-in",
  "web:booking-summary": "form.grouped.booking-summary",
  "fx:border-draw": "fx-hover.accent.border-draw",
  "fx:border-glow": "fx-glass.refraction.border-glow",
  "fx:bubble-enter": "fx-entrance.stagger.bubble-enter",
  "web:calendar-month": "widget.time.calendar-month",
  "fx:caption-karaoke": "fx-typo-motion.kinetic.caption-karaoke",
  "web:carousel": "media.interactive.carousel",
  "web:cart-drawer": "overlay.drawer.cart-drawer",
  "fx:cascade-enter": "fx-entrance.stagger.cascade-enter",
  "fx:cascade-in": "fx-entrance.stagger.cascade-in",
  "web:case-metrics-band": "typography.numeric.case-metrics-band",
  "web:chart-legend-toggle": "media.chart.chart-legend-toggle",
  "web:checkin-qr": "media.code.checkin-qr",
  "fx:cinema-crossfade": "fx-route.page.cinema-crossfade",
  "fx:click-expand-inline": "fx-press.morph.click-expand-inline",
  "fx:click-icon-morph": "fx-press.morph.click-icon-morph",
  "fx:click-stepper": "fx-press.tap.click-stepper",
  "fx:click-toggle-morph": "fx-press.morph.click-toggle-morph",
  "fx:clip-reveal": "fx-entrance.mask.clip-reveal",
  "fx:color-anchor-text": "fx-type-grid.baseline.color-anchor-text",
  "fx:color-shift": "fx-hover.accent.color-shift",
  "web:comment-thread": "list.message.comment-thread",
  "fx:compare-opacity": "fx-photo-fx.projection.compare-opacity",
  "web:comparison-table": "table.pricing.comparison-table",
  "web:contact-card": "card.person.contact-card",
  "fx:counter-roll": "fx-typo-motion.kinetic.counter-roll",
  "web:coupon-code": "voucher.discount.coupon-code",
  "web:course-chapters": "list.generic.course-chapters",
  "fx:coverflow-inertia": "fx-scroll.inertia.coverflow-inertia",
  "fx:coverflow-wheel": "fx-scroll.inertia.coverflow-wheel",
  "fx:css-scroll-timeline": "fx-scroll.track.css-scroll-timeline",
  "fx:cute-pop-overshoot": "fx-spring.curve.cute-pop-overshoot",
  "fx:danmaku-collision-guard": "fx-danmaku.lane.danmaku-collision-guard",
  "fx:danmaku-lane-track": "fx-danmaku.lane.danmaku-lane-track",
  "web:data-chart": "media.chart.data-chart",
  "web:data-table": "table.data.data-table",
  "web:date-range-picker": "input.picker.date-range-picker",
  "web:detail-drawer-admin": "overlay.drawer.detail-drawer-admin",
  "web:dish-detail": "catalog.detail.dish-detail",
  "web:drawer-sheet": "overlay.drawer.drawer-sheet",
  "web:drilldown-table": "table.data.drilldown-table",
  "fx:dual-easing": "fx-spring.curve.dual-easing",
  "fx:edge-fade-mask": "fx-vignette.focus.edge-fade-mask",
  "web:empty-state": "feedback.state.empty-state",
  "fx:enter-clip-circle": "fx-entrance.mask.enter-clip-circle",
  "web:event-roster": "admin.queue.event-roster",
  "web:export-menu": "button.secondary.export-menu",
  "fx:fade-in": "fx-entrance.basic.fade-in",
  "fx:fallback-reveal": "fx-entrance.mask.fallback-reveal",
  "web:fee-disclosure": "typography.caption.fee-disclosure",
  "web:file-upload": "input.rich.file-upload",
  "fx:flip-layout": "fx-morph.flip.flip-layout",
  "fx:focus-ring-travel": "fx-indicator.glider.focus-ring-travel",
  "fx:fx-transition-family": "fx-route.page.transition-family",
  "web:gallery-lightbox": "overlay.modal.gallery-lightbox",
  "web:gift-card": "voucher.discount.gift-card",
  "fx:glass-degrade": "fx-glass.degrade.glass-degrade",
  "fx:glass-edge-light": "fx-glass.refraction.glass-edge-light",
  "fx:grayscale-color-hover": "fx-hover.accent.grayscale-color-hover",
  "web:groupbuy-deadline": "progress.standard.groupbuy-deadline",
  "web:highlight-share": "overlay.popover.highlight-share",
  "fx:highlighter-sweep": "fx-typo-motion.kinetic.highlighter-sweep",
  "web:hotspot-image": "media.interactive.hotspot-image",
  "fx:hover-intent-delay": "fx-hover.lift.hover-intent-delay",
  "fx:hover-lift": "fx-hover.lift.hover-lift",
  "web:icon-row": "button.icon-only.icon-row",
  "fx:icon-shift-hover": "fx-hover.lift.icon-shift-hover",
  "web:import-export": "admin.ops.import-export",
  "fx:inertia-scroll": "fx-scroll.inertia.inertia-scroll",
  "web:invoice-lookup": "search.simple.invoice-lookup",
  "fx:kinetic-weight": "fx-typo-motion.kinetic.kinetic-weight",
  "fx:layer-anim-state": "fx-morph.flip.layer-anim-state",
  "fx:layered-parallax": "fx-scroll.parallax.layered-parallax",
  "web:legal-page": "typography.body.legal-page",
  "fx:liquid-glider": "fx-indicator.glider.liquid-glider",
  "web:live-preview": "media.player.live-preview",
  "fx:locked-camera": "fx-camera.focus.locked-camera",
  "web:logo-wall": "wall.brand.logo-wall",
  "fx:long-press-ring": "fx-press.tap.long-press-ring",
  "web:lucky-draw": "widget.interactive.lucky-draw",
  "fx:magnet-guide": "fx-magnet.field.magnet-guide",
  "fx:magnetic-hover": "fx-magnet.field.magnetic-hover",
  "fx:magnetic-snap": "fx-magnet.field.magnetic-snap",
  "fx:magnifier": "fx-hover.lift.magnifier",
  "web:manga-panels": "layout.editorial.manga-panels",
  "fx:marquee": "fx-marquee.loop.marquee",
  "web:marquee-notice": "feedback.banner.marquee-notice",
  "fx:marquee-once": "fx-marquee.loop.marquee-once",
  "fx:mask-rise-enter": "fx-entrance.mask.mask-rise-enter",
  "fx:mask-text-reveal": "fx-typo-motion.kinetic.mask-text-reveal",
  "web:member-tiers": "loyalty.member.member-tiers",
  "fx:mistap-suppress": "fx-press.tap.mistap-suppress",
  "web:notice-bar": "feedback.banner.notice-bar",
  "web:notification-center": "overlay.popover.notification-center",
  "fx:one-beat-endframe": "fx-route.wipe.one-beat-endframe",
  "web:order-confirmation": "feedback.state.order-confirmation",
  "web:order-summary-bar": "checkout.summary.order-summary-bar",
  "fx:overscroll-rubber": "fx-scroll.inertia.overscroll-rubber",
  "fx:page-fade-rise": "fx-route.page.page-fade-rise",
  "fx:paper-grain": "fx-texture.paper.paper-grain",
  "fx:parallax-slow": "fx-scroll.parallax.parallax-slow",
  "web:paywall-block": "checkout.gate.paywall-block",
  "fx:physics-magnetic-field": "fx-magnet.field.physics-magnetic-field",
  "web:pickup-time-picker": "input.picker.pickup-time-picker",
  "web:points-redeem": "loyalty.member.points-redeem",
  "web:poll": "form.standard.poll",
  "web:pomodoro-timer": "widget.time.pomodoro-timer",
  "fx:portrait-blurfill": "fx-photo-fx.projection.portrait-blurfill",
  "fx:precision-fader": "fx-press.tap.precision-fader",
  "fx:press-feedback": "fx-press.tap.press-feedback",
  "web:price-compare-mini": "table.pricing.price-compare-mini",
  "web:price-table": "table.pricing.price-table",
  "web:process-steps": "layout.steps.process-steps",
  "web:process-timeline": "layout.timeline.process-timeline",
  "web:product-detail": "catalog.detail.product-detail",
  "fx:progress-transform": "fx-loading.progress.progress-transform",
  "fx:push-page-x": "fx-route.page.push-page-x",
  "web:qr-display": "media.code.qr-display",
  "web:queue-status": "progress.tracking.queue-status",
  "web:refund-policy-block": "typography.caption.refund-policy-block",
  "web:repair-tracking": "progress.tracking.repair-tracking",
  "web:return-policy-block": "typography.caption.return-policy-block",
  "fx:reveal-up": "fx-entrance.basic.reveal-up",
  "web:role-permissions": "table.matrix.role-permissions",
  "fx:roller-wipe": "fx-route.wipe.roller-wipe",
  "fx:rotate-in": "fx-entrance.basic.rotate-in",
  "fx:same-frame-loop": "fx-route.wipe.same-frame-loop",
  "fx:scale-in": "fx-entrance.basic.scale-in",
  "fx:scrollspy-rail": "fx-scroll.track.scrollspy-rail",
  "fx:seasonal-particles": "fx-particle.emitter.seasonal-particles",
  "web:seat-picker": "input.picker.seat-picker",
  "fx:shadow-lift": "fx-hover.lift.shadow-lift",
  "fx:shared-element": "fx-route.page.shared-element",
  "web:signature-pad": "input.rich.signature-pad",
  "web:site-footer": "nav.topbar.site-footer",
  "fx:skew-in": "fx-entrance.basic.skew-in",
  "fx:slide-left": "fx-entrance.basic.slide-left",
  "web:social-links": "wall.badge.social-links",
  "fx:specular-beam": "fx-glass.refraction.specular-beam",
  "web:sponsor-wall": "wall.brand.sponsor-wall",
  "fx:spring-overshoot": "fx-spring.curve.spring-overshoot",
  "web:staff-picker": "input.picker.staff-picker",
  "fx:stamp-drop": "fx-entrance.mask.stamp-drop",
  "web:stock-badge": "feedback.state.stock-badge",
  "web:store-inventory": "checkout.gate.store-inventory",
  "web:support-chat": "overlay.popover.support-chat",
  "web:swiss-grid": "layout.editorial.swiss-grid",
  "fx:tabular-swap": "fx-typo-motion.kinetic.tabular-swap",
  "web:task-queue": "admin.queue.task-queue",
  "web:ticket-pass": "voucher.ticket.ticket-pass",
  "web:ticket-tier-picker": "voucher.ticket.ticket-tier-picker",
  "web:time-slot-picker": "input.picker.time-slot-picker",
  "web:timeline": "layout.timeline.timeline",
  "fx:tracking-title": "fx-typo-motion.kinetic.tracking-title",
  "web:trust-badges": "wall.brand.trust-badges",
  "fx:typo-abbr-underline": "fx-type-micro.micro.abbr-underline",
  "fx:typo-allcaps-tracking": "fx-type-micro.micro.allcaps-tracking",
  "fx:typo-baseline-grid": "fx-type-grid.baseline.baseline-grid",
  "fx:typo-modular-scale": "fx-type-scale.scale.modular-scale",
  "fx:underline-draw": "fx-hover.accent.underline-draw",
  "web:unit-converter": "widget.calc.unit-converter",
  "web:variant-picker": "input.picker.variant-picker",
  "fx:velocity-projection": "fx-spring.curve.velocity-projection",
  "web:video-embed": "media.player.video-embed",
  "fx:vignette-focus": "fx-vignette.focus.vignette-focus",
  "web:wabisabi-blank": "layout.editorial.wabisabi-blank",
  "web:work-detail": "catalog.detail.work-detail",
  "web:article-body": "typography.body.article-body",
  "web:audio-player": "media.player.audio-player",
  "web:author-card": "card.person.author-card",
  "web:booking": "form.steps.booking",
  "web:booking-calendar": "form.grouped.booking-calendar",
  "web:bookmark-list": "list.generic.bookmark-list",
  "web:breadcrumb-nav": "nav.breadcrumb.breadcrumb-nav",
  "web:bulk-action-bar": "button.secondary.bulk-action-bar",
  "web:countdown-banner": "typography.numeric.countdown-banner",
  "web:course-playlist": "list.generic.course-playlist",
  "web:download-list": "list.generic.download-list",
  "web:editorial-split": "typography.heading.editorial-split",
  "web:faq-list": "list.generic.faq-list",
  "web:font-size-switcher": "typography.body.font-size-switcher",
  "web:footer-cta": "button.primary.footer-cta",
  "web:form-field-set": "form.standard.field-set",
  "web:form-steps": "form.steps.steps",
  "web:fundraising-progress": "progress.standard.fundraising-progress",
  "web:gallery-grid": "media.gallery.gallery-grid",
  "web:guestbook-wall": "form.standard.guestbook-wall",
  "web:kpi-delta-card": "card.stat.kpi-delta-card",
  "web:ledger-list": "list.order.ledger-list",
  "web:locations": "card.list.locations",
  "web:login-demo": "form.standard.login-demo",
  "web:message-list": "list.message.message-list",
  "web:methodology-note": "typography.caption.methodology-note",
  "web:modal-dialog": "overlay.modal.modal-dialog",
  "web:note-block": "typography.caption.note-block",
  "web:pagination": "nav.pagination.pagination",
  "web:password-tool": "widget.calc.password-tool",
  "web:quote-wall": "typography.body.quote-wall",
  "web:reading-progress": "progress.reading.reading-progress",
  "web:recent-viewed": "card.product.recent-viewed",
  "web:related-articles": "card.media.related-articles",
  "web:reminder-settings": "input.switch.reminder-settings",
  "web:review-wall": "card.list.review-wall",
  "web:series-nav": "nav.pagination.series-nav",
  "web:service-menu": "list.product.service-menu",
  "web:settings-panel": "input.switch.settings-panel",
  "web:share-actions": "button.ghost.share-actions",
  "web:sidebar-nav": "nav.sidebar.sidebar-nav",
  "web:site-header": "nav.topbar.site-header",
  "web:sort-bar": "search.toolbar.sort-bar",
  "web:speaker-grid": "card.person.speaker-grid",
  "web:sticky-action-bar": "button.primary.sticky-action-bar",
  "web:tabs-panel": "nav.tabs.tabs-panel",
  "web:toast-stack": "feedback.toast.toast-stack",
  "web:type-specimen": "typography.display.type-specimen",
  "web:waitlist-block": "list.generic.waitlist-block",
  "web:weather-card": "widget.time.weather-card"
};
export const CANONICAL_368 = {
  "fx-qte.combat.boss-smite": "fx:narrative-boss-smite",
  "fx-qte.combat.counter-parry": "fx:narrative-counter-parry",
  "fx-magnet.gesture.galaxy-orbit-inertia": "fx:sphere-galaxy-orbit-inertia",
  "fx-hud.mode.pure-mode": "fx:sphere-pure-mode",
  "feedback.state.state-block": "web:state-block",
  "card.list.article-list": "web:article-list",
  "button.icon-only.back-to-top": "web:back-to-top",
  "card.list.list": "web:card-list",
  "layout.steps.checkout-steps": "web:checkout-steps",
  "search.with-filter.dietary-filter": "web:dietary-filter",
  "search.with-filter.filter-sidebar": "web:filter-sidebar",
  "typography.display.hero-giant-type": "web:hero-giant-type",
  "loyalty.member.member-center": "web:member-center",
  "nav.tabs.menu-category-nav": "web:menu-category-nav",
  "form.inline.newsletter": "web:newsletter",
  "list.order.order-tracking": "web:order-tracking",
  "nav.sidebar.page-toc": "web:page-toc",
  "search.with-filter.price-range-filter": "web:price-range-filter",
  "card.product.quick-view": "web:quick-view",
  "card.list.restaurant-menu": "web:restaurant-menu",
  "card.product.room-booking": "web:room-booking",
  "search.with-suggest.suggest": "web:search-suggest",
  "card.product.shop-grid": "web:shop-grid",
  "search.simple.site-search": "web:site-search",
  "button.primary.sticky-cta-bar": "web:sticky-cta-bar",
  "card.product.wishlist-grid": "web:wishlist-grid",
  "card.media.works-list": "web:works-list",
  "fx-frame-layout.frame.chibi-cast": "fx:narrative-chibi-cast",
  "fx-hover.lift.avatar-tooltip-tilt": "fx:avatar-tooltip-tilt",
  "fx-frame-layout.frame.card-formats": "fx:sphere-card-formats",
  "fx-scroll.parallax.card-stack-scroll": "fx:card-stack-scroll",
  "fx-morph.panel.command-palette-enter": "fx:command-palette-enter",
  "fx-indicator.action.delete-undo-pill": "fx:delete-undo-pill",
  "fx-indicator.action.eye-visibility-toggle": "fx:eye-visibility-toggle",
  "fx-morph.flip.grid-density-toggle": "fx:grid-density-toggle",
  "fx-entrance.stagger.grid-waterfall-enter": "fx:grid-waterfall-enter",
  "fx-indicator.action.hotspot-marker-info": "fx:hotspot-marker-info",
  "fx-palette.theme.image-luma-label": "fx:image-luma-label",
  "fx-frame-layout.frame.panel-egg-fan-layout": "fx:panel-egg-fan-layout",
  "fx-scroll.parallax.photo-reel": "fx:photo-reel",
  "checkout.summary.receipt-checkout": "web:receipt-checkout",
  "fx-loading.progress.route-progress-bar": "fx:route-progress-bar",
  "fx-scroll.parallax.scroll-expand-media": "fx:scroll-expand-media",
  "fx-indicator.action.search-expand-icon": "fx:search-expand-icon",
  "fx-loading.skeleton.skeleton-screen": "fx:skeleton-screen",
  "fx-loading.skeleton.skeleton-shimmer": "fx:skeleton-shimmer",
  "fx-hud.scoreboard.sticky-scoreboard": "fx:sticky-scoreboard",
  "fx-indicator.glider.tab-indicator": "fx:tab-indicator",
  "fx-receipt.print.thermal-receipt": "fx:thermal-receipt",
  "fx-entrance.basic.toast-rise": "fx:toast-rise",
  "fx-morph.flip.toolbar-flip": "fx:toolbar-flip",
  "fx-scroll.parallax.watch-stack": "fx:watch-stack",
  "fx-camera.focus.intent-browse": "fx:awesome-intent-browse",
  "fx-typo-motion.caption.caster-subtitle": "fx:narrative-caster-subtitle",
  "fx-indicator.glider.event-dot-preview": "fx:narrative-event-dot-preview",
  "fx-hud.scoreboard.hud-score": "fx:narrative-hud-score",
  "fx-typo-motion.caption.player-quote": "fx:narrative-player-quote",
  "fx-hud.scoreboard.winrate-line": "fx:team-winrate-line",
  "fx-morph.panel.fisheye-dock": "fx:x-fisheye-dock",
  "fx-receipt.print.receipt-eject": "fx:x-receipt-eject",
  "button.ghost.pricing-toggle": "web:pricing-toggle",
  "fx-type-micro.micro.axis-label": "fx:typo-axis-label",
  "fx-type-micro.micro.badge-text": "fx:typo-badge-text",
  "fx-type-micro.micro.breadcrumb": "fx:typo-breadcrumb",
  "typography.display.vertical-signage": "web:vertical-signage",
  "fx-morph.panel.focus-return-dialog": "fx:focus-return-dialog",
  "fx-frame-layout.frame.poster-export": "fx:sphere-poster-export",
  "typography.numeric.data-anchor": "web:data-anchor",
  "fx-hover.accent.chip-invert-hover": "fx:chip-invert-hover",
  "fx-indicator.action.delete-swallow-undo": "fx:delete-swallow-undo",
  "fx-typo-motion.caption.enter-caption-bar": "fx:enter-caption-bar",
  "fx-morph.panel.fluid-sheet": "fx:fluid-sheet",
  "fx-glass.degrade.hero-glass-header": "fx:hero-glass-header",
  "fx-indicator.action.island-copy": "fx:island-copy",
  "fx-press.morph.notification-bell-swing": "fx:notification-bell-swing",
  "fx-press.morph.heart-thump-btn": "fx:narrative-heart-thump-btn",
  "fx-frame-layout.frame.polaroid-highlight": "fx:narrative-polaroid-highlight",
  "fx-palette.theme.emotion-dot-glow": "fx:sphere-emotion-dot-glow",
  "fx-hud.scoreboard.codex-tabs": "fx:narrative-codex-tabs",
  "fx-hud.scoreboard.honors-wall": "fx:narrative-honors-wall",
  "fx-hud.mode.memory-note": "fx:sphere-memory-note",
  "fx-hud.mode.shortcut-hud": "fx:sphere-shortcut-hud",
  "fx-hud.mode.workshop-drawer": "fx:sphere-workshop-drawer",
  "fx-ceremony.reveal.synth-audio": "fx:narrative-synth-audio",
  "fx-particle.emitter.particle-rays-aperture-limited": "fx:particle-rays-aperture-limited",
  "fx-route.page.crossfade-celebration": "fx:narrative-crossfade-celebration",
  "fx-route.wipe.diagonal-wipe": "fx:narrative-diagonal-wipe",
  "fx-qte.combat.haptic-patterns": "fx:narrative-haptic-patterns",
  "fx-qte.combat.heartbeat-bpm": "fx:narrative-heartbeat-bpm",
  "fx-magnet.gesture.gyro-parallax": "fx:sphere-gyro-parallax",
  "fx-photo-fx.projection.media-sphere": "fx:sphere-media-sphere",
  "fx-photo-fx.projection.photo-25d": "fx:sphere-photo-25d",
  "fx-entrance.mask.event-growth-mask": "fx:event-growth-mask",
  "fx-scroll.track.scroll-observer": "fx:anime-scroll-observer",
  "fx-entrance.stagger.stagger-center": "fx:anime-stagger-center",
  "fx-morph.flip.svg-morph": "fx:anime-svg-morph",
  "editor.tools.caption-editor": "web:meme-caption-editor",
  "overlay.drawer.export-sheet": "web:meme-export-sheet",
  "editor.layers.layer-list": "web:meme-layer-list",
  "input.preset.sticker-picker": "web:meme-sticker-picker",
  "input.preset.style-presets": "web:meme-style-presets",
  "overlay.drawer.tool-drawer": "web:meme-tool-drawer",
  "editor.tools.toolbar": "web:meme-toolbar",
  "fx-typo-motion.caption.chapter-letterbox": "fx:narrative-chapter-letterbox",
  "fx-scroll.track.chapter-rail": "fx:narrative-chapter-rail",
  "fx-danmaku.lane.crowd-barrage": "fx:narrative-crowd-barrage",
  "fx-typo-motion.caption.cutin-title": "fx:narrative-cutin-title",
  "fx-typo-motion.caption.damage-popup": "fx:narrative-damage-popup",
  "fx-ceremony.reveal.egg-unlock": "fx:narrative-egg-unlock",
  "fx-particle.emitter.golden-rain": "fx:narrative-golden-rain",
  "fx-ceremony.reveal.grade-reveal": "fx:narrative-grade-reveal",
  "fx-qte.hold.hold-sweetspot": "fx:narrative-hold-sweetspot",
  "fx-route.wipe.iris-heartbeat": "fx:narrative-iris-heartbeat",
  "fx-magnet.gesture.pointer-trail": "fx:narrative-pointer-trail",
  "fx-qte.hold.rhythm-golden": "fx:narrative-rhythm-golden",
  "fx-route.wipe.season-flip": "fx:narrative-season-flip",
  "fx-typo-motion.caption.share-quote": "fx:narrative-share-quote",
  "fx-ceremony.reveal.showcase-hop": "fx:narrative-showcase-hop",
  "fx-qte.combat.stabilize-compass": "fx:narrative-stabilize-compass",
  "fx-magnet.gesture.swipe-slash": "fx:narrative-swipe-slash",
  "fx-palette.theme.theme-palettes": "fx:narrative-theme-palettes",
  "fx-qte.hold.wax-seal-hold": "fx:narrative-wax-seal-hold",
  "card.summary.award-reveal": "web:scenebuilder-award-reveal",
  "layout.timeline.scene-timeline": "web:scenebuilder-scene-timeline",
  "media.gallery.stamp-wall": "web:scenebuilder-stamp-wall",
  "fx-type-scale.scale.font-proportion": "fx:rea-font-proportion",
  "fx-camera.focus.galaxy-focus-push": "fx:sphere-galaxy-focus-push",
  "fx-camera.focus.galaxy-hover-dim": "fx:sphere-galaxy-hover-dim",
  "fx-photo-fx.projection.reticle-framing": "fx:sphere-reticle-framing",
  "fx-ceremony.reveal.seal-entrance": "fx:sphere-seal-entrance",
  "fx-photo-fx.projection.smart-crop": "fx:sphere-smart-crop",
  "admin.queue.queue": "web:commerce-admin-queue",
  "form.inline.last5-verify": "web:commerce-last5-verify",
  "progress.standard.limit-meter": "web:commerce-limit-meter",
  "search.simple.order-lookup": "web:commerce-order-lookup",
  "list.order.order-status-list": "web:commerce-order-status-list",
  "table.matrix.payment-reconcile": "web:commerce-payment-reconcile",
  "list.order.purchase-list": "web:commerce-purchase-list",
  "admin.ops.shipping-export": "web:commerce-shipping-export",
  "form.inline.shortage-refund": "web:commerce-shortage-refund",
  "fx-type-scale.scale.font-scale-system": "fx:team-font-scale-system",
  "card.person.team-members": "web:team-members",
  "fx-scroll.track.activity-ribbon-scrub": "fx:activity-ribbon-scrub",
  "form.standard.address-book": "web:address-book",
  "layout.timeline.agenda": "web:agenda",
  "admin.queue.approval-queue": "web:approval-queue",
  "admin.ops.audit-log": "web:audit-log",
  "fx-scroll.track.back-to-top": "fx:back-to-top",
  "wall.badge.badge-wall": "web:badge-wall",
  "media.interactive.before-after": "web:before-after",
  "fx-entrance.basic.blur-in": "fx:blur-in",
  "form.grouped.booking-summary": "web:booking-summary",
  "fx-hover.accent.border-draw": "fx:border-draw",
  "fx-glass.refraction.border-glow": "fx:border-glow",
  "fx-entrance.stagger.bubble-enter": "fx:bubble-enter",
  "widget.time.calendar-month": "web:calendar-month",
  "fx-typo-motion.kinetic.caption-karaoke": "fx:caption-karaoke",
  "media.interactive.carousel": "web:carousel",
  "overlay.drawer.cart-drawer": "web:cart-drawer",
  "fx-entrance.stagger.cascade-enter": "fx:cascade-enter",
  "fx-entrance.stagger.cascade-in": "fx:cascade-in",
  "typography.numeric.case-metrics-band": "web:case-metrics-band",
  "media.chart.chart-legend-toggle": "web:chart-legend-toggle",
  "media.code.checkin-qr": "web:checkin-qr",
  "fx-route.page.cinema-crossfade": "fx:cinema-crossfade",
  "fx-press.morph.click-expand-inline": "fx:click-expand-inline",
  "fx-press.morph.click-icon-morph": "fx:click-icon-morph",
  "fx-press.tap.click-stepper": "fx:click-stepper",
  "fx-press.morph.click-toggle-morph": "fx:click-toggle-morph",
  "fx-entrance.mask.clip-reveal": "fx:clip-reveal",
  "fx-type-grid.baseline.color-anchor-text": "fx:color-anchor-text",
  "fx-hover.accent.color-shift": "fx:color-shift",
  "list.message.comment-thread": "web:comment-thread",
  "fx-photo-fx.projection.compare-opacity": "fx:compare-opacity",
  "table.pricing.comparison-table": "web:comparison-table",
  "card.person.contact-card": "web:contact-card",
  "fx-typo-motion.kinetic.counter-roll": "fx:counter-roll",
  "voucher.discount.coupon-code": "web:coupon-code",
  "list.generic.course-chapters": "web:course-chapters",
  "fx-scroll.inertia.coverflow-inertia": "fx:coverflow-inertia",
  "fx-scroll.inertia.coverflow-wheel": "fx:coverflow-wheel",
  "fx-scroll.track.css-scroll-timeline": "fx:css-scroll-timeline",
  "fx-spring.curve.cute-pop-overshoot": "fx:cute-pop-overshoot",
  "fx-danmaku.lane.danmaku-collision-guard": "fx:danmaku-collision-guard",
  "fx-danmaku.lane.danmaku-lane-track": "fx:danmaku-lane-track",
  "media.chart.data-chart": "web:data-chart",
  "table.data.data-table": "web:data-table",
  "input.picker.date-range-picker": "web:date-range-picker",
  "overlay.drawer.detail-drawer-admin": "web:detail-drawer-admin",
  "catalog.detail.dish-detail": "web:dish-detail",
  "overlay.drawer.drawer-sheet": "web:drawer-sheet",
  "table.data.drilldown-table": "web:drilldown-table",
  "fx-spring.curve.dual-easing": "fx:dual-easing",
  "fx-vignette.focus.edge-fade-mask": "fx:edge-fade-mask",
  "feedback.state.empty-state": "web:empty-state",
  "fx-entrance.mask.enter-clip-circle": "fx:enter-clip-circle",
  "admin.queue.event-roster": "web:event-roster",
  "button.secondary.export-menu": "web:export-menu",
  "fx-entrance.basic.fade-in": "fx:fade-in",
  "fx-entrance.mask.fallback-reveal": "fx:fallback-reveal",
  "typography.caption.fee-disclosure": "web:fee-disclosure",
  "input.rich.file-upload": "web:file-upload",
  "fx-morph.flip.flip-layout": "fx:flip-layout",
  "fx-indicator.glider.focus-ring-travel": "fx:focus-ring-travel",
  "fx-route.page.transition-family": "fx:fx-transition-family",
  "overlay.modal.gallery-lightbox": "web:gallery-lightbox",
  "voucher.discount.gift-card": "web:gift-card",
  "fx-glass.degrade.glass-degrade": "fx:glass-degrade",
  "fx-glass.refraction.glass-edge-light": "fx:glass-edge-light",
  "fx-hover.accent.grayscale-color-hover": "fx:grayscale-color-hover",
  "progress.standard.groupbuy-deadline": "web:groupbuy-deadline",
  "overlay.popover.highlight-share": "web:highlight-share",
  "fx-typo-motion.kinetic.highlighter-sweep": "fx:highlighter-sweep",
  "media.interactive.hotspot-image": "web:hotspot-image",
  "fx-hover.lift.hover-intent-delay": "fx:hover-intent-delay",
  "fx-hover.lift.hover-lift": "fx:hover-lift",
  "button.icon-only.icon-row": "web:icon-row",
  "fx-hover.lift.icon-shift-hover": "fx:icon-shift-hover",
  "admin.ops.import-export": "web:import-export",
  "fx-scroll.inertia.inertia-scroll": "fx:inertia-scroll",
  "search.simple.invoice-lookup": "web:invoice-lookup",
  "fx-typo-motion.kinetic.kinetic-weight": "fx:kinetic-weight",
  "fx-morph.flip.layer-anim-state": "fx:layer-anim-state",
  "fx-scroll.parallax.layered-parallax": "fx:layered-parallax",
  "typography.body.legal-page": "web:legal-page",
  "fx-indicator.glider.liquid-glider": "fx:liquid-glider",
  "media.player.live-preview": "web:live-preview",
  "fx-camera.focus.locked-camera": "fx:locked-camera",
  "wall.brand.logo-wall": "web:logo-wall",
  "fx-press.tap.long-press-ring": "fx:long-press-ring",
  "widget.interactive.lucky-draw": "web:lucky-draw",
  "fx-magnet.field.magnet-guide": "fx:magnet-guide",
  "fx-magnet.field.magnetic-hover": "fx:magnetic-hover",
  "fx-magnet.field.magnetic-snap": "fx:magnetic-snap",
  "fx-hover.lift.magnifier": "fx:magnifier",
  "layout.editorial.manga-panels": "web:manga-panels",
  "fx-marquee.loop.marquee": "fx:marquee",
  "feedback.banner.marquee-notice": "web:marquee-notice",
  "fx-marquee.loop.marquee-once": "fx:marquee-once",
  "fx-entrance.mask.mask-rise-enter": "fx:mask-rise-enter",
  "fx-typo-motion.kinetic.mask-text-reveal": "fx:mask-text-reveal",
  "loyalty.member.member-tiers": "web:member-tiers",
  "fx-press.tap.mistap-suppress": "fx:mistap-suppress",
  "feedback.banner.notice-bar": "web:notice-bar",
  "overlay.popover.notification-center": "web:notification-center",
  "fx-route.wipe.one-beat-endframe": "fx:one-beat-endframe",
  "feedback.state.order-confirmation": "web:order-confirmation",
  "checkout.summary.order-summary-bar": "web:order-summary-bar",
  "fx-scroll.inertia.overscroll-rubber": "fx:overscroll-rubber",
  "fx-route.page.page-fade-rise": "fx:page-fade-rise",
  "fx-texture.paper.paper-grain": "fx:paper-grain",
  "fx-scroll.parallax.parallax-slow": "fx:parallax-slow",
  "checkout.gate.paywall-block": "web:paywall-block",
  "fx-magnet.field.physics-magnetic-field": "fx:physics-magnetic-field",
  "input.picker.pickup-time-picker": "web:pickup-time-picker",
  "loyalty.member.points-redeem": "web:points-redeem",
  "form.standard.poll": "web:poll",
  "widget.time.pomodoro-timer": "web:pomodoro-timer",
  "fx-photo-fx.projection.portrait-blurfill": "fx:portrait-blurfill",
  "fx-press.tap.precision-fader": "fx:precision-fader",
  "fx-press.tap.press-feedback": "fx:press-feedback",
  "table.pricing.price-compare-mini": "web:price-compare-mini",
  "table.pricing.price-table": "web:price-table",
  "layout.steps.process-steps": "web:process-steps",
  "layout.timeline.process-timeline": "web:process-timeline",
  "catalog.detail.product-detail": "web:product-detail",
  "fx-loading.progress.progress-transform": "fx:progress-transform",
  "fx-route.page.push-page-x": "fx:push-page-x",
  "media.code.qr-display": "web:qr-display",
  "progress.tracking.queue-status": "web:queue-status",
  "typography.caption.refund-policy-block": "web:refund-policy-block",
  "progress.tracking.repair-tracking": "web:repair-tracking",
  "typography.caption.return-policy-block": "web:return-policy-block",
  "fx-entrance.basic.reveal-up": "fx:reveal-up",
  "table.matrix.role-permissions": "web:role-permissions",
  "fx-route.wipe.roller-wipe": "fx:roller-wipe",
  "fx-entrance.basic.rotate-in": "fx:rotate-in",
  "fx-route.wipe.same-frame-loop": "fx:same-frame-loop",
  "fx-entrance.basic.scale-in": "fx:scale-in",
  "fx-scroll.track.scrollspy-rail": "fx:scrollspy-rail",
  "fx-particle.emitter.seasonal-particles": "fx:seasonal-particles",
  "input.picker.seat-picker": "web:seat-picker",
  "fx-hover.lift.shadow-lift": "fx:shadow-lift",
  "fx-route.page.shared-element": "fx:shared-element",
  "input.rich.signature-pad": "web:signature-pad",
  "nav.topbar.site-footer": "web:site-footer",
  "fx-entrance.basic.skew-in": "fx:skew-in",
  "fx-entrance.basic.slide-left": "fx:slide-left",
  "wall.badge.social-links": "web:social-links",
  "fx-glass.refraction.specular-beam": "fx:specular-beam",
  "wall.brand.sponsor-wall": "web:sponsor-wall",
  "fx-spring.curve.spring-overshoot": "fx:spring-overshoot",
  "input.picker.staff-picker": "web:staff-picker",
  "fx-entrance.mask.stamp-drop": "fx:stamp-drop",
  "feedback.state.stock-badge": "web:stock-badge",
  "checkout.gate.store-inventory": "web:store-inventory",
  "overlay.popover.support-chat": "web:support-chat",
  "layout.editorial.swiss-grid": "web:swiss-grid",
  "fx-typo-motion.kinetic.tabular-swap": "fx:tabular-swap",
  "admin.queue.task-queue": "web:task-queue",
  "voucher.ticket.ticket-pass": "web:ticket-pass",
  "voucher.ticket.ticket-tier-picker": "web:ticket-tier-picker",
  "input.picker.time-slot-picker": "web:time-slot-picker",
  "layout.timeline.timeline": "web:timeline",
  "fx-typo-motion.kinetic.tracking-title": "fx:tracking-title",
  "wall.brand.trust-badges": "web:trust-badges",
  "fx-type-micro.micro.abbr-underline": "fx:typo-abbr-underline",
  "fx-type-micro.micro.allcaps-tracking": "fx:typo-allcaps-tracking",
  "fx-type-grid.baseline.baseline-grid": "fx:typo-baseline-grid",
  "fx-type-scale.scale.modular-scale": "fx:typo-modular-scale",
  "fx-hover.accent.underline-draw": "fx:underline-draw",
  "widget.calc.unit-converter": "web:unit-converter",
  "input.picker.variant-picker": "web:variant-picker",
  "fx-spring.curve.velocity-projection": "fx:velocity-projection",
  "media.player.video-embed": "web:video-embed",
  "fx-vignette.focus.vignette-focus": "fx:vignette-focus",
  "layout.editorial.wabisabi-blank": "web:wabisabi-blank",
  "catalog.detail.work-detail": "web:work-detail",
  "typography.body.article-body": "web:article-body",
  "media.player.audio-player": "web:audio-player",
  "card.person.author-card": "web:author-card",
  "form.steps.booking": "web:booking",
  "form.grouped.booking-calendar": "web:booking-calendar",
  "list.generic.bookmark-list": "web:bookmark-list",
  "nav.breadcrumb.breadcrumb-nav": "web:breadcrumb-nav",
  "button.secondary.bulk-action-bar": "web:bulk-action-bar",
  "typography.numeric.countdown-banner": "web:countdown-banner",
  "list.generic.course-playlist": "web:course-playlist",
  "list.generic.download-list": "web:download-list",
  "typography.heading.editorial-split": "web:editorial-split",
  "list.generic.faq-list": "web:faq-list",
  "typography.body.font-size-switcher": "web:font-size-switcher",
  "button.primary.footer-cta": "web:footer-cta",
  "form.standard.field-set": "web:form-field-set",
  "form.steps.steps": "web:form-steps",
  "progress.standard.fundraising-progress": "web:fundraising-progress",
  "media.gallery.gallery-grid": "web:gallery-grid",
  "form.standard.guestbook-wall": "web:guestbook-wall",
  "card.stat.kpi-delta-card": "web:kpi-delta-card",
  "list.order.ledger-list": "web:ledger-list",
  "card.list.locations": "web:locations",
  "form.standard.login-demo": "web:login-demo",
  "list.message.message-list": "web:message-list",
  "typography.caption.methodology-note": "web:methodology-note",
  "overlay.modal.modal-dialog": "web:modal-dialog",
  "typography.caption.note-block": "web:note-block",
  "nav.pagination.pagination": "web:pagination",
  "widget.calc.password-tool": "web:password-tool",
  "typography.body.quote-wall": "web:quote-wall",
  "progress.reading.reading-progress": "web:reading-progress",
  "card.product.recent-viewed": "web:recent-viewed",
  "card.media.related-articles": "web:related-articles",
  "input.switch.reminder-settings": "web:reminder-settings",
  "card.list.review-wall": "web:review-wall",
  "nav.pagination.series-nav": "web:series-nav",
  "list.product.service-menu": "web:service-menu",
  "input.switch.settings-panel": "web:settings-panel",
  "button.ghost.share-actions": "web:share-actions",
  "nav.sidebar.sidebar-nav": "web:sidebar-nav",
  "nav.topbar.site-header": "web:site-header",
  "search.toolbar.sort-bar": "web:sort-bar",
  "card.person.speaker-grid": "web:speaker-grid",
  "button.primary.sticky-action-bar": "web:sticky-action-bar",
  "nav.tabs.tabs-panel": "web:tabs-panel",
  "feedback.toast.toast-stack": "web:toast-stack",
  "typography.display.type-specimen": "web:type-specimen",
  "list.generic.waitlist-block": "web:waitlist-block",
  "widget.time.weather-card": "web:weather-card"
};
