# Handoff: Christmas Markets as a Celiac (Germany run, seasonal special)

**Status: Caption NOT yet written. Not cleared to publish.** Moose writes the single carousel caption; Kelly approves before this goes out. Do not publish until a follow-up updates this status line.

Built from `specs/christmas-markets-carousel.md` (Moose, approved by Kelly 2026-12-06). Cologne leads (top-traffic guide, strongest photo set), then the funny beat, drinks, the practical card, Stuttgart, Vienna, Innsbruck, and the new Germany map end card. 9 slides. Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/` (true re-renders, not crops). No slide falls back to 4:5.

| # | Slide | Filename (same in both folders) | 4:5 Size | Pinterest Size | Notes |
|---|-------|----------|------|------|-------|
| 1 | Cover: Christmas Markets as a Celiac in Germany & Austria | `gfgoneglobal-germany-christmas-markets-cover.png` | ~2.5 MB | ~2.5 MB | Cologne Cathedral market star gate at night (IMG_3876), zoomed so the crane/scaffolding drop off the top (Kelly’s note). Title now names Germany & Austria (Kelly: make it more apparent). Crowd is night silhouettes only. |
| 2 | Cologne’s Christmas Markets | `gfgoneglobal-germany-christmas-markets-cologne.png` | ~2.5 MB | ~2.5 MB | Single photo (Kelly didn’t love the split): cathedral spires over the “Weihnachtsmarkt am Kölner Dom” gate (IMG_3838), zoomed to the top so the crowd is out of frame. A construction crane is visible (real, left in). Fact from the Cologne guide’s visited market card. |
| 3 | Required Reading (the funny beat) | `gfgoneglobal-germany-christmas-markets-book.png` | ~2.5 MB | ~2.5 MB | “How to Be Gluten Frei and Keep Your Friends” in a Cologne station shop (IMG_3889). |
| 4 | What I Drank: Glühwein & Hot Apple Cider | `gfgoneglobal-germany-christmas-markets-drinks.png` | ~2.5 MB | ~2.5 MB | Gnome Glühwein mug (IMG_3850). Glühwein hedged (“usually naturally GF, still worth a quick check”), matching the Cologne guide. |
| 5 | Tip: Eat First, Snack Later | `gfgoneglobal-germany-christmas-markets-tip.png` | ~1.3 MB | ~1.4 MB | Cream tip card. Eat before, pack snacks, hand warmers — from the Germany page packing list. |
| 6 | Christmas Stalls in Stuttgart | `gfgoneglobal-germany-christmas-markets-stuttgart.png` | ~2.5 MB | ~2.5 MB | Photo pair: lit deer stall roof (IMG_3820, cropped above the shoppers) + Ferris wheel (IMG_3827). IMG_3819 was blurry (Kelly’s note; edge-sharpness ~95 vs ~1,140 for 3820). |
| 7 | Vienna: Rathausplatz Christkindlmarkt | `gfgoneglobal-germany-christmas-markets-vienna.png` | ~1.5 MB | ~1.5 MB | IMG_7964 (1200px source, renders clean). Distant crowd + two long shadows only. |
| 8 | Innsbruck at Christmas | `gfgoneglobal-germany-christmas-markets-innsbruck.png` | ~2.5 MB | ~2.5 MB | Light-up reindeer (IMG_8462). No specific street named (photo was filed under a restaurant folder, so the exact spot isn’t confirmed). |
| 9 | Germany map end card | `gfgoneglobal-germany-end-card.png` | ~0.5 MB | ~0.6 MB | NEW shared Germany end card; map asset `instagram/map-assets/germany-map.png` (screenshot of the Germany page map at 2×). Reuse for every Germany carousel. |

## Guardrails (from the spec) — all honored
- **No chestnuts:** not mentioned anywhere.
- **No meat as Kelly’s food:** no sausages/Bratwurst; stall food framed only as “rare to nonexistent” / “very limited”.
- **Drinks = Glühwein + hot apple cider only:** slide 4, nothing else claimed.
- **Stuttgart = “Christmas stalls”:** title is “Christmas Stalls in Stuttgart”; subtitle says the official 2021 market was cancelled.
- **No Munich:** no Munich slide or claim.
- **No photos of Kelly / no identifiable people:** every photo checked by eye at full size; Vienna portraits (IMG_7965–7969) excluded; Old Market and Stuttgart cropped to keep faces out at both ratios.
- **No stock photos:** all Kelly’s own.

## Photo issues found
- **Spec’s cover pick (IMG_3836/3838 family):** I used IMG_3876 (same Cathedral-market gate, at night) — 3838 has foreground faces facing the camera, and the night shot is the stronger cover. Kelly can swap from the photo picker; one-line change in the spec.
- **IMG_3819 (Stuttgart deer stall):** out of focus — replaced with IMG_3820.
- **IMG_3874 (cathedral at night), IMG_3858 (Engelbar), IMG_3816 (Stuttgart stall):** now 400px site thumbnails after the photo-sync pipeline, too small to render — not used. Full-res alternatives used instead.
- **Live-site photo fixes made earlier today (2026-12-06, already pushed):** the Cologne Cathedral card no longer shows Kelly + strangers; it uses the night cathedral shot.

## Supporting data
- **Caption:** Not written yet. Moose to draft (Kelly’s voice; jokes from the facts above only).
- **Hotel affiliate URL:** none — themed post, no hotel slide.
- **Link-in-bio target:** https://gfgoneglobal.com/countries/germany/cologne
- **Pins:** Cologne slides → Cologne guide; Stuttgart → https://gfgoneglobal.com/countries/germany/stuttgart; Vienna → Vienna guide; Innsbruck → Innsbruck guide; cover/drinks/tip → Cologne guide or Germany page (Moose decides).
- **Source guide pages:** `countries/germany/cologne.html`, `countries/germany/stuttgart.html`, `countries/germany.html`, `countries/austria/vienna.html`, `countries/austria/innsbruck.html`.
- **Regenerate:** `node instagram/scripts/render.js christmas-markets`. Slide settings live in `instagram/carousels/christmas-markets.json`.

## Heads-up for Moose (guide changes today, 2026-12-06)
- Cologne’s city score is now **6/10** (was 5/10); Cologne also gained an Isabella card (100% GF) and a restaurant map. No slide in this post quotes a score.
- Cologne Cathedral now charges tourists €12 (since July 2026) — don’t write “free” in the caption.

## Explicitly NOT part of this post
- Munich (no 2021 market; Kelly didn’t see one).
- Salzburg (night streets only, no clear market shots).
- Angel performer (IMG_3861): performer’s face is identifiable.
- Nikolausdorf/Heinzels market (IMG_3864–3867): dense crowds with faces at mid-distance.
- Spittelberg (Vienna): researched-only, no photo.
