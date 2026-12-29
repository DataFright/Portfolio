// Turns raw tracker events into people, visits, pages and clicks, and decides
// which visitors are real. Pure functions: no network, no files.

const VISIT_GAP_MS = 30 * 60_000
const PAGE_GAP_CAP_MS = 30 * 60_000

const BOT_UA = /(bot|spider|crawler|slurp|wget|curl|headless|python-requests|go-http-client)/i

// Hosting companies, cloud regions and proxy sellers: where scrapers live and
// people do not. Google Fiber is a home ISP, so "google" alone is not listed.
const MACHINE_NETWORK = new RegExp([
  '\\bamazon(\\.com| technologies| data)', '\\baws\\b', 'google llc', 'google cloud', 'microsoft', 'azure',
  'meta platforms', 'facebook', 'digitalocean', 'linode', 'akamai', '\\bovh\\b', 'oracle', 'cloudflare',
  'vultr', 'constant company', 'choopa', 'alibaba', 'huawei', 'tencent', 'byteplus', 'bytedance',
  'contabo', 'hetzner', 'leaseweb', 'scaleway', 'hostroyale', 'hostpapa', 'egihosting', 'extravm',
  'code200', 'oxylabs', 'bright ?data', 'luminati', 'smartproxy', 'packethub', 'oculus networks', 'truview',
  'aventice', 'aviation re', 'interworks', 'palo alto networks', 'ctrls', 'ahrefs', 'dataprovider',
  'reflectionai', 'roeth', 'hosting', 'datacenter', 'data center', 'internet utilities',
].join('|'), 'i')

const SEARCH_ENGINE = /(^|\.)(google|bing|duckduckgo|yahoo|ecosia|brave|startpage|kagi)\./i

const canonicalZone = zone => {
  try {
    return new Intl.DateTimeFormat('en', { timeZone: zone }).resolvedOptions().timeZone
  } catch {
    return null
  }
}

const zonesByCountry = new Map()
function countryHasZone(country, zone) {
  if (!country || !zone) return true
  if (!zonesByCountry.has(country)) {
    let zones = null
    try {
      const locale = new Intl.Locale(`und-${country}`)
      zones = new Set((locale.getTimeZones?.() ?? locale.timeZones ?? []).map(canonicalZone))
    } catch {
      // Not a country code we know. Give the benefit of the doubt.
    }
    zonesByCountry.set(country, zones)
  }
  const zones = zonesByCountry.get(country)
  return !zones?.size || zones.has(canonicalZone(zone))
}

const hostOf = url => {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return null
  }
}

function parsePayload(row) {
  try {
    return JSON.parse(row.payload_json) || {}
  } catch {
    return {}
  }
}

/** For events with no page id: the page in this session that the event came from. */
function findOlderPage(pages, event) {
  const candidates = pages.filter(p => p.session === event.session_id && p.path === (event.path || '/'))
  if (!event.engaged_ms) return candidates.at(-1)
  // Several tabs can share a session. Time since opening tells them apart.
  const opened = event.ts - event.engaged_ms
  return candidates.sort((a, b) => Math.abs(b.start - opened) - Math.abs(a.start - opened)).at(-1)
}

/**
 * Events recorded before the December 2026 tracker update carry no page id and
 * no active time, so their page durations are worked out from the gaps between
 * events. `timing` says how far to trust each one:
 *   measured  - active time reported by the page itself
 *   estimated - from event times; may include time the visitor was away
 *   short     - nothing arrived after the page opened, so under about 30 seconds
 */
function buildPages(events) {
  const pages = []
  const byId = new Map()

  for (const event of events) {
    const { payload } = event
    let current = null
    if (payload.pageId) current = byId.get(payload.pageId)
    else if (event.event_type !== 'page_view') current = findOlderPage(pages, event)

    if (!current) {
      current = {
        path: event.path || '/', start: event.ts, last: event.ts, session: event.session_id,
        measured: Boolean(payload.pageId), openMs: 0, activeMs: 0, scroll: 0,
        scrollTimes: [], clicks: [], hadInput: false, referrer: event.referrer,
      }
      pages.push(current)
      if (payload.pageId) byId.set(payload.pageId, current)
    }

    current.last = Math.max(current.last, event.ts)
    current.openMs = Math.max(current.openMs, event.engaged_ms || 0)
    current.activeMs = Math.max(current.activeMs, Number(payload.activeMs) || 0)
    current.scroll = Math.max(current.scroll, event.scroll_max || 0)
    current.hadInput ||= payload.hadInput === true
    if (event.event_type === 'scroll_depth') current.scrollTimes.push(event.ts)
    if (payload.click && typeof payload.click === 'object') {
      const text = value => (typeof value === 'string' ? value : '')
      current.clicks.push({
        ts: event.ts,
        kind: text(payload.click.kind),
        target: text(payload.click.target),
        text: text(payload.click.text),
        area: text(payload.click.area),
      })
    }
  }

  for (const item of pages) {
    if (item.measured) {
      item.ms = item.activeMs
      item.timing = item.activeMs > 0 ? 'measured' : 'short'
      continue
    }
    const next = pages.find(other => other.session === item.session && other.start > item.start)
    const gap = next ? next.start - item.start : 0
    item.ms = Math.max(item.last - item.start, item.openMs, gap <= PAGE_GAP_CAP_MS ? gap : 0)
    item.timing = item.ms > 0 ? 'estimated' : 'short'
  }
  return pages
}

