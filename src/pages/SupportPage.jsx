import PageShell, { PageHero } from "../components/PageShell.jsx"
import { SITE } from "../content/site.js"
import { flyByMouse as fbm } from "../content/flyByMouse.js"
import { uti } from "../content/uti.js"

export default function SupportPage() {
  return (
    <PageShell
      title="Support — Fly By Mouse and UTI — DataFright"
      rail={{ prod: "DATAFRIGHT", self: "_INDIE STARTUP", live: "REPLY_WINDOW=3 BUSINESS DAYS" }}
    >
      <PageHero
        title="Support"
        sub={`Help with Fly By Mouse and UTI. I reply within ${SITE.replyWindow}.`}
        current="/support"
      />

      <section className="intro-grid" aria-label="Getting help">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION S-A : GET HELP</p>
          <h2>Get help</h2>
          <p>
            Email <a href={`mailto:${SITE.supportEmail}?subject=Support%20request`}>{SITE.supportEmail}</a> with
            “Fly By Mouse” or “UTI” in the subject. I reply within {SITE.replyWindow}.
          </p>
          <p>To let me reproduce it, please include:</p>
          <ul>
            <li>your Unity version (for example 6000.0.85f1) and render pipeline</li>
            <li>
              the version of the package you imported (latest: Fly By Mouse {fbm.version}, UTI{" "}
              {uti.version}; for UTI, the sidecar’s packageVersion)
            </li>
            <li>the console message, copied in full</li>
            <li>what you did, and what you expected to happen</li>
            <li>a short screen capture, if the problem is visual</li>
          </ul>
        </article>

        <article className="intro-card contact-card">
          <h2>Direct</h2>
          <ul className="contact-list spec-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
            </li>
            <li>
              <span>Reply</span>
              <b>within {SITE.replyWindow}</b>
            </li>
            <li>
              <span>Product</span>
              <a href="/fly-by-mouse">Fly By Mouse</a>
            </li>
            <li>
              <span>Product</span>
              <a href="/uti">UTI</a>
            </li>
            <li>
              <span>By</span>
              <b>{SITE.brand}</b>
            </li>
          </ul>
        </article>
      </section>

      <section className="intro-grid" aria-label="Fly By Mouse first-flight fixes">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION S-B : FLY BY MOUSE FIXES</p>
          <h2>Fly By Mouse: try these first</h2>
          <p>
            Most first-flight problems are one of these. The package ships twelve docs; the full
            troubleshooting table is in <code>Documentation/01_FLIGHT_RIG.md</code>.
          </p>
          <ul>
            {fbm.firstFlightFixes.map(([symptom, cause]) => (
              <li key={symptom}>
                <strong>{symptom}</strong> — {cause}
              </li>
            ))}
          </ul>
        </article>

        <article className="intro-card contact-card">
          <h2>Fly By Mouse requirements</h2>
          <ul className="contact-list spec-list">
            <li>
              <span>Version</span>
              <b>{fbm.version}</b>
            </li>
            {fbm.requirements.map(([label, text]) => (
              <li key={label}>
                <span>{label}</span>
                <b>{text}</b>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="intro-grid" aria-label="UTI first-run fixes">
        <article className="intro-card">
          <p className="section-tag section-tag--container">SECTION S-C : UTI FIXES</p>
          <h2>UTI: try these first</h2>
          <p>
            Most first-run problems are one of these. The package ships twelve docs; the full
            troubleshooting table, and every warning UTI can print, is in doc 09, “Recipes and
            troubleshooting”.
          </p>
          <ul>
            {uti.firstRunFixes.map(([symptom, cause]) => (
              <li key={symptom}>
                <strong>{symptom}</strong> — {cause}
              </li>
            ))}
          </ul>
        </article>

        <article className="intro-card contact-card">
          <h2>UTI requirements</h2>
          <ul className="contact-list spec-list">
            <li>
              <span>Version</span>
              <b>{uti.version}</b>
            </li>
            {uti.requirements.map(([label, text]) => (
              <li key={label}>
                <span>{label}</span>
                <b>{text}</b>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="framework" aria-label="Support scope">
        <p className="section-tag section-tag--container">SECTION S-D : SCOPE</p>
        <div className="framework-head">
          <p className="eyebrow">What I can help with</p>
          <h2>Scope of support</h2>
          <p>
            Fly By Mouse is the flight feel and the pieces of a flyable game; UTI is a tool that
            records what your objects did. The game around either one is yours. Support follows that
            line.
          </p>
        </div>

        <div className="framework-grid">
          <article className="framework-card">
            <h3>Covered</h3>
            <ul>
              <li>Bugs in the package.</li>
              <li>Setup and documentation questions.</li>
              <li>Questions about the supported configuration.</li>
            </ul>
          </article>
          <article className="framework-card">
            <h3>Not covered</h3>
            <ul>
              <li>Building or integrating your own game around either package.</li>
              <li>Other Unity versions: 6000.0 through 6000.6 is the supported range (Fly By Mouse with URP; UTI with Built-in or URP). Both have been checked on the 6000.7 beta and the Unity 7 alpha; I will look at reports from those or others but cannot promise a fix.</li>
              <li>Built players: UTI is an Editor-time development tool.</li>
            </ul>
          </article>
          <article className="framework-card">
            <h3>Purchases and refunds</h3>
            <ul>
              <li>Purchases, invoices and refund requests are handled through the Unity Asset Store.</li>
            </ul>
          </article>
        </div>
      </section>
    </PageShell>
  )
}
