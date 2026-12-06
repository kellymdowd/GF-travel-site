# Spec — Munich carousel (DECIDED by Kelly 2026-12-05: Munich is next after Scotland closes)
From Moose, 2026-11-18; decision recorded 2026-12-05. Status: APPROVED TO BUILD — build order is Inverness (posts Tue Dec 8) → Scotland Tips → Munich. Scotland still closes first. Pre-build fixes for Claude on the guide page: correct the Munich FAQ Pizzesco score to 4/5 and the Fritz Mühlenbäckerei JSON-LD rating to 3 (see discrepancy note below) BEFORE rendering any card with those numbers. Germany map end card is a build item (see below). ONE open question for Kelly: the hotel slide (see Hotels note) — asked in chat 2026-12-05.

## Why this exists now
Yesterday's Google Analytics report (Oct 21–Nov 17, 2026) makes Munich the evidence-backed candidate: Munich was the #1 city guide at 23 views, and 5 of the top 7 pages were Germany/Switzerland, with no Scotland page in the top 7 despite the carousels. Japan, by contrast, is already build-ready (14 posts in the queue) but has no equivalent traffic signal in that report. This spec closes the gap so a Munich choice is executable, not just preferred.

## Format
Template v2, both ratios as true re-renders: 4:5 (1080×1350) Instagram + 2:3 (1000×1500) Pinterest. ~6–7 slides.

## Guide facts (from countries/germany/munich.html — verify against the live page when building; flag any mismatch rather than guessing)
- City GF score 7/10, 5 restaurants in guide. Visited December 2021; best months May–Sep; ideal stay 2–3 days. Language German, English widely spoken.
- Restaurants (map data in the guide page, lines ~687–691): echt jetzt – 100% glutenfrei 5/5; Pizzesco 4/5; California Bean 3/5; Fritz Mühlenbäckerei 3/5; Kaimug Taste Thai 2/5.
- ⚠️ SCORE DISCREPANCY — NARROWED 2026-11-18 (Moose check of countries/germany/munich.html, repo HEAD 1dd86dc): Pizzesco reads 4/5 in THREE places — the visible restaurant card (4 pips filled, line ~725), the map data (score:4, line ~688), and the JSON-LD restaurant rating (ratingValue 4, line ~508) — and 3/5 only in the FAQ text (JSON-LD FAQ line ~515 and visible FAQ line ~891). The FAQ is the outlier, so 4/5 is the supported value, but do NOT render it until the guide page itself is fixed to agree (FAQ corrected to 4/5) — same lesson as Glasgow: never render a number the live page contradicts somewhere. Same pattern found for Fritz Mühlenbäckerei: card 3 pips + map 3/5 vs JSON-LD ratingValue 2 — card/map agree on 3/5, JSON-LD is the outlier there. Both fixes belong to Claude/the guide page, not the carousel.
- Only ONE 5/5 in Munich (echt jetzt), so the overview stat is "one 5/5", not a multi-5/5 claim.
- echt jetzt is "Traveler recommended", NOT "Went here" — Kelly did not visit it. Guide's own words ("What I'd Do Differently"): "I'd visit echt jetzt bakery for GF pretzels — the one thing I missed that every celiac raves about." Any copy must say she missed it / it's the one she'd go back for — NEVER imply she ate the pretzels (caption truth rule).
- California Bean: "Went here", 3/5, Cafe/Breakfast — "The best breakfast! GF toast available. Cash only, so bring euros. Expect a 15–30 minute wait during peak hours." Near Hauptbahnhof. Photo exists: photos/germany/munich/california-bean/IMG_0462.jpeg (breakfast plate).
- Pizzesco: 4/5 per map data (3/5 per FAQ — see discrepancy), Italian/Pizza, "Gluten free pizza and desserts! Separate oven for GF items." Went here. South of Altstadt.
- Fritz Mühlenbäckerei: 3/5, bakery, "Went here" — GF pies, separate counter, but cross-contamination risk, not a dedicated facility.
- Kaimug Taste Thai: 2/5, "Traveler recommended" (not visited) — GF curries, MSG-free, mixed safety reviews. Do not feature as a hero; at most a line in the overview, or omit.
- GF Gem: the guide's own GF Gem section names Isabella Glutenfreie Pâtisserie (Hackenstraße, near Viktualienmarkt) — a 100% GF bakery, "worth a special trip for cakes, tarts, and pastries." Note: this is a SECOND 100%-dedicated bakery alongside echt jetzt. Verify whether Kelly visited Isabella (no photo of it in photos/germany/munich/) — if no photo of hers, text-only card or cut (no stock).
- Hotels (page lists both as "Recommended"): Roomers Hotel Munich (Neuhausen, Autograph Collection, 5-star, spa/indoor pool) and Eden Hotel Wolff (Hauptbahnhof, 9.4/10 guest rating). ✅ RESOLVED 2026-12-05: Kelly confirmed she stayed at BOTH, on separate trips — the hotel slide RUNS. One slide per template v2: Kelly picks which hotel to feature (asked in chat 2026-12-05); the other can be mentioned in pin copy. Her photos exist for both (Roomers IMG_3812, Eden IMG_0454).
- Landmarks with Kelly's photos in photos/germany/munich/: Marienplatz (IMG_0497), Frauenkirche (IMG_0488), Hofbräuhaus (IMG_0508), Viktualienmarkt (IMG_3797), St. Peter's Church (IMG_0505), Technische Universität (IMG_0466), plus hotel photos (Roomers IMG_3812, Eden IMG_0454).
- Practical (rotating): Key Phrases — German, from the guide's survival guide: "Ich habe Zöliakie" / "Ist das glutenfrei?" / "Ohne Gluten, bitte" / "Ich kann kein Weizen essen". (German-speaking city, so Key Phrases fits — unlike Portree, which skipped it.) Grocery alternate: REWE/EDEKA dedicated free-from sections, DM for snacks.
- Bookable Experience: FC Bayern Allianz Arena Tour via Viator exists on the guide (2–3 hours, North Munich). The Beer Hall & Brewery Tour is also Viator-linked but the guide explicitly says it is NOT GF — do NOT use it. Verify the Allianz tour link is still live before rendering.
- End card: NO Germany map end card exists yet (Scotland has one). Claude would need to build a Germany map end card from the site's Germany map, or Kelly decides the deck reuses a generic end card — flag as an open build item, not assumed.

