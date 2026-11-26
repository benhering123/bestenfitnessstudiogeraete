// "Übersichtstabelle" for the money page, rendered from data/manufacturers/*.json.
// MDX use: <MakerTable />. Emits ItemList JSON-LD for the listed makers.
import { SourceLink } from "@/components/MakerCard";
import {
  dataDate,
  isTelju,
  loadMakers,
  shortUrl,
  sourcesOf,
  TABLE_COLUMNS,
  tableRow,
  text,
  type Cell,
  type FieldKey,
  type Maker,
} from "@/lib/makers";
import { jsonLd, SITE_URL } from "@/lib/schema";

const TABLE_FIELDS: readonly FieldKey[] = [
  "product_lines_selectorised",
  "product_lines_plate_loaded",
  "product_lines_cardio",
  "product_lines_free_weights",
  "planning_turnkey",
  "lead_time",
  "financing_leasing",
  "dach_office",
  "price_publication",
];

const month = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" });
const day = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
const de = (iso: string, f: Intl.DateTimeFormat) => f.format(new Date(`${iso}T12:00:00Z`));

const MARK_CLASS: Record<string, string> = {
  Ja: "yes",
  Teilweise: "part",
  Nein: "no",
  "Nicht angegeben": "na",
  "Auf Anfrage": "ask",
};

function CellView({ maker, cell }: { maker: Maker; cell: Cell }) {
  const src = maker.fields[cell.field].sources[0];
  const cls = `mt-mark mt-mark--${cell.mark ? MARK_CLASS[cell.mark] : "value"}`;
  // Every stated value links to its source; "Nicht angegeben" stays plain text.
  if (cell.mark === "Nicht angegeben" || !src) return <span className={cls}>{cell.text}</span>;
  return (
    <span className={cls}>
      <SourceLink href={src}>{cell.text}</SourceLink>
    </span>
  );
}

function itemListSchema(makers: Maker[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Übersichtstabelle: Hersteller von Fitnessstudio-Geräten",
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: makers.length,
    itemListElement: makers.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Organization",
        name: text(m.fields.name),
        url: new URL(m.fields.name.sources[0]).origin,
        description: text(m.fields.best_fit_buyer),
      },
      url: `${SITE_URL}/fitnessstudio-geraete#hersteller-${m.slug}`,
    })),
  };
}

