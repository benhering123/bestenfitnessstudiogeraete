import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "../byline";
import ContactForm from "@/components/ContactForm";
import { breadcrumbSchema, jsonLd, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Kontakt: Studioplanung besprechen",
  description:
    "Neues Studio, zweiter Standort oder Umbau: Schicken Sie uns Ihr Vorhaben. Antwort innerhalb von 24 Stunden, Telefon Montag bis Samstag 08:00 bis 19:00 Uhr.",
  alternates: { canonical: "/kontakt" },
};

// Date this page's content last changed. The byline and the sitemap both read it.
const UPDATED = "2026-11-26";

const STEPS = [
  "Wir lesen Ihre Anfrage mit allen Angaben zu Ihrem Projekt.",
  "Innerhalb von 24 Stunden melden wir uns bei Ihnen, am Telefon unter der Nummer, die Sie angegeben haben.",
  "Im Gespräch gehen wir Ihren Plan mit Ihnen durch.",
];

// Contact sheet styles. They stay on this route; no other page uses them.
const sheetCss = `
.contact-sheet {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.5rem;
  margin-top: 1rem;
}
@media (min-width: 60rem) {
  .contact-sheet { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 4rem; }
}
.contact-sheet__intro { max-width: 36rem; }
.contact-sheet__intro p { margin: 0 0 1rem; }
.contact-sheet__intro p:first-child { font-size: 1.2rem; line-height: 1.5; }

.callout {
  border: 2px solid var(--ink);
  background: var(--paper);
  align-self: start;
}
.callout__head {
  margin: 0;
  padding: 0.6rem 0.85rem;
  background: var(--zone);
  border-bottom: 2px solid var(--ink);
  font-size: 1.35rem;
}
.callout__body { padding: 0.85rem; font-size: 0.95rem; }
.callout__body p { margin: 0 0 0.6rem; }
.callout ol { margin: 0; padding: 0; list-style: none; counter-reset: step; }
.callout li {
  counter-increment: step;
  display: grid;
  grid-template-columns: 2.2rem 1fr;
  gap: 0.5rem;
  padding: 0.6rem 0;
  border-top: 1px solid var(--line);
}
.callout li::before {
  content: counter(step, decimal-leading-zero);
  font-family: var(--font-lettering);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.callout__steps-title {
  font-family: var(--font-lettering); font-weight: 600; font-size: 0.75rem;
  letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2);
  margin: 1rem 0 0.25rem;
}

.project-form fieldset {
  margin: 0 0 1.5rem;
  padding: 0;
  border: 2px solid var(--ink);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background: var(--paper);
}
.project-form legend {
  font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem;
  letter-spacing: 0.1em; text-transform: uppercase;
  padding: 0 0.4rem; margin-left: 0.6rem;
}
.project-form__cell {
  margin: 0;
  padding: 0.55rem 0.85rem 0.75rem;
  border-top: 1px solid var(--line);
  display: flex; flex-direction: column; gap: 0.2rem;
}
.project-form__cell:nth-child(odd of .project-form__cell) { border-right: 1px solid var(--line); }
.project-form__cell--full { grid-column: 1 / -1; border-right: 0 !important; }
.project-form label {
  font-family: var(--font-lettering); font-weight: 600; font-size: 0.75rem;
  letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2);
}
.project-form input, .project-form textarea {
  font: inherit; font-size: 1.05rem; color: var(--ink);
  background: transparent; border: 0; border-bottom: 1px dashed var(--ink-2); border-radius: 0;
  padding: 0.35rem 0; min-height: 44px; width: 100%;
}
.project-form textarea { resize: vertical; }
.project-form input:focus-visible, .project-form textarea:focus-visible {
  outline: none; background: var(--zone-soft); border-bottom: 2px solid var(--ink);
}
.project-form small { font-size: 0.82rem; font-style: italic; color: var(--ink-2); }
.project-form__privacy { font-size: 0.9rem; color: var(--ink-2); margin: 0 0 1rem; max-width: 40rem; }
.project-form__error { border-left: 4px solid var(--ink); background: var(--zone-soft); padding: 0.6rem 0.85rem; margin: 0 0 1rem; }
.project-form button {
  font-family: var(--font-lettering); font-weight: 600; font-size: 1.2rem; letter-spacing: 0.02em;
  color: var(--paper); background: var(--ink); border: 2px solid var(--ink);
  padding: 0.7rem 1.6rem; min-height: 48px; cursor: pointer; touch-action: manipulation;
}
.project-form button:hover { background: var(--ink-2); }
.project-form button:disabled { opacity: 0.7; cursor: progress; }
.project-form__sent {
  margin: 0; padding: 1rem 1.1rem; border: 2px solid var(--ink); background: var(--zone-soft); font-size: 1.1rem;
}
@media (max-width: 36rem) {
  .project-form fieldset { grid-template-columns: minmax(0, 1fr); }
  .project-form__cell { border-right: 0 !important; }
}
`;

export default function KontaktPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Kontakt", path: "/kontakt" }])) }} />
      <style>{sheetCss}</style>
      <h1>Sprechen wir über Ihre Studioplanung</h1>
      <Byline author="Redaktion" date={UPDATED} />

      <div className="contact-sheet">
        <div>
          <div className="contact-sheet__intro">
            <p>
              Sie planen ein neues Studio oder einen zweiten Standort und möchten Ihren Geräteplan mit jemandem
              durchgehen? Dann schreiben Sie uns. Das gilt genauso, wenn Sie eine bestehende Fläche umbauen.
            </p>
            <p>
              Ihre Anfrage geht an Telju Fitness BeNeLux B.V. Wir bauen und verkaufen selbst Studiogeräte und
              gehören damit zu den Anbietern, die in diesem Handbuch vorkommen.
            </p>
          </div>

          <ContactForm
            text={{
              areaLabel: "Geplante Fläche in m²",
              areaHint: "Ein Richtwert genügt, etwa 450.",
              openingLabel: "Geplante Eröffnung, Monat/Jahr",
              openingHint: "Zum Beispiel 09/2027. Wenn der Termin noch offen ist, lassen Sie das Feld leer.",
              privacy: (
                <>
                  Ihr Browser schickt die Angaben direkt an unseren Auftragsverarbeiter Formspree. Auf unserer
                  Seite bleibt davon nichts liegen, mehr dazu unter <Link href="/datenschutz">Datenschutz</Link>.
                </>
              ),
              sent: "Danke, Ihre Anfrage ist bei uns angekommen. Wir melden uns innerhalb von 24 Stunden bei Ihnen.",
              error:
                "Das Senden hat nicht geklappt. Rufen Sie uns bitte unter +31 6 18484802 an oder schreiben Sie an info@telju.de.",
            }}
          />
        </div>

        <aside className="callout" aria-labelledby="antwortzeit">
          <h2 id="antwortzeit" className="callout__head">
            Antwort innerhalb von 24 Stunden
          </h2>
          <div className="callout__body">
            <p>
              Telefonisch erreichen Sie uns von Montag bis Samstag zwischen 08:00 und 19:00 Uhr unter{" "}
              <a href="tel:+31618484802">+31 6 18484802</a>. Per E-Mail schreiben Sie an{" "}
              <a href="mailto:info@telju.de">info@telju.de</a>.
            </p>
            <p className="callout__steps-title">Was nach dem Absenden passiert</p>
            <ol>
              {STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </>
  );
}
