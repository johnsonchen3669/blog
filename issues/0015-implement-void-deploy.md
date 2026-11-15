---
title: '實裝：部署一條龍進 migration/void-deploy 分支'
labels: [wayfinder:task]
state: open
assignee: null
parent: MAP-redesign.md
blocked_by: [0014-deploy-migration-details]
---

## Question

依「決策：部署搬遷的細節定案」在 `migration/void-deploy` 分支實裝部署一條龍：

1. 過四道關卡（check／lint／format／build）＋推分支預覽驗證。
2. 延續檢查：`/ads.txt` 可達且內容逐字正確（Void middleware 不攔截）、網域驗證片段在 `<head>`、`/privacy/` 可達、Pagefind 搜尋可用（資料檔靜態 serve）。
3. 合併 `main` 為第一順位（地圖 Notes⑤：AdSense 收尾後、畫面改版之前）。
