// Loads data/manufacturers/*.json, validates them against the rules in schema.json,
// and derives the short planning-sheet values shown on the money page.
// Every derived value keeps a pointer to the data field (and so the source) it came from.
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data", "manufacturers");
const NOT_STATED = "nicht angegeben";
export const TELJU_SLUG = "telju-fitness";
export const REPO_DATA_URL =
  "https://github.com/benhering123/bestenfitnessstudiogeraete/blob/main/data/manufacturers";
export const CORRECTION_EMAIL = "info@telju.de";

const FIELD_KEYS = [
  "name",
  "legal_entity",
  "country_of_origin",
  "founded",
  "production_locations",
  "sales_model",
  "dach_office",
  "dach_service",
  "product_lines_selectorised",
  "product_lines_plate_loaded",
  "product_lines_cardio",
  "product_lines_free_weights",
  "max_stack_weight",
  "customisation",
  "frame_warranty",
  "lead_time",
  "planning_turnkey",
  "financing_leasing",
  "price_publication",
  "stark_bei",
  "weniger_geeignet_wenn",
  "best_fit_buyer",
] as const;

export type FieldKey = (typeof FIELD_KEYS)[number];
type RawValue = string | number | boolean | string[];

export type Field = {
  value: RawValue;
  sources: string[]; // empty only when value is "nicht angegeben"
  checked: string;
};

export type Maker = {
  slug: string;
  fields: Record<FieldKey, Field>;
};

/** The five table values the spec allows, plus a short sourced value. */
export type Mark = "Ja" | "Teilweise" | "Nein" | "Nicht angegeben" | "Auf Anfrage";
export type Cell = { mark: Mark | null; text: string; field: FieldKey };

function fail(file: string, msg: string): never {
  throw new Error(`data/manufacturers/${file}: ${msg}`);
}

function parseField(file: string, key: string, raw: unknown): Field {
  if (!raw || typeof raw !== "object") fail(file, `field ${key} missing`);
  const f = raw as { value?: unknown; source_url?: unknown; checked?: unknown };
  const v = f.value;
  const okValue =
    (typeof v === "string" && v.length > 0) ||
    typeof v === "number" ||
    typeof v === "boolean" ||
    (Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === "string" && x.length > 0));
  if (!okValue) fail(file, `field ${key} has no valid value`);
  if (typeof f.checked !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(f.checked)) {
    fail(file, `field ${key} has no ISO checked date`);
  }
  const src = f.source_url;
  const sources = src === undefined ? [] : Array.isArray(src) ? src : [src];
  if (!sources.every((s) => typeof s === "string" && s.startsWith("https://"))) {
    fail(file, `field ${key} has a source_url that is not https`);
  }
  if (v !== NOT_STATED && sources.length === 0) fail(file, `field ${key} has a value but no source`);
  return { value: v as RawValue, sources: sources as string[], checked: f.checked };
}

let cache: Maker[] | null = null;

/** All makers: Telju first, the rest alphabetical by name. Throws on invalid data. */
export function loadMakers(): Maker[] {
  if (cache) return cache;
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".json") && f !== "schema.json");
  const makers = files.map((file) => {
    const json = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf8"));
    if (json.slug !== file.replace(/\.json$/, "")) fail(file, "slug does not match file name");
    const fields = {} as Record<FieldKey, Field>;
    for (const key of FIELD_KEYS) fields[key] = parseField(file, key, json.fields?.[key]);
    return { slug: json.slug as string, fields };
  });
  makers.sort((a, b) => {
    if (a.slug === TELJU_SLUG) return -1;
    if (b.slug === TELJU_SLUG) return 1;
    return text(a.fields.name).localeCompare(text(b.fields.name), "de");
  });
  cache = makers;
  return makers;
}

export function text(f: Field): string {
  return Array.isArray(f.value) ? f.value.join("; ") : String(f.value);
}

export function list(f: Field): string[] {
  return Array.isArray(f.value) ? f.value : [String(f.value)];
}

export function isNotStated(f: Field): boolean {
  return f.value === NOT_STATED;
}

export function isTelju(m: Maker): boolean {
  return m.slug === TELJU_SLUG;
}

export function isTeljuUrl(url: string): boolean {
  const host = new URL(url).hostname;
  return host === "telju.de" || host === "www.telju.de";
}

