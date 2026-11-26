
> bestenfitnessstudiogeraete@0.1.0 verify
> node scripts/verify.mjs

verify: production build ...
PASS  build: next build succeeded (10 routes)
verify: serving the build on http://127.0.0.1:50282
PASS  links: 7 pages reached, 0 broken, 0 orphans, max depth 1, 0 posts checked
PASS  data: 11 maker files, 242 values (220 with source_url + checked, 22 "nicht angegeben" with checked)
PASS  schema: 7 pages, 8 JSON-LD blocks, 0 problems; types: Answer, BreadcrumbList, ContactPoint, FAQPage, ItemList, ListItem, OpeningHoursSpecification, Organization, Person, PostalAddress, Question, WebPage
  self-test: edited paragraph from https://www.telju.de/blog/fitnessstudio-flyer-marketing ("Telju Fitness rät, das Marketing für ein Fitnessstudio an dem Tag zu starten, an dem Sie d...") scores 0.89 -> detector fires
PASS  similarity: 218 paragraphs vs 1822 paragraphs from 40 telju.de/blog posts; 5-gram containment, threshold 0.25; highest 0.16 (/datenschutz vs https://www.telju.de/blog/videoueberwachung-fitnessstudio); 0 over
  lighthouse run 1/3 (mobile): performance 98, accessibility 100, seo 100
  lighthouse run 2/3 (mobile): performance 95, accessibility 100, seo 100
  lighthouse run 3/3 (mobile): performance 95, accessibility 100, seo 100
PASS  lighthouse: mobile /fitnessstudio-geraete, median of 3: performance 95, accessibility 100, seo 100 (minimum 90); reports in /var/folders/nx/lq2_wl051cq_b_kbfy_v4hwm0000gn/T/studio-lighthouse-KRpHKv

verify: all 6 checks passed
