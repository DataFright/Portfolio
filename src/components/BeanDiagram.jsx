// Fig. 1 — the one idea behind the product, drawn in the site's own language.
// A labelled schematic, not a screenshot: a watched object is sampled by the
// Bean Tracker, and everything else reads what the tracker captured.
// Drawn on a 624 x 360 sheet (26 x 15 cells), so it sits on the grid at desktop size.
// The drawing spans the full width with a 24-unit margin each side. The object and the
// tracker sit on the centre line (y = 180); the four readers are spaced 80 apart,
// symmetric about it (centres 60, 140, 220, 300).
// Labels are kept short on purpose: the shared .aim-diagram text grows on phones.

export default function BeanDiagram() {
  return (
    <svg
      className="aim-diagram"
      viewBox="0 0 624 360"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-labelledby="bean-diagram-title bean-diagram-desc"
    >
      <title id="bean-diagram-title">BEAN! schematic</title>
      <desc id="bean-diagram-desc">
        A GameObject is watched by the Bean Tracker, which captures its samples. The Bean Logger
        writes them to CSV, HTML and JSON Lines files, the Bean Test checks them and says pass or
        fail, the Bean Visualizer draws them as a trail in the Scene view, and the Bean Snapshot
        Exporter renders them to a PNG.
      </desc>

      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* the object being watched */}
        <rect x="24" y="156" width="96" height="48" />

        {/* object to tracker */}
        <path d="M 120 180 H 216" />
        <path d="M 208 174 L 216 180 L 208 186" />

        {/* the tracker */}
        <rect x="216" y="132" width="120" height="96" />

        {/* tracker to the four readers */}
        <path d="M 336 180 H 384" />
        <path d="M 384 60 V 300" />
        <path d="M 384 60 H 456" />
        <path d="M 384 140 H 456" />
        <path d="M 384 220 H 456" />
        <path d="M 384 300 H 456" />
        <path d="M 448 54 L 456 60 L 448 66" />
        <path d="M 448 134 L 456 140 L 448 146" />
        <path d="M 448 214 L 456 220 L 448 226" />
        <path d="M 448 294 L 456 300 L 448 306" />

        {/* the readers */}
        <rect x="456" y="36" width="144" height="48" />
        <rect x="456" y="116" width="144" height="48" />
        <rect x="456" y="196" width="144" height="48" />
        <rect x="456" y="276" width="144" height="48" />
      </g>

      <g className="aim-labels">
        <text x="24" y="28" className="aim-fig">Fig. 1 — BEAN! schematic</text>
        <text x="72" y="184" textAnchor="middle">Bean</text>
        <text x="276" y="184" textAnchor="middle">Tracker</text>
        <text x="528" y="64" textAnchor="middle">Logger</text>
        <text x="528" y="100" textAnchor="middle">CSV + HTML</text>
        <text x="528" y="144" textAnchor="middle">Bean Test</text>
        <text x="528" y="180" textAnchor="middle">Pass · Fail</text>
        <text x="528" y="224" textAnchor="middle">Visualizer</text>
        <text x="528" y="260" textAnchor="middle">Scene trail</text>
        <text x="528" y="304" textAnchor="middle">Snapshot</text>
        <text x="528" y="340" textAnchor="middle">PNG</text>
      </g>
    </svg>
  )
}