/** Newest check date across all makers, for the "Stand" line. */
export function dataDate(makers: Maker[]): string {
  return makers
    .flatMap((m) => FIELD_KEYS.map((k) => m.fields[k].checked))
    .sort()
    .at(-1)!;
}

/** Unique source URLs of the given fields, in field order. */
export function sourcesOf(m: Maker, keys: readonly FieldKey[]): string[] {
  return [...new Set(keys.flatMap((k) => m.fields[k].sources))];
}

/** "atlantisstrength.com/about" style label for a source link. */
export function shortUrl(url: string): string {
  const u = new URL(url);
  const p = decodeURIComponent(u.pathname).replace(/\/$/, "");
  return u.hostname.replace(/^www\./, "") + p;
}

export function githubUrl(m: Maker): string {
  return `${REPO_DATA_URL}/${m.slug}.json`;
}

// ---------- derived values ----------

/** Range columns: an array of lines or a "Ja: …" / "Nein: …" sentence. Anything else fails the build. */
function rangeCell(m: Maker, key: FieldKey): Cell {
  const f = m.fields[key];
  if (isNotStated(f)) return { mark: "Nicht angegeben", text: "Nicht angegeben", field: key };
  if (Array.isArray(f.value)) return { mark: "Ja", text: "Ja", field: key };
  const s = String(f.value);
  if (/^Ja\b/.test(s)) return { mark: "Ja", text: "Ja", field: key };
  if (/^Nein\b/.test(s)) return { mark: "Nein", text: "Nein", field: key };
  throw new Error(`${m.slug}.${key}: cannot read "${s.slice(0, 40)}" as Ja/Nein; update lib/makers.ts`);
}

type Judged = "Ja" | "Teilweise" | "Nein" | "Nicht angegeben";

// Editorial readings of free-text fields, one per maker, made from the field text in the data file.
// Column rules (also shown to readers in the legend):
//   planung      Ja = the maker plans the layout (2D/3D) itself; Teilweise = planning aids only.
//   ausbau       Ja = floor, light or interior fit-out plus installation; Teilweise = installation or delivery only.
//   finanzierung Ja = own financing/leasing offer described; Teilweise = mentioned or via third parties, no terms.
//   standort     starts with "Ja", "Nein" or is "Nicht angegeben"; the rest is a short place name from dach_office.
const READINGS: Record<
  string,
  { planung: Judged; ausbau: Judged; finanzierung: Judged; standort: string; lieferzeit?: string }
> = {
  "telju-fitness": { planung: "Ja", ausbau: "Ja", finanzierung: "Ja", standort: "Nein, Sitz in den Niederlanden", lieferzeit: "Ø 90 Arbeitstage bis zur Übergabe" },
  atlantis: { planung: "Nicht angegeben", ausbau: "Teilweise", finanzierung: "Nicht angegeben", standort: "Nicht angegeben" },
  "dhz-fitness": { planung: "Ja", ausbau: "Teilweise", finanzierung: "Teilweise", standort: "Ja, Velten und Berlin" },
  gym80: { planung: "Teilweise", ausbau: "Teilweise", finanzierung: "Teilweise", standort: "Ja, Gelsenkirchen" },
  gymleco: { planung: "Ja", ausbau: "Teilweise", finanzierung: "Teilweise", standort: "Nein, Vertriebspartner in DE, AT, CH" },
  "life-fitness": { planung: "Ja", ausbau: "Nicht angegeben", finanzierung: "Nicht angegeben", standort: "Ja, Unterschleißheim" },
  "matrix-fitness": { planung: "Ja", ausbau: "Teilweise", finanzierung: "Teilweise", standort: "Ja, Frechen und Regensdorf" },
  panatta: { planung: "Ja", ausbau: "Ja", finanzierung: "Nicht angegeben", standort: "Nein, Sitz in Italien" },
  precor: { planung: "Teilweise", ausbau: "Nicht angegeben", finanzierung: "Teilweise", standort: "Ja, Frankfurt, Wien, Lausanne" },
  "prime-fitness": { planung: "Nicht angegeben", ausbau: "Nicht angegeben", finanzierung: "Nicht angegeben", standort: "Nein, Händler in Großbritannien" },
  technogym: { planung: "Ja", ausbau: "Teilweise", finanzierung: "Ja", standort: "Ja, Neu-Isenburg" },
};

// Short price lines where a figure or a list is published; every other maker must read "Keine Preise …".
const PRICE_SHORT: Record<string, string> = {
  "telju-fitness": "ab 1.800 € pro Gerät",
  "prime-fitness": "US-Listenpreise; Europa auf Anfrage",
};

