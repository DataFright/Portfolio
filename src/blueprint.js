/**
 * blueprint.js — Portfolio Grid Geometry Engine
 *
 * The page background uses a 24px cell grid. This engine defines the
 * foreground layout in the same cell coordinate system so every panel
 * edge, gutter, and section boundary lands on a grid line.
 *
 *   1 cell = CELL_SIZE px (24)
 *   major line every MAJOR_STEP cells (5)
 *
 * Flow:
 *   viewport width → available cells → pick layout
 *   layout (cell coordinates) → CSS custom properties
 *   CSS Grid reads properties → browser renders
 *
 * Responsive model (columns switch, not styles):
 *   desktop  ≥ 58 cells wide
 *   tablet   ≥ 40 cells wide
 *   mobile   < 36 cells wide (dynamic columns with reserved side gutters)
 *
 * A tier is not chosen on raw pixel width alone. The cell itself may shrink
 * from BASE_CELL down to MIN_CELL so a tier's full column count still fits.
 * That keeps the intended composition on screens that fall just short of the
 * nominal width — a 1366px Chromebook renders the real desktop layout at a
 * 23px cell instead of collapsing to the single-column tablet layout.
 */

// ─── Grid constants ───────────────────────────────────────────────────────────
export const BASE_CELL  = 24   // px per cell at full size — the design baseline
export const MIN_CELL   = 20   // smallest cell a tier may shrink to before demoting
export const CELL_SIZE  = BASE_CELL  // back-compat alias for the baseline cell
export const MAJOR_STEP = 5    // minor cells per major grid line

/**
 * Live cell size for the current viewport. Written by applyLayout() and read
 * by every measurement helper, so vertical snapping uses the same unit the
 * horizontal grid was actually laid out with.
 */
let cellSize = BASE_CELL

/** Current cell size in px. */
export const getCellSize = () => cellSize

// ─── Math utilities ───────────────────────────────────────────────────────────

/** Convert a cell count to pixels. */
export const px = n => n * cellSize

/** Round an arbitrary pixel value to the nearest cell boundary. */
export const snap = v => Math.round(v / cellSize) * cellSize

/** Snap a pixel value down (floor) to the nearest cell boundary. */
export const snapDown = v => Math.floor(v / cellSize) * cellSize

/**
 * Return true when a placement fits within the available column count.
 * @param {number} start  1-based start column
 * @param {number} span   column span
 * @param {number} cols   total columns available
 */
export const fits = (start, span, cols) =>
  start >= 1 && start - 1 + span <= cols

/**
 * Distribute `count` equal-width items across `totalSpan` cells,
 * with `gap` whole-cell gaps between each item.
 *
 * Returns:
 *   itemSpan  — cells each item occupies
 *   starts    — 1-based column start for each item
 *
 * Example: distribute(52, 3, 2)
 *   → itemSpan = 16, starts = [1, 19, 37]
 *   → [16 cells][2 gap][16 cells][2 gap][16 cells] = 52 ✓
 */
export function distribute(totalSpan, count, gap = 1) {
  const totalGaps = (count - 1) * gap
  const itemSpan  = Math.floor((totalSpan - totalGaps) / count)
  const starts    = Array.from({ length: count }, (_, i) => 1 + i * (itemSpan + gap))
  return { itemSpan, starts }
}

// ─── Layout definitions (in cells) ───────────────────────────────────────────
// All coordinates are 1-based. Intra-section coordinates are relative to that
// section's own subgrid (column 1 = first column of the section).

