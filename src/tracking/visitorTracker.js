const TRACKING_ENDPOINT = (import.meta.env.VITE_TRACKING_ENDPOINT || '').trim()
const SITE_KEY = (import.meta.env.VITE_TRACKING_SITE_KEY || 'portfolio').trim()

const OWNER_FLAG_KEY = 'portfolio_owner_optout'

// A reader who has not touched the page for this long is treated as away, so a
// tab left open overnight does not count as eight hours of reading.
const IDLE_AFTER_MS = 60_000
const HEARTBEAT_MS = 30_000
const SCROLL_THRESHOLDS = [25, 50, 75, 90]

// State for the page currently on screen. Every navigation is a full page load
// (see routes.jsx), so there is one of these per load, or per back/forward restore.
let page = null

/**
 * Suppress tracking for the site owner.
 *
 * Visiting the site once with ?owner=1 stores the flag permanently in this
 * browser (?owner=0 clears it). Owner visits are by far the highest-engagement
 * sessions in the data, so leaving them in buries real traffic in the reports.
 * This drops them at the source; OWNER_ASN in the Worker is the network-level
 * backstop for browsers that never got the flag.
 */
function isOwnerVisit() {
  try {
    const flag = new URLSearchParams(window.location.search).get('owner')
    if (flag === '1') localStorage.setItem(OWNER_FLAG_KEY, '1')
    else if (flag === '0') localStorage.removeItem(OWNER_FLAG_KEY)
    return localStorage.getItem(OWNER_FLAG_KEY) === '1'
  } catch {
    // Private mode or blocked storage — fall through and track normally.
    return false
  }
}

function newId() {
  return (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// Browsers with storage blocked throw on the first access. They get an id that
// lasts for this page only, rather than an exception that stops the site rendering.
const fallbackIds = {}

function getOrCreateId(storageName, key) {
  try {
    const storage = window[storageName]
    const existing = storage.getItem(key)
    if (existing) return existing
    const created = newId()
    storage.setItem(key, created)
    return created
  } catch {
    fallbackIds[key] ??= newId()
    return fallbackIds[key]
  }
}

function buildBaseEvent() {
  return {
    siteKey: SITE_KEY,
    visitorId: getOrCreateId('localStorage', 'portfolio_visitor_id'),
    sessionId: getOrCreateId('sessionStorage', 'portfolio_session_id'),
    pageUrl: window.location.href,
    path: window.location.pathname,
    referrer: document.referrer || null,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
    language: navigator.language || null,
    screen: {
      width: window.screen?.width || null,
      height: window.screen?.height || null,
    },
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight,
    },
    doNotTrack: navigator.doNotTrack || null,
    touchPoints: navigator.maxTouchPoints || 0,
    webdriver: navigator.webdriver === true,
  }
}

/**
 * Send one event. text/plain keeps this a "simple" cross-origin request: with
 * application/json the browser must ask permission first (a CORS preflight), and
 * that second round trip is what lost nearly every event sent as a page closed.
 * The Worker parses the body as JSON whatever the header says.
 */
function postEvent(type, payload = {}) {
  if (!TRACKING_ENDPOINT) return

  // Tracking must never interfere with the page, so nothing here may throw.
  try {
    if (isOwnerVisit()) return

    const url = `${TRACKING_ENDPOINT.replace(/\/$/, '')}/collect`
    const body = JSON.stringify({ type, timestamp: Date.now(), ...buildBaseEvent(), ...payload })
    const contentType = 'text/plain;charset=UTF-8'

    // keepalive lets the request outlive the page; sendBeacon covers browsers without it.
    if (!('keepalive' in Request.prototype) && navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: contentType }))
      return
    }

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
      credentials: 'omit',
      keepalive: true,
    }).catch(() => {})
  } catch {
    // Ignored on purpose.
  }
}

function pctScrolled() {
  const doc = document.documentElement
  const max = Math.max(1, doc.scrollHeight - window.innerHeight)
  return Math.min(100, Math.round((Math.max(0, window.scrollY) / max) * 100))
}

/** Bank the active time since the last call: visible, and used within IDLE_AFTER_MS. */
function settleActiveTime() {
  const now = performance.now()
  if (page.visible) {
    const activeUntil = Math.min(now, page.lastInputAt + IDLE_AFTER_MS)
    page.activeMs += Math.max(0, activeUntil - page.settledAt)
  }
  page.settledAt = now
}

function pageMetrics() {
  settleActiveTime()
  return {
    pageId: page.id,
    engagedMs: Math.round(performance.now() - page.startedAt),
    activeMs: Math.round(page.activeMs),
    scrollMax: page.maxScroll,
    hadInput: page.hadInput,
  }
}

