---
title: '決策：改版分支的內容同步策略'
labels: [wayfinder:grilling]
state: open
assignee: null
parent: MAP-redesign.md
blocked_by: [0012-dual-skin-or-pick-one, 0014-deploy-migration-details]
---

## Question

改版分支長期運行期間，`main` 進新文章／內容更新時分支如何跟上：

- **(A)** 定期 rebase `main`；
- **(B)** 定期 merge `main`；
- **(C)** 只同步 `src/content/`＋`src/assets/blog/`；
- **(D)** 實裝期內容凍結（不合分支，內容等改版上線後一次補）。

判準：衝突面大小（視覺改版動版型與樣式、內容只動 content 與 assets）、同步頻率與成本。
