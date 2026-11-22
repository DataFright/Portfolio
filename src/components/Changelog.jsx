// A product's release notes, newest first. The outer panel is the same .framework as
// "In the box"; inside it the versions are full-width .framework-card panels stacked one
// under the other (.changelog-list), never side by side: the version number on the left,
// its notes to the right of it (stacked above them on phones). The vertical snap covers
// the cards like any other framework card.
//
//   product  content object with a changelog: [{ version, notes: [..] }], newest first
//   tag      the blueprint tag over the panel, e.g. "SECTION F-F : CHANGELOG"
//   intro    the line under the heading
export default function Changelog({ product, tag, intro }) {
  return (
    <section className="framework" id="changelog" aria-label={`${product.name} changelog`}>
      <p className="section-tag section-tag--container">{tag}</p>
      <div className="framework-head">
        <p className="eyebrow">Release notes</p>
        <h2>Changelog</h2>
        <p>{intro}</p>
      </div>

      <div className="changelog-list">
        {product.changelog.map(entry => (
          <article className="framework-card changelog-entry" key={entry.version}>
            <h3 className="changelog-version">{entry.version}</h3>
            <ul>
              {entry.notes.map(note => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
