---
title: '架構搬遷與畫面改版（Void 部署一條龍＋水墨／像素視覺）'
labels: [wayfinder:map]
state: open
assignee: null
parent: null
blocked_by: []
---

## Destination

johnsonchen-field-notes（Astro 7）換上 Vite 團隊 Void 的**部署一條龍**（git push → 建置 → 上線，單軌）與**全站新視覺**（水墨皮／電玩皮；三款主題配對樣張——水墨/水墨、水墨/電玩、電玩/電玩——看圖定案），實裝上線收工。護欄：文章閱讀工學（820px 版心）與五個廣告版位相容不退讓。**帶實裝**：實裝全在分支；`main` 凍結至 AdSense 審核結果出爐且「Google AdSense 變現之路」收尾，合併順序＝部署搬遷先、畫面改版隨後。

## Notes

- 領域：Astro 7 靜態部落格 `johnsonchen-field-notes`（repo `~/Desktop/workspace/projects/blog`）。與「Google AdSense 變現之路」（[MAP-adsense.md](MAP-adsense.md)）共用 repo 與 `main`。
- **帶實裝**（使用者覆寫 wayfinder 預設）：實裝票由 agent 動手，全在分支。
- 已定護欄（charting grilling 定案）：
  1. **骨架留皮換**——站名、JC 標、資訊架構（kicker→標題→日期列→正文）、閱讀工學保留；顏色、字體、紋理、元件視覺全部重做。
  2. **風格語彙不進正文**——像素／水墨只用於標題、游標、按鈕、邊框、裝飾、互動回饋；正文維持高可讀字體。
  3. **範圍＝全站**（首頁、列表、系列、文章、隱私權頁）。
  4. **底線**＝820px 閱讀工學＋五廣告版位相容（守 AdSense 地圖成果）。
  5. **合併時機**——`main` 凍結至 AdSense 審核結果出爐＋0004/0008 收尾；合併順序：部署搬遷（`migration/void-deploy`）先、畫面改版（`redesign/visual`）隨後。
- 分支：`migration/void-deploy`（部署線）、`redesign/visual`（畫面線）；研究資產在永不併回的 `research/*` 分支。
- 守 repo `AGENTS.md`：變更需通過 `bun run check` / `lint` / `format` / `build`；開發指令 `vp run dev` / `vp run build`。
- 技能：票面類型指名的技能必載（research → research；prototype → prototype；grilling → grilling ＋ domain-modeling）。
- 術語決議即時寫入根目錄 `GLOSSARY.md`。
- 追蹤器運作方式見 [issues/README.md](README.md)。

## Decisions so far

<!-- one line per closed ticket：票名連票檔＋一行摘要 -->

- [研究：Void 部署一條龍的定位與 Astro 整合](0010-research-void-deploy-pipeline.md)：Void＝VoidZero（Vite 團隊，2026-06 併入 Cloudflare）的 full-stack 框架＋部署 CLI＋平台（Cloudflare Workers），`void init --github` 達成 push 即上線；Astro 走管線層整合不取代 build；npm 1.9.1／MIT／未宣告 stable；Pagefind／ads.txt 靜態 serve 待實測；網域異動 AdSense 需重驗。

## Not yet specified

- **主題切換的產品細節**：預設亮／暗、跟隨系統與否、切換器的位置與樣式——等「決策：主題配對選型」定案才成題（三款候選皆含 light/dark，此題必做，差別只在皮的數量）。
- **字體選型**：水墨風中文標題字（楷書系／宋體系候選）、像素風中英像素字型的盤點與授權——樣張方向定案後成題。
- **動態與互動語彙的尺度**：轉場、游標、hover 回饋、載入動畫各用多少——樣張定案後成題。

## Out of scope

- **內容與文案**（文章正文、SEO 文案）——本圖只動架構與視覺。
- **廣告邏輯重寫**——`AdSlot`／待命載入 client 維持相容即可，成果守「Google AdSense 變現之路」。
- **多語版、CMS 引進、留言系統更換**——不動內容基礎設施。
