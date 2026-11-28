// Google AdSense 手動版位設定（0007 實裝；決策脈絡見 issues/MAP-adsense.md 與 docs/adr/0001）。
// 0004 後台建單元完成（2026-11-28）：發佈商 ID 與 slot ID 已填入（rail 下格後於 0008 停用）、enabled: true——
// 站台開始向 Google 請求廣告（wayfinder 終點；線上驗證見 issues/0008）。
export const ADS = {
  /** 啟用真實廣告請求；false 時版位只顯示待命框，不發任何網路請求。 */
  enabled: true,
  /** 發佈商 ID（ca-pub-…）。 */
  client: 'ca-pub-4122726849294037',
  /** 各版位的廣告單元 slot ID（0004 對照表，2026-11-28 後台建置）。 */
  slots: {
    articleStart: '8878859182',
    articleEnd: '2720644949',
    listInline: '9283997951',
    railSkyTop: '9094481605',
    // railSkyBottom（8791229275）已停用：同一時間只能有一個 sticky 廣告可見（0008 複審）。
  },
} as const

export type AdPlacement = keyof typeof ADS.slots

/**
 * 各版位 <ins> 固定高度（px；0008 複審定案：寬度跟著版面、高度固定，取代 auto＋full-width-responsive）。
 * narrow＝螢幕寬 < 534px；wide＝以上（切點在 ads.css）。rail 只在大螢幕顯示，兩值相同。
 */
export const AD_HEIGHTS: Record<AdPlacement, { narrow: number; wide: number }> =
  {
    articleStart: { narrow: 100, wide: 90 },
    articleEnd: { narrow: 100, wide: 90 },
    listInline: { narrow: 100, wide: 90 },
    railSkyTop: { narrow: 600, wide: 600 },
  }
