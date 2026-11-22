function Section({ section }) {
  return (
    <div>
      <h3>{section.title}</h3>
      {section.content ? (
        <p>{section.content}</p>
      ) : (
        <ul>
          {section.list.map(([key, text]) => (
            <li key={key}>
              <strong>{key}</strong>: {text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// A featured product card on the home page. Same panel language as the other
// project cards (.card, .section-tag, .chip-row, .detail), laid out as two columns
// on desktop: the schematic and package tree on the left, the write-up on the right.
//
//   product     content object (src/content/*.js): name, structure, sections, status;
//               the card's heading is fullName when the product has one (the sheet
//               index keeps the short name)
//   Diagram     the schematic component for the left column
//   annotation  the blueprint tag over the schematic
//   href        the product page; the card's links all lead there
//   focus       the first chip, "Focus Type: ..."
//   chips       the other chips
export default function FeaturedProject({ product, Diagram, annotation, href, focus, chips = [] }) {
  const title = product.fullName || product.name
  return (
    <section className="featured" aria-label={`Featured project: ${title}`}>
      <article className="card card--featured reveal">
        <div className="feature-side">
          <a className="feature-media" href={href} aria-label={`${product.name} product page`}>
            <p className="section-tag section-tag--project">{annotation}</p>
            <Diagram />
          </a>
          <div className="card-body">
            <div className="detail structure-block">
              <h3>Package Structure</h3>
              <pre className="structure-tree">{product.structure}</pre>
            </div>
            <div className="detail open">
              {product.sections
                .filter(section => section.column === "side")
                .map(section => (
                  <Section key={section.title} section={section} />
                ))}
            </div>
          </div>
        </div>

        <div className="feature-main card-body">
          <h2>{title}</h2>
          <p className="url">Unity Asset Store · by DataFright</p>
          <div className="chip-row">
            <p className="type-pill">{focus}</p>
            {chips.map(chip => (
              <p className="type-pill soft" key={chip}>
                {chip}
              </p>
            ))}
          </div>
          <div className="meta-links">
            <a className="action" href={href}>
              Product Page
            </a>
            <a className="action secondary" href="/support">
              Support
            </a>
            <a className="action secondary" href="/contact">
              Contact
            </a>
          </div>

          <div className="detail open">
            {product.sections
              .filter(section => section.column !== "side")
              .map(section => (
                <Section key={section.title} section={section} />
              ))}
          </div>
        </div>
      </article>
    </section>
  )
}
