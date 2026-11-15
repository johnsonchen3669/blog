# Google AdSense 變現（johnsonchen-field-notes）

本部落格投放 Google 廣告、以不打擾閱讀為前提變現的領域語言。

## Language

**AdSense**:
Google 的廣告分潤方案，站長在自己的站台投放廣告並按曝光／點擊分潤。
_Avoid_: Google 廣告、Google Ads、光告

**發佈商**（publisher）:
投放 AdSense 廣告並收取分潤的站台擁有者。
_Avoid_: 站長、publisher（正文用中文）

**發佈商 ID**（publisher ID）:
AdSense 帳號的唯一識別，所有廣告請求的歸屬單位。
_Avoid_: pub ID、client ID

**廣告單元**（ad unit）:
在 AdSense 後台建立的一個投放單位，持有單一版位的投放設定；一個版位對應一個廣告單元，唯定位錨點對應兩個（上格／下格）。
_Avoid_: 廣告位、ad slot

**版位**（placement）:
廣告在站台版面上的一個呈現位置；本專案共四個：文章開頭、文章結尾、文章列表每 5 篇穿插、定位錨點（sticky rail）。
_Avoid_: 廣告位（易與廣告單元混淆）

**定位錨點廣告**（anchor ad）:
側欄 sticky rail 廣告：頁內 in-flow 容器以 CSS `position:sticky` 附著於視窗上方，捲動時跟隨但不覆蓋內容，僅大螢幕啟用（Ray 實站方案）。
_Avoid_: 浮動廣告、floating box、fixed 廣告

**待命載入**（lazy-load on scroll）:
廣告先以「待命」狀態預留版位，捲動進入視窗才開始載入投放。
_Avoid_: 懶載入、lazy loading

**最低合規**:
通過 AdSense 政策所需的最低揭露門檻——隱私權政策頁與 ads.txt，不含同意管理橫幅。
_Avoid_: 完整合規

**網站審核**（site review):
Google 對新增站台是否允許投放廣告的審查；其結果與時程不計入本 effort 的終點。
_Avoid_: 過審、審核通過

# 架構搬遷與畫面改版（johnsonchen-field-notes）

部署一條龍搬遷與全站視覺改版的領域語言（見 issues/MAP-redesign.md）。

## Language

**部署一條龍**（one-stop deploy）:
git push → 自動建置 → 自動上線的單軌部署管線；對比現狀 GitHub Pages＋Vercel 雙軌同步。
_Avoid_: 部署流水線、CI/CD（泛稱，不指本管線）

**Void**:
VoidZero（Vite 團隊公司；2026-06 併入 Cloudflare）推出的 full-stack 框架＋部署 CLI＋團隊部署平台（void.cloud、npm `void`），跑在 Cloudflare Workers；本專案以其達成部署一條龍，Astro 自帶 build 保留、走管線層整合。
_Avoid_: VoidZero（公司名，非產品）、void 框架（正名 Void）

**樣張**（comp）:
視覺決策用的靜態對比稿——每款＝首頁＋文章頁、各 light／dark 兩態，供看圖定案，不是實裝。
_Avoid_: 原型（易與可互動原型混淆）、mockup（正文用中文）

**水墨皮**（ink-wash skin）:
視覺皮之一：水墨語彙進標題筆觸、背景渲染、分隔元素，不進正文；light／dark 兩態皆可套用。
_Avoid_: 水墨風（泛稱）、水墨亮版（dark 態亦有水墨皮）

**電玩皮**（pixel-game skin）:
視覺皮之一：像素語彙進標題、游標、按鈕、邊框、裝飾、互動回饋，不進正文；light／dark 兩態皆可套用。
_Avoid_: 像素風（泛稱）、像素電玩暗版、8-bit（正文用中文）

**主題配對**（theme pair）:
light 與 dark 各套用哪套皮的組合；候選三款＝水墨/水墨、水墨/電玩、電玩/電玩（0011 樣張對比、0012 定案）。
_Avoid_: 雙主題皮（舊詞）、雙主題、配色方案

**骨架留皮換**:
改版護欄：站名、JC 標、資訊架構、閱讀工學保留；顏色、字體、紋理、元件視覺全部重做。
_Avoid_: 換皮（單獨使用不含「骨架保留」前提）