function beginPage() {
  const now = performance.now()
  page = {
    id: newId(),
    startedAt: now,
    settledAt: now,
    lastInputAt: now,
    activeMs: 0,
    visible: document.visibilityState === 'visible',
    maxScroll: 0,
    thresholdsSent: new Set(),
    hadInput: false,
    lastReport: '',
  }
  postEvent('page_view', { pageId: page.id })
}

export function trackPageView() {
  if (page) return

  // Chrome can load a page in the background before the visitor opens it. That
  // is not a visit until it is actually shown.
  if (document.prerendering) {
    document.addEventListener('prerenderingchange', () => { if (!page) beginPage() }, { once: true })
    return
  }
  beginPage()
}

/** What was clicked, in words the report can show. Returns null for non-links. */
function describeClick(event) {
  const link = event.target?.closest?.('a[href]')
  if (!link) return null

  const url = new URL(link.href, window.location.href)
  let kind = 'page'
  let target = url.pathname

  if (url.protocol === 'mailto:') {
    kind = 'email'
  } else if (url.origin !== window.location.origin) {
    kind = 'external'
    target = url.host + url.pathname
  } else if (url.pathname === window.location.pathname && url.hash) {
    kind = 'jump'
    target = url.hash
  }

  const clean = text => (text || '').replace(/\s+/g, ' ').trim().slice(0, 80)
  const area = link.closest('article, section, nav, header, aside')
  return {
    kind,
    target: target.slice(0, 200),
    text: clean(link.innerText) || clean(link.getAttribute('aria-label')),
    area: clean(area?.querySelector('h1, h2, h3')?.textContent) || clean(area?.getAttribute('aria-label')),
  }
}

export function startEngagementTracking() {
  if (!TRACKING_ENDPOINT) return () => {}

  // Each report carries running totals, so a repeat with nothing new is skipped.
  const report = type => {
    if (!page) return
    const metrics = pageMetrics()
    const signature = `${page.id}|${Math.round(metrics.activeMs / 500)}|${metrics.scrollMax}`
    if (signature === page.lastReport) return
    page.lastReport = signature
    postEvent(type, metrics)
  }

  const noteActivity = () => {
    settleActiveTime()
    page.lastInputAt = performance.now()
  }

  const onInput = event => {
    if (!page) return
    noteActivity()
    // Only whether a real input happened. Never which key, or where.
    if (event.isTrusted) page.hadInput = true
  }

  const onScroll = () => {
    if (!page) return
    noteActivity()
    page.maxScroll = Math.max(page.maxScroll, pctScrolled())
    SCROLL_THRESHOLDS.forEach(t => {
      if (page.maxScroll >= t && !page.thresholdsSent.has(t)) {
        page.thresholdsSent.add(t)
        postEvent('scroll_depth', { ...pageMetrics(), scrollDepth: t })
      }
    })
  }

  // Sent as an engagement event with a `click` field: the event types the Worker
  // accepts are a fixed list, and a click is one more engagement signal.
  const onClick = event => {
    if (!page || (event.type === 'auxclick' && event.button !== 1)) return
    let click = null
    try {
      click = describeClick(event)
    } catch {
      return
    }
    if (click) postEvent('engagement', { ...pageMetrics(), click })
  }

  const onVisibility = () => {
    if (!page) return
    settleActiveTime()
    page.visible = document.visibilityState === 'visible'
    if (page.visible) page.lastInputAt = performance.now()
    else report('visibility_hidden')
  }

  const onPageHide = () => report('session_end')

  // Back/forward can restore a finished page from memory without loading it again.
  const onPageShow = event => {
    if (event.persisted) beginPage()
  }

  const inputEvents = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']
  const passive = { passive: true }
  const heartbeat = window.setInterval(() => report('engagement'), HEARTBEAT_MS)

  inputEvents.forEach(name => window.addEventListener(name, onInput, passive))
  window.addEventListener('scroll', onScroll, passive)
  document.addEventListener('click', onClick, true)
  document.addEventListener('auxclick', onClick, true)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pagehide', onPageHide)
  window.addEventListener('pageshow', onPageShow)

  return () => {
    clearInterval(heartbeat)
    inputEvents.forEach(name => window.removeEventListener(name, onInput, passive))
    window.removeEventListener('scroll', onScroll, passive)
    document.removeEventListener('click', onClick, true)
    document.removeEventListener('auxclick', onClick, true)
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('pagehide', onPageHide)
    window.removeEventListener('pageshow', onPageShow)
  }
}
