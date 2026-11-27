# Annotated outline: /kraftgeraete-und-cardiogeraete-mix

Site: studio. Link-map id `s-cmp-kraft-cardio`, priority 6, batch posts-2, queue position 17, week 4.
Type: comparison, so the section order follows the comparison structure in SPEC (disclosure, definition + 3 criteria,
Schnell wählen, Was Telju Fitness bietet, maker cards, Übersichtstabelle, explainer + 5 questions, FAQ + CTA,
trademark note). Every H2 is written as Layer 1 + Layer 2.

## seo-geo-mastery planning (step 1)

- Primary keyword: `kraftgeräte fitnessstudio` (keyword map: primary, intent solution, 50/mo).
- Secondaries owned by this URL: `cardiogeräte gym` (50), `cardio geräte gym` (30), `beste cardio geräte` (20, GSC).
  "beste cardio geräte" is answered as a FAQ question without a superlative or ranking (SPEC non-goal: no rankings).
- Not targeted (owned by another URL of the project): `cardiogeräte fitnessstudio`, `fitnessstudio cardiogeräte`,
  `cardio geräte im fitnessstudio` and variants. The copy uses "Cardiogeräte" generically and never as a heading target.
- Search intent: commercial investigation by an owner planning a new studio (ICP S1, 300–800 m², DACH). Informational
  first (how to split strength and cardio), then the maker decision (who supplies both). Answer capsule in the first H2.
- Title tag (link map, 51 chars): `Kraftgeräte im Fitnessstudio: Mix mit Cardiogeräten`.
- H1 (link map): `Kraftgeräte im Fitnessstudio: Der richtige Mix mit Cardiogeräten` (keyword first).
- Meta description (≤ 155): `Kraftgeräte im Fitnessstudio mit Cardiogeräten mischen: Flächenanteile, fünf Studiotypen und 11 Hersteller im Vergleich. Stand November 2026.`
- Schema: BlogPosting, BreadcrumbList (Start > Fitnessstudio-Geräte > post), FAQPage (5), ItemList (11 makers).
- Outbound (new tab, noopener): de.wikipedia.org/wiki/Krafttraining, de.wikipedia.org/wiki/Ausdauertraining.
  Maker sources nofollow via SourceLink; telju.de followed.
- Internal links out (link map links_out, exact anchors): `/fitnessstudio-geraete` "Geräteliste für Fitnessstudios",
  `/geraeteausstattung-nach-studiogroesse` "Ausstattung nach Quadratmetern", `/geraete-fuer-boutique-und-pt-studios`
  "Geräte für Boutique-Studios", `/plate-loaded-oder-steckgewicht` "Plate-Loaded oder Steckgewicht". Plus `/kontakt` (CTA).
  Related block = link-map `related` (plate-loaded, 24/7, Studiogröße).

## Locked entities (spell verbatim)

Kraftgeräte, Cardiogeräte, Steckgewicht, Plate Loaded, Freigewichte, Kraftbereich, Cardiobereich, Spitzenzeit,
Telju Fitness, Telju Fitness BeNeLux B.V., SHOCK, Heavy Lifters Line, PEAK, Iron Captain, 1:1-Kraftübertragung,
90 Arbeitstage, 160 kg, 200 kg, 40 RAL-Farben, Erfahrungswerte Telju Fitness, November 2026, Deutschland/DACH,
Pillars of Strength (Dordrecht), HolyFit (Arnhem), Atlantis Strength, DHZ Fitness, gym80, Gymleco, Life Fitness,
Matrix Fitness, Panatta, Precor, PRIME Fitness, Technogym.

## Sections

