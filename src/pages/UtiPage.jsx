import PageShell, { PageHero } from "../components/PageShell.jsx"
import UtiDiagram from "../components/UtiDiagram.jsx"
import { uti } from "../content/uti.js"

export default function UtiPage() {
  return (
    <PageShell
      title="UTI — Unit'ing Testing Inspector, a behaviour recorder for Unity — DataFright"
      rail={{ prod: "DATAFRIGHT", self: "_INDIE STARTUP", live: "UTI=PRE-LAUNCH" }}
    >
      <PageHero title={uti.name} sub={`${uti.tagline} ${uti.madeFor}`} current="/uti" />

      <section className="intro-grid" aria-label="What it is">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION U-A : WHAT IT IS</p>
          <h2>See what actually happened</h2>
          <p>{uti.summary}</p>
          <p>
            When movement, physics or AI behaviour looks wrong, you get facts instead of guesses: a
            file you can open in a spreadsheet, a picture you can share, and runs you can compare side
            by side. <strong>It asserts nothing and judges nothing — it makes behaviour visible.</strong>
          </p>
          <p>
            UTI — the Unit&rsquo;ing Testing Inspector — writes plain, self-describing telemetry, so an
            AI agent working on your project can read what happened in a run as easily as you can.
          </p>
        </article>

        <article className="intro-card contact-card">
          <h2>Spec sheet</h2>
          <ul className="contact-list spec-list">
            {uti.requirements.map(([label, text]) => (
              <li key={label}>
                <span>{label}</span>
                <b>{text}</b>
              </li>
            ))}
            <li>
              <span>Stage</span>
              <b>{uti.status}</b>
            </li>
            <li>
              <span>Store</span>
              <b>{uti.store}</b>
            </li>
            <li>
              <span>By</span>
              <b>DataFright</b>
            </li>
          </ul>
        </article>
      </section>

      <section className="featured" aria-label="Schematic">
        <article className="card card--figure">
          <div className="feature-media feature-media--wide">
            <p className="section-tag section-tag--project">SECTION U-B : FIG. 1</p>
            <UtiDiagram />
          </div>
        </article>
      </section>

      <section className="grid" aria-label="Captures from UTI">
        {uti.shots.map((shot, i) => (
          <article className="card reveal" key={shot.src}>
            <div className="preview-link">
              <p className="section-tag section-tag--project">SECTION U-B{i + 1} : {shot.tag}</p>
              <img className="preview" src={shot.src} alt={shot.alt} loading="lazy" />
            </div>
            <div className="card-body">
              <h2>{shot.title}</h2>
              <p className="url">{shot.caption}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="intro-grid" aria-label="What a run writes">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION U-C : WHAT A RUN WRITES</p>
          <h2>A run, as plain files</h2>
          <p>
            Every run writes its own timestamped files, so nothing is overwritten. This is a real
            CSV, trimmed: one row per sample, a raw quaternion for rotation, and your own numbers in
            the last column.
          </p>
          <pre className="structure-tree">{uti.sampleCsv}</pre>
        </article>

        <article className="intro-card contact-card">
          <h2>Where it lands</h2>
          <p>
            Beside your Assets folder, never inside the package. A small sidecar beside each log says
            which scene, settings and Unity version the run came from.
          </p>
          <pre className="structure-tree">{uti.outputTree}</pre>
        </article>
      </section>

      <section className="framework" aria-label="What is in the package">
        <p className="section-tag section-tag--container">SECTION U-D : IN THE BOX</p>
        <div className="framework-head">
          <p className="eyebrow">What you get</p>
          <h2>Five components, no scene</h2>
          <p>
            A tracker that records, and small readers that turn what it captured into a log, a live
            trail and a picture. Use any combination; twelve docs ship with it.
          </p>
        </div>

        <div className="framework-grid">
          {uti.features.map(card => (
            <article className="framework-card" key={card.title}>
              <h3>{card.title}</h3>
              <ul>
                {card.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="intro-grid" aria-label="Getting started">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION U-E : FIRST LOG</p>
          <h2>First log in five minutes</h2>
          <ol>
            {uti.inFive.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>

        <article className="intro-card contact-card">
          <h2>Not in the box</h2>
          <p>{uti.notInTheBox}</p>
        </article>
      </section>

      <section className="intro-grid" aria-label="Release and support">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION U-F : RELEASE</p>
          <h2>Status</h2>
          <p>
            <strong>{uti.status}.</strong> UTI is being prepared for the Unity Asset Store as a single
            paid package, published by DataFright. The store link will appear here when it is live.
          </p>
          <p>
            Questions before then? <a href="/contact">Get in touch</a>. Already have it and stuck?{" "}
            <a href="/support">Support</a> lists what to send and the first-run fixes.
          </p>
        </article>

        <article className="intro-card contact-card">
          <h2>Elsewhere</h2>
          <ul className="contact-list spec-list">
            <li>
              <span>Support</span>
              <a href="/support">/support</a>
            </li>
            <li>
              <span>Contact</span>
              <a href="/contact">/contact</a>
            </li>
            <li>
              <span>Privacy</span>
              <a href="/privacy">/privacy</a>
            </li>
          </ul>
        </article>
      </section>
    </PageShell>
  )
}