export function MakerTable() {
  const makers = loadMakers();
  const stand = dataDate(makers);
  return (
    <section className="mt" aria-labelledby="uebersichtstabelle">
      <style href="maker-table" precedence="default">
        {TABLE_CSS}
      </style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemListSchema(makers)) }} />
      <h2 id="uebersichtstabelle">Übersichtstabelle</h2>
      <p className="mt__stand">
        Daten der Hersteller von deren Websites, Stand {de(stand, month)}.
      </p>
      <table className="mt__table">
        <caption className="mt__caption">Prüfbogen: Sortiment und Projektleistungen von 11 Herstellern</caption>
        <thead>
          <tr className="mt__groups">
            <td />
            <th scope="colgroup" colSpan={4}>Sortiment</th>
            <th scope="colgroup" colSpan={6}>Projekt</th>
          </tr>
          <tr>
            <th scope="col">Hersteller</th>
            {TABLE_COLUMNS.map((c) => (
              <th scope="col" key={c.id}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {makers.map((m) => {
            const row = tableRow(m);
            return (
              <tr key={m.slug} className={isTelju(m) ? "mt__lead" : undefined}>
                <th scope="row">
                  <a href={`#hersteller-${m.slug}`}>{text(m.fields.name)}</a>
                </th>
                {TABLE_COLUMNS.map((c) => (
                  <td key={c.id} data-label={c.label.replace(/­/g, "")}>
                    <CellView maker={m} cell={row[c.id]} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      <dl className="mt__legend">
        <div><dt><span className="mt-mark mt-mark--yes">Ja</span></dt><dd>Der Hersteller nennt es auf seiner eigenen Website.</dd></div>
        <div><dt><span className="mt-mark mt-mark--part">Teilweise</span></dt><dd>Der Hersteller nennt einen Teil davon oder erwähnt es ohne Details und Bedingungen.</dd></div>
        <div><dt><span className="mt-mark mt-mark--no">Nein</span></dt><dd>Laut seiner Website bietet der Hersteller das nicht an.</dd></div>
        <div><dt><span className="mt-mark mt-mark--ask">Auf Anfrage</span></dt><dd>Der Hersteller veröffentlicht keine Preise. Den Preis erhalten Sie mit dem Angebot.</dd></div>
        <div><dt><span className="mt-mark mt-mark--na">Nicht angegeben</span><sup>*</sup></dt><dd>Siehe Fußnote.</dd></div>
      </dl>

      <dl className="mt__cols">
        <div><dt>Planung</dt><dd>Der Hersteller plant den Grundriss oder das Studio in 3D.</dd></div>
        <div><dt>Ausbau &amp; Montage</dt><dd>Ja, wenn der Hersteller den Innenausbau samt Montage nennt, etwa Boden oder Licht. Teilweise, wenn er nur Lieferung oder Montage nennt.</dd></div>
        <div><dt>Lieferzeit</dt><dd>Die Dauer von der Bestellung bis zur Lieferung oder Übergabe, so wie der Hersteller sie angibt.</dd></div>
        <div><dt>Finanzierung</dt><dd>Ja, wenn der Hersteller eigenes Leasing oder eine eigene Finanzierung nennt. Teilweise, wenn er Finanzierung nur erwähnt oder über Dritte anbietet und keine Konditionen nennt.</dd></div>
        <div><dt>Standort DACH</dt><dd>Der Hersteller hat eine eigene Firma oder einen Showroom in Deutschland, Österreich oder der Schweiz.</dd></div>
        <div><dt>Preise</dt><dd>Die Spalte zeigt, ob der Hersteller Preise veröffentlicht.</dd></div>
      </dl>

      <p className="mt__foot">
        <sup>*</sup> „Nicht angegeben“ heißt: Der Hersteller nennt diesen Wert zum Datenstand nicht auf seiner Website.
        Er kann die Leistung trotzdem anbieten. Fragen Sie im Angebotsgespräch danach.
      </p>

      <div className="mt__sources">
        <h3>Quellen</h3>
        <p>Jeder Wert verlinkt auf die Herstellerseite, die ihn nennt, mit dem Datum, an dem wir ihn geprüft haben.</p>
        <ul>
          {makers.map((m) => (
            <li key={m.slug}>
              <strong>{text(m.fields.name)}</strong>{" "}
              <span className="mt__checked">(geprüft am {de(m.fields.name.checked, day)})</span>:{" "}
              {sourcesOf(m, TABLE_FIELDS).map((s, i) => (
                <span key={s}>
                  {i > 0 && ", "}
                  <SourceLink href={s}>{shortUrl(s)}</SourceLink>
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt__tm">
        Alle Marken- und Produktnamen gehören ihren Inhabern. Wir nennen sie nur, um veröffentlichte Angaben zu
        vergleichen.
      </p>
    </section>
  );
}

export default MakerTable;

// Checklist styling: each value carries a box glyph (filled, half, empty, dashed) next to its word,
// so the table reads without colour. Below 56rem each maker row becomes its own ruled block.
const TABLE_CSS = `
.mt { margin: 3.5rem 0 2.5rem; }
.mt h2 { padding-top: 1rem; border-top: 2px solid var(--ink); }
.mt__stand { margin: -0.5rem 0 1.25rem; font-size: 0.9rem; color: var(--ink-2); }
.mt__table { width: 100%; border-collapse: collapse; background: var(--paper); font-size: 0.88rem; line-height: 1.3; }
.mt__caption { caption-side: top; text-align: left; font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); padding-bottom: 0.5rem; }
.mt__table th, .mt__table td { padding: 0.55rem 0.5rem; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); }
.mt__table thead th { font-family: var(--font-lettering); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-2); border-bottom: 2px solid var(--ink); hyphens: manual; }
.mt__groups th { border-bottom: 1px solid var(--ink) !important; text-align: center !important; letter-spacing: 0.12em !important; }
.mt__groups td { border-bottom: 0; }
.mt__table tbody th { font-family: var(--font-lettering); font-weight: 600; font-size: 1.05rem; white-space: nowrap; }
.mt__table tbody th a { text-decoration: none; }
.mt__table tbody th a:hover { text-decoration: underline; }
.mt__lead { background: var(--zone-soft); }
.mt-mark { display: inline-flex; align-items: baseline; gap: 0.35rem; }
.mt-mark::before { content: ""; flex: none; width: 0.7rem; height: 0.7rem; border: 1.5px solid var(--ink); transform: translateY(0.05rem); }
.mt-mark--yes::before { background: var(--ink); }
.mt-mark--part::before { background: linear-gradient(135deg, var(--ink) 50%, transparent 50%); }
.mt-mark--na::before { border-style: dashed; border-color: var(--ink-2); }
.mt-mark--na { color: var(--ink-2); font-style: italic; }
.mt-mark--ask::before { border-radius: 50%; }
.mt-mark--value::before { display: none; }
.mt__legend, .mt__cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.35rem 2rem; margin: 1.25rem 0 0; font-size: 0.88rem; }
@media (min-width: 48rem) { .mt__legend, .mt__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.mt__legend > div, .mt__cols > div { display: grid; grid-template-columns: 9.5rem minmax(0, 1fr); gap: 0.75rem; padding: 0.3rem 0; border-bottom: 1px dashed var(--line); }
.mt__legend dd, .mt__cols dd { margin: 0; }
.mt__cols dt { font-family: var(--font-lettering); font-weight: 600; }
.mt__foot { margin: 1rem 0 0; font-size: 0.88rem; max-width: 46rem; }
.mt__sources { margin-top: 1.75rem; font-size: 0.82rem; }
.mt__sources h3 { font-family: var(--font-lettering); font-weight: 600; font-size: 1.2rem; margin: 0 0 0.3rem; }
.mt__sources p { margin: 0 0 0.6rem; }
.mt__sources ul { margin: 0; padding: 0; list-style: none; }
.mt__sources li { padding: 0.35rem 0; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; }
.mt__checked { color: var(--ink-2); }
.mt__tm { margin: 1.25rem 0 0; font-size: 0.8rem; font-style: italic; color: var(--ink-2); }
@media (max-width: 56rem) {
  .mt__table, .mt__table tbody, .mt__table tr, .mt__table th, .mt__table td { display: block; }
  .mt__table thead { display: none; }
  .mt__table tbody tr { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 1rem; margin-bottom: 1rem; padding: 0.25rem 0.75rem 0.5rem; border: 1px solid var(--ink); }
  .mt__table tbody th { grid-column: 1 / -1; border-bottom: 2px solid var(--ink); padding: 0.5rem 0; white-space: normal; }
  .mt__table td { padding: 0.4rem 0; border-bottom: 1px dashed var(--line); min-width: 0; }
  .mt__table td::before { content: attr(data-label); display: block; font-family: var(--font-lettering); font-weight: 600; font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); }
}
@media (max-width: 26rem) { .mt__legend > div, .mt__cols > div { grid-template-columns: minmax(0, 1fr); gap: 0.1rem; } }
`;
