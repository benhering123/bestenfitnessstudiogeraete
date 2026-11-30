# Fact recheck, final pass 2026-11-30

| Claim | Source | Action |
|---|---|---|
| "Pillars of Strength in Dordrecht ... Produktion 83 Tage und der Aufbau 3 Tage" | No line in data json or ~/telju-website/research/TELJU-MASTER-CONTEXT-2026-11-11.md; only in earlier outline | Deleted (unsourced). Location also removed. Replaced with sourced showroom fact (0.6.8 Showrooms round 4) and kept the disclosure sentence |
| Telju leasing: 50/50 direct, partner leasing, from 10.000 €, companies only, no Bonitätsprüfung | telju-fitness.json financing_leasing; master TF-LE-01/02/04 | Checked |
| GmbH in Gründung with business plan can lease | master TF-LE-08 | Checked |
| Floor and custom-colour kit leasable, installation not, paid up front | 0.6.5 MQ-11 | Checked; no percentage stated |
| Offer contents and speed (1 day to 1 week) | 0.6.5 MQ-11 offer | Checked |
| Telju leases, does not rent | 0.6.5 MQ-12 | Checked |
| Warranty for leased machines, starts at handover, lessee files claim via info@telju.de with photos, yearly maintenance precondition | master TF-WA-04, TF-WA-05, TF-WA-07 | Checked |
| 90 Arbeitstage incl. production, delivery, installation; interior built in parallel | telju-fitness.json lead_time; 0.6.4 MQ-08 | Checked |
| Other makers' leasing statements (Technogym, Matrix, DHZ, Precor, gym80 AGB, Gymleco, 4 not stated) | data/manufacturers/*.json financing_leasing | Checked, match; table reads data with build guard |
| AfA 5 years | master 0.4 / 5.5 content rule "AfA 5 years not 7" | Checked |
| Leasing-Erlass 1971, Grundleasingzeit 40-90 % | Wikipedia Finanzierungsleasing (linked in post) | Kept |
| No maker publishes a lease rate | financing_leasing fields; telju json note (rate left out) | Checked |

## Correction 2026-11-30 (orchestrator request)
| Pillars of Strength: 83 Tage Produktion + 3 Tage Aufbau, showroom | planning SPEC (not deployed):94 (Ben 2026-11-20); brief: "Pillars of Strength numbers may be used" | Restored, location-free; disclosure once |