function makeDesktop() {
  const columns      = 58
  const contentSpan  = 56       // 58 − 1 left cell − 1 right cell
  const contentStart = 2        // first page column of content area

  // Intro: [33 about][1 gap][22 contact] = 56 ✓
  const introMainCells    = 33
  const introContactCells = 22
  const introGap          = contentSpan - introMainCells - introContactCells   // 1
  const introContactStart = introMainCells + introGap + 1                       // 35

  // Intro with a spec sheet (.intro-grid--spec): [27 text][1 gap][28 spec sheet] = 56 ✓
  // The spec sheet's rows (Available on, Tested on) are long, so it gets the wider side.
  const specMainCells   = 27
  const specSheetCells  = contentSpan - specMainCells - introGap               // 28
  const specSheetStart  = specMainCells + introGap + 1                         // 29

  // Projects: [25][2 gap][25] = 52 ✓
  const { itemSpan: projCells, starts: [pLeft, pRight] } = distribute(contentSpan, 2, 2)

  // Keep Methodology containers balanced as width grows.
  const frameworkInnerSpan = contentSpan - 2

  // Framework inner area: [16][1 gap][16][1 gap][16] = 50 ✓
  const { itemSpan: fwCells, starts: [fw1, fw2, fw3] } = distribute(frameworkInnerSpan, 3, 1)

  return {
    name: 'desktop',
    columns,
    pad: { top: 2, bottom: 4 },
    // The title block spans the whole content width so a long product name
    // stays on one line; the subhead keeps its 40-cell measure.
    hero:    { start: contentStart, span: contentSpan, subSpan: 40 },
    intro: {
      start: contentStart, span: contentSpan,
      main:    { start: 1,                span: introMainCells },
      contact: { start: introContactStart, span: introContactCells },
      specMain:  { start: 1,              span: specMainCells },
      specSheet: { start: specSheetStart, span: specSheetCells },
    },
    projects: {
      start: contentStart, span: contentSpan,
      cardCells: projCells, leftStart: pLeft, rightStart: pRight,
    },
    framework: {
      start: contentStart, span: contentSpan, innerSpan: frameworkInnerSpan,
      cardCells: fwCells, colStarts: [fw1, fw2, fw3],
    },
    featured: { sideCells: 26 },
    previewH: 15,
  }
}

function makeTablet() {
  const columns      = 40
  const contentSpan  = 36       // 40 − 2 left − 2 right
  const contentStart = 3

  const frameworkInnerSpan = contentSpan - 2

  // Framework inner area: [16][2 gap][16] = 34 ✓
  const { itemSpan: fwCells, starts: [fw1, fw2] } = distribute(frameworkInnerSpan, 2, 2)

  return {
    name: 'tablet',
    columns,
    pad: { top: 2, bottom: 3 },
    hero:    { start: contentStart, span: contentSpan, subSpan: 32 },
    intro: {
      start: contentStart, span: contentSpan,
      main:    { start: 1, span: contentSpan },
      contact: { start: 1, span: contentSpan },
    },
    projects: {
      start: contentStart, span: contentSpan,
      cardCells: contentSpan, leftStart: 1, rightStart: 1,
    },
    framework: {
      start: contentStart, span: contentSpan, innerSpan: frameworkInnerSpan,
      cardCells: fwCells, colStarts: [fw1, fw2, fw1],
    },
    featured: { sideCells: contentSpan },
    previewH: 12,
  }
}

function makeSmallTablet() {
  const columns      = 36
  const contentSpan  = 32       // 36 − 2 left − 2 right
  const contentStart = 3

  const frameworkInnerSpan = contentSpan - 2

  // Framework inner area: [14][2 gap][14] = 30 ✓
  const { itemSpan: fwCells, starts: [fw1, fw2] } = distribute(frameworkInnerSpan, 2, 2)

  return {
    name: 'small-tablet',
    columns,
    pad: { top: 2, bottom: 3 },
    hero: { start: contentStart, span: contentSpan, subSpan: 28 },
    intro: {
      start: contentStart, span: contentSpan,
      main:    { start: 1, span: contentSpan },
      contact: { start: 1, span: contentSpan },
    },
    projects: {
      start: contentStart, span: contentSpan,
      cardCells: contentSpan, leftStart: 1, rightStart: 1,
    },
    framework: {
      start: contentStart, span: contentSpan, innerSpan: frameworkInnerSpan,
      cardCells: fwCells, colStarts: [fw1, fw2, fw1],
    },
    featured: { sideCells: contentSpan },
    previewH: 10,
  }
}

