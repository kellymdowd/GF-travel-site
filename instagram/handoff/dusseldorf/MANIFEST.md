# Handoff: Düsseldorf city carousel (Germany run)

**Status: ON HOLD (2026-12-13) until Moose revises the APPROVED caption and Kelly re-approves it.** The source check found Ruthis Café & Bistro looks closed, so Düsseldorf now has **two** 100% GF spots (Isabella, Backbrüder), not three. Slides 1, 2, 5, 7 and pin A are corrected and re-rendered; pin B was unaffected. See "Source check 2026-12-13" below for the exact caption lines to change.

Built from `specs/dusseldorf-carousel.md` (Moose, 2026-12-06/11) and `instagram/briefs/2026-12-dusseldorf.md` (Kelly's photo picks 2026-12-12). Every fact was re-checked against the live `countries/germany/dusseldorf.html` on 2026-12-12. Target slot: **Tue Dec 22** (moved up from Dec 29 by Kelly 2026-12-12), ~6:30pm CT; pins the same night ~7:30pm CT.

It leads with Kelly's cover pick (the Kö at dusk with the lit Christmas arch), then alternates photo and text cards because Düsseldorf has no restaurant photos. 9 slides. Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/` (true re-renders). No slide falls back to 4:5.

| # | Slide | Filename (same in both folders) | 4:5 | Pinterest | Notes |
|---|-------|----------|------|------|-------|
| 1 | Cover: Gluten-Free Düsseldorf | `gfgoneglobal-germany-dusseldorf-cover.png` | 2.7 MB | 2.7 MB | **Kelly's pick: IMG_3949**, Königsallee canal at dusk, lit arch over the bridge, mirror reflection. No people. Subtitle: "Two 100% gluten-free bakeries, and the Kö lit up for December." (changed 2026-12-13) |
| 2 | Overview | `gfgoneglobal-germany-dusseldorf-overview.png` | 1.1 MB | 1.2 MB | 4 GF restaurants · 7/10 · 2 are 100% GF · 2 scored 5/5 (changed 2026-12-13) · May–Sep · 1–2 days. Strip: sunny Kö canal (IMG_3943, the guide's landmark photo). |
| 3 | Isabella Glutenfreie Pâtisserie (5/5, 100% GF) | `gfgoneglobal-germany-dusseldorf-isabella.png` | 1.3 MB | 1.4 MB | Cream text card, **"Went Here"**. Unlike Cologne/Frankfurt/Stuttgart, Düsseldorf is where Kelly actually ate at Isabella. Quote is her own "Our Take" from the guide. No photo of Isabella exists. |
| 4 | Christmas Market Glühwein | `gfgoneglobal-germany-dusseldorf-christmas-market.png` | 1.8 MB | 1.9 MB | IMG_3944, two Glühwein mugs; **Kelly confirmed it's a Düsseldorf Christmas market (2026-12-12)**. Legs in the background, no faces. Copy is the guide's tip: Glühwein naturally GF, careful with food stalls. |
| 5 | A Second Dedicated Bakery: Backbrüder | `gfgoneglobal-germany-dusseldorf-100-gf.png` | 1.3 MB | 1.4 MB | Cream tip card (rewritten 2026-12-13). Backbrüder 5/5, 100% GF per its own site, certified organic ingredients, Pempelfort; **traveler recommended**, and the card says so. Ruthis removed (looks closed). |
| 6 | Hotel: carathotel Düsseldorf City | `gfgoneglobal-germany-dusseldorf-hotel.png` | 2.2 MB | 2.3 MB | "Where I Stayed" (per guide). **Photo is the Johanneskirche (IMG_3952, Kelly's pick), not the hotel**, and the subtitle says so ("Pictured: the Johanneskirche, a few minutes away"). Same photo as the guide's hotel card. |
| 7 | Bistro Erminig (4/5) | `gfgoneglobal-germany-dusseldorf-bistro-erminig.png` | 1.3 MB | 1.4 MB | Cream text card, "Traveler Recommended". Quote rewritten 2026-12-13 from sourced facts: galettes naturally GF, sweet crêpes can use the galette batter, not a dedicated kitchen. The old shared-griddle claim had no openable source and was removed. |
| 8 | Rhine Tower & the Riverside | `gfgoneglobal-germany-dusseldorf-rhine.png` | 1.3 MB | 1.4 MB | Cream tip card: Rhine Tower (240 m deck), MedienHafen, Altstadt ("Altbier is not gluten-free"). **No Rhine Tower photo exists**, so it's a text card, and it doesn't claim Kelly went up. |
| 9 | Germany map end card | `gfgoneglobal-germany-end-card.png` | (shared) | (shared) | Unchanged shared file (the re-render was reverted to the committed version). |

## Confirmed from the guide (spec asked)
- **Backbrüder 5/5, Bistro Erminig 4/5.** Isabella 5/5, Casita 3/5. Ruthis (5/5, 100% GF) is tagged "Looks to be Closed" on the guide and excluded from every count. Card marks, map pins and pips agree.

## Spec corrections
- **IMG_3952 isn't "the view from the carathotel."** It's the Johanneskirche, shot at street level. Used on the hotel slide with an honest "Pictured:" line, as on the guide.
- **Overview "Best For"** changed on the guide to "Luxury Shopping & Rhine Walks" (Kelly 2026-12-12). The old "Shopping & Spa" pointed at Vabali.
- **Christmas market slide added** (not in the spec): Kelly's own photo, confirmed 2026-12-12. It gives the deck a fourth photo slide.
- **Casita Mexicana (3/5)** is only in the overview count and pin concept A, per the spec ("don't give it a full slide").
- **Vabali Spa and the green-button tip** aren't in the deck, caption or pins. Both were removed from the live guide (commit f53b38f).

## Photo issues found
- All 12 Düsseldorf photos are from one evening (21 Dec 2021). The Dec 2022 trip has none in the repo.
- `carathotel-dusseldorf-city/IMG_3952` is the Johanneskirche, not the hotel. This is live on the guide, but the alt text already names the church, so it's not misleading. Left as is.
- `_unmatched/IMG_3945`, `IMG_3946` (Bob & Mary) are a personal photo, not a restaurant visit. Excluded everywhere.
- `_unmatched/IMG_3950`, `3951` (person in frame) and `3953` (passer-by) are excluded.

## Pinterest
**Pin links.** Same base URL for every pin, plus a `utm_content` tag per design, so the weekly traffic report can show which design actually brings visitors (added 2026-12-12):
- Standard slide pins: `https://gfgoneglobal.com/countries/germany/dusseldorf?utm_source=pinterest&utm_medium=social&utm_campaign=dusseldorf&utm_content=standard`
- Pin A (tickets): `…&utm_content=tickets`
- Pin B (annotated Kö): `…&utm_content=annotated`

**Standard pin set** (ready, so Dec 22 isn't blocked): the 8 slides in `instagram/exports/pinterest/`, all except the end card. The spec asked for 7 pins including the Rhine Tower. Moose picks which 7; the overview is the easiest to drop.

**Artistic pins: Kelly's verdict 2026-12-12: A and B approved as designs. C (illustrated Rhine Tower route) rejected and deleted.** Files in `instagram/pin-concepts/dusseldorf/` (PNG 1000×1500, HTML source next to each; regenerate with `node instagram/pin-concepts/render-concepts.js dusseldorf`):

| Pin | File | Design | Facts used |
|---|---|---|---|
| A. Stacked tickets | `a-stacked-tickets.png` | List / cheat-sheet pin: Kö arch photo on top, all 5 restaurants as **straight** ticket stubs (Kelly asked for straight) with scores, "100% GF" stamps, and Went here vs. Traveler recommended on each. | All scores and tags from the guide. Casita "arrange GF ahead" is from its Safety Notes. |
| B. Annotated Kö | `b-annotated-ko.png` | Monument as field-guide diagram: the dusk Kö photo cut into an arch, 4 callouts. | Canal + boutiques, December stalls, Isabella in the Kö-Galerie (5/5), carathotel steps away. All from the guide. |

Kelly wanted restaurant photos on A's tickets where they exist. **None exist for Düsseldorf**, so A stays text-only here. For later cities, the ticket can take a small photo of the restaurant when Kelly has one.

**Click-through pass (research, 2026-12-12; Kelly asked that the pins send people to the site):**
- **Don't put the whole answer on the pin.** A showed all 5 spots with scores, which people can save and never click. Now it shows Isabella, Backbrüder and Erminig (updated 2026-12-13 after Ruthis was found closed) and a dashed "+ 1 more traveler pick — Mexican, in Golzheim & Pempelfort" ticket. The answer is on the guide.
- **The call to action asks for a click, not a save.** "Save for your trip" became a dark button: A "Safety notes, what to order & map →", B "Where to eat & stay near the Kö →", plus "gfgoneglobal.com · Gluten-free Düsseldorf guide" under each.
- **B's headline names the benefit and the search term:** "The Kö" became "Gluten-free on the Kö" (kicker "Gluten-free Düsseldorf").
- **Kept, because the research supports them:** still images (better than video for outbound clicks per Pinterest), a number in A's title, one message per pin, 2:3, and the site URL on the pin. Both headlines checked at feed size (236 px wide).

Moose: A and B can go out with the standard pins on Dec 22 once Kelly approves the post. Suggested pin titles, keyword first (yours to finalize): A "Gluten-Free Düsseldorf: 4 Celiac-Friendly Spots, 2 Are 100% GF"; B "Gluten-Free on Königsallee, Düsseldorf: Where to Eat and Stay". Next country: use A and B as the templates; no illustrated-route pins.

## Supporting data
- **Caption:** DRAFT in `captions/dusseldorf-caption.md` (Claude, 2026-12-12). Moose finishes it.
- **Hotel affiliate URL** (Hotels.com, from the guide's `hotel-cta`): carathotel-dusseldorf-city (ho596273632), camref 1100l5QxCT.
- **Source guide page:** `countries/germany/dusseldorf.html`
- **Regenerate:** `node instagram/scripts/render.js dusseldorf`. Slide settings live in `instagram/carousels/dusseldorf.json`. Re-rendering rewrites the shared Germany end card, so revert it with `git checkout` if it shows as modified.

## Explicitly NOT part of this post
- Vabali Spa, the green-button tram tip (Kelly's veto 2026-12-11).
- Bob & Mary (a personal photo, not a restaurant).
- Casita Mexicana as its own slide (3/5, researched; spec said to fold it in).
- Grocery card (REWE/EDEKA/DM): cut to keep the deck at 9. The spec didn't include it either.


## Source check 2026-12-13 (Kelly: "the scores and facts about the restaurants are the most critical information on this website")

Every restaurant claim was checked against a page that was actually opened; URLs are recorded in `travel_master.xlsx` → `fact_sources`.

- **Ruthis Café & Bistro: looks closed.** Its own site (ruthis.de) says "Wir haben geschlossen"; RestaurantGuru (updated Feb 2026) says permanently closed; Instagram's last post is April 2026. "Designed for celiacs" and "opening days are limited" had no source. Guide card tagged "Looks to be Closed"; removed from slides, pin A, FAQs and counts.
- **Backbrüder: confirmed.** Own site: "Unsere gesamte Produktpalette ist 100 % glutenfrei", certified organic ingredients. "Granola" wasn't on any page (the site says muesli), so it's gone.
- **Bistro Erminig: griddle claim removed.** No openable page says galettes share a griddle with wheat crêpes. Atly: trained staff, some cross-contamination risk. Score stays 4/5.
- **Casita Mexicana: "one branch has no GF menu" was the Cologne branch** (Severinstraße, Köln), so it was removed. "Arrange it ahead" and "corn-based" weren't on any page either. Score stays 3/5.
- **Isabella: confirmed.** Two Düsseldorf shops: café in Oberkassel (Arnulfstraße 4) and to-go shop in the Kö-Galerie. Own site: "ausschließlich glutenfrei".

### Caption lines Moose must change (`captions/dusseldorf-caption.md`, then Kelly re-approves)

The caption is APPROVED, and Claude doesn't edit captions. Two sentences are now wrong:

1. "and three of its spots are 100% gluten-free" → suggested: "and two of its bakeries are 100% gluten-free, which is not a sentence I get to write often."
2. "Ruthis Café & Bistro and Backbrüder are the other two, both recommended by fellow celiacs." → suggested: "The other is Backbrüder, an organic gluten-free bakery in Pempelfort, which I know from research and reviews rather than a visit."
3. Header comment line 5 ("5 restaurants, 3 are 100% GF (Isabella, Ruthis, Backbrüder), 3 scored 5/5") → "4 open restaurants, 2 are 100% GF (Isabella, Backbrüder), 2 scored 5/5; Ruthis looks closed."

Suggested pin title for A is now: "Gluten-Free Düsseldorf: 4 Celiac-Friendly Spots, 2 Are 100% GF".
