// Builds the private visitor report: one self-contained HTML file, made to be
// opened from disk. It must never be published or committed.

import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { explain } from './analyze.mjs'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const hash = text => `'sha256-${createHash('sha256').update(text).digest('base64')}'`

// The first event carrying click data can only come after this went live.
const CLICKS_SINCE = Date.UTC(2026, 11, 29, 18)

const kindOf = visitor => {
  if (visitor.verdict === 'unsure') return 'unsure'
  return visitor.known ? 'known' : 'new'
}

export function buildDashboard(visitors, { generatedAt, people = {} }) {
  const starts = verdict => visitors.filter(v => v.verdict === verdict).flatMap(v => v.visits.map(visit => visit.start))
  const data = {
    generatedAt,
    clicksSince: CLICKS_SINCE,
    firstEvent: visitors.length ? Math.min(...visitors.map(v => v.first)) : generatedAt,
    botVisits: starts('bot'),
    ownVisits: starts('you'),
    visitors: visitors.filter(v => v.verdict === 'person' || v.verdict === 'unsure').map(v => ({
      id: v.id,
      name: v.name,
      kind: kindOf({ ...v, known: people[v.id]?.known === true }),
      device: v.device,
      network: v.network,
      places: v.places,
      why: explain(v.evidence),
      visits: v.visits.map(visit => ({
        start: visit.start,
        ms: visit.ms,
        timing: visit.timing,
        source: visit.source,
        pages: visit.pages.map(({ path, ms, timing, scroll, clicks }) => ({ path, ms, timing, scroll, clicks })),
      })),
    })),
  }

  // Visitors control much of this data. "<" is escaped so none of it can close the
  // script tag, and the policy below only runs the one script whose hash it names:
  // nothing injected can execute, and the file cannot contact any server.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  const script = read('./dashboard.client.js')
  const style = read('./dashboard.css')
  const policy = `default-src 'none'; script-src ${hash(script)}; style-src ${hash(style)}; base-uri 'none'; form-action 'none'`

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<title>Portfolio visitors (private)</title>
<style>${style}</style>
</head>
<body>
<main>
<h1>Portfolio visitors</h1>
<p class="muted small" id="range"></p>
<div id="app"></div>
</main>
<script type="application/json" id="data">${json}</script>
<script type="module">${script}</script>
</body>
</html>
`
}