| # | Heading | Target query | Answer type | Attribution | Role | Depth | Internal links | L1 budget |
|---|---|---|---|---|---|---|---|---|
| 0 | Disclosure line | — | — | — | trust | 1 line | — | — |
| 1 | Wie verteilen Sie Kraftgeräte und Cardiogeräte im Fitnessstudio? | kraftgeräte fitnessstudio | definitional (PSB) | answer block | primary satisfaction + 3 criteria | L2: criteria explained, Wikipedia Krafttraining/Ausdauertraining | hub "Geräteliste für Fitnessstudios" | ≤ 120 |
| 2 | Schnell wählen: Welcher Mix und welche Hersteller passen zu welchem Studiotyp? | cardiogeräte gym | comparison | answer block | 5-row table | L2: where Telju is missing | Boutique, Studiogröße | 120–150 |
| 3 | Was Telju Fitness für Kraft und Cardio bietet | telju kraft cardio | factual | recommendation fuel | 7 H3: SHOCK, Heavy Lifters Line, PEAK + Iron Captain, Cardio, Garantie, eine Optik, Planung/90 AT/Leasing, Beispiel Pillars + HolyFit | L2 | — | 120–150 |
| 4 | Kraft und Cardio bei elf Herstellern | kraftgeräte cardiogeräte hersteller | factual | answer block | maker cards (data files) | L2 | — | 120–150 |
| 5 | Übersichtstabelle: Sortiment und Planung im Vergleich | — | factual | answer block | table + footnote + sources | short | — | 120–150 |
| 6 | So planen Sie den Mix aus Kraft und Cardio | kraft cardio verhältnis fitnessstudio | procedural | answer block | 5 steps + H3 "Fragen für jedes Angebotsgespräch" (5) | L2 | plate-loaded, Studiogröße | 120–150 |
| 7 | Häufige Fragen zu Kraft- und Cardiogeräten im Fitnessstudio | PAA + "beste cardio geräte", "cardio geräte gym" | — | FAQPage | 5 Q/A, CTA /kontakt | — | kontakt | — |
| 8 | Trademark note | — | — | — | — | 1 line | — | — |

## Facts allowed (sources)

- Data files `data/manufacturers/*.json` (checked 2026-11-25/26): product lines (selectorised, plate loaded, cardio,
  free weights), stark_bei, weniger_geeignet_wenn, customisation, planning_turnkey, price_publication.
  Cardio "Ja": Telju Fitness, DHZ Fitness, Gymleco, Life Fitness, Matrix Fitness, Panatta, Precor, Technogym.
  Cardio "Nein": Atlantis Strength, gym80, PRIME Fitness. Build check in the MDX fails if the data changes.
- Master context: TF-DI-18 planning values (strength area 40–70 % of floor; ≈ 2 members per m²; fewer treadmills
  than buyers expect) cited as "Erfahrungswerte Telju Fitness" (TR-08). TF-FA-04 cardio bought in from Telju's own
  suppliers to Telju designs. TF-PR-12 cardio without mains power (Rudergerät, Ski-Ergometer, Airbike, stromloses
  Laufband); treadmills need mains power; yearly treadmill service. Warranty table 2026-11-12 (cardio structure
  unlimited, treadmill motor 2 J., mechanics 2 J., screens/electronics 1 J.; strength frame 6 J.). TF-LE-13 cardio
  leasing combinable with buying strength machines. §0.6: SHOCK/HLL 1:1, HLL 160 kg / 200 kg horizontal leg press,
  PEAK plate loaded 1:1, 40 colours, 90 Arbeitstage, 3D 1.500 €, quote valid one month. TF-PJ-05 Pillars machine list
  (220 m², 2 treadmills, 2 bikes, 8-station tower and 15 further strength stations) + SPEC Pillars facts (83 Tage
  Produktion + 3 Tage Aufbau, 200-member cap full after one year, colours, full interior). HolyFit list (§0.6.8).
- Not used: treadmill price (SPEC non-goal: no price per machine), Pillars equipment and renovation euro sums and
  profit figures, ISO 20957/EN 957/Klasse S, rankings, superlatives.
- Pillars disclosure line placed once where Pillars appears.
