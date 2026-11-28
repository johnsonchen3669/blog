---
title: 'AdSense 後台建立廣告單元、取得版位 ID'
labels: [wayfinder:task]
state: closed
assignee: johnson
parent: MAP-adsense.md
blocked_by: [0001-adsense-account-signup, 0003-prototype-ad-placements]
---

## Question

帳號開通、原型定案後，在 AdSense 後台為各版位建立對應的廣告單元。這是 HITL 任務票：人在後台操作，agent 給逐步清單。清單內容：

1. 依「[原型：版位與待命廣告元件的樣張](0003-prototype-ad-placements.md)」定案的格式與尺寸策略建立各版位廣告單元；共 **5 個單元**：文章開頭、文章結尾、列表穿插、定位錨點上格、定位錨點下格（0003 Resolution）。
2. ~~決定是否關閉「Fill empty in-page ads」~~ **已定案：關閉**（0003 Resolution 第 6 點）——空版位誠實留白，不顯示 Google 內容建議（研究票警訊 (c)）。
3. 廣告標題字串遵守研究票結論（只能用「Advertisements」或「Sponsored Links」）。

完成時記錄（「[實作：AdSlot 元件與載入時機整合進版面](0007-implement-adslot.md)」依賴這張對照表）：每個版位的廣告單元名稱、`data-ad-slot` ID、格式、發佈商 ID。

## Resolution

2026-11-28 後台建置完成（HITL，使用者操作、agent 給步驟）：5 個單元全用**多媒體廣告**、大小**響應式／自動大小**、**「填放空白的多則版內廣告（Fill empty in-page ads）」逐一關閉**；角標文案維持 0003 定稿「Sponsored Links」。slot ID 已填入 `src/config/ads.ts` 並 `enabled: true`——廣告請求開關已啟用（線上驗證見 [0008](0008-launch-verify.md)）。

發佈商 ID：`ca-pub-4122726849294037`

| 版位 | 廣告單元名稱 | `data-ad-slot` | 格式 |
| --- | --- | --- | --- |
| 文章開頭 | `article-start` | `8878859182` | 多媒體廣告、響應式（可變寬＋90px 預留） |
| 文章結尾 | `article-end` | `2720644949` | 同上 |
| 列表穿插 | `list-inline` | `9283997951` | 同上 |
| 定位錨點 rail 上格 | `rail-sky-top` | `9094481605` | 多媒體廣告、響應式（280px 預留） |
| 定位錨點 rail 下格 | `rail-sky-bottom` | `8791229275` | 同上 |

## Amendment（2026-11-28）

`rail-sky-bottom` 已自站台停用（rail 只留一個 sticky 單元，見 0003 Amendment）；後台單元保留未刪，`src/config/ads.ts` 僅留註記。
