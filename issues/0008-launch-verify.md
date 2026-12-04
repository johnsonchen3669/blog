---
title: '上線驗證：廣告請求、審核送件與曝光確認'
labels: [wayfinder:task]
state: open
assignee: claude
parent: MAP-adsense.md
blocked_by: [0005-privacy-policy-page, 0006-ads-txt-deploy, 0007-implement-adslot]
---

## Question

部署上線後驗證終點達成（HITL：人確認 AdSense 後台，agent 驗證站台）：

1. 瀏覽器 devtools 確認 adsbygoogle 請求發出、四個版位正常渲染（含待命→載入行為）。
2. AdSense 後台送審（若「[申請 AdSense 帳號並完成網域驗證](0001-adsense-account-signup.md)」尚未送）。
3. 行動裝置與桌機各檢查一次：CLS、閱讀體驗底線、AdBlock 提示表現。
4. 最低合規檢查：隱私權政策頁可達、ads.txt 可達。

終點定義：**站台開始向 Google 請求廣告**。Google 審核的結果與時程不計入終點。

## Progress

- 2026-11-15：靜態檢查先行 ✅（部署後 curl 線上）：
  - 隱私權政策頁可達：`/privacy/` HTTP 200；頁尾入口連結 `href="/privacy/"` 在首頁可點。
  - 三點必載 grep 3/3（advertising cookies／aboutads.info／停用個人化廣告）。
  - ads.txt 可達且內容正確（0006 已關）。
  - 網域驗證片段在 `<head>`（首頁 HTML 確認）。
  - CLS／閱讀體驗底線：版位固定高（`height: var(--ad-height)`）＋unfilled 保留空間；版心與文章頁一致（820px，commit `c5cd45b`）；桌機 1280／手機 375 截圖驗收通過（CDP 模擬視窗，無水平溢出）。
- 待辦（依序）：① 0004 填真 slot ID＋`enabled: true` 後，devtools 確認 adsbygoogle 請求發出、五個廣告單元待命→載入行為；② AdSense 後台送審（若 0001 尚未送）；③ 曝光確認後關票。
- 2026-11-28 20:30（+08:00）：**線上執行期驗證**（headless Chrome＋CDP，實站 johnsonchen.dev；文章頁桌機 1280／手機 375、`/blog/` 列表頁桌機）：
  - ✅ **終點達成：站台已向 Google 請求廣告**——`adsbygoogle.js` 載入，每頁發出 15～19 個 googlesyndication 請求（含 5～12 個廣告請求）。
  - ✅ 五個版位都插入 `<ins>`，`data-ad-slot` 與 0004 對照表一致，`data-adsbygoogle-status="done"`、內含 iframe。
  - ⏳ 全部 `data-ad-status="unfilled"`：預期內（新單元＋headless 瀏覽器，數小時～一兩天才會有填充），曝光由使用者實機確認。
  - ❌ **CLS 預留高度失效（新發現）**：AdSense 對版位外框與 stage 注入 `height: auto !important`，並依 `data-ad-format="auto"`＋`full-width-responsive` 自行決定 `<ins>` 高度——橫幅（預留 90px）實際撐到 280px（手機 375px）、rail（預留 280px）撐到 600px、未填充時塌成 0px。0003 定案的「可變寬＋固定高」與 0007 的防 CLS 設計在真廣告下不成立；待定解法後修正。
- 2026-11-28 21:20（+08:00）：**修正 CLS（使用者定案，Codex 獨立複審後採「方案 4」）**：移除 `auto`＋full-width-responsive，`<ins>` 寬 100%＋inline 固定高度（橫幅 100／90px，以 534px 為界；rail 600px）；rail 只留一個 sticky 單元、去左右內距、門檻 ≥1100×760、小螢幕不顯示不請求；unfilled 改 MutationObserver。本機 preview 實測 375／800／1280／1536：外框高度固定（122／112／112／112px，rail 622px）、unfilled 仍維持高度、rail 小螢幕無請求、首屏只插 1 個 `<ins>`。決策改寫見 0002／0003／0009／ADR 0001 的 Amendment。
- 2026-11-28 21:45（+08:00）：**Codex code-review（mattpocock/skills `code-review`，固定點 `14a3421`）**：Standards 2／Spec 2，皆中。採納：rail 在 1100～1279px 被 `overflow-x:hidden` 裁切 24～62px 仍請求（實測確認）→ 門檻提高到 ≥1280×760、寬度公式扣 16px 捲軸預留；地圖 Decisions 三行加修正註記；補 `assignee`（0001／0004＝johnson、0008＝claude）。
- 待辦：① ~~使用者關閉後台「最佳化行動裝置廣告大小」~~ 使用者已關自動廣告，該子設定隨之不作用；② filled 廣告出現後以真實 Chrome 驗 375／800／1280／1536：外框高度不變、同時只有一個 sticky 廣告可見；③ 通過後關票並收尾地圖。
- 2026-12-04：使用者回報手機與電腦都看過真廣告（重新整理後出現），但首次載入常無廣告，且狀態文字突兀 → 移除所有狀態文字（見 0003 Amendment 末條）；加 `?ads-debug` 除錯模式（console 印各版位插入尺寸、填充狀態與耗時）供查首次載入未填充的原因。本機 preview 驗證：在畫面內的未填充版位保留高度（112／622px）、無文字。
