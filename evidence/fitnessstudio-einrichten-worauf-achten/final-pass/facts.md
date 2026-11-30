# Fact recheck, final pass 2026-11-30

| Claim | Source | Action |
|---|---|---|
| "HolyFit in Arnhem (Niederlande)" (4x incl. caption) | Ben rule: gym names only | Location removed everywhere; "24/7-Studio" added (0.6.8, brief) |
| Pillars of Strength "in Dordrecht (Niederlande)" (2x) | Ben rule | Location removed |
| Pillars: "Produktion 83 Tage, Aufbau 3 Tage" (FAQ and body) | No source in data json or ~/telju-website/research/TELJU-MASTER-CONTEXT-2026-11-11.md | Deleted. FAQ now uses the sourced interior timing (0.6.4 MQ-08: interior often done 1-2 days before equipment) |
| Pillars: "braunes Leder, weiße Nähte, dunkelgraue Rahmen, kein Aufpreis" | No source found | Deleted with its paragraph; disclosure moved to the remaining Pillars mention |
| Pillars 220 m², 115.000 € equipment, 35.000 € renovation, showroom | 0.6.1 TC-05; 0.6.8 Showrooms | Kept; disclosure sentence added there |
| Full-build ranges 300/450/600 m² | 0.6.5 MQ-13 | Checked |
| 90 Arbeitstage; interior in parallel; named contact weekly; 3D planning fee; Konfigurator free | telju-fitness.json lead_time, planning_turnkey; 0.6.4 MQ-08/MQ-10 | Checked |
| 247toegang as 24/7 partner | 0.6.1 TC-08 ("name and link them") | Link to 247toegang.nl added |
| Warranty incl. parts, travel, labour; frame 6 years | 0.6.2 MQ-04; 0.6.8 warranty table; json frame_warranty | Checked |
| Service NL/BE + German border regions; partner elsewhere; parts from manufacturer | 0.6.2 MQ-01; json dach_service | Checked |
| Freight risk until handover; quote binding one month; German team; 24 h answer | 0.6.8 MQ-24; 0.6.5 MQ-17; 0.6.2 contact; 0.6.8 response time | Checked; CTA split so the 24 h claim is not about the offer |
| Permit/change of use before ordering recommended | 0.6.8 AEO 47 | Checked |
| Leasing terms, installation not leasable | json financing_leasing; 0.6.5 MQ-11 | Checked; "Finanzleasing" normalised to "Finanzierungsleasing" |
| Product lines SHOCK, Heavy Lifters, PEAK, Iron Captain, cardio and free weights lists | json product_lines_*; Ben decision (Iron Captain) | Checked |

## Correction 2026-11-30 (orchestrator request)
| Pillars: 83 Tage Produktion + 3 Tage Aufbau (FAQ and cost section) | SPEC.md:94 (Ben 2026-11-20) | Restored, location-free |
| Pillars: dark grey frames, brown leather, white stitching at no surcharge; full interior by Telju | SPEC.md:94 | Restored in the "Look" section, location-free; disclosure kept once (cost section) |
