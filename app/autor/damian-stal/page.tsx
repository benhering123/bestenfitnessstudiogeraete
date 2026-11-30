import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "../../byline";
import { breadcrumbSchema, damianStalSchema, DAMIAN_SAME_AS, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Damian Stal, Autor",
  description:
    "Damian Stal ist CEO und Mitgründer der Telju Fitness BeNeLux B.V. Er hat zwei profitable Studios aufgebaut und schreibt hier über die Planung neuer Fitnessstudios.",
  alternates: { canonical: "/autor/damian-stal" },
};

// Date this page's content last changed. The byline and the sitemap both read it.
const UPDATED = "2026-11-26";

const CSS = `
.doc { max-width: 46rem; }
.crumbs { font-family: var(--font-lettering); font-size: 0.95rem; color: var(--ink-2); margin-bottom: 1.25rem; }
.crumbs a { color: inherit; }
.doc p { max-width: 40rem; }
.doc__role { font-family: var(--font-lettering); font-size: 1.3rem; font-weight: 500; margin: 0.75rem 0 0; }
.doc__links { display: flex; flex-wrap: wrap; gap: 0.25rem 1.5rem; margin: 2rem 0 0; padding: 0.75rem 0 0; border-top: 2px solid var(--ink); list-style: none; font-family: var(--font-lettering); font-size: 1.1rem; }
.doc__links a { display: inline-block; padding: 0.25rem 0; }
`;

export default function DamianStalPage() {
  const schema = [
    damianStalSchema(),
    breadcrumbSchema([
      { name: "Start", path: "/" },
      { name: "Damian Stal", path: "/autor/damian-stal" },
    ]),
  ];
  return (
    <article className="doc">
      <style href="autor" precedence="default">
        {CSS}
      </style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav aria-label="Brotkrumen" className="crumbs">
        <Link href="/">Start</Link> / <span aria-current="page">Damian Stal</span>
      </nav>
      <h1>Damian Stal</h1>
      <p className="doc__role">CEO und Mitgründer, Telju Fitness BeNeLux B.V.</p>
      <Byline author="Damian Stal" date={UPDATED} />

      <p>
        Damian Stal ist CEO und Mitgründer der Telju Fitness BeNeLux B.V., die er 2023 mit Jan Willem van der
        Klis gegründet hat. Er hält engen Kontakt zum Werk in Spanien und verantwortet alle Abläufe und
        Entscheidungen in den BeNeLux-Ländern. Ideen für neue Geräte bringt er selbst ins Werk, die Heavy Lifters
        Line hat er mit Jan Willem van der Klis entwickelt.
      </p>
      <p>
        Zwei profitable Studios hat er selbst aufgebaut. Mit Jan Willem van der Klis betreibt er Pillars of
        Strength in Dordrecht, ein Studio, das auch ein Showroom von Telju ist. Ihre ersten beiden Studios haben
        die beiden aus eigenem Kapital finanziert.
      </p>
      <p>
        Bei Telju betreut er die Studioprojekte in den BeNeLux-Ländern bis zur Übergabe. Er hat jede Lieferung in
        diesen Ländern überwacht, und die meisten dieser Studios hat er selbst gebaut. Daneben gehört ihm die De
        Palletleverancier B.V.
      </p>
      <p>
        Auf dieser Website schreibt Damian Stal darüber, wie Sie ein Studio planen und welche Geräte es braucht.
      </p>

      <ul className="doc__links">
        <li>
          <a href={DAMIAN_SAME_AS[0]} target="_blank" rel="noopener me">
            LinkedIn
          </a>
        </li>
        <li>
          <Link href="/ueber-uns">Über Telju Fitness</Link>
        </li>
        <li>
          <Link href="/">Zum Planungshandbuch</Link>
        </li>
      </ul>
    </article>
  );
}
