# Verify: /ueber-uns and /autor/damian-stal (2026-11-26)

- `npm run build`: passed (Next.js 16.4.6, both routes prerendered as static).
- Dev demo (`next dev`): /ueber-uns 200, "Fakten auf einen Blick" `<dl class="facts">` renders 16 rows:
  Firmenname, Typ, Gegründet, Gründer, Hauptsitz, Website, Kernangebot, Preise, Vertragsbedingungen,
  Leistungen, Kommunikation, Bekannte Kunden, Kunden, Projekte, Wettbewerber, Social. /autor/damian-stal 200.
- 375 px: document scrollWidth 375, no horizontal scroll. 1280 px: scrollWidth 1280.
- One H1 per page. H2 order on /ueber-uns: Was Telju Fitness macht, Was Telju Fitness unterscheidet,
  Wer Telju Fitness nutzt, Das Team hinter Telju Fitness, So arbeitet Telju Fitness, Fakten auf einen Blick,
  Häufige Fragen.
- JSON-LD parsed from the built HTML:
  - /ueber-uns: Organization (name, url, logo, address, vatID, contactPoint, sameAs x3), FAQPage (6 questions,
    every Question has name and acceptedAnswer.text, text identical to the visible answers), BreadcrumbList
    (2 items, position, name, absolute item URL).
  - /autor/damian-stal: Person (name, url, jobTitle, worksFor, sameAs LinkedIn), BreadcrumbList (2 items).
- Google Rich Results Test: pending. It needs a public URL; run it after the next preview deploy.
