import type { Metadata } from "next";
import Link from "next/link";
import { Byline, fmtDate } from "../byline";
import { breadcrumbSchema, jsonLd, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Was mit Ihren Daten passiert, Schritt für Schritt: Aufruf über Vercel, Reichweitenmessung ohne Cookies, Anfrage über Formspree, Ihre Rechte.",
  alternates: { canonical: "/datenschutz" },
};

// Date this page's content last changed. The byline and the sitemap both read it.
const UPDATED = "2026-11-27";

// The privacy page follows a visit through the site, one numbered stage per section.
const routeCss = `
.route { max-width: 52rem; margin: 1rem 0 0; padding: 0; list-style: none; }
.route > li { position: relative; padding: 0 0 1.75rem 2.75rem; }
.route > li::before {
  content: ""; position: absolute; left: 0.95rem; top: 2.2rem; bottom: 0;
  border-left: 2px dashed var(--ink-2);
}
.route > li:last-child::before { display: none; }
.route__mark {
  position: absolute; left: 0; top: 0.15rem;
  width: 2rem; height: 2rem; display: grid; place-items: center;
  border: 2px solid var(--ink); background: var(--zone);
  font-family: var(--font-lettering); font-weight: 600;
}
.route h2 { font-size: 1.5rem; margin: 0.15rem 0 0.6rem; }
.route p, .route ul { margin: 0 0 0.75rem; max-width: 40rem; }
.route ul { padding-left: 1.1rem; }
.route__lead { max-width: 36rem; font-size: 1.15rem; line-height: 1.5; margin: 0 0 1rem; }
.route__pending { outline: 1px dashed var(--ink-2); outline-offset: 2px; padding: 0 0.2em; background: var(--zone-soft); }
.route__stand { font-size: 0.9rem; font-style: italic; color: var(--ink-2); }
`;

type Stage = { id: string; title: string; body: React.ReactNode };

const STAGES: Stage[] = [
  {
    id: "verantwortlich",
    title: "Wer verantwortlich ist",
    body: (
      <p>
        Für Ihre Daten auf dieser Website ist Telju Fitness BeNeLux B.V., Havenkant 2, 4781 AA Moerdijk,
        Niederlande, verantwortlich. Fragen zum Datenschutz richten Sie an{" "}
        <a href="mailto:info@telju.de">info@telju.de</a>.
      </p>
    ),
  },
  {
    id: "aufruf",
    title: "Beim Aufruf der Seite",
    body: (
      <>
        <p>
          Wenn Sie eine Seite aufrufen, liefert Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA,
          sie an Ihren Browser aus. Dafür verarbeitet Vercel die Daten Ihrer Anfrage, darunter Ihre IP-Adresse.
        </p>
        <p>
          Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Auch der Vertrag zur
          Auftragsverarbeitung von Vercel enthält die EU-Standardvertragsklauseln (Beschluss der Kommission
          2021/914). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, und unser Interesse liegt darin, Ihnen die
          Seiten auszuliefern.
        </p>
      </>
    ),
  },
  {
    id: "lesen",
    title: "Beim Lesen",
    body: (
      <>
        <p>
          Wir messen mit Vercel Web Analytics, welche Seiten Sie lesen. Statt eines Cookies bildet das Werkzeug
          aus Ihrer Anfrage einen Hashwert. Daran erkennt es Ihren Besuch, und nach 24 Stunden verwirft es diese
          Sitzung.
        </p>
        <p>Vercel erfasst dabei:</p>
        <ul>
          <li>den Zeitpunkt, die Seiten-URL und den Referrer,</li>
          <li>Land, Region und Stadt,</li>
          <li>Betriebssystem und Browser mit der jeweiligen Version sowie den Gerätetyp.</li>
        </ul>
        <p>
          Ein Profil über andere Websites hinweg bildet Vercel daraus nicht. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. f DSGVO. Unser Interesse besteht darin zu wissen, welche Seiten gelesen werden.
        </p>
      </>
    ),
  },
  {
    id: "anfrage",
    title: "Beim Absenden einer Anfrage",
    body: (
      <>
        <p>
          Wenn Sie das <Link href="/kontakt">Kontaktformular</Link> absenden, schickt Ihr Browser die Angaben
          direkt an Formspree, Inc. (USA, team@formspree.io). Formspree arbeitet für uns als Auftragsverarbeiter
          und leitet Ihre Anfrage per E-Mail an uns weiter. Auf unserer Seite bleibt davon nichts liegen.
        </p>
        <p>
          Das Formular fragt nach Name, Unternehmen, E-Mail, Telefon (Pflichtfeld) und Ihrer Nachricht.
          Freiwillig können Sie die geplante Fläche und den geplanten Eröffnungstermin angeben.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, weil Sie vor einem möglichen Vertrag bei uns anfragen.{" "}
          Die Übermittlung in die USA stützt Formspree nach eigener Angabe auf die EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: <p>Diese Website setzt keine Cookies, auch nicht für die Reichweitenmessung.</p>,
  },
  {
    id: "aufbewahrung",
    title: "Wie lange wir Daten aufbewahren",
    body: (
      <p>
        Ihre Anfrage bewahren wir nur so lange auf, wie wir sie bearbeiten. Länger bleibt sie bei uns, wenn
        daraus ein Vertrag entsteht oder ein Gesetz uns zur Aufbewahrung verpflichtet. Die Besuchssitzung der
        Reichweitenmessung verwirft Vercel nach 24 Stunden.
      </p>
    ),
  },
  {
    id: "rechte",
    title: "Ihre Rechte",
    body: (
      <>
        <p>Ihnen stehen nach Art. 15 bis 21 DSGVO diese Rechte zu:</p>
        <ul>
          <li>Auskunft und Berichtigung,</li>
          <li>Löschung und Einschränkung der Verarbeitung,</li>
          <li>Datenübertragbarkeit und Widerspruch.</li>
        </ul>
        <p>
          Schreiben Sie dazu an <a href="mailto:info@telju.de">info@telju.de</a>. Sie können sich auch bei einer
          Aufsichtsbehörde beschweren. Federführend für uns als niederländisches Unternehmen ist die Autoriteit
          Persoonsgegevens, und ebenso können Sie sich an die Aufsichtsbehörde in Ihrem eigenen Land wenden.
        </p>
      </>
    ),
  },
];

export default function DatenschutzPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Datenschutz", path: "/datenschutz" }])) }} />
      <style>{routeCss}</style>
      <h1>Datenschutz</h1>
      <Byline author="Redaktion" date={UPDATED} />
      <p className="route__lead">
        Wir gehen Ihren Besuch hier Schritt für Schritt durch. Bei jedem Schritt sehen Sie, welche Daten
        anfallen. Dazu nennen wir den Dienst, der sie verarbeitet.
      </p>

      <ol className="route">
        {STAGES.map((stage, i) => (
          <li key={stage.id} aria-labelledby={`stage-${stage.id}`}>
            <span className="route__mark" aria-hidden="true">
              {i + 1}
            </span>
            <h2 id={`stage-${stage.id}`}>{stage.title}</h2>
            {stage.body}
          </li>
        ))}
      </ol>
      <p className="route__stand">
        Stand: <time dateTime={UPDATED}>{fmtDate(UPDATED)}</time>
      </p>
    </>
  );
}
