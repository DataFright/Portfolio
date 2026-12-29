// Runs inside the generated report. Every value here came from a visitor's
// browser and could be hostile, so text only ever goes in through textContent.
const DATA = JSON.parse(document.getElementById('data').textContent)
const DAY = 86_400_000
const KINDS = [
  { key: 'new', label: 'New people', one: 'New person' },
  { key: 'known', label: 'People you know', one: 'Someone you know' },
  { key: 'unsure', label: 'Not sure', one: 'Not sure' },
]
const RANGES = [[7, '7 days'], [30, '30 days'], [90, '90 days'], [183, '6 months']]
const state = { days: 183, unsure: true }

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value)
    else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : value)
  }
  node.append(...children.flat().filter(child => child != null && child !== false))
  return node
}

function svg(tag, attrs = {}, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
  if (text != null) node.textContent = text
  return node
}

const plural = (n, one, many = `${one}s`) => `${n.toLocaleString()} ${n === 1 ? one : many}`
const dateOf = (ts, options) => new Date(ts).toLocaleString([], options)
const shortDay = ts => dateOf(ts, { month: 'short', day: 'numeric' })
const fullTime = ts => dateOf(ts, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

function clock(ms) {
  const total = Math.max(1, Math.round(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (h) return `${h}h ${m}m`
  return m ? `${m}m ${s}s` : `${s}s`
}

function duration({ ms, timing }) {
  if (timing === 'short') return 'under 30s'
  return timing === 'measured' ? clock(ms) : `about ${clock(ms)}`
}

function median(values) {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const mid = sorted.length >> 1
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

const PAGE_NAMES = new Map([
  ['/', 'Home'], ['/fly-by-mouse', 'Fly By Mouse'], ['/bean', 'BEAN!'], ['/uti', 'BEAN!'],
  ['/support', 'Support'], ['/contact', 'Contact'],
])
const pageName = path => PAGE_NAMES.get(path) || path

function table(headings, rows, empty) {
  if (!rows.length) return el('p', { class: 'muted' }, empty)
  const cell = (tag, value, i) => el(tag, { class: headings[i].num ? 'num' : '' }, String(value))
  return el('div', { class: 'scroll' }, el('table', {},
    el('thead', {}, el('tr', {}, headings.map((h, i) => cell('th', h.label, i)))),
    el('tbody', {}, rows.map(row => el('tr', {}, row.map((value, i) => cell('td', value, i)))))))
}

/** The visitors and visits inside the chosen range, which everything below is drawn from. */
function currentSlice() {
  const since = DATA.generatedAt - state.days * DAY
  const people = DATA.visitors
    .filter(v => state.unsure || v.kind !== 'unsure')
    .map(v => ({ ...v, visits: v.visits.filter(visit => visit.start >= since) }))
    .filter(v => v.visits.length)
  return {
    since,
    people,
    visits: people.flatMap(v => v.visits.map(visit => ({ ...visit, kind: v.kind }))),
    bots: DATA.botVisits.filter(ts => ts >= since).length,
    mine: DATA.ownVisits.filter(ts => ts >= since).length,
  }
}

function tiles({ people, visits, bots, mine }) {
  const timed = visits.filter(v => v.timing !== 'short')
  const typical = median(timed.map(v => v.ms))
  const clicks = visits.reduce((sum, v) => sum + v.pages.reduce((n, p) => n + p.clicks.length, 0), 0)
  const fresh = people.filter(v => v.kind === 'new').length
  const tile = (label, value, note, hero) => el('div', { class: 'card' },
    el('p', { class: 'muted small' }, label),
    el('p', { class: `tile-value${hero ? ' hero' : ''}` }, value),
    el('p', { class: 'muted small' }, note))
  return [
    el('div', { class: 'tiles' },
      tile(state.unsure ? 'People and maybes' : 'People', String(people.length), `${fresh} you may not know`, true),
      tile('Visits', String(visits.length), `${visits.filter(v => v.pages.length > 1).length} opened more than one page`),
      tile('Typical visit', typical == null ? '–' : clock(typical), `${visits.length - timed.length} more were too short to time`),
      tile('Links clicked', String(clicks), `Recorded since ${shortDay(DATA.clicksSince)}`)),
    el('p', { class: 'muted small filtered' }, `Left out: ${plural(bots, 'bot visit')} and ${plural(mine, 'visit')} of your own.`),
  ]
}

function buckets(since) {
  const weekly = state.days > 31
  const day = new Date(Math.max(since, DATA.firstEvent))
  day.setHours(0, 0, 0, 0)
  if (weekly) day.setDate(day.getDate() - ((day.getDay() + 6) % 7))
  const out = []
  while (day.getTime() <= DATA.generatedAt) {
    const start = day.getTime()
    day.setDate(day.getDate() + (weekly ? 7 : 1))
    out.push({ start, end: day.getTime(), new: 0, known: 0, unsure: 0 })
  }
  return { weekly, list: out }
}

function chart({ visits, since }) {
  const { weekly, list } = buckets(since)
  for (const visit of visits) {
    const bucket = list.find(b => visit.start >= b.start && visit.start < b.end)
    if (bucket) bucket[visit.kind] += 1
  }
  const shown = KINDS.filter(k => state.unsure || k.key !== 'unsure')
  const label = b => (weekly ? `Week of ${shortDay(b.start)}` : shortDay(b.start))
  const plot = el('div', { class: 'plot' })
  const tip = el('div', { class: 'tip', hidden: true })

  const draw = () => {
    const width = Math.max(280, plot.clientWidth)
    const box = { left: 28, right: 8, top: 10, bottom: 26, height: 210 }
    const plotH = box.height - box.top - box.bottom
    const slot = (width - box.left - box.right) / list.length
    const barW = Math.min(24, Math.max(3, slot * 0.66))
    const peak = Math.max(1, ...list.map(b => b.new + b.known + b.unsure))
    const step = Math.max(1, Math.ceil(peak / 4))
    const top = Math.ceil(peak / step) * step
    const y = value => box.top + plotH * (1 - value / top)
    const root = svg('svg', { viewBox: `0 0 ${width} ${box.height}`, height: box.height, role: 'group', 'aria-label': 'Visits over time' })

    for (let value = 0; value <= top; value += step) {
      root.append(svg('line', { class: value ? 'grid' : 'base', x1: box.left, x2: width - box.right, y1: y(value), y2: y(value) }))
      root.append(svg('text', { x: box.left - 8, y: y(value) + 4, 'text-anchor': 'end' }, value))
    }

    const every = Math.ceil(list.length / Math.max(2, Math.floor(width / 90)))
    list.forEach((bucket, i) => {
      const x = box.left + slot * i + (slot - barW) / 2
      let base = 0
      const parts = shown.filter(k => bucket[k.key])
      parts.forEach((kind, n) => {
        const last = n === parts.length - 1
        const yTop = y(base + bucket[kind.key])
        const yBottom = y(base) - (base ? 2 : 0)
        const r = last ? Math.min(4, barW / 2, yBottom - yTop) : 0
        root.append(svg('path', {
          class: kind.key,
          d: `M${x},${yBottom}V${yTop + r}q0,${-r} ${r},${-r}H${x + barW - r}q${r},0 ${r},${r}V${yBottom}Z`,
        }))
        base += bucket[kind.key]
      })
      if (i % every === 0) {
        root.append(svg('text', { x: x + barW / 2, y: box.height - 8, 'text-anchor': i ? 'middle' : 'start' }, shortDay(bucket.start)))
      }

      const total = shown.reduce((sum, k) => sum + bucket[k.key], 0)
      const hit = svg('rect', {
        class: 'hit', x: box.left + slot * i, y: box.top, width: slot, height: plotH, tabindex: total ? 0 : -1,
        role: 'img', 'aria-label': `${label(bucket)}: ${plural(total, 'visit')}`,
      })
      const show = () => {
        tip.replaceChildren(
          el('strong', {}, plural(total, 'visit')), el('div', { class: 'muted' }, label(bucket)),
          ...shown.filter(k => bucket[k.key]).map(k => el('div', {}, `${bucket[k.key]} ${k.label.toLowerCase()}`)))
        tip.hidden = false
        const left = box.left + slot * (i + 0.5)
        tip.style.left = `${Math.min(width - tip.offsetWidth, Math.max(0, left - tip.offsetWidth / 2))}px`
      }
      const hide = () => { tip.hidden = true }
      hit.addEventListener('pointerenter', show)
      hit.addEventListener('pointerleave', hide)
      hit.addEventListener('focus', show)
      hit.addEventListener('blur', hide)
      root.append(hit)
    })
    plot.replaceChildren(root, tip)
  }
  new ResizeObserver(draw).observe(plot)

  return el('section', { class: 'card' },
    el('h2', {}, weekly ? 'Visits per week' : 'Visits per day'),
    el('div', { class: 'legend small' }, shown.map(k => el('span', {}, el('i', { class: `swatch ${k.key}` }), k.label))),
    plot,
    el('details', { class: 'twin small' }, el('summary', { class: 'muted' }, 'Show as a table'),
      table(
        [{ label: weekly ? 'Week of' : 'Day' }, ...shown.map(k => ({ label: k.label, num: true }))],
        list.filter(b => b.new + b.known + b.unsure).map(b => [shortDay(b.start), ...shown.map(k => b[k.key])]),
        'No visits in this range.')))
}

function pagesCard({ people }) {
  const byName = new Map()
  for (const person of people) {
    for (const page of person.visits.flatMap(v => v.pages)) {
      const name = pageName(page.path)
      if (!byName.has(name)) byName.set(name, { people: new Set(), views: 0, times: [], scroll: 0 })
      const row = byName.get(name)
      row.people.add(person.id)
      row.views += 1
      row.scroll += page.scroll
      if (page.timing !== 'short') row.times.push(page.ms)
    }
  }
  const rows = [...byName].sort((a, b) => b[1].views - a[1].views).map(([name, r]) => [
    name, r.people.size, r.views,
    r.times.length ? clock(median(r.times)) : 'under 30s',
    `${Math.round(r.scroll / r.views)}%`,
  ])
  return el('section', { class: 'card' }, el('h2', {}, 'Pages'),
    el('p', { class: 'muted small' }, 'Typical time leaves out views too short to time.'),
    table([{ label: 'Page' }, { label: 'People', num: true }, { label: 'Views', num: true }, { label: 'Typical time', num: true }, { label: 'Average scroll', num: true }], rows, 'No pages viewed in this range.'))
}

function tally(items, keyOf) {
  const counts = new Map()
  for (const item of items) counts.set(keyOf(item), (counts.get(keyOf(item)) || 0) + 1)
  return [...counts].sort((a, b) => b[1] - a[1])
}

function clicksCard({ visits }) {
  const clicks = visits.flatMap(v => v.pages.flatMap(p => p.clicks.map(c => ({ ...c, from: p.path }))))
  const rows = tally(clicks, c => JSON.stringify([c.text || c.target, c.target, c.from]))
    .map(([key, count]) => {
      const [text, target, from] = JSON.parse(key)
      return [text === target ? text : `${text} (${target})`, pageName(from), count]
    })
  return el('section', { class: 'card' }, el('h2', {}, 'Links clicked'),
    table([{ label: 'Link' }, { label: 'On page' }, { label: 'Clicks', num: true }], rows,
      `None yet. Click recording started ${shortDay(DATA.clicksSince)}, so earlier visits have none.`))
}

function sourcesCard({ visits }) {
  const rows = tally(visits, v => v.source || 'Direct (typed, bookmarked, or a texted link)')
  return el('section', { class: 'card' }, el('h2', {}, 'How they found you'),
    table([{ label: 'Came from' }, { label: 'Visits', num: true }], rows, 'No visits in this range.'))
}

function personRow(person) {
  const visits = [...person.visits].sort((a, b) => b.start - a.start)
  const total = visits.reduce((sum, v) => sum + v.ms, 0)
  const measured = visits.every(v => v.timing === 'measured')
  const kind = KINDS.find(k => k.key === person.kind).one
  const spent = total ? `${measured ? '' : 'about '}${clock(total)} in total` : 'under 30s'

  return el('details', { class: 'person' },
    el('summary', {},
      el('i', { class: `swatch ${person.kind}` }),
      el('span', { class: 'who' }, person.name || `Someone in ${person.places[0] || 'an unknown place'}`),
      el('span', { class: 'muted small' }, shortDay(visits[0].start)),
      el('span', { class: 'facts muted small' }, [kind, plural(visits.length, 'visit'), spent, person.device].join(' · '))),
    el('div', { class: 'body' },
      visits.map(visit => el('div', { class: 'visit' },
        el('strong', {}, fullTime(visit.start)),
        el('span', { class: 'muted' }, ` · ${duration(visit)}${visit.source ? ` · from ${visit.source}` : ''}`),
        el('ol', {}, visit.pages.map(page => [
          el('li', {}, `${pageName(page.path)} `, el('span', { class: 'muted' }, `${duration(page)}${page.scroll ? `, scrolled ${page.scroll}%` : ''}`)),
          ...page.clicks.map(c => el('li', { class: 'click muted' }, `Clicked “${c.text || c.target}”${c.area ? ` in ${c.area}` : ''}`)),
        ]).flat()))),
      el('p', { class: 'muted small' }, `Place: ${person.places.join(' / ') || 'unknown'} · Network: ${person.network}`),
      el('p', { class: 'muted small' }, person.why),
      el('p', { class: 'muted small' }, `Visitor id: ${person.id.slice(0, 8)}`)))
}

function peopleCard({ people }) {
  const sorted = [...people].sort((a, b) => Math.max(...b.visits.map(v => v.start)) - Math.max(...a.visits.map(v => v.start)))
  return el('section', { class: 'card' }, el('h2', {}, 'Everyone'),
    el('p', { class: 'muted small' }, 'Newest first. Open one to see each visit, page and click.'),
    sorted.length ? sorted.map(personRow) : el('p', { class: 'muted' }, 'Nobody in this range.'))
}

function render() {
  const slice = currentSlice()
  document.getElementById('app').replaceChildren(
    el('div', { class: 'filters' },
      el('div', { class: 'ranges', role: 'group', 'aria-label': 'Date range' }, RANGES.map(([days, label]) =>
        el('button', { type: 'button', 'aria-pressed': String(state.days === days), onclick: () => { state.days = days; render() } }, label))),
      el('label', {}, el('input', { type: 'checkbox', checked: state.unsure, onchange: e => { state.unsure = e.target.checked; render() } }), 'Include “not sure”')),
    ...tiles(slice),
    chart(slice),
    peopleCard(slice),
    pagesCard(slice),
    el('div', { class: 'columns' }, clicksCard(slice), sourcesCard(slice)))
}

document.getElementById('range').textContent =
  `Tracking began ${dateOf(DATA.firstEvent, { month: 'long', day: 'numeric', year: 'numeric' })}. Report made ${fullTime(DATA.generatedAt)}. Private: keep this file to yourself.`
render()
