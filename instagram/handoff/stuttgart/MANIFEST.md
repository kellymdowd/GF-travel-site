# Handoff: Stuttgart city carousel (Germany run, post #3)

**Status: ON HOLD (2026-12-13) for ONE caption word.** Line 6 of the APPROVED caption says "six restaurants"; the guide now has **five** open (Reiskorn looks closed). Everything else in the caption is correct again, including "three of them 100% gluten-free" and "Isabella, Energetic Life, and Tacolega". Moose changes "six" → "five", Kelly re-approves, then it can post.

## Source-check corrections (Kelly-approved fixes, 2026-12-13)
Every researched claim was checked against pages actually opened (URLs in `travel_master.xlsx` → `fact_sources`):
- **Tacolega: removed in error, then restored the same day (2026-12-13).** The first check missed its own website. tacolega-str.de says "Unsere Küche ist komplett glutenfrei" and that it is checked by the Deutsche Zöliakie-Gesellschaft (DZG database blocks automated reads, so that part is attributed to Tacolega's site). Kessel.tv confirms house-made corn tortillas. The bar serves regular beer, which the guide card notes. Back on the guide at 5/5, 100% GF, Breitscheidstraße 20 (Berliner Platz).
- **Reiskorn marked "Looks to be Closed"** (HappyCow: "Reported closed July 2025"), rescored 3/5; its cheesecake and "staff described as amazing" lines had no source.
- **Energetic Life:** the "super safe for celiacs" quote and acai bowls were not on any source; removed. 100% GF + vegan confirmed (Atly).
- **Isabella:** "raw materials reportedly tested" corrected to Isabella's own wording (certified gluten-free raw materials, gluten-free bakery); second café at Eduard-Breuninger-Straße 5 added.
- **Counts:** 5 open restaurants, **3** are 100% GF (Isabella, Energetic Life, Tacolega), **4** scored 5/5 (plus Senzanome). Re-rendered at both ratios: cover subtitle ("Three 100% GF spots…"), overview (5 / 3 / 4), and the 100% GF checklist ("Three 100% Gluten-Free Spots", intro "The kitchen is fully gluten-free at all three").

**Moose, caption change needed before re-approval:** line 6 "six restaurants" → "five restaurants". That's all. (Earlier note asking to remove Tacolega is withdrawn.)

Built from `specs/stuttgart-carousel.md` (Moose, 2026-12-06). Every fact was re-checked against the live `countries/germany/stuttgart.html` on 2026-12-06. Target slot: Tue Dec 15, ~6:30pm CT. 8 slides (Markthalle cut, see below). Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/` (true re-renders, not crops). No slide falls back to 4:5.

| # | Slide | Filename (same in both folders) | 4:5 | Pinterest | Notes |
|---|-------|----------|------|------|-------|
| 1 | Cover: Gluten-Free Stuttgart | `gfgoneglobal-germany-stuttgart-cover.png` | 2.5 MB | 2.5 MB | Schlossplatz at dusk, lit colonnade + Christmas tree (IMG_3829). Zoomed right to drop a lamppost. The building isn't named on the card. Mid-distance crowd sits under the title scrim. **Kelly approved this cover (2026-12-06).** |
| 2 | Overview | `gfgoneglobal-germany-stuttgart-overview.png` | 1.1 MB | 1.1 MB | 6 GF restaurants · 7/10 · 3 are 100% GF · 4 scored 5/5 · May–Sep · 1–2 days. Strip: Ferris wheel (IMG_3828). "100% Gluten-Free" replaces the usual Landmarks stat, per the spec's headline. |
| 3 | Hans im Glück (4/5) | `gfgoneglobal-germany-stuttgart-hans-im-glueck.png` | 1.3 MB | 1.3 MB | Cream text card with a "Went Here" badge (no photo exists). Copy from the guide's Safety Notes / What to Order. The fryer line is a plain heads-up, not a script. |
| 4 | Christmas Stalls | `gfgoneglobal-germany-stuttgart-christmas-stalls.png` | 2.5 MB | 2.5 MB | Kept by Kelly (2026-12-06). Spec's optional slide 8, moved up to break up the text cards. Gravurhütte stall + tree (IMG_3817, not used in the Dec 8 post). People are seen from behind. Uses "stalls" wording; says the 2021 market was cancelled. |
| 5 | Three 100% GF spots | `gfgoneglobal-germany-stuttgart-100-gf.png` | 1.3 MB | 1.3 MB | Cream checklist with the "Traveler Recommended" label: Isabella (bakery), Energetic Life (GF + vegan), Tacolega (Mexican), each 5/5. Menu items from the guide's What to Order. |
| 6 | Two Car Museums, One Day | `gfgoneglobal-germany-stuttgart-car-museums.png` | 1.3 MB | 1.3 MB | From the guide's museum cards + tips (2–3 hrs Mercedes-Benz, 1.5–2 hrs Porsche, S-Bahn between, StuttCard Plus). Doesn't claim Kelly went. |
| 7 | Fun Fact: Home of Germany's Celiac Association | `gfgoneglobal-germany-stuttgart-dzg.png` | 1.3 MB | 1.3 MB | HQ fact only + dzg-online.de (Kelly, 2026-12-06: "fact only, call it a fun fact"). Verified: DZG office is Kupferstraße 36, 70565 Stuttgart (Bundestag lobbying register R004759). **No app claim:** the DZG-App is a members-only GF product database, not a Stuttgart tool. |
| 8 | Germany map end card | `gfgoneglobal-germany-end-card.png` | (shared) | (shared) | Unchanged shared file. |

## Card-type notes
The spec's "GF Gem trio", "Practical (DZG)" and museum slides use existing templates (`checklist`, `tip`). No new template code was written.

## Spec corrections
- Overview counts (updated 2026-12-13): 5 open GF restaurants, 3 are 100% GF (Isabella, Energetic Life, Tacolega), 4 score 5/5 (those three plus Senzanome, raised 2026-12-13 because Atly confirms its GF dishes are clearly marked). Reiskorn is reported closed (HappyCow, July 2025) and is now 3/5. Neither Senzanome nor Reiskorn gets its own slide.
- **Spec says the cover must come from Kelly's Mac library because the repo is thumbnails.** Only IMG_3816 is a thumbnail; IMG_3817–3830 are full-res 3024×4032 in the repo. The numbering runs straight on into Cologne (IMG_3832), so the library has no other Stuttgart stills (IMG_3826 is a video).

## Changes after Kelly's first review (2026-12-06)
- **Markthalle slide cut.** Kelly didn't actually visit the Markthalle. The guide card is now "Traveler recommended", the travel tip was reworded so it doesn't read as firsthand, and a `travel_master.xlsx` row was added with actually_visited=0.
- **DZG slide reduced to the verified fact.** The guide page also lost its two unsupported lines ("the DZG app is especially useful here", "awareness is higher than average") and now says "Fun fact", with a dzg-online.de link in the Local Tip.
- **Caption note for Moose:** don't mention the DZG app or "higher GF awareness", and the Markthalle isn't a "went here".

## Photo issues found
- **`markthalle-stuttgart/` is entirely misfiled:** all 15 files are outdoor Christmas stalls (3816–3820), Schillerplatz (3821–3822), a protest (3823–3825), the Schlossgarten Ferris wheel (3827–3828), and Schlossplatz (3829–3830). None show the Markthalle. The live guide only uses IMG_3816 on its Christmas Market card, which is correct, so there's no site bug.
- **IMG_3821–3825 excluded:** anti-vaccine protest signs and a police van. Political content, and identifiable people.
- **IMG_3818:** foreground shoppers' faces partly visible. Not used.

## Guardrails — all honored
- Only Hans im Glück is "Went Here". The 100% GF trio is labeled "Traveler Recommended" with no visit implied.
- Christmas wording is "stalls"; the cancelled 2021 market is stated.
- No hotel slide (the guide has none).
- No photos of Kelly, no stock photos; all photos checked by eye at both ratios.
- No opening hours (museum durations are visit length).

## Supporting data
- **Caption:** not written. Moose drafts from `specs/caption-playbook.md`.
- **Hotel affiliate URL:** none (no hotel on the guide).
- **Museum links (from the guide):** direct mercedes-benz.com / porsche.com ticket links, not affiliate.
- **Link-in-bio / pin target:** https://gfgoneglobal.com/countries/germany/stuttgart
- **Regenerate:** `node instagram/scripts/render.js stuttgart`. Slide settings live in `instagram/carousels/stuttgart.json`.

## Artistic pins (built 2026-12-13, Moose's request; awaiting Kelly's look)

Both use the proven formats from Düsseldorf. Files in `instagram/pin-concepts/stuttgart/` (HTML source + 1000×1500 PNG). Every fact is from the live guide after the 2026-12-13 source check.

| Design | File | What it is | Tracking link |
|---|---|---|---|
| A. Stacked tickets | `a-stacked-tickets.png` | Kelly's Ferris wheel photo (IMG_3827, Schlossplatz market) over the three 100% GF spots as straight tickets: Isabella, Energetic Life, Tacolega (all 5/5). Dashed teaser "+ 2 more, including where I ate / Italian by the Hauptbahnhof, and burgers with GF buns" (Senzanome and Hans im Glück, held back for the click). | `https://gfgoneglobal.com/countries/germany/stuttgart?utm_source=pinterest&utm_medium=social&utm_campaign=stuttgart&utm_content=tickets` |
| B. Annotated market | `b-annotated-market.png` | Kelly's photo of a stag-topped Christmas market stall (IMG_3820) in an arch, callouts: decorated stall roofs; Marktplatz, Schillerplatz & Schlossplatz, late Nov to Christmas; Energetic Life and Isabella both close by; the DZG is based here. People at the stall are seen from behind only. | `https://gfgoneglobal.com/countries/germany/stuttgart?utm_source=pinterest&utm_medium=social&utm_campaign=stuttgart&utm_content=annotated` |

Suggested pin titles (Moose finalizes): A "Gluten-Free Stuttgart: 5 Celiac-Friendly Spots, 3 Are 100% GF"; B "Gluten-Free Stuttgart at Christmas: Where to Eat Near the Market".

Pins go out with the post, so they wait for the same thing: Moose's caption revision and Kelly's re-approval.

## New format concepts (2026-12-13, Kelly: "we really need some alternative design options for the artistic pins")

Concepts only, awaiting Kelly's verdict; not for posting until she picks. Same family (light ground, paper, Kelly's photos, Cormorant + Jost, dark CTA). Facts from the source-checked guide.