function buildVisits(pages) {
  const visits = []
  for (const item of [...pages].sort((a, b) => a.start - b.start)) {
    let visit = visits.at(-1)
    const visitEnd = visit && Math.max(...visit.pages.map(p => Math.max(p.last, p.start + p.ms)))
    if (!visit || item.start - visitEnd > VISIT_GAP_MS) {
      const host = hostOf(item.referrer)
      visit = { start: item.start, source: host, pages: [] }
      visits.push(visit)
    }
    visit.pages.push(item)
  }

  for (const visit of visits) {
    // Pages open side by side overlap, so a visit never lasts longer than the clock says.
    const elapsed = Math.max(...visit.pages.map(p => p.start + p.ms)) - visit.start
    visit.ms = Math.min(elapsed, visit.pages.reduce((sum, item) => sum + item.ms, 0))
    visit.timing = visit.pages.every(p => p.timing === 'measured') ? 'measured'
      : visit.ms > 0 ? 'estimated' : 'short'
    visit.clicks = visit.pages.flatMap(item => item.clicks)
  }
  return visits
}

/** Did the page scroll the way a hand scrolls, rather than jump in one frame? */
function scrollStyle(pages) {
  let style = null
  for (const { scrollTimes, start } of pages) {
    if (!scrollTimes.length) continue
    const first = Math.min(...scrollTimes)
    const span = Math.max(...scrollTimes) - first
    if (span >= 400 || (scrollTimes.length === 1 && first - start >= 800)) return 'gradual'
    if (scrollTimes.length >= 3) style = 'jump'
  }
  return style
}

function judge(visitor, ownHosts) {
  const { events, pages, visits } = visitor
  const latest = events.at(-1)
  const evidence = []
  const add = (points, why) => evidence.push({ points, why })

  if (events.some(e => BOT_UA.test(e.ua || ''))) add(-20, 'Says it is a bot or crawler')
  if (events.some(e => e.payload.webdriver === true)) add(-20, 'Browser is under automated control')
  if (events.some(e => MACHINE_NETWORK.test(e.as_org || ''))) add(-6, 'Comes from a hosting or scraping network')

  if (/^(utc|etc\/)/i.test(latest.timezone || '')) add(-3, 'No real time zone set')
  else if (!countryHasZone(latest.country, latest.timezone)) add(-2, 'Time zone does not match the country')

  const { screen_w: sw, screen_h: sh, viewport_w: vw, viewport_h: vh } = latest
  if (visitor.device === 'Computer' && sw && sh) {
    if (vw > sw || vh > sh) add(-3, 'Window is bigger than the screen')
    else if (vw === sw && vh === sh) add(-2, 'No browser frame around the page')
  }

  const style = scrollStyle(pages)
  if (style === 'gradual') add(3, 'Scrolled the way a person does')
  if (style === 'jump') add(-4, 'Jumped to the bottom in an instant')

  const days = new Set(visits.map(v => new Date(v.start).toISOString().slice(0, 10)))
  if (days.size > 1) add(3, `Came back on ${days.size} different days`)
  if (pages.some(p => p.clicks.length)) add(3, 'Clicked links')
  if (pages.some(p => p.hadInput)) add(3, 'Used a mouse, touch screen or keyboard')
  else if (pages.some(p => p.measured && p.ms >= 5000)) add(-2, 'Never touched the page')
  if (new Set(pages.map(p => p.path)).size > 1) add(2, 'Looked at more than one page')

  const sources = visits.map(v => v.source).filter(host => host && !ownHosts.has(host))
  if (sources.some(host => SEARCH_ENGINE.test(host))) add(2, 'Came from a search engine')

  if (!evidence.some(e => e.points > 0) && pages.length === 1) add(-1, 'One page, no scrolling')
  return evidence
}

