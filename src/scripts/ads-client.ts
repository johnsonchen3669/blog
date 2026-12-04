// AdSense 待命載入 client（0007 實裝）。
// 依 0002 Resolution：捲動接近才插入 <ins>＋push({})、每單元只 push 一次、禁用 display:none 前置。
// 不顯示任何狀態文字（2026-12-04 使用者定案，取代 0003 的待命句與「此版位目前沒有廣告」）；無 AdBlock 提示。
// 0008 複審：不用 auto＋full-width-responsive（Google 會自行撐高版位）；<ins> 寬 100%＋inline 固定高度，
// unfilled 改以 MutationObserver 監看 data-ad-status（官方建議），不再單次逾時判定。
// 除錯：網址加 ?ads-debug，console 印各版位插入尺寸、填充狀態與耗時（自載入起算）。
import { ADS } from '~/config/ads'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

const DEBUG = new URLSearchParams(location.search).has('ads-debug')

function debug(slot: string, message: string): void {
  if (DEBUG)
    console.info(`[ads] ${slot} +${Math.round(performance.now())}ms ${message}`)
}

let scriptPromise: Promise<void> | null = null

function loadAdsenseScript(): Promise<void> {
  scriptPromise ??= new Promise((resolve, reject) => {
    // BaseLayout <head> 已有驗證片段（0001）：同款腳本已在頁面即直接就緒，避免重複載入。
    if (document.querySelector('script[src*="adsbygoogle.js"]')) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.async = true
    script.crossOrigin = 'anonymous'
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.client}`
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('adsbygoogle.js load failed'))
    document.head.append(script)
  })
  return scriptPromise
}

// 沒有廣告（unfilled 或腳本被攔截）：版位還在視窗下方＝整格收起（讀者看不到位移）；
// 已在視窗內或上方＝保留空白高度、隱藏框線與角標（收起會讓正在讀的內容跳動）。
function settleEmpty(stage: HTMLElement): void {
  const slot = stage.closest<HTMLElement>('.ad-slot')
  if (!slot) return
  // AdSense 可能在祖先注入 height:auto!important；移除後 stage 回到 ads.css 的預留高度。
  for (const el of [stage, slot]) el.style.removeProperty('height')
  stage.replaceChildren()
  if (slot.getBoundingClientRect().top >= window.innerHeight) slot.hidden = true
  else slot.classList.add('is-empty')
}

function insertAd(stage: HTMLElement): void {
  const slot = stage.dataset.adUnit
  if (!slot) return
  const ins = document.createElement('ins')
  ins.className = 'adsbygoogle'
  ins.dataset.adClient = ADS.client
  ins.dataset.adSlot = slot
  // 官方「可變寬＋固定高」修改：尺寸寫在 <ins> inline style（外部 stylesheet 定尺寸不受支援）。
  ins.style.cssText = `display:block;width:100%;height:${stage.clientHeight}px`
  stage.replaceChildren(ins)
  debug(slot, `push ${ins.offsetWidth}x${ins.offsetHeight}`)
  new MutationObserver((_, observer) => {
    const status = ins.dataset.adStatus
    if (!status) return
    observer.disconnect()
    debug(slot, status)
    if (status === 'unfilled') settleEmpty(stage)
  }).observe(ins, { attributeFilter: ['data-ad-status'] })
  try {
    ;(window.adsbygoogle = window.adsbygoogle || []).push({})
  } catch (error) {
    debug(slot, `push failed: ${String(error)}`)
    settleEmpty(stage)
  }
}

function setup(): void {
  const stages = document.querySelectorAll<HTMLElement>('[data-ad-stage]')
  // 未啟用（0004 尚未填 ID）：保留待命框，不發任何請求。
  if (stages.length === 0 || !ADS.enabled) return
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        io.unobserve(entry.target)
        const stage = entry.target as HTMLElement
        loadAdsenseScript()
          .then(() => insertAd(stage))
          // 腳本載入失敗（多為攔截擴充）＝同沒有廣告處理，不提示、不打擾。
          .catch(() => {
            debug(stage.dataset.adUnit ?? '', 'adsbygoogle.js load failed')
            settleEmpty(stage)
          })
      }
    },
    { rootMargin: '200px 0px' }
  )
  stages.forEach((stage) => io.observe(stage))
}

setup()