function makeMobile(availCells) {
  const columns      = Math.max(1, Math.min(24, availCells))
  const sideGutter   = columns >= 18 ? 2 : 1
  const contentSpan  = Math.max(1, columns - sideGutter * 2)
  const contentStart = sideGutter + 1

  return {
    name: 'mobile',
    columns,
    pad: { top: 2, bottom: 3 },
    hero:    { start: contentStart, span: contentSpan, subSpan: contentSpan },
    intro: {
      start: contentStart, span: contentSpan,
      main:    { start: 1, span: contentSpan },
      contact: { start: 1, span: contentSpan },
    },
    projects: {
      start: contentStart, span: contentSpan,
      cardCells: contentSpan, leftStart: 1, rightStart: 1,
    },
    framework: {
      start: contentStart, span: contentSpan, innerSpan: Math.max(1, contentSpan - 2),
      cardCells: contentSpan, colStarts: [1, 1, 1],
    },
    featured: { sideCells: contentSpan },
    previewH: 9,
  }
}

const DESKTOP      = makeDesktop()
const TABLET       = makeTablet()
const SMALL_TABLET = makeSmallTablet()

// ─── Breakpoint resolver ──────────────────────────────────────────────────────

// Widest tier first. Each is tried at progressively smaller cell sizes before
// giving up and demoting to the next tier down.
const TIERS = [DESKTOP, TABLET, SMALL_TABLET]

/**
 * Pick the richest layout the viewport can carry, and the cell size it needs.
 *
 * For each tier we compute the largest whole-pixel cell that fits the tier's
 * full column count. If that cell is still legible (>= MIN_CELL) the tier wins;
 * otherwise we demote. Cells never exceed BASE_CELL, so wide screens are
 * unchanged — this only rescues widths that used to fall through the cracks.
 *
 * @param {number} viewportWidth
 * @returns {{ layout: object, cell: number }}
 */
function resolveGeometry(viewportWidth) {
  for (const tier of TIERS) {
    const cell = Math.min(BASE_CELL, Math.floor(viewportWidth / tier.columns))
    if (cell >= MIN_CELL) return { layout: tier, cell }
  }
  return {
    layout: makeMobile(Math.floor(viewportWidth / BASE_CELL)),
    cell: BASE_CELL,
  }
}

// ─── CSS custom property writer ───────────────────────────────────────────────

