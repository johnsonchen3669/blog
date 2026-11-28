---
title: '申請 AdSense 帳號並完成網域驗證'
labels: [wayfinder:task]
state: closed
assignee: johnson
parent: MAP-adsense.md
blocked_by: []
---

## Question

把 <https://johnsonchen.dev/>（johnsonchen-field-notes）申請 Google AdSense、通過網域驗證並送交審核。這是 HITL 任務票：人在 Google 後台操作，agent 給逐步清單並即時答疑。大致路徑：

1. 用 Google 帳號到 adsense.google.com 開通 AdSense。
2. 新增網站 `https://johnsonchen.dev/`。
3. 網域驗證：依「[研究：AdSense 現代整合的官方規範與 Astro 實作選項](0002-research-adsense-modern-integration.md)」的驗證章節結論選用程式碼片段或 ads.txt 方式。
4. 完成帳號基本設定（付款 profile 等）並提交網站審核。

完成時記錄（後續票依賴這些事實）：發佈商 ID、採用的驗證方式、審核提交時間、後台可建立廣告單元的時間點。

## Progress

- 2026-11-15：發佈商 ID 取得：`ca-pub-4122726849294037`（帳號類型 Individual、付款國家台灣）。驗證方式採 **(A) AdSense 程式碼片段**——已進 `src/layouts/BaseLayout.astro` `<head>`（`is:inline`，AdSense 要求保留）；ads.txt 同步上 `public/ads.txt`（0006 一併解）。
- 2026-11-15：整合已部署上線並驗證 ✅——驗證片段在 `<head>`（首頁 HTML 確認 `adsbygoogle.js?client=ca-pub-4122726849294037`）、`https://johnsonchen.dev/ads.txt` 可讀（0006 已關）、`/privacy/` 可達。付款 profile 作法已說明（先填姓名/地址/電話；US$10 解鎖收款方式再填電匯）。
- 2026-11-15 14:38（+08:00）：**審核已送件**——後台「驗證網站擁有權」綠勾通過後，按「要求複查」提交網站審核（HITL 由使用者操作）。
- 2026-11-28：**身分驗證完成**、**網站審核通過**（使用者口述；通知 email 未入檔）。後台先前以身分驗證為建廣告單元的前置條件。
- 2026-11-28 20:08（+08:00）：**稅務資訊已提交並生效**（HITL，使用者口述＋後台稅務頁文字確認）：W-8BEN（個人、Taiwan、無租稅協定），著作／服務／電影電視各類預扣稅率均 30%（僅作用於美國來源收入）；郵寄地址已登記（地址屬個資，不入檔）。效期至簽署年度 +3 年（2029 年底前重填）。過程記錄：付款資料原為中文姓名、稅表姓名欄僅收拉丁字母，曾報「法定全名與帳戶名稱不符」；姓名改為拼音後提交成功。**掛起事項**：因應改名的身分再驗證已提交駕照，審查中（駕照無英文名欄位，審查看中文姓名與付款資料一致性）。
- ~~待回報（HITL）：① 審核結果通知；② 後台可建廣告單元的時間點——過審後建 5 個廣告單元（Fill empty in-page ads 關閉），slot ID 交 agent 填 `src/config/ads.ts`＋`enabled: true`。審核期間 Auto ads 維持 OFF、網站不動版位。~~ ✅ 兩項皆於 2026-11-28 結清（見上下兩條）。
- 2026-11-28 20:15（+08:00）：**後台可建廣告單元的時間點＝2026-11-28**（稅務資訊提交同日），5 個廣告單元建置完成並填入 `src/config/ads.ts`＋`enabled: true`（對照表見 0004 Resolution，0004 已關；廣告請求是否確實發出由 0008 線上驗證）。待回報僅餘：駕照身分再驗證的審查結果。

## Resolution

✅ 完成（2026-11-28）。後續票依賴的四項事實：

1. **發佈商 ID**：見本票 Progress 2026-11-15 條、`public/ads.txt`、`src/config/ads.ts`（四處一致）。
2. **驗證方式**：(A) AdSense 程式碼片段，放在 `src/layouts/BaseLayout.astro` `<head>`；ads.txt 同步上線（0006）。
3. **審核**：2026-11-15 14:38（+08:00）送件，2026-11-28 前通過（使用者口述）。
4. **可建廣告單元的時間點**：2026-11-28（身分驗證與稅務資訊完成同日），5 個單元已建（0004）。

遺留（不阻塞關票）：駕照身分再驗證（因付款資料改為拼音姓名）審查中；US$10 寄 PIN、US$100 付款門檻屬收款流程，在本地圖終點之外。
