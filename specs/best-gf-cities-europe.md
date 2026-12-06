# Spec — "Best Gluten-Free Cities in Europe" roundup page (new)
From Moose, 2026-12-06. Approved by Kelly 2026-12-06 (item #4 from Moose's site audit). A hub page built entirely from GF Gone Global's own first-hand city scores — data no competitor can copy.

## Page
- URL: https://gfgoneglobal.com/best-gluten-free-cities-europe
- Title/H1: "The Best Gluten-Free Cities in Europe, Ranked by a Celiac" (meta title ≤ ~60 chars: "Best Gluten-Free Cities in Europe | Ranked by a Celiac").
- Hero photo: one of Kelly's own Edinburgh photos (the only 10/10). No stock.
- Schema: Article (with datePublished/dateModified) + ItemList of the ranked cities + FAQPage (questions below).

## Content structure
1. **Intro (short):** every city scored first-hand on the same /10 rubric (link the methodology: /gf-scoring); scores reflect real visits, not directory listings; "Went here" honesty note.
2. **The ranking**, grouped by tier, each entry = city name + score + restaurant count + ONE line pulled from that guide's own facts + link to the guide:
   - **10/10:** Edinburgh (20 restaurants)
   - **9/10:** Rome (9)
   - **8/10:** Berlin (8), Paris (10), Madrid (6), London (8), Helsinki (4), Glasgow (11)
   - **7/10:** Vienna (9), Tampere (3), Stockholm (6), Oslo (13), Munich (6*), Lucerne (7), Inverness (12), Frankfurt (7), Düsseldorf (5 listed), Stuttgart (6), Fort William (5), Budapest (6), Bratislava (5), Bergen (6), Barcelona (8)
   - **6/10:** Zurich (3), Stavanger (5), Salzburg (6), Killarney (13), Interlaken (5), Galway (12), Cologne (3)
   - **5/10 and below:** Valencia (2), Vaduz (3), Prague (2), Portree (11), Geneva (4), Zermatt (7), Hallstatt (1), Dinslaken-Duisburg (3/10)
   - *Munich's count: use the guide's current number at build (extraction said 6; the guide FAQ names its rated set — reconcile at build, same for any count marked from extraction).
   - This table was extracted from the guides' JSON-LD on 2026-12-06 (53 of 74 city pages machine-readable). At build, pull EVERY European city's score + count from its guide (including any the extraction missed, e.g. other England/Ireland/France/Italy/Spain/Switzerland/Nordics cities) and slot them into the right tier. No city appears without a live guide; no number that isn't on the guide.
3. **"Best in each country" mini-table** (from the same data: Germany = Berlin 8; Scotland = Edinburgh 10; Italy = Rome 9; France = Paris 8; Spain = Madrid 8; Finland = Helsinki 8; Austria = Vienna 7; Switzerland = Lucerne 7; Ireland = Killarney/Galway 6; Czech Republic = Prague 5...) — build from the final verified ranking.
4. **FAQ** (real answers from the data): What's the best city in Europe for celiacs? (Edinburgh, the only 10/10 — 20 rated restaurants.) What's the best in Germany? (Berlin 8/10.) Is [wheat-heavy country] hopeless? (No — Rome 9/10 in pasta country; how the scoring works.) How are cities scored? (→ /gf-scoring.) When were these visited? (Each guide shows its visit date; scores are first-hand.)
5. **Close:** link to the itineraries index + the Scotland and Central Europe itineraries as "see the top cities on one trip."

## Site integration
- Add to sitemap.xml and llms.txt (Guides/Resources section if one exists; otherwise under Country and city guides as a featured link).
- Link FROM: homepage (a visible card/section), the Europe country pages (at minimum Scotland, Germany, Italy, France), and the itineraries index.
- This page is the natural link target for future "best GF cities" social posts and pins.

## Guardrails
- Every score/count verified against the live guide at build; where extraction and guide disagree, the guide wins and the discrepancy gets flagged in the commit message (the Glasgow-style mismatch rule).
- One-line descriptions come from guide facts only — no invented color.
- Kelly does not eat meat: no line may imply she ate a meat dish anywhere in the roundup.