function applyLayout(L, cell = BASE_CELL) {
  const R   = document.documentElement
  const set = (k, v) => R.style.setProperty(k, String(v))

  // Publish the live cell size before any measurement helper runs, so px() and
  // snapDown() below resolve against the unit this layout is actually using.
  cellSize = cell
  set('--grid-unit', cell + 'px')

  // Type scales with the grid so a shrunken cell is a true zoom of the design
  // rather than full-size text crammed into smaller panels. rem-based sizes in
  // styles.css inherit this through the root font-size.
  set('--type-scale', (cell / BASE_CELL).toFixed(4))

  // Snap the page's left margin to a cell boundary so page columns align
  // with the background blueprint grid (which starts at viewport x=0).
  const pageWidth   = px(L.columns)
  const rawLeft     = (window.innerWidth - pageWidth) / 2
  const snappedLeft = rawLeft > 0 ? snapDown(rawLeft) : 0
  set('--page-margin-left', snappedLeft + 'px')

  // Set data-bp attribute for CSS [data-bp="…"] responsive selectors
  R.dataset.bp = L.name

  // Grid geometry
  set('--layout-columns',          L.columns)
  set('--layout-top-pad-cells',    L.pad.top)
  set('--layout-bottom-pad-cells', L.pad.bottom)

  // Hero
  set('--hero-start', L.hero.start)
  set('--hero-cells', L.hero.span)
  set('--hero-sub-cells', L.hero.subSpan)

  // Intro section
  set('--intro-start',         L.intro.start)
  set('--intro-span-cells',    L.intro.span)
  set('--intro-main-start',    L.intro.main.start)
  set('--intro-main-cells',    L.intro.main.span)
  set('--intro-contact-start', L.intro.contact.start)
  set('--intro-contact-cells', L.intro.contact.span)
  // Spec-sheet rows: their own split on desktop; stacked like the plain intro elsewhere.
  const specMain  = L.intro.specMain  || L.intro.main
  const specSheet = L.intro.specSheet || L.intro.contact
  set('--intro-spec-main-start',  specMain.start)
  set('--intro-spec-main-cells',  specMain.span)
  set('--intro-spec-sheet-start', specSheet.start)
  set('--intro-spec-sheet-cells', specSheet.span)

  // Project cards
  set('--projects-start',      L.projects.start)
  set('--projects-span-cells', L.projects.span)
  set('--project-card-cells',  L.projects.cardCells)
  set('--project-left-start',  L.projects.leftStart)
  set('--project-right-start', L.projects.rightStart)

  // Framework section
  set('--framework-start',      L.framework.start)
  set('--framework-span-cells', L.framework.span)
  set('--framework-inner-span-cells', L.framework.innerSpan)
  set('--framework-card-cells', L.framework.cardCells)
  L.framework.colStarts.forEach((s, i) =>
    set(`--framework-col-${i + 1}-start`, s)
  )

  // Featured card (home page): width of the media + package-tree column
  set('--feature-side-cells', L.featured.sideCells)

  // Preview image height
  set('--preview-height-cells', L.previewH)
}

const driftState = {
  current: 0,
  target: 0,
  offset: 0,
  velocity: 0,
  driftRaf: null,
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function isMobileViewport() {
  return window.matchMedia('(max-width: 768px)').matches
}

function tickForegroundDrift() {
  const root = document.documentElement
  const spring = 0.18
  const damping = 0.72

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || isMobileViewport()) {
    driftState.current = 0
    driftState.target = 0
    driftState.offset = 0
    driftState.velocity = 0
    root.style.setProperty('--foreground-drift-y', '0px')
    driftState.driftRaf = null
    return
  }

  // Bleed off stored slop faster so the motion settles quickly after input stops.
  driftState.offset *= 0.88
  driftState.target = driftState.offset

  const delta = driftState.target - driftState.current
  driftState.velocity += delta * spring
  driftState.velocity *= damping
  driftState.velocity = clamp(driftState.velocity, -5.5, 5.5)
  driftState.current += driftState.velocity
  driftState.current = clamp(driftState.current, -96, 96)

  if (Math.abs(driftState.target) < 0.1 && Math.abs(delta) < 0.1 && Math.abs(driftState.velocity) < 0.04) {
    driftState.current = 0
    driftState.offset = 0
    root.style.setProperty('--foreground-drift-y', `${driftState.current.toFixed(3)}px`)
    driftState.driftRaf = null
    return
  }

  root.style.setProperty('--foreground-drift-y', `${driftState.current.toFixed(3)}px`)
  driftState.driftRaf = requestAnimationFrame(tickForegroundDrift)
}

function ensureForegroundDriftLoop() {
  if (driftState.driftRaf === null) {
    driftState.driftRaf = requestAnimationFrame(tickForegroundDrift)
  }
}

// ─── Vertical snap ───────────────────────────────────────────────────────────

/**
 * Snap visible sections and panels to the nearest 24px height boundary.
 *
 * Outer sections can be on-grid while nested visible panels still land a few
 * pixels short or long, especially on wider breakpoints where cards sit in
 * their own rows/columns. This snaps leaf panels first, then the containing
 * layout sections, so both the panel edges and the section boundaries line up.
 *
 * Call via useLayoutEffect in App.jsx (after every React render).
 */
