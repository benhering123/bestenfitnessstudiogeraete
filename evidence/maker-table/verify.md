# Verify: s-maker-table (2026-11-26)

- npm run build: pass. /fitnessstudio-geraete prerendered as SSG via app/[slug]/page.tsx; unknown slug returns 404 (dynamicParams = false).
- Built HTML .next/server/app/fitnessstudio-geraete.html:
  - 11 maker cards; first card label "Beste Wahl für Neubau-Studios (300–800 m²)" (Telju Fitness).
  - External links: 32 to telju.de without nofollow; 312 others, all rel="nofollow noopener" target="_blank"; 0 violations.
  - Table: 11 rows x 10 cells = 110 cells; every cell is either a source link or "Nicht angegeben" (21 cells).
  - JSON-LD: BreadcrumbList and ItemList (numberOfItems 11, ItemListUnordered).
  - "Korrektur melden" on every card: GitHub data file link + mailto:info@telju.de.
- 375 px (Playwright, next start): documentElement.scrollWidth 375 = clientWidth 375; no element extends past the viewport.
  Only console error: /_vercel/insights/script.js 404, expected outside Vercel.
