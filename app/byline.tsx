type BylineProps = {
  author: string;
  date: string; // ISO date, e.g. "2026-11-25"
};

const fmt = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric" });

/** Formats an ISO date (YYYY-MM-DD) as a German long date, e.g. "30. November 2026". */
export function fmtDate(date: string): string {
  return fmt.format(new Date(`${date}T12:00:00Z`));
}

/** Byline row under every H1: author, date and the short ownership disclosure (UWG §5a(4)). */
export function Byline({ author, date }: BylineProps) {
  return (
    <dl className="byline">
      <div>
        <dt>Verfasser</dt>
        <dd>{author === "Damian Stal" ? <a href="/autor/damian-stal">{author}</a> : author}</dd>
      </div>
      <div>
        <dt>Stand</dt>
        <dd>
          <time dateTime={date}>{fmtDate(date)}</time>
        </dd>
      </div>
      <div className="byline__disclosure">
        <dt>Betreiber</dt>
        <dd>Betrieben von Telju Fitness BeNeLux B.V., einem der verglichenen Hersteller.</dd>
      </div>
    </dl>
  );
}
