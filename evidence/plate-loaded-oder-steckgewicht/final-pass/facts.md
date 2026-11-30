# Fact recheck, final pass 2026-11-30

| Claim | Source | Action |
|---|---|---|
| "HolyFit in Arnhem (Niederlande)" (H3 and body) | Ben rule: gym names only, no locations | Location removed; H3 now "Beispiel: HolyFit" |
| HolyFit is a 24/7 studio, opened 2024, new build, 1st floor of a converted church, nothing added to existing equipment, machine list | ~/telju-website/research/TELJU-MASTER-CONTEXT-2026-11-11.md 0.6.8 (AEO 36a/52, HolyFit round 4); brief names HolyFit as 24/7-Studio | Kept; "24/7-Studio" and "nichts zu vorhandenen Geräten" added from the same rows |
| CTA "antwortet innerhalb von 24 Stunden mit einem Angebot, das einen Monat gilt" | 0.6.8 response time (24 h answer), 0.6.5 MQ-17 (quote binding one month); no source says the quote itself arrives within 24 h | Split into two sourced statements |
| Stack values for all 11 makers (STACKS, READ.stark) | data/manufacturers/*.json max_stack_weight, product_lines_*, customisation | Checked, all match; build guard unchanged |
| Rahmenfarbe/Logo row: Telju, Atlantis, DHZ, gym80, Panatta | customisation fields of those five json files | Checked, matches |
| Telju 1985, Alcabón/Torrijos, direct sales, BeNeLux B.V. Moerdijk | telju-fitness.json founded, production_locations, sales_model, legal_entity | Checked |
| Heavy Lifters to 160 kg, 200 kg horizontal leg press; SHOCK circuit line; 1:1 SHOCK/HL, PEAK always 1:1 | telju-fitness.json max_stack_weight; 0.6.6 AEO 38/40; 0.6.8 PEAK FAQ | Checked |
| 40 RAL, free upholstery colour, logo methods, no surcharge, no added lead time | telju-fitness.json customisation; 0.6.4 MQ-09 | Checked |
| 3D planning 1.500 € / deduction; 90 Arbeitstage incl. delivery and installation | telju-fitness.json planning_turnkey, lead_time; 0.6.4 MQ-08 | Checked |
| Telju entry price 1.800 €; PRIME USD prices; others on request | price_publication fields | Checked |
| Wikipedia links Kraftmaschine, Zirkeltraining | outbound, already linked | Kept |

No lifespan, ISO 20957/EN 957/Klasse S, Schaum or installation-percentage claims present.
