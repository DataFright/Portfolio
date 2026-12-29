// The two readable visitor reports (`people` in the terminal, `dashboard` as a
// page) and `name`, which labels a visitor. Everything they save goes in
// tracking-private/, which git ignores: this repository is public.

import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { analyze, explain, fetchEvents } from './analyze.mjs'
import { buildDashboard } from './dashboard.mjs'

const DAY = 86_400_000
const DEFAULT_DAYS = 183

const privateDir = root => path.join(root, 'tracking-private')
const peopleFile = root => path.join(privateDir(root), 'people.json')

function readConfig(root) {
  const file = peopleFile(root)
  const saved = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
  return {
    owner: saved.owner || null,
    people: saved.people || {},
    siteHosts: saved.siteHosts || ['matthew-swaney.com'],
  }
}

function saveConfig(root, config) {
  mkdirSync(privateDir(root), { recursive: true })
  writeFileSync(peopleFile(root), `${JSON.stringify(config, null, 2)}\n`)
}

async function load(request, root, days) {
  const generatedAt = Date.now()
  const config = readConfig(root)
  const rows = await fetchEvents(request, generatedAt - days * DAY, generatedAt)
  return { generatedAt, config, visitors: analyze(rows, config) }
}

// Visitors can put anything in these values, including codes that drive a terminal.
const plain = value => String(value ?? '').replace(/[\u0000-\u001f\u007f-\u009f]/g, '')

function duration({ ms, timing }) {
  if (timing === 'short') return 'under 30s'
  const total = Math.max(1, Math.round(ms / 1000))
  const text = total >= 60 ? `${Math.floor(total / 60)}m ${total % 60}s` : `${total}s`
  return timing === 'measured' ? text : `about ${text}`
}

const when = ts => new Date(ts).toLocaleString('en-US', {
  weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
})

export async function people(request, root, options) {
  const days = Number(options.days) || DEFAULT_DAYS
  const { visitors } = await load(request, root, days)
  const count = verdict => visitors.filter(v => v.verdict === verdict).reduce((n, v) => n + v.visits.length, 0)

  for (const [verdict, title] of [['person', 'PEOPLE'], ['unsure', 'NOT SURE']]) {
    const group = visitors.filter(v => v.verdict === verdict)
    console.log(`\n${title} (${group.length})`)
    for (const v of group) {
      console.log(`\n  ${plain(v.name || `Someone in ${v.places[0] || 'an unknown place'}`)}  [${plain(v.id).slice(0, 8)}]`)
      console.log(`  ${plain(v.device)}, ${plain(v.network)}, ${plain(v.places.join(' / '))}`)
      for (const visit of v.visits) {
        console.log(`    ${when(visit.start)}  ${duration(visit)}${visit.source ? `  from ${plain(visit.source)}` : ''}`)
        for (const page of visit.pages) {
          console.log(`      ${plain(page.path)}  ${duration(page)}${page.scroll ? `, scrolled ${page.scroll}%` : ''}`)
          for (const click of page.clicks) console.log(`        clicked "${plain(click.text || click.target)}"`)
        }
      }
      console.log(`    ${explain(v.evidence)}`)
    }
  }
  console.log(`\nLast ${days} days. Left out: ${count('bot')} bot visits, ${count('you')} of your own.`)
}

export async function dashboard(request, root, options) {
  const { visitors, config, generatedAt } = await load(request, root, Number(options.days) || DEFAULT_DAYS)
  mkdirSync(privateDir(root), { recursive: true })
  const file = path.join(privateDir(root), 'visitors.html')
  writeFileSync(file, buildDashboard(visitors, { generatedAt, people: config.people }))
  console.log(`Report saved: ${file}`)

  if (options.open !== 'false' && process.platform === 'win32') {
    spawn('explorer.exe', [file], { detached: true, stdio: 'ignore' }).unref()
  }
}

export async function name(request, root, [idStart, label], options) {
  if (!idStart || !label) {
    console.error('Usage: npm run tracking:name -- <visitor id> "Name" [--known]')
    process.exitCode = 1
    return
  }
  const { visitors } = await load(request, root, DEFAULT_DAYS)
  const matches = visitors.filter(v => v.id.startsWith(idStart))
  if (matches.length !== 1) {
    console.error(`${matches.length} visitors have an id starting with "${plain(idStart)}". Copy the id from the report.`)
    process.exitCode = 1
    return
  }
  const config = readConfig(root)
  config.people[matches[0].id] = { name: label, ...('known' in options ? { known: true } : {}) }
  saveConfig(root, config)
  console.log(`Saved: ${plain(matches[0].id).slice(0, 8)} is now "${label}".`)
}
