# Fact recheck, final pass 2026-11-30

Sources: data/manufacturers/*.json (D), TELJU-MASTER-CONTEXT-2026-11-11.md (M), Ben's fixed decisions in the brief (B).

| Claim | Source | Action |
|---|---|---|
| Telju founded 1985, factories Alcabón and Torrijos, sells via Telju Fitness BeNeLux B.V., Moerdijk | D telju-fitness.json founded, production_locations, legal_entity; B | kept |
| SHOCK / Heavy Lifters 1:1, stacks to 160 kg, 200 kg only horizontal leg press | D max_stack_weight; M 0.6.6 AEO 38/40; B | kept |
| 24/7 package QR scanner, gates, emergency buttons, cameras; hardware 247toegang; app monthly fee; day passes; Openpoort recommended; Leitstelle depends | M 0.6.7 AEO 50, 0.6.1 TC-08 | kept; added outbound links to 247toegang.nl and openpoort.io (M says "name and link both"); Openpoort reason reworded to M wording ("best functions") |
| 24/7 tech leasable, not via Telju; works with existing turnstile; staffed/unstaffed switching by app | M 0.6.8 AEO 36d/50b | kept |
| Warranty table (6 y frame, 2 y blocks/pulleys, 1 y moving parts/handles, 6 mo upholstery/cables, cardio structure unlimited, motor 2 y, electronics 1 y) | M 0.6.8 warranty table; TF-WA-01 | kept |
| Warranty covers parts, travel, labour; unchanged under 24/7 except third-party damage; starts at handover; leased machines covered; yearly maintenance required; exclusions; claim via info@telju.de with photos | M 0.6.2 MQ-04; TF-WA-04..07 | kept |
| Own repair in BeNeLux + German regions bordering NL within 3 working days; elsewhere one partner per region | M 0.6.2 MQ-01 | kept |
| No fixed parts lead time | M 0.6.2 MQ-02 | kept; added the M reason (depends on part and region) |
| Maintenance package one yearly inspection, price by size | M 0.6.2 MQ-03 | kept |
| Phone 08:00-19:00 daily except Sunday, German-speaking | M 0.6.2 contact | kept |
| Configurator free, 3D planning 1.500 €, full credit above 50.000 €, else 1.000 € | D planning_turnkey; M TC-10 | kept |
| 90 Arbeitstage, custom colour/logo adds no time, interior built during that time | D lead_time; M MQ-08, MQ-09; B | kept |
| Permit / change of use before ordering recommended | M 0.6.8 AEO 47 | kept |
| HolyFit: small 24/7 studio, opened 2024, new build, first floor of a converted church, machine list, floor/light/logo | M 0.6.8 AEO 36a/52 + round 4 | location "in Arnhem" removed from H3 and body (B: gym names only) |
| Response within 24 h; quote valid one month | M 0.6.8 round 4; MQ-17 | CTA split into two sentences, so it no longer implies a full offer within 24 h |
| Maker readings (warranty, service, cardio, stacks >200 kg) | D files, enforced by `checked` at build | unchanged |
| Entry price 1.800 €, PRIME prices in USD | D price_publication | kept |

No unsourced claim found that needed deletion.
