# 第四版位採 sticky rail，不用官方 anchor 廣告或浮動錨點

AdSense 政策明文禁止 floating box script（自製浮動框放廣告），而 Google 官方的 anchor／vignette 廣告只透過 Auto Ads 提供（本專案已選手動版位，範圍外）。查證 Ray（israynotarray.com）實站後確認：他的「定位錨點」是頁內 in-flow 容器＋CSS `position:sticky` 的側欄 rail（僅 ≥1100×600 且 fine pointer 的大螢幕啟用），全站沒有任何 `position:fixed` 或浮動覆蓋廣告。本專案照此方案：維持四個版位，第四版位＝sticky rail。

## Considered Options

- **(a) 放棄第四版位**（只留三個版位）——不必，sticky rail 是合規的錨點替代且有 Ray 長期實站實證。
- **(b) 純頁內不動版位**（頁尾上方固定區域）——合規但放棄了錨點效果；sticky rail 是 (b) 的 in-flow 容器＋大螢幕 sticky，閱讀干擾更小。
- **(c) 官方 anchor 廣告格式**——查證不成立：anchor／vignette 屬 Auto Ads，手動廣告單元沒有 anchor 格式。

## Consequences

- sticky 需要版面留白：文章版面右 margin 放 rail（左 margin 是 TOC）；寬度不足的斷點整段回流頁內或省略。
- 小螢幕（<1100px、觸控）一律回流為普通頁內區塊，無錨點效果——刻意的取捨。
- 禁止任何形式的 `position:fixed`、浮動覆蓋、可關閉浮動框放廣告；未來有人想「優化」成浮動錨點時，先讀本 ADR。

## Amendment（2026-11-15 實裝修正）

實裝（0007）時，rail 容器以 `position: absolute` 錨定 `.post-layout` 放入右 margin（與既有 `.post-toc` 左 margin 技術對稱，見 `src/styles/main.css` `.post-toc`），`position: sticky` 用於 inner。
本決策禁止的是 `position: fixed`、transform 浮動、覆蓋內容的浮動框腳本；margin 內絕對定位容器隨文檔捲動、永不覆蓋內容、永不固定於視窗，合規實質與「文檔流內容器」相同（0009 字面「容器在文檔流內」以本條修正為準）。
若未來想把 rail「優化」成 fixed 或浮動覆蓋框，仍須先讀本 ADR。

## Amendment（2026-11-28 實測修正）

- rail 改為**單一**廣告單元：AdSense 規定同一時間只能有一個 sticky 廣告可見，原本上下兩格共用同一 sticky 容器可能同時可見。
- 「小螢幕一律回流為普通頁內區塊」改為**小螢幕不顯示、不請求**（600px 直式單元不適合放文章中），顯示門檻提高到 ≥1280×760（1100～1279px 右 margin 放不下 rail，會被裁切）。
- 詳見 `issues/0003-prototype-ad-placements.md` 與 `issues/0009-anchor-placement-compliance.md` 的 Amendment。