// One-way check: a field the data marks "nicht angegeben" can only read "Nicht angegeben".
// The reverse is allowed, because a field text can itself say that a detail is not published.
function judged(m: Maker, key: FieldKey, label: string): Cell {
  const mark: Mark = /^Ja\b/.test(label) ? "Ja" : /^Nein\b/.test(label) ? "Nein" : (label as Mark);
  if (isNotStated(m.fields[key]) && mark !== "Nicht angegeben") {
    throw new Error(`${m.slug}.${key}: reading "${label}" but the data says nicht angegeben; update lib/makers.ts`);
  }
  return { mark, text: label, field: key };
}

function priceCell(m: Maker): Cell {
  const short = PRICE_SHORT[m.slug];
  if (short) return { mark: null, text: short, field: "price_publication" };
  if (/^Keine Preise/.test(text(m.fields.price_publication))) {
    return { mark: "Auf Anfrage", text: "Auf Anfrage", field: "price_publication" };
  }
  throw new Error(`${m.slug}.price_publication: unknown wording; add a PRICE_SHORT entry`);
}

export const TABLE_COLUMNS = [
  { id: "steck", label: "Steck­gewicht", group: "Sortiment" },
  { id: "plate", label: "Plate Loaded", group: "Sortiment" },
  { id: "cardio", label: "Cardio", group: "Sortiment" },
  { id: "frei", label: "Frei­gewichte", group: "Sortiment" },
  { id: "planung", label: "Planung", group: "Projekt" },
  { id: "ausbau", label: "Ausbau & Montage", group: "Projekt" },
  { id: "lieferzeit", label: "Lieferzeit", group: "Projekt" },
  { id: "finanzierung", label: "Finanzierung", group: "Projekt" },
  { id: "standort", label: "Standort DACH", group: "Projekt" },
  { id: "preise", label: "Preise", group: "Projekt" },
] as const;

export type ColumnId = (typeof TABLE_COLUMNS)[number]["id"];

export function tableRow(m: Maker): Record<ColumnId, Cell> {
  const r = READINGS[m.slug];
  if (!r) throw new Error(`${m.slug}: no table reading in lib/makers.ts`);
  return {
    steck: rangeCell(m, "product_lines_selectorised"),
    plate: rangeCell(m, "product_lines_plate_loaded"),
    cardio: rangeCell(m, "product_lines_cardio"),
    frei: rangeCell(m, "product_lines_free_weights"),
    planung: judged(m, "planning_turnkey", r.planung),
    ausbau: judged(m, "planning_turnkey", r.ausbau),
    // gym80 states that it publishes no lead time; that reads as "Nicht angegeben" too.
    lieferzeit: r.lieferzeit
      ? { ...judged(m, "lead_time", r.lieferzeit), mark: null }
      : judged(m, "lead_time", "Nicht angegeben"),
    finanzierung: judged(m, "financing_leasing", r.finanzierung),
    standort: judged(m, "dach_office", r.standort),
    preise: priceCell(m),
  };
}

/** One-line description built from origin, founding year and range. */
export function describe(m: Maker): string {
  const country = text(m.fields.country_of_origin).split(/ \(|;/)[0].trim();
  const year = text(m.fields.founded).match(/^(\d{4})\b/)?.[1];
  const row = tableRow(m);
  const parts: [string, Cell][] = [
    ["Steckgewicht", row.steck],
    ["Plate Loaded", row.plate],
    ["Cardio", row.cardio],
    ["Freigewichte", row.frei],
  ];
  const has = parts.filter(([, c]) => c.mark === "Ja").map(([l]) => l);
  const lacks = parts.filter(([, c]) => c.mark === "Nein").map(([l]) => l);
  const range = has.length > 1 ? `${has.slice(0, -1).join(", ")} und ${has.at(-1)}` : has[0];
  return (
    `Hersteller aus ${country}${year ? `, seit ${year}` : ""}. ` +
    `Sortiment: ${range}` +
    (lacks.length ? `; kein ${lacks.join(", ")}.` : ".")
  );
}

/** Price line for the card: a published figure, or "auf Anfrage". */
export function priceLine(m: Maker): string {
  const c = priceCell(m);
  return c.mark === "Auf Anfrage" ? "auf Anfrage" : c.text;
}
