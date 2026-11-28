// Google AdSense 手動版位設定（0007 實裝；決策脈絡見 issues/MAP-adsense.md 與 docs/adr/0001）。
// 0004 後台建單元完成（2026-11-28）：發佈商 ID 與五個 slot ID 已填入、enabled: true——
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
    railSkyBottom: '8791229275',
  },
} as const

export type AdPlacement = keyof typeof ADS.slots

/** 各版位預留高度（px；0003 定案：可變寬＋固定高防 CLS）。 */
export const AD_HEIGHTS: Record<AdPlacement, number> = {
  articleStart: 90,
  articleEnd: 90,
  listInline: 90,
  railSkyTop: 280,
  railSkyBottom: 280,
}