/** The evidence as one sentence: what points to a person, then what points away. */
export function explain(evidence) {
  const list = keep => evidence.filter(keep).map(e => e.why).join('; ')
  const signs = list(e => e.points > 0)
  const doubts = list(e => e.points < 0)
  return [signs && `Looks human: ${signs}`, doubts && `Doubts: ${doubts}`].filter(Boolean).join('. ') || 'No strong signs either way'
}

const verdictFor = evidence => {
  const score = evidence.reduce((sum, item) => sum + item.points, 0)
  if (score >= 3) return 'person'
  return score <= -2 ? 'bot' : 'unsure'
}

function deviceOf(event) {
  const ua = event.ua || ''
  if (/ipad|tablet/i.test(ua)) return 'Tablet'
  if (/iphone/i.test(ua)) return 'iPhone'
  if (/android/i.test(ua)) return 'Android phone'
  return 'Computer'
}

function isOwner(events, owner) {
  if (!owner?.asn) return false
  return events.some(e => e.asn === owner.asn && (!owner.city || e.city === owner.city))
}

/**
 * @param rows   raw rows from the Worker's export endpoint
 * @param config { owner: { asn, city }, people: { [visitorId]: { name } }, siteHosts: [] }
 */
export function analyze(rows, config = {}) {
  const ownHosts = new Set((config.siteHosts || []).map(host => host.replace(/^www\./, '')))
  const grouped = new Map()

  for (const row of rows) {
    const event = { ...row, payload: parsePayload(row) }
    if (!grouped.has(row.visitor_id)) grouped.set(row.visitor_id, [])
    grouped.get(row.visitor_id).push(event)
  }

  const visitors = [...grouped].map(([id, events]) => {
    events.sort((a, b) => a.ts - b.ts)
    const latest = events.at(-1)
    const pages = buildPages(events)
    const visitor = {
      id,
      events,
      pages,
      visits: buildVisits(pages),
      name: config.people?.[id]?.name || null,
      device: deviceOf(latest),
      network: latest.as_org || 'Unknown network',
      places: [...new Set(events.map(e => [e.city, e.region, e.country].filter(Boolean).join(', ')))].filter(Boolean),
      first: events[0].ts,
      last: latest.ts,
    }
    visitor.evidence = judge(visitor, ownHosts)
    visitor.verdict = isOwner(events, config.owner) ? 'you' : verdictFor(visitor.evidence)
    // You named them, so they are a person whatever the evidence says.
    if (visitor.name && visitor.verdict !== 'you') visitor.verdict = 'person'
    return visitor
  })

  // The same window and screen size arriving from several networks, with nothing
  // human about any of them, is one scraper renting many addresses.
  const shape = v => {
    const e = v.events.at(-1)
    return [e.screen_w, e.screen_h, e.viewport_w, e.viewport_h].join('x')
  }
  const blank = visitors.filter(v => v.verdict !== 'you' && !v.evidence.some(e => e.points > 0))
  const networksByShape = new Map()
  for (const v of blank) {
    if (!networksByShape.has(shape(v))) networksByShape.set(shape(v), new Set())
    networksByShape.get(shape(v)).add(v.network)
  }
  for (const v of blank) {
    if (networksByShape.get(shape(v)).size < 2) continue
    v.evidence.push({ points: -4, why: 'Identical browser seen on several networks' })
    if (!v.name) v.verdict = verdictFor(v.evidence)
  }

  for (const v of visitors) {
    for (const visit of v.visits) if (ownHosts.has(visit.source)) visit.source = null
  }
  return visitors.sort((a, b) => b.last - a.last)
}

/** Page through the export endpoint, which returns at most 1000 rows, newest first. */
export async function fetchEvents(request, since, until) {
  const rows = new Map()
  let end = until
  for (;;) {
    const query = new URLSearchParams({
      since: new Date(since).toISOString(), until: new Date(end).toISOString(), limit: '1000',
    })
    const { results = [] } = await request(`/admin/export?${query}`)
    const before = rows.size
    for (const row of results) {
      rows.set([row.ts, row.session_id, row.event_type, row.path, row.payload_json].join('|'), row)
    }
    if (results.length < 1000) break
    const oldest = results.at(-1).ts
    // Rows sharing the oldest timestamp may be split across two responses, so ask
    // for it again, unless that brought back nothing new.
    end = rows.size === before ? oldest - 1 : oldest
  }
  return [...rows.values()]
}
