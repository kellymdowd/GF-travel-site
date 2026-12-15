# Handoff: Frankfurt city carousel (Germany run)

**Status: APPROVED — posts Fri Dec 18 ~6:30pm CT, pins ~7:30pm CT.** Caption approved by Kelly 2026-12-10 (`captions/frankfurt-caption.md`); 10 pins approved (9 standard 2026-12-10 + artistic stacked tickets 2026-12-13).

Built from `specs/frankfurt-carousel.md` (Moose, 2026-12-06), plus one slide Kelly added (Getting There). Every fact was re-checked against the live `countries/germany/frankfurt.html` on 2026-12-06. Target slot: Fri Dec 18, ~6:30pm CT (swapped with Germany Packing by Kelly 2026-12-13). 10 slides. Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/` (true re-renders, not crops). No slide falls back to 4:5.

| # | Slide | Filename (same in both folders) | 4:5 | Pinterest | Notes |
|---|-------|----------|------|------|-------|
| 1 | Cover: Gluten-Free Frankfurt | `gfgoneglobal-germany-frankfurt-cover.png` | 1.1 MB | 1.1 MB | Römer stepped-gable facade with the German flag (IMG_0075, full-res; IMG_0074 was a blurry 300×400 thumbnail). No people. **Kelly loves this cover (2026-12-06).** Subtitle carries Kelly's no-car angle. |
| 2 | Overview | `gfgoneglobal-germany-frankfurt-overview.png` | 0.7 MB | 0.7 MB | 6 GF restaurants · 7/10 · 1 is 100% GF · 2 scored 5/5 · May–Sep · 1–2 days. Strip: skyline over the Main (IMG_0089), nudged up per Kelly. **Kelly approved the other slides (2026-12-06).** |
| 3 | Getting There: Fly In, Train Out, No Car Needed | `gfgoneglobal-germany-frankfurt-getting-there.png` | 1.4 MB | 1.4 MB | **Added by Kelly (2026-12-06):** easy to fly into from the US, train into the city or on to other European cities, no car needed. The S8/S9 10–15 min airport→Hauptbahnhof figure is from the guide's transport section. No first-person logistics claim beyond what Kelly said. |
| 4 | Block House (5/5) | `gfgoneglobal-germany-frankfurt-block-house.png` | 1.4 MB | 1.4 MB | Cream text card, "Went Here". "G" = CONTAINS gluten (verified against guide). Her food is caprese + apps only; no steak implied. |
| 5 | Hans im Glück (4/5) | `gfgoneglobal-germany-frankfurt-hans-im-glueck.png` | 1.3 MB | 1.3 MB | Cream text card, "Went Here". The only photo (IMG_0080) is an exterior of a half-timbered building, so per the restaurant-hero rule it's a text card. |
| 6 | Isabella Glutenfreie Pâtisserie (5/5, 100% GF) | `gfgoneglobal-germany-frankfurt-isabella.png` | 1.4 MB | 1.4 MB | Cream text card, badge "100% GF · Traveler Recommended". Reviewer-attributed copy only. (GF Gem template isn't built yet.) |
| 7 | Hotel: Hampton by Hilton Frankfurt City Centre Messe | `gfgoneglobal-germany-frankfurt-hotel.png` | 2.1 MB | 2.1 MB | "Where I Stayed" (per guide). Photo IMG_0059 is the street near Messe (same photo as the guide's hotel card), not the hotel building, and the card doesn't claim it is. |
| 8 | Main Tower | `gfgoneglobal-germany-frankfurt-main-tower.png` | 1.8 MB | 1.7 MB | View down the Main from the deck (IMG_0064), overcast. Says "best at sunset" per the guide; doesn't claim this is a sunset shot. |
| 9 | Grocery: Four Supermarkets to Know | `gfgoneglobal-germany-frankfurt-grocery.png` | 1.3 MB | 1.4 MB | REWE, EDEKA, DM, Alnatura per the guide FAQ. |
| 10 | Germany map end card | `gfgoneglobal-germany-end-card.png` | (shared) | (shared) | Unchanged shared file. |

## Spec corrections
- **Restaurant count is 6, not 7.** The guide lists 7 cards, but VAPIANO is tagged "Looks to be Closed". The overview uses the open count (6). The live guide's meta/FAQ text still says "7 restaurants". Moose's brief corrected; the live guide text is unchanged.
- **EDEKA "frei von"** isn't on the live guide, so the grocery card doesn't use it.
- **"Main Tower at sunset" Experience slide:** none of Kelly's photos are at sunset, so the card is a regular landmark slide that mentions sunset as the guide's tip.
- **Cover:** spec offered Römer (IMG_0074/0076) or skyline (IMG_0062). Picked the Römer facade; Kelly approved.
- **MAREDO** (4/5, went here) left out to keep the deck at 10. Tacohaus and Lúa (researched) not featured. VAPIANO not mentioned anywhere.

## Photo issues found (folder names vs. content)
- `kleinmarkthalle/IMG_0096` is a Grüne Soße Festival drink, not the market.
- `frankfurter-romer/IMG_0073` is flowers.
- `domturm/IMG_0079` is a half-timbered house, not the cathedral tower.
- `frankfurt-cathedral/IMG_0088`, `IMG_0089`, `IMG_0094` are skyline/river shots, not the cathedral.
- `main-tower/IMG_0068`–`0070` are photos of Kelly. Excluded.
- `rententurm/IMG_0090` shows the Iron Footbridge from a bus; `IMG_0095` is a street scene.

## Hotel affiliate URL
Hotels.com (awin, camref 1100l5QxCT), from the guide's `hotel-cta`: hampton-by-hilton-frankfurt-city-centre (ho546364).

## Regenerate
```
node instagram/scripts/render.js frankfurt
```

## Score correction (Kelly, 2026-12-13)
**Block House is 3/5, not 5/5** (fails safety awareness and would-recommend). Updated: guide card/map/schema/FAQs and "Top picks", the Europe ranking line, the spreadsheet, the Block House slide (score + "safe list" wording) and the overview ("Scored 5/5 GF" 2 → 1), re-rendered at both ratios; tickets pin (Block House moved below the 4/5s) and every postcard option (score removed from the teaser).
**Moose:** the APPROVED caption body doesn't quote Block House's score, but its header facts line still says "2 scored 5/5. Block House (5/5…)" — please correct the header. `specs/frankfurt-carousel.md` also says Block House 5/5.

## Fact corrections (Kelly, 2026-12-13; verified against opened pages)
- **Lúa Cuisine is 100% GF (5/5, traveler recommended).** Atly: "100% Dedicated Gluten-Free… serves only gluten-free dishes". The old "bánh mì and beer exceptions" were a search-summary error; removed. Frankfurt now has **two** 100% GF spots and **two** 5/5s: the overview slide was re-rendered at both ratios (100% GF 1 → 2, Scored 5/5 1 → 2).
- **Isabella's Frankfurt address is Neue Kräme 29, Sandhofpassage** (its own site), not Sandgasse.
- **Pins:** tickets pin adds Lúa as a second 100% GF ticket (teaser now "+1 more traveler pick, Mexican, in Bockenheim"); postcard teaser now "Two 100% gluten-free spots: a pâtisserie and a Vietnamese kitchen."
- **Moose:** the APPROVED caption's header facts say "1 is 100% GF, 2 scored 5/5. Block House (5/5…)". Now it's 2 are 100% GF, 2 scored 5/5 (Isabella, Lúa), Block House 3/5. The caption body says "Isabella, the 100% gluten-free pâtisserie, comes recommended by fellow celiacs", which is still true; adding Lúa is optional.

## Artistic pins (built 2026-12-12 with the pinterest-pin-designer skill)
Files in `instagram/pin-concepts/frankfurt/` (PNG 1000×1500, HTML source next to each; regenerate with `node instagram/pin-concepts/render-concepts.js frankfurt`). **Postcard concept rejected by Kelly 2026-12-12 and deleted. Stacked tickets is an approved format; approved by Kelly 2026-12-13.**

| Pin | File | Status | Idea | Facts used (all from the live guide) |
|---|---|---|---|---|
| Stacked tickets | `a-stacked-tickets.png` | Approved format | Skyline hero (IMG_0089, zoomed 130% and centered in the frame per Kelly) + 4 straight tickets + "+2 more traveler picks, including Vietnamese in Sachsenhausen" teaser. Block House's ticket teases "a one-letter menu trick" (the "G" marker) without giving it away. | Block House 3/5 (corrected 2026-12-13), MAREDO 4/5, Hans im Glück 4/5 (all Went here); Isabella 5/5, 100% GF (traveler recommended); Lúa 4/5 and Tacohaus 3/5 held back. 6 open restaurants (VAPIANO closed, not mentioned). |

No ticket photos: the only restaurant-folder photo (`hans-im-gluck-.../IMG_0080`) is a half-timbered building with no sign tying it to Hans im Glück, so it isn't used. IMG_0068–0070 show Kelly and are excluded.

**Pin links** (per-design `utm_content` so the weekly report can compare designs):
- Tickets: `https://gfgoneglobal.com/countries/germany/frankfurt?utm_source=pinterest&utm_medium=social&utm_campaign=frankfurt&utm_content=tickets`
- Standard slide pins: `…&utm_content=standard`

Suggested pin titles (Moose finalizes): tickets "Gluten-Free Frankfurt: 6 Celiac-Friendly Spots, Including a 100% GF Pâtisserie".
