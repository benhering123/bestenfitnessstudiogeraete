# Humanizer pass: /telju-komplettausstattung (2026-11-26)

Input: MDX after write-right edit round 1. Rule: no over-shortening; subjects and conversational framing kept.

What still read as machine written, and the fix:
- Four Layer 1 blocks ended on a bare "Stand: November 2026." tag line. Rewritten as a full sentence ("Die Angaben haben den Stand November 2026.").
- The cost block opened with a 28-word sentence that stacked three price ranges. Split into two sentences; the attribution to Telju Fitness moved into the second one.
- The Pillars block said "komplett eingerichtet ..., mit Geräten und Innenausbau" (filler plus a tacked-on phrase). Rewritten as one plain relative clause.
- The drafter's "Gewicht am Steck" was wrong wording; now "Gewicht im Block oder auf dem Gerät".
- Drafter claims without a source were softened: "Ein Puffer von einigen Wochen" became "planen Sie einen Puffer ein"; "Polster und Seile nutzen sich am schnellsten ab" became "haben die kürzeste Frist"; "kostet Sie am Ende nichts" became "rechnet Telju Fitness voll an".
- The drafter's GFM warranty table was rebuilt as a JSX table (no remark-gfm in this repo).

Checked and kept:
- No promotional words, no superlatives, no em dashes, no curly quotes, no meta intro.
- The data-date sentence repeats at the end of each Layer 1 block on purpose (gate check no_context_dependency).
- Remaining lint "rule of three" hits are factual enumerations (product lines, cardio types, warranty components, the 90-day scope). Kept, same as the template post.
- Nothing was cut for length; word count rose from 2029 to 2041.
