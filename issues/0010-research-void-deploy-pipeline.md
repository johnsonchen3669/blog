---
title: '研究：Void 部署一條龍的定位與 Astro 整合'
labels: [wayfinder:research]
state: closed
assignee: null
parent: MAP-redesign.md
blocked_by: []
---

## Question

查證 Vite 團隊新推出的 **Void** 框架／套件（使用者描述：「前端一樣是 Astro，是指 Vite 團隊新推出的 void 框架（套件）」，與「部署一條龍」有關）：

1. **正確名稱與來源**：官方名稱、出品方（VoidZero？Vite core team？）、官方網站／repo／公告。
2. **定位**：建置工具？部署服務？開發工具鏈？框架？它在「git push → 建置 → 上線一條龍」裡扮演哪一段。
3. **成熟度**：版本狀態（beta／穩定）、授權、活躍度。
4. **與 Astro 7 的整合**：取代 Astro 自帶 build、包在外、還是管線層整合？有無官方／社群的 Astro 整合範例。
5. **周邊影響**：對 Pagefind 搜尋、圖片最佳化、RSS、giscus、AdSense 驗證片段、ads.txt、自訂網域（johnsonchen.dev）的影響。

事實等級要求：官方文件／官方 repo／官方公告優先；部落格轉述需註明來源等級；查不到的項目誠實寫「查不到」。供「決策：部署搬遷的細節定案」使用。

## Resolution

**研究資產**：分支 `research/void-deploy-pipeline`（永不併回）的 `research/void-deploy-pipeline.md`。以下為摘要，完整引證見該檔。

1. **名稱來源**：Void 確有其物——VoidZero（Vite 團隊公司，2026-06 併入 Cloudflare）出品，口號「Build with Vite. Deploy with Void.」；官網 void.cloud、repo voidzero-dev/void、npm `void`。**VoidZero（公司，voidzero.dev）≠ Void（產品，void.cloud）**。
2. **定位**：full-stack framework（Void SDK）＋部署 CLI＋團隊部署平台，跑在 Cloudflare Workers；在「git push → 建置 → 上線」負責 build 之後整段（資源配置 → DB migration → 部署 → 回傳 URL），`void init --github` 生成 workflow 達成 push 即部署。
3. **成熟度**：npm 1.9.1（2026-11-14）、MIT、一週多個 minor、repo 3,999 commits／686 stars；官方公告 2026-10-15 剛滿月，未宣告 stable；framework mode 的 managed auth 未支援。
4. **Astro 7 整合**：官方專屬文件——**管線層整合、不取代 Astro build**（"Astro keeps its own build"）：`voidPlugin()` 掛 Vite config＋`@astrojs/cloudflare` adapter；需 Astro 7+（Vite 8）與 `nodejs_als`。
5. **周邊影響**：Pagefind／圖片最佳化／RSS／giscus／AdSense／ads.txt 皆為建置期或前端產物，理論上不受影響——**待實測**（官方文件無直接說明）：Pagefind 資料檔與 ads.txt 的靜態 serve、middleware 是否攔截；已列進「實裝：部署一條龍」驗證清單。自訂網域官方明確支援（Cloudflare 直部署即支援；Void Platform 需 `--custom-domains`）；網域若有異動，AdSense 需重新驗證。

**超題警訊**：(a) 部署目標＝Cloudflare Workers——GitHub Pages 去留與 DNS 異動是「決策：部署搬遷的細節定案」的實質決策面；(b) Void 未宣告 stable（公告剛滿月），部署細節決策應含「最小驗證先行再全面搬」選項。