export function snapVertical() {
  const selectors = [
    '.intro-card',
    '.card',
    '.framework-card',
    '.framework-head',
    '.framework-grid',
    '.hero',
    '.intro-grid',
    '.grid',
    '.featured',
    '.framework',
  ]

  const nodes = selectors.flatMap(selector => Array.from(document.querySelectorAll(selector)))
  if (!nodes.length) return

  // Pass 1: remove previous snap adjustments so we measure natural CSS heights.
  // Grid items are also un-stretched for the measurement. Siblings in one grid
  // row (framework cards, project cards) are stretched to the tallest, so
  // padding added to one used to change the height measured for the next, and
  // the row landed a couple of pixels off the grid. Measured at natural height,
  // the tallest sibling snaps and the rest stretch to a row height that is
  // already a whole number of cells.
  nodes.forEach(el => {
    el.style.removeProperty('padding-bottom')
    el.style.alignSelf = 'start'
  })

  // Pass 2: snap leaf panels first, then the containing sections.
  nodes.forEach(el => {
    const height = el.getBoundingClientRect().height
    const mod = height % cellSize
    const delta = mod < 0.5 ? 0 : cellSize - mod
    if (delta < 0.5) return
    const existing = parseFloat(getComputedStyle(el).paddingBottom) || 0
    el.style.paddingBottom = (existing + delta) + 'px'
  })

  // Pass 3: hand stretch back to the stylesheet.
  nodes.forEach(el => {
    el.style.removeProperty('align-self')
  })
}

/**
 * Initialize the blueprint geometry engine.
 *
 * Computes the layout for the current viewport, writes it as CSS custom
 * properties, and re-runs on every resize (debounced to one
 * requestAnimationFrame per frame to avoid jank).
 *
 * Returns a cleanup function that removes the event listener.
 */
export function initBlueprint() {
  let layoutRaf = null

  function onResize() {
    if (layoutRaf) cancelAnimationFrame(layoutRaf)
    layoutRaf = requestAnimationFrame(() => {
      const { layout, cell } = resolveGeometry(window.innerWidth)
      applyLayout(layout, cell)
      snapVertical()
      if (isMobileViewport()) {
        driftState.current = 0
        driftState.target = 0
        driftState.offset = 0
        driftState.velocity = 0
        document.documentElement.style.setProperty('--foreground-drift-y', '0px')
      } else {
        ensureForegroundDriftLoop()
      }
      layoutRaf = null
    })
  }

  function onWheel(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || isMobileViewport()) return

    // Wheel impulse should respond immediately, even if scroll position barely changes.
    driftState.offset += clamp(event.deltaY * 0.14, -14, 14)
    driftState.offset = clamp(driftState.offset, -96, 96)
    driftState.velocity += clamp(event.deltaY * 0.065, -5, 5)
    ensureForegroundDriftLoop()
  }

  // The drift answers the wheel (and trackpad) only. Scrolling by the scrollbar, the keyboard or
  // a link jump moves the page and nothing else, so dragging the scrollbar never sets off the
  // bounce; and #root clips the drift (styles.css), so the bounce never changes the scroll length.

  // Apply synchronously on first call so CSS vars are set before first paint
  const initial = resolveGeometry(window.innerWidth)
  applyLayout(initial.layout, initial.cell)
  document.documentElement.style.setProperty('--foreground-drift-y', '0px')

  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('wheel', onWheel, { passive: true })

  return function cleanup() {
    window.removeEventListener('resize', onResize)
    window.removeEventListener('wheel', onWheel)
    if (layoutRaf) cancelAnimationFrame(layoutRaf)
    if (driftState.driftRaf) cancelAnimationFrame(driftState.driftRaf)
  }
}
