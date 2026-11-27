// "Schnell wählen" table for the money page: studio type -> what matters -> makers that fit.
// The maker column is computed from data/manufacturers/*.json, so it changes when the data changes.
// MDX use: <QuickPick />
import { isNotStated, loadMakers, tableRow, text, type Maker } from "@/lib/makers";

type Row = {
  typ: string;
  kriterium: string;
  regel: string; // the data rule, shown under the maker names
  passt: (m: Maker) => boolean;
};

/** Largest "<n> kg" value in a field text (decimals ignored). */
function maxKg(m: Maker): number {
  const f = m.fields.max_stack_weight;
  if (isNotStated(f)) return 0;
  const kg = [...text(f).matchAll(/(\d+)(?:,\d+)?\s*kg/g)].map((x) => Number(x[1]));
  return kg.length ? Math.max(...kg) : 0;
}

/** Customisation text names frame colours and a logo option ("Logo-Optionen ... nicht angegeben" does not count;
 *  an unstated surcharge does). */
function brandable(m: Maker): boolean {
  const t = text(m.fields.customisation);
  return /Rahmen/.test(t) && /Logo/.test(t) && !/Logo-Optionen[^.;]*nicht angegeben/.test(t);
}

const ROWS: Row[] = [
  {
    typ: "Neubau mit Komplettausbau",
    kriterium: "Planung, Innenausbau und Montage aus einer Hand, damit nur ein Vertrag den Eröffnungstermin trägt.",
    regel: "Planung = Ja und Ausbau & Montage = Ja",
    passt: (m) => {
      const r = tableRow(m);
      return r.planung.mark === "Ja" && r.ausbau.mark === "Ja";
    },
  },
  {
    typ: "Kraftstudio mit schweren Beinpressen",
    kriterium: "Gewichtsblöcke, die auch starke Mitglieder nicht ausreizen. Fragen Sie, ob der schwere Block Serie oder Option ist.",
    regel: "veröffentlichter Gewichtsblock über 200 kg",
    passt: (m) => maxKg(m) > 200,
  },
  {
    typ: "Großer Cardiobereich",
    kriterium: "Kraft und Cardio vom selben Hersteller, dazu Lieferung und Montage über den Hersteller.",
    regel: "Cardio = Ja und Ausbau & Montage = Ja oder Teilweise",
    passt: (m) => {
      const r = tableRow(m);
      return r.cardio.mark === "Ja" && (r.ausbau.mark === "Ja" || r.ausbau.mark === "Teilweise");
    },
  },
  {
    typ: "Studio mit eigenem Markenauftritt",
    kriterium: "Rahmenfarben nach Wahl und das Studio-Logo am Gerät. Klären Sie schriftlich, ob das extra kostet.",
    regel: "Rahmenfarben und Logo-Option genannt",
    passt: brandable,
  },
  {
    typ: "Gründung mit wenig Eigenkapital",
    kriterium: "Finanzierung oder Leasing direkt beim Hersteller, mit Konditionen, die vor der Bestellung feststehen.",
    regel: "eigene Finanzierung oder eigenes Leasing = Ja",
    passt: (m) => tableRow(m).finanzierung.mark === "Ja",
  },
];

export function QuickPick() {
  const makers = loadMakers();
  return (
    <div className="qp">
      <style href="quick-pick" precedence="default">
        {QP_CSS}
      </style>
      <table className="qp__table">
        <caption className="qp__caption">Schnell wählen: Studiotyp und passende Hersteller</caption>
        <thead>
          <tr>
            <th scope="col">Studiotyp</th>
            <th scope="col">Worauf es ankommt</th>
            <th scope="col">Passende Hersteller</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => {
            const fit = makers.filter(row.passt);
            if (fit.length === 0) throw new Error(`QuickPick: no maker fits "${row.typ}"; check the rule`);
            return (
              <tr key={row.typ}>
                <th scope="row">{row.typ}</th>
                <td>{row.kriterium}</td>
                <td>
                  <ul className="qp__makers">
                    {fit.map((m) => (
                      <li key={m.slug}>
                        <a href={`#hersteller-${m.slug}`}>{text(m.fields.name)}</a>
                      </li>
                    ))}
                  </ul>
                  <span className="qp__rule">Regel: {row.regel}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default QuickPick;

// Zone-sheet table: ink rules, a yellow zone marker on the studio type. Stacks below 40rem.
const QP_CSS = `
.qp { margin: 1.75rem 0 2rem; }
.qp__table { width: 100%; border-collapse: collapse; background: var(--paper); border: 2px solid var(--ink); }
.qp__caption { caption-side: top; text-align: left; font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); padding-bottom: 0.5rem; }
.qp__table thead th { font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; text-align: left; padding: 0.55rem 0.8rem; border-bottom: 2px solid var(--ink); background: var(--paper-deep); }
.qp__table tbody th, .qp__table td { padding: 0.8rem; border-bottom: 1px solid var(--line); vertical-align: top; text-align: left; }
.qp__table tbody th { width: 24%; font-family: var(--font-lettering); font-weight: 600; font-size: 1.15rem; line-height: 1.15; box-shadow: inset 6px 0 0 var(--zone); padding-left: 1.1rem; }
.qp__table td { font-size: 0.95rem; }
.qp__makers { list-style: none; margin: 0 0 0.4rem; padding: 0; display: flex; flex-wrap: wrap; gap: 0.3rem 0.4rem; }
.qp__makers a { display: inline-block; padding: 0.15rem 0.45rem; border: 1px solid var(--ink); font-family: var(--font-lettering); font-weight: 600; text-decoration: none; }
.qp__makers a:hover { background: var(--zone-soft); }
.qp__rule { display: block; font-size: 0.78rem; font-style: italic; color: var(--ink-2); }
@media (max-width: 40rem) {
  .qp__table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .qp__table tr { display: block; border-bottom: 1px solid var(--ink); }
  .qp__table tbody th, .qp__table td { display: block; width: auto; border: 0; }
  .qp__table tbody th { padding-top: 0.9rem; }
  .qp__table td { padding-top: 0.2rem; }
}
`;
