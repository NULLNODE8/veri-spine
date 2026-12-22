// 分支標記（2026-12-22 109 件未掛歸類）：複合段落不硬掛單一母節點，
// 標 branch 組合（composes 母清單），registry branch 欄位 CLI 可查。
// 判準：多母組合的段落級骨架／工具型／族群 <4 件未達升母門檻。判定 E4。
export const BRANCH_MAP = {
  'data-chart': { composes: ['typography', 'table'], note: '圖表族群 2 件未達升母門檻，chart 母候選排 BACKLOG' },
  'work-detail': { composes: ['typography', 'media', 'nav'], note: '案例詳情段落：標題＋圖＋目錄複合' },
  'lucky-draw': { composes: ['button', 'card', 'typography'], note: '抽獎工具段落' },
  'unit-converter': { composes: ['input', 'button', 'typography'], note: '換算工具段落' },
  'pomodoro-timer': { composes: ['progress', 'button', 'typography'], note: '計時工具段落' },
  'calendar-month': { composes: ['nav', 'list', 'typography'], note: '月曆格自有合約但單件，未達升母門檻' },
  'member-center': { composes: ['card', 'list', 'nav'], note: '會員面板段落複合' },
  'signature-pad': { composes: ['input', 'button'], note: '簽名畫布工具段落' },
  'live-preview': { composes: ['media', 'form', 'typography'], note: '直播預告段落複合' },
  'product-detail': { composes: ['media', 'picker', 'button', 'card'], note: '單品詳情段落複合' },
  'dish-detail': { composes: ['card', 'picker', 'button'], note: '餐點詳情段落複合' },
  'import-export': { composes: ['button', 'list', 'toast'], note: '後台匯入匯出面板複合' },
  'notice-bar': { composes: ['typography', 'button'], note: '常駐 banner 型態不同不掛 toast（既有研究判定），標分支' },
  'marquee-notice': { composes: ['typography', 'button'], note: '公告跑馬型態不同不掛 toast（既有研究判定），標分支' },
  'paywall-block': { composes: ['typography', 'table', 'button'], note: '付費牆段落複合' },
};
