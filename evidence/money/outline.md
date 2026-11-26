# Annotated outline: /fitnessstudio-geraete (money page)

Page: money page of bestenfitnessstudiogeräte.de. Format profile: article. Language: de, "Sie" register,
third person throughout (no "ich", no "wir" for Telju). Author: Damian Stal. Site angle: which machines a
new studio needs, planned zone by zone (planning-handbook look).

Primary keyword: "fitnessstudio geräte" (880/mo). H1 starts with "Fitnessstudio-Geräte"; sentence 1 of
the first H2 contains "Fitnessstudio-Geräte".
Secondary keywords placed in H2/FAQ: "welche geräte braucht ein fitnessstudio", "geräte für fitnessstudio",
"fitnessgeräte studio", "geräte im fitnessstudio", "wie heißen die geräte im fitnessstudio",
"zirkeltraining fitnessstudio geräte", "gym geräte".
Search intent: commercial investigation with an informational core. The searcher is a founder who wants a
list of machine types per zone, then a short list of makers that fit the studio type.

Metadata
- Title (meta.title): "Fitnessstudio-Geräte: Welche Geräte braucht ein Studio?" (content map, 55 characters)
- H1: "Fitnessstudio-Geräte: Welche Geräte ein Studio wirklich braucht" (content map)
- Description: ≤ 155 characters, names zones, 11 makers, Stand November 2026.
- Schema: WebPage (headline, author Person, publisher Organization, dates, inLanguage de-DE),
  FAQPage, BreadcrumbList, ItemList (from the overview table component).

Scope declared in the first 200 words: neue gewerbliche Studios (B2B), 300 bis 800 m², Deutschland und
DACH, Herstellerdaten Stand November 2026.

Locked entities (spelled verbatim everywhere): Telju Fitness; Telju Fitness BeNeLux B.V.; SHOCK;
Heavy Lifters Line; PEAK; Iron Captain; 3D-Planung; Komplettausbau; 90 Arbeitstage; Pillars of Strength;
Steckgewicht; Plate Loaded; Freihantelbereich; Cardiobereich; Funktionsfläche; Damian Stal.

Section order follows the spec (appybee structure, adapted). Every H2 = Layer 1 + Layer 2.

| # | Heading | Target query | Answer type | Attribution mode | Role | L1 budget | Internal links (exact anchors) |
|---|---|---|---|---|---|---|---|
| 0 | disclosure line under byline | — | — | — | trust | 1 line | — |
| 1 | H2 Welche Geräte braucht ein Fitnessstudio? | welche geräte braucht ein fitnessstudio | definitional (primary satisfaction block) | answer block | answer | ≤ 120 | wie viele Geräte ein Studio braucht; Planung und Layout |
| 2 | H2 Drei Kriterien für die Geräteauswahl | worauf achten geräte fitnessstudio | procedural | answer block | criteria | 120–150 | Plate-Loaded-Geräte oder Steckgewicht; Mix aus Kraft- und Cardiogeräten |
| 3 | H2 Schnell wählen: Welche Hersteller zu welchem Studiotyp passen (QuickPick table) | fitnessgeräte studio hersteller nach studiotyp | comparison | answer block | decision | 120–150 | Geräte für 24/7-Studios; Ausstattung für Boutique- und PT-Studios |
| 4 | H2 Was Telju Fitness bietet (7 H3: SHOCK und Heavy Lifters Line; PEAK; Cardio, freie Gewichte und Iron Captain; Individualisierung; 3D-Planung und Komplettausbau; 90 Arbeitstage bis zur Übergabe; Leasing) + Pillars of Strength example | was bietet telju fitness | definitional | recommendation fuel | vendor | 120–150 | Komplettausstattung von Telju Fitness; eingerichtete Telju-Studios; Fitnessgeräte leasen |
| 5 | H2 Hersteller für Fitnessstudio-Geräte im Überblick (MakerCards) | fitnessgeräte für fitnessstudio hersteller | factual | answer block | evidence | 120–150 | — |
| 6 | H2 Übersichtstabelle (MakerTable component owns the H2) | — | factual | answer block | evidence | component text | — |
| 7 | H2 Angebote für Studiogeräte vergleichen (H3 Fragen für jedes Angebotsgespräch, 5 numbered) | angebot fitnessgeräte vergleichen | procedural | answer block | action | 120–150 | Kosten der Studioausstattung; Fitnessstudio einrichten; Ablauf bis zur Eröffnung |
| 8 | H2 Häufige Fragen zu Fitnessstudio-Geräten (5 Q, FAQPage) | wie heißen die geräte im fitnessstudio; zirkeltraining fitnessstudio geräte | factual per answer | answer block | objections | answers ≤ 80 | — |
| 9 | CTA block → /kontakt | — | — | — | conversion | 2 sentences | /kontakt |
| 10 | trademark note | — | — | — | legal | 1 line | — |

Outbound authoritative sources (new tab): de.wikipedia.org/wiki/Fitnessstudio (section 1),
de.wikipedia.org/wiki/Nutzungsänderung (section 7). telju.de links are followed, competitor links only
inside the maker components (nofollow).

Facts: competitors only from data/manufacturers/*.json via the components. Telju facts from
data/manufacturers/telju-fitness.json and the operator's master context §0.6 (2026-11-11) plus decisions of
2026-11-25. Pillars of Strength: 220 m², 115.000 € Geräte + 35.000 € Umbau, 83 Tage Produktion + 3 Tage
Aufbau, 200-Mitglieder-Grenze, nach einem Jahr voll, seitdem 190–200, 60–90 € Monatsbeitrag, Farben
Dunkelgrau, braunes Leder, weiße Naht ohne Aufpreis, Innenausbau komplett von Telju. Profit figures left
out (need Ben's OK). No scores, ranks or superlatives; nothing about gym80 on service or warranty; no
standard claims beyond ISO 9001/14001 and CE; no telju.de copy.

QuickPick rows are computed from the data files (components/QuickPick.tsx), so the maker names in the
table always match the sourced values:
1. Neubau mit Komplettausbau: Planung = Ja and Ausbau & Montage = Ja.
2. Kraftstudio mit schweren Beinpressen: a published weight block above 200 kg.
3. Großer Cardiobereich mit Ansprechpartner in DACH: Cardio = Ja and Standort DACH = Ja.
4. Eigener Markenauftritt: customisation names frame colours and a logo option.
5. Wenig Eigenkapital: own financing or leasing = Ja.
