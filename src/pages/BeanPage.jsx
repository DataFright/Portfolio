import PageShell, { PageHero } from "../components/PageShell.jsx"
import BeanDiagram from "../components/BeanDiagram.jsx"
import Changelog from "../components/Changelog.jsx"
import { bean } from "../content/bean.js"

export default function BeanPage() {
  return (
    <PageShell
      title="BEAN! Testing and Telemetry Tool, for Unity — DataFright"
      rail={{ prod: "DATAFRIGHT", self: "_INDIE STARTUP", live: "BEAN!=PUBLISHED" }}
    >
      <PageHero title={bean.fullName} sub={`${bean.tagline} ${bean.madeFor}`} current="/bean" />

      <section className="intro-grid intro-grid--spec" aria-label="What it is">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION BN-A : WHAT IT IS</p>
          <h2>See what actually happened, then check it</h2>
          <p>{bean.summary}</p>
          <p>
            When movement, physics, input or AI behaviour looks wrong, you get facts instead of
            guesses: a file you can open in a spreadsheet or a browser, a picture you can share, and a
            pass or a fail you can put in a test. <strong>Recording on its own judges nothing — it
            makes behaviour visible. The Bean Test is how you ask for a verdict.</strong>
          </p>
          <p>
            {bean.fullName} — {bean.codeName} in code and menus, and {bean.formerly} before 2.0 —
            writes plain, self-describing telemetry, so an AI agent working on your project can read
            what happened in a run as easily as you can.
          </p>
        </article>

        <article className="intro-card contact-card">
          <h2>Spec Sheet</h2>
          <ul className="contact-list spec-list">
            <li>
              <span>Version</span>
              <b>{bean.version}</b>
            </li>
            {bean.requirements.map(([label, text]) => (
              <li key={label}>
                <span>{label}</span>
                <b>{text}</b>
              </li>
            ))}
            <li>
              <span>Stage</span>
              <b>{bean.status}</b>
            </li>
            <li>
              <span>Store</span>
              <a href={bean.storeUrl} target="_blank" rel="noreferrer">
                {bean.store}
              </a>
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
            <p className="section-tag section-tag--project">SECTION BN-B : FIG. 1</p>
            <BeanDiagram />
          </div>
        </article>
      </section>

      <section className="grid" aria-label="Captures from BEAN!">
        {bean.shots.map((shot, i) => (
          <article className="card reveal" key={shot.src}>
            <div className="preview-link">
              <p className="section-tag section-tag--project">SECTION BN-B{i + 1} : {shot.tag}</p>
              <img
                className="preview"
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                style={shot.position ? { objectPosition: shot.position } : undefined}
              />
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
          <p className="section-tag section-tag--container">SECTION BN-C : WHAT A RUN WRITES</p>
          <h2>A run, as plain files</h2>
          <p>
            Every run writes its own files, named after what it recorded, so nothing is overwritten.
            This is a real CSV, trimmed: one row per sample, a raw quaternion for rotation, and your own
            numbers in the last column. The same run can also be an HTML page, JSON Lines, or both.
          </p>
          <pre className="structure-tree">{bean.sampleCsv}</pre>
        </article>

        <article className="intro-card contact-card">
          <h2>Where it lands</h2>
          <p>
            Beside your Assets folder, never inside the package. A small sidecar beside each log says
            which scene, settings and player the run came from, and how its checks came out.
          </p>
          <pre className="structure-tree">{bean.outputTree}</pre>
        </article>
      </section>

      <section className="intro-grid" aria-label="What a check says">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION BN-D : WHAT A CHECK SAYS</p>
          <h2>A verdict, with the evidence</h2>
          <p>
            A check is one sentence: when, which value, what rule, and over what window. When it
            settles, the Console says so and names the tick that decided it. This is the real result of
            the check in the captures above:
          </p>
          <pre className="structure-tree">{bean.sampleResult}</pre>
        </article>

        <article className="intro-card contact-card">
          <h2>Three results</h2>
          <ul className="contact-list spec-list">
            {bean.results.map(([label, text]) => (
              <li key={label}>
                <span>{label}</span>
                <b>{text}</b>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="framework" aria-label="What is in the package">
        <p className="section-tag section-tag--container">SECTION BN-E : IN THE BOX</p>
        <div className="framework-head">
          <p className="eyebrow">What you get</p>
          <h2>Six components and a bare-bones demo</h2>
          <p>
            A tracker that records, small readers that turn what it captured into a log, a live trail
            and a picture, and a Bean Test that checks it. Use any combination; fifteen docs and a
            demo scene to press Play in ship with it.
          </p>
        </div>

        <div className="framework-grid">
          {bean.features.map(card => (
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
          <p className="section-tag section-tag--container">SECTION BN-F : FIRST LOG</p>
          <h2>First log in five minutes</h2>
          <ol>
            {bean.inFive.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>

        <article className="intro-card contact-card">
          <h2>Not in the box</h2>
          <p>{bean.notInTheBox}</p>
        </article>
      </section>

      <section className="intro-grid" aria-label="Release and support">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION BN-G : RELEASE</p>
          <h2>Status</h2>
          <p>
            <strong>Published.</strong> {bean.fullName} {bean.version} is available on the{" "}
            <a href={bean.storeUrl} target="_blank" rel="noreferrer">
              Unity Asset Store
            </a>
            , as a single paid package published by DataFright.
          </p>
          <p>
            What changed in each version is in the <a href="#changelog">changelog</a> below.
          </p>
          <p>
            Questions? <a href="/contact">Get in touch</a>. Already have it and stuck?{" "}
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
          </ul>
        </article>
      </section>

      <Changelog
        product={bean}
        tag="SECTION BN-H : CHANGELOG"
        intro="What changed in each version, newest first. Versions before 2.0.0 were named Unity Testing Inspector (UTI)."
      />
    </PageShell>
  )
}