| Concept | File | Idea | utm_content |
|---|---|---|---|
| C. Menu card | `c-menu-card.png` | Hans im Glück (the place Kelly ate, 4/5) as a cream printed menu; round market photo as the "plate"; her notes (great salads, GF buns for a small extra charge); fries note held back as the teaser. | `menu` |
| D. Passport page | `d-passport.png` | The three 100% GF spots as green entry stamps on a passport page, market photo in the photo slot, dashed "+ 2 more" stamp. | `passport` |
| E. Two-photo split | `e-two-photo-split.png` | Ferris wheel above, stag stall below, torn cream band with "Gluten-free Stuttgart at Christmas" and 3 stat chips (3 × 100% GF, 7/10, DZG HQ). | `split` |
| F. Season strip | `f-season-strip.png` | Schlossplatz photo over a 12-month bar: May–Sep (best months) in rose, late Nov–Christmas (market) in gold; stay 1–2 days, best for car museums. | `season` |

### Kelly's verdicts (2026-12-13) and round 2
- **F. Season strip: approved as is.** `utm_content=season`.
- **E. Two-photo split: liked, but not the torn edges.** Two replacements: `e2-photo-label.png` (framed prints, paper label across the seam; `utm_content=split`) and `e3-twin-arches.png` (twin arched windows; `utm_content=arches`). Awaiting her pick.
- **C. Menu card: rejected.**
- **D. Passport: idea liked, execution rejected.** Redone as `d2-passport-visa.png`: visa sticker with her stag-stall photo, bilingual fields (Stadt / City …), machine-readable strip, three distinct inked 100% GF entry stamps, dashed "+ 2 more" teaser. `utm_content=passport`. Awaiting verdict.
- **Kelly 2026-12-13: D2, E2, E3 and F all approved** ("I like all of these formats! approved!").

### Round 3 concepts (2026-12-13, awaiting verdicts)
- `g-report-card.png` (`utm_content=reportcard`): the guide's real 5-category breakdown (dedicated 2/2, labeling 1/2, staff 1/2, density 1/2, grocery 2/2 = 7/10) as a report card under the Ferris wheel; teaser "Which three earned it?".
- `h-receipt.png` (`utm_content=receipt`): straight receipt over the red-stars stall photo; three 100% GF spots as line items, "+ 2 more, incl. where I ate", total = GF score 7/10.
- `i-film-strip.png` (`utm_content=filmstrip`): three market photos as film frames, each paired with a guide fact. Note: the strip itself is dark brown (film stock); the page stays cream.
- **Kelly 2026-12-13:** report card and receipt approved ("Danke" removed from the receipt). Film strip judged off-brand (dark); replaced by `i2-photo-booth.png` (`utm_content=photobooth`), a cream photo-booth strip with the same three photos and facts. Awaiting verdict. `i-film-strip` is kept only as a record, not for posting.
- **Kelly 2026-12-13: photo-booth strip approved.** All round 2 and 3 formats are approved; Moose can pick from A, B, D2, E2, E3, F, G, H, I2 for Stuttgart (not C, D, E or I).
