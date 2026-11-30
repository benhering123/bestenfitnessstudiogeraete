import type { Metadata } from "next";
import { Byline } from "../byline";
import { breadcrumbSchema, jsonLd, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Betreiber nach § 5 DDG: Telju Fitness BeNeLux B.V., Havenkant 2, 4781 AA Moerdijk, Niederlande. KvK 92601855, USt-IdNr. NL866112881B01.",
  alternates: { canonical: "/impressum" },
};

// Date this page's content last changed. The byline and the sitemap both read it.
const UPDATED = "2026-11-30";

// Legal sheets are laid out as a drawing legend: numbered key on the left, entry on the right.
const legendCss = `
.legend { max-width: 52rem; margin: 1rem 0 0; padding: 0; list-style: none; counter-reset: legend; }
.legend > li {
  counter-increment: legend;
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  gap: 0 1rem;
  padding: 1rem 0 1.1rem;
  border-top: 1px solid var(--line);
}
.legend > li:first-child { border-top: 2px solid var(--ink); }
.legend > li::before {
  content: counter(legend, decimal-leading-zero);
  font-family: var(--font-lettering); font-weight: 600; font-size: 1.1rem;
  width: 2.2rem; height: 2.2rem; display: grid; place-items: center;
  border: 1.5px solid var(--ink); border-radius: 50%; background: var(--paper);
}
.legend h2 { font-size: 1.35rem; margin: 0.25rem 0 0.4rem; }
.legend p { margin: 0 0 0.6rem; max-width: 40rem; }
.legend p:last-child { margin-bottom: 0; }
.legend__lead { max-width: 36rem; font-size: 1.15rem; line-height: 1.5; margin: 0; }
`;

export default function ImpressumPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Impressum", path: "/impressum" }])) }} />
      <style>{legendCss}</style>
      <h1>Impressum</h1>
      <Byline author="Redaktion" date={UPDATED} />
      <p className="legend__lead">
        Diese Seite nennt die Angaben nach § 5 DDG. Hinter der Website steht Telju Fitness BeNeLux B.V., ein
        Unternehmen, das selbst Studiogeräte baut und verkauft.
      </p>

      <ol className="legend">
        <li>
          <div>
            <h2>Betreiber dieser Website (§ 5 DDG)</h2>
            <p>
              Telju Fitness BeNeLux B.V.
              <br />
              Havenkant 2
              <br />
              4781 AA Moerdijk
              <br />
              Niederlande
            </p>
          </div>
        </li>
        <li>
          <div>
            <h2>Geschäftsführung</h2>
            <p>Vertretungsberechtigte Geschäftsführer: Damian Stal, Jan Willem van der Klis</p>
          </div>
        </li>
        <li>
          <div>
            <h2>Erreichbarkeit</h2>
            <p>
              Telefon: <a href="tel:+31618484802">+31 6 18484802</a>, Montag bis Samstag von 08:00 bis 19:00 Uhr
              <br />
              E-Mail: <a href="mailto:info@telju.de">info@telju.de</a>
            </p>
          </div>
        </li>
        <li>
          <div>
            <h2>Handelsregister</h2>
            <p>Kamer van Koophandel (niederländisches Handelsregister), KvK-Nummer 92601855</p>
          </div>
        </li>
        <li>
          <div>
            <h2>Umsatzsteuer</h2>
            <p>USt-IdNr.: NL866112881B01</p>
          </div>
        </li>
        <li>
          <div>
            <h2>Redaktionell verantwortlich (§ 18 Abs. 2 MStV)</h2>
            <p>Ben Heringhaus, Telju Fitness BeNeLux B.V., Havenkant 2, 4781 AA Moerdijk, Niederlande</p>
          </div>
        </li>
        <li>
          <div>
            <h2>Streitbeilegung</h2>
            <p>
              Unser Angebot richtet sich nur an Unternehmen. An Verfahren vor einer Verbraucherschlichtungsstelle
              nehmen wir nicht teil, und dazu sind wir auch nicht verpflichtet.
            </p>
          </div>
        </li>
        <li>
          <div>
            <h2>Hinweise zu Inhalten und Links</h2>
            <p>
              Unsere Hinweise zur Planung sind allgemein gehalten. Für Ihre Fläche brauchen Sie einen Plan, der
              genau diesen Ort berücksichtigt.
            </p>
            <p>
              Externe Links haben wir geprüft, als wir sie gesetzt haben. Für spätere Änderungen auf fremden
              Seiten haften wir nicht.
            </p>
          </div>
        </li>
        <li>
          <div>
            <h2>Urheberrecht</h2>
            <p>
              Texte und Zeichnungen auf diesen Seiten sind urheberrechtlich geschützt. Wenn Sie etwas davon
              verwenden möchten, fragen Sie uns vorher per E-Mail.
            </p>
          </div>
        </li>
      </ol>
    </>
  );
}
