// Maker cards for the money page, rendered from data/manufacturers/*.json.
// MDX use: <MakerCards /> renders all makers (Telju first, the rest alphabetical).
import {
  CORRECTION_EMAIL,
  describe,
  githubUrl,
  isTelju,
  isTeljuUrl,
  list,
  loadMakers,
  priceLine,
  shortUrl,
  sourcesOf,
  text,
  type FieldKey,
  type Maker,
} from "@/lib/makers";

const day = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });

const CARD_FIELDS: readonly FieldKey[] = [
  "best_fit_buyer",
  "country_of_origin",
  "founded",
  "product_lines_selectorised",
  "product_lines_plate_loaded",
  "product_lines_cardio",
  "product_lines_free_weights",
  "stark_bei",
  "weniger_geeignet_wenn",
  "price_publication",
];

/** External link in a new tab. Only telju.de links are followed; every other host gets nofollow. */
export function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel={isTeljuUrl(href) ? "noopener" : "nofollow noopener"}>
      {children}
    </a>
  );
}

export function MakerCard({ maker, index }: { maker: Maker; index: number }) {
  const f = maker.fields;
  const name = text(f.name);
  const sources = sourcesOf(maker, CARD_FIELDS);
  const priceSrc = f.price_publication.sources[0];
  return (
    <article className={`sheet${isTelju(maker) ? " sheet--lead" : ""}`} id={`hersteller-${maker.slug}`}>
      <header className="sheet__head">
        <span className="sheet__no" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <p className="sheet__fit">{text(f.best_fit_buyer)}</p>
          <h3 className="sheet__name">{name}</h3>
        </div>
      </header>
      <p className="sheet__desc">{describe(maker)}</p>
      <div className="sheet__check">
        <h4>Stark bei:</h4>
        <ul className="sheet__list sheet__list--plus">
          {list(f.stark_bei).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <h4>Weniger geeignet, wenn:</h4>
        <ul className="sheet__list sheet__list--minus">
          {list(f.weniger_geeignet_wenn).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <p className="sheet__price">
        <span className="sheet__key">Preis:</span>{" "}
        {priceSrc ? <SourceLink href={priceSrc}>{priceLine(maker)}</SourceLink> : priceLine(maker)}
      </p>
      <details className="sheet__sources">
        <summary>Quellen ({sources.length}), geprüft am {day.format(new Date(`${f.stark_bei.checked}T12:00:00Z`))}</summary>
        <ul>
          {sources.map((s) => (
            <li key={s}>
              <SourceLink href={s}>{shortUrl(s)}</SourceLink>
            </li>
          ))}
        </ul>
      </details>
      <p className="sheet__fix">
        Wenn ein Wert falsch oder veraltet ist, schreiben Sie uns, auch als Hersteller. Die Datei mit allen
        Werten liegt öffentlich auf GitHub.{" "}
        <span className="sheet__fixlinks">
          Korrektur melden:{" "}
          <a href={githubUrl(maker)} target="_blank" rel="nofollow noopener">
            Datei auf GitHub
          </a>{" "}
          ·{" "}
          <a href={`mailto:${CORRECTION_EMAIL}?subject=${encodeURIComponent(`Korrektur: ${name}`)}`}>
            {CORRECTION_EMAIL}
          </a>
        </span>
      </p>
    </article>
  );
}

export function MakerCards() {
  const makers = loadMakers();
  return (
    <section className="sheets" aria-label="Hersteller im Überblick">
      <style href="maker-cards" precedence="default">
        {CARD_CSS}
      </style>
      <p className="sheets__note">
        Telju Fitness steht vorn, weil diese Seite für neue Studios mit 300 bis 800 m² geschrieben ist und Telju
        für diese Studios baut. Die anderen zehn Hersteller folgen nach dem Alphabet. Die Reihenfolge ist keine
        Rangliste.
      </p>
      <div className="sheets__grid">
        {makers.map((m, i) => (
          <MakerCard key={m.slug} maker={m} index={i} />
        ))}
      </div>
    </section>
  );
}

export default MakerCards;

// Planning-sheet cards: ruled paper, a numbered sheet tab, check marks for strengths
// and open boxes for limits. Page-scoped, globals.css belongs to the site shell.
const CARD_CSS = `
.sheets { margin: 2.5rem 0; }
.sheets__note { max-width: 40rem; font-style: italic; color: var(--ink-2); margin: 0 0 1.5rem; }
.sheets__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.5rem; }
@media (min-width: 52rem) { .sheets__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.sheet { position: relative; display: flex; flex-direction: column; gap: 0.9rem; padding: 1.1rem 1.1rem 1rem; border: 1px solid var(--ink); background: var(--paper); min-width: 0; }
.sheet--lead { border-width: 2px; box-shadow: 6px 6px 0 var(--zone); }
@media (min-width: 52rem) { .sheet--lead { grid-column: 1 / -1; } }
.sheet__head { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 0.85rem; align-items: start; padding-bottom: 0.75rem; border-bottom: 2px solid var(--ink); }
.sheet__no { font-family: var(--font-lettering); font-weight: 700; font-size: 1.05rem; font-variant-numeric: tabular-nums; line-height: 1; padding: 0.35rem 0.45rem; border: 1px solid var(--ink); }
.sheet--lead .sheet__no { background: var(--zone); }
.sheet__fit { margin: 0 0 0.2rem; font-family: var(--font-lettering); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); }
.sheet__name { margin: 0; font-family: var(--font-lettering); font-weight: 600; font-size: 1.6rem; line-height: 1.05; }
.sheet__desc { margin: 0; }
.sheet__check h4 { margin: 0.6rem 0 0.35rem; font-family: var(--font-lettering); font-weight: 600; font-size: 1.05rem; }
.sheet__check h4:first-child { margin-top: 0; }
.sheet__list { list-style: none; margin: 0; padding: 0; font-size: 0.95rem; }
.sheet__list li { position: relative; padding: 0.3rem 0 0.3rem 1.7rem; border-bottom: 1px dashed var(--line); }
.sheet__list li::before { content: ""; position: absolute; left: 0.1rem; top: 0.55rem; width: 0.85rem; height: 0.85rem; border: 1.5px solid var(--ink); }
.sheet__list--plus li::after { content: ""; position: absolute; left: 0.38rem; top: 0.62rem; width: 0.3rem; height: 0.55rem; border: solid var(--ink); border-width: 0 2px 2px 0; transform: rotate(45deg); }
.sheet__key { font-family: var(--font-lettering); font-weight: 600; font-size: 1.05rem; }
.sheet__price { margin: 0; padding: 0.5rem 0.6rem; background: var(--paper-deep); }
.sheet__sources { font-size: 0.85rem; }
.sheet__sources summary { cursor: pointer; font-family: var(--font-lettering); font-weight: 600; font-size: 0.95rem; padding: 0.25rem 0; }
.sheet__sources ul { margin: 0.4rem 0 0; padding-left: 1.1rem; }
.sheet__sources li { margin-bottom: 0.2rem; overflow-wrap: anywhere; }
.sheet__fix { margin: auto 0 0; padding-top: 0.6rem; border-top: 1px solid var(--line); font-size: 0.8rem; color: var(--ink-2); }
.sheet__fixlinks { display: block; margin-top: 0.25rem; color: var(--ink); }
`;