## Proposed deck
1. **Cover** — Marienplatz or Frauenkirche photo if captivating; otherwise the strongest Munich photo in the guide set. NO stock.
2. **echt jetzt (GF Gem / restaurant hero, 5/5)** — 100% dedicated GF bakery, rolls/bread/pretzels/pizza/desserts, take-out only, Schwabing. Copy must be honest: the one she missed and would go back for — not a tasting she had.
3. **California Bean (restaurant hero, 3/5)** — best breakfast, GF toast, cash-only, 15–30 min wait at peak. Went here; food photo exists.
4. **Marienplatz / Frauenkirche landmark slide** — the Altstadt heart; Glockenspiel, Devil's Footprint legend as colour if the caption needs it (guide facts only).
5. **Practical (rotating)** — Key Phrases card (German), or Grocery card (REWE/EDEKA free-from). Pick one; the other can rotate into the Pinterest set.
6. **Overview card** — 5 restaurants, 7/10, one 5/5 (echt jetzt), best months May–Sep, ideal stay 2–3 days.
7. **Germany end card** — new build (see above); do not reuse the Scotland map card.

## Conditional slides (include only if the guide supports them)
- **Hotel:** Kelly confirmed 2026-12-05 she stayed at BOTH Roomers and Eden Hotel Wolff (separate trips) — the hotel slide features **Eden Hotel Wolff** (Kelly's pick, 2026-12-05). ⚠️ ROOMERS UPDATE (checked 2026-12-05 at Kelly's prompt): Roomers Munich no longer exists — Dean Group bought it in 2024 and it reopened in April 2026 as **The Dean Munich, Autograph Collection**; listings mark Roomers "Permanently Closed." So: NO Roomers mention anywhere in the carousel or pin copy, and the Munich guide's Roomers "Recommended" listing + affiliate link is stale — Claude to fix the guide pre-build (remove Roomers, or replace with The Dean Munich noted as "formerly Roomers" — Kelly stayed at Roomers, NOT at The Dean, so copy must never claim she stayed at The Dean).
- **Pizzesco:** fold into the overview or a combined "also tried" line rather than a separate slide, unless its photo is genuinely captivating — keep the deck at ~6–7 slides. Its score is narrowed to 4/5 (card + map + JSON-LD vs FAQ only) but still needs the guide FAQ fixed to 4/5 before rendering.
- **Isabella Pâtisserie:** GF Gem slide only if a photo of Kelly's exists or as a text-only card; otherwise mention in the overview/pin copy only.

## Rules (standing)
- NO stock photos. A place with no photo of Kelly's gets a text-only card or is cut.
- No photos of Kelly (privacy gate still in force); distant/unidentifiable figures are fine.
- No meat dishes implied as eaten by Kelly (she does not eat meat); Munich's naturally-GF dishes (Bratwurst etc.) are guide facts only.
- Deliverables: slide PNGs both ratios, per-carousel JSON settings, and a handoff MANIFEST.md in instagram/handoff/munich-carousel/ (slides, photo sources, score-verification notes incl. the Pizzesco discrepancy and the hotel-stay check).
- Alt text in the manifest, following the Scotland Packing pattern.

## After build
Moose drafts the short caption from the manifest + guide facts, Kelly approves, then it takes a Tue/Fri 6:30pm CT slot with pins the following Wed/Sat 9am.

## Decision this spec was waiting on — RESOLVED 2026-12-05
Kelly picked Munich (2026-12-05, main chat) over Japan. Japan's 14 queued posts stay in reserve for later. Munich builds after Scotland Tips; the Pizzesco/Fritz guide-page fixes and the Germany end card are part of this build.
