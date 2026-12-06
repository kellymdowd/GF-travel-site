# Handoff: Cologne city carousel (Germany run, post #2)

**Status: Caption NOT yet written. Not cleared to publish.** Moose writes the caption; Kelly approves before this goes out. Do not publish until a follow-up updates this status line.

Built from `specs/cologne-carousel.md` (Moose, 2026-12-06). Every fact was re-checked against the live `countries/germany/cologne.html` on 2026-12-06, and all of them match. Target slot: Fri Dec 11, ~6:30pm CT. 9 slides, in the spec's order. Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/` (true re-renders, not crops). No slide falls back to 4:5.

| # | Slide | Filename (same in both folders) | 4:5 | Pinterest | Notes |
|---|-------|----------|------|------|-------|
| 1 | Cover: Gluten-Free Cologne | `gfgoneglobal-germany-cologne-cover.png` | 2.1 MB | 2.1 MB | Cathedral lit up at night. **IMG_3873, not the spec's IMG_3874**: 3874 is now a 300×400 site thumbnail, and 3873 is the same shot at full resolution. Only distant night silhouettes at the doors. |
| 2 | Overview | `gfgoneglobal-germany-cologne-overview.png` | 0.9 MB | 1.0 MB | 3 GF restaurants · 6/10 · 1 scored 5/5 · 4 landmarks · May–Sep (Dec for markets) · 1–2 days. Photo strip: Hohenzollernbrücke + Cathedral at night (IMG_3884). |
| 3 | Kuchi Mami (3/5) | `gfgoneglobal-germany-cologne-kuchi-mami.png` | 1.3 MB | 1.3 MB | Cream text card with a "Went Here" badge. **No photo**: `kuchi-mami/IMG_3871` is a street view of the Cathedral, not food or the interior (rule: no landscape heroes on restaurant cards). The quote is the guide's Safety Notes, including the no-GF-soy-sauce line. |
| 4 | mama trattoria Köln City (4/5) | `gfgoneglobal-germany-cologne-mama-trattoria.png` | 1.3 MB | 1.3 MB | Cream text card, "GF Pizza & Pasta" badge, with "Traveler recommended" on the cuisine line. Factual Safety Notes only, no visit implied. |
| 5 | GF Gem: Isabella Glutenfreie Pâtisserie (5/5) | `gfgoneglobal-germany-cologne-isabella.png` | 1.3 MB | 1.3 MB | Cream text card, "100% Gluten-Free" badge, with "Traveler recommended" on the cuisine line. No photo (none of Kelly's own; no stock). |
| 6 | Hotel: Hyatt Regency Cologne | `gfgoneglobal-germany-cologne-hyatt-regency.png` | 1.5 MB | 1.5 MB | "Where I Stayed" (matches the guide badge). IMG_3834 per Kelly's pick. See the photo note below. |
| 7 | Bookable: Cologne Cathedral Tour | `gfgoneglobal-germany-cologne-cathedral-tour.png` | 2.2 MB | 2.3 MB | Cathedral portal with Christmas lights (IMG_3878, no people). The copy comes from the guide's Viator card (self-guided app tour, 1–2 hours, Shrine of the Three Kings). It doesn't claim Kelly took the tour. |
| 8 | Practical: Where to Stock Up | `gfgoneglobal-germany-cologne-grocery.png` | 1.3 MB | 1.3 MB | Cream checklist: REWE / EDEKA / DM, worded as on the guide's Survival Guide. The intro line ties back to the guide's "very limited GF food at the markets" note. |
| 9 | Germany map end card | `gfgoneglobal-germany-end-card.png` | (shared) | (shared) | Same file as the Christmas markets post, unchanged. |

## Card-type notes
The spec's GF Gem, Bookable Experience and Practical slides map onto existing templates (`text-restaurant` with a badge, `photo`, `checklist`). No new template code was written. If Moose or Kelly want distinct designs for those types later, that's a separate job.

## Guardrails — all honored
- **Only Kuchi Mami is "Went Here".** mama trattoria and Isabella both say "Traveler recommended" on the card and use guide facts only.
- **No Kölsch** anywhere.
- **Cathedral entry:** no slide says "free". The tour slide makes no entry-price claim. Caption: tourist entry is ticketed since July 2026, free for prayer/services.
- **Kuchi Mami no-GF-soy-sauce note:** on the card.
- **Rhine cruise:** not used (it's on Kelly's "What I'd Do Differently" list, so it isn't something she's done).
- **No photos of Kelly / no identifiable people:** every photo checked by eye at both ratios. **No stock photos.**
- No business hours stated (the "1–2 hours" on slide 7 is tour length).

## Photo issues found
- **IMG_3874 (spec cover):** 300×400 thumbnail. Swapped for the full-res twin IMG_3873.
- **IMG_3871 (`kuchi-mami/`):** misfiled. It's a Cathedral street view, not the restaurant. The live guide's Kuchi Mami card doesn't use it (no img), so there's no site bug.
- **IMG_3834 (hotel):** the spec calls it "the cathedral view from the Hyatt". It's actually a riverbank shot from the Deutz side by the Hohenzollernbrücke, near the hotel, not from inside it. The card copy doesn't claim a room view, so it's accurate either way. **Alternative for Kelly:** IMG_3887 is the real view from her hotel window (Cathedral + bridge framed by the window). It's a one-line swap in the spec if she prefers it.
- **IMG_0275-faces-blurred (`cologne-cathedral/`):** Kelly is in it. Excluded.

## Supporting data
- **Caption:** not written. Moose drafts; the spec suggests carrying "Ich habe Zöliakie" in the caption (it's on the guide).
- **Hotel affiliate URL (from the guide's `hotel-cta`):** https://www.hotels.com/affiliate?landingPage=https%3A%2F%2Fwww.hotels.com%2Fho139586%2Fhyatt-regency-cologne-cologne-germany%2F&camref=1100l5QxCT&creativeref=1011l66481
- **Viator (Cathedral tour, from the guide):** https://www.viator.com/tours/Cologne/Cologne-Cathedral-tour-with-mobile-app/d923-472599P77?pid=P00313515&mcid=42383&medium=link
- **Link-in-bio / pin target:** https://gfgoneglobal.com/countries/germany/cologne
- **Count check:** the restaurant count (3 open cards, none closed) and 5/5 count (1: Isabella) were counted from the page and agree with the guide.
- **Regenerate:** `node instagram/scripts/render.js cologne`. Slide settings live in `instagram/carousels/cologne.json`.

## Explicitly NOT in this post
- Rhine River Cruise and Cologne Triangle deck (bookable but not done; the cruise is a "would do differently").
- Christmas market slides. Those were covered in the Dec post; the cover subtitle just nods to them.
- Old Market / Hohenzollernbrücke landmark slides. Cut to keep food ≥ scenery (3 restaurant slides vs. the cover + tour).
