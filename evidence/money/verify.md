# Verification: /fitnessstudio-geraete

Date: 2026-11-26. Local production server (`next start -p 3011`) after `npm run build`.

## Build
`npm run build`: compiled successfully, 12/12 static pages, `/fitnessstudio-geraete` prerendered (SSG).
`/robots.txt` and `/sitemap.xml` are generated.

## Demo checks
- First H2 "Welche Geräte braucht ein Fitnessstudio?": Layer 1 is 109 words (cap 120). PASS
- Quick-pick renders 5 rows, computed from the data files:
  - Neubau mit Komplettausbau: Telju Fitness, Panatta
  - Kraftstudio mit schweren Beinpressen: gym80, Panatta, PRIME Fitness, Technogym
  - Großer Cardiobereich, Ansprechpartner in DACH: DHZ Fitness, Life Fitness, Matrix Fitness, Precor, Technogym
  - Studio mit eigenem Markenauftritt: Telju Fitness, Atlantis Strength, DHZ Fitness, gym80, Panatta
  - Gründung mit wenig Eigenkapital: Telju Fitness, Technogym
  PASS
- FAQ: 5 questions rendered; JSON-LD holds WebPage, BreadcrumbList, FAQPage (5 entries) and ItemList. PASS
- CTA links to `/kontakt` (text link and button). PASS
- Link guard: 4 internal links to unbuilt posts render as plain text; 2 Wikipedia links open in a new tab.
- Images: 7, all with width, height and `loading="lazy"`.
- 375 px: `scrollWidth` 375 equals `clientWidth` 375, no element extends past the viewport (headless Chromium). PASS

## SEO post-check
- Title: "Fitnessstudio-Geräte: Welche Geräte braucht ein Studio?" (55 characters). The layout template appends the
  site name, so the full tag is 86 characters and the suffix will be truncated in search results.
- Meta description: 152 characters, primary keyword first.
- H1 starts with the primary keyword; the keyword appears in sentence 1.
- Canonical set; Open Graph tags present (6).
- robots.txt allows all crawlers and names the sitemap.

## AEO audit (mcp aeo-analyzer, local URL)
Score 65/100: content 27/40, authority 11/25, technical 16/20, freshness 11/15.
The audit reported "no robots.txt", but `/robots.txt` returns 200 on the local server.
Its other recommendations (author credentials, About page, Organization schema) sit outside this page slice.
