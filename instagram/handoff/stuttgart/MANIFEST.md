# Handoff: Stuttgart city carousel (Germany run, post #3)

**Status: Caption NOT yet written. Not cleared to publish.** Slides are awaiting Kelly's review (preview: https://claude.ai/artifact/SRQWj6r9di3LPAHPQDEP36). Moose writes the caption from the Caption Playbook; Kelly approves before this goes out.

Built from `specs/stuttgart-carousel.md` (Moose, 2026-12-06). Every fact was re-checked against the live `countries/germany/stuttgart.html` on 2026-12-06. Target slot: Tue Dec 15, ~6:30pm CT. 9 slides. Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/` (true re-renders, not crops). No slide falls back to 4:5.

| # | Slide | Filename (same in both folders) | 4:5 | Pinterest | Notes |
|---|-------|----------|------|------|-------|
| 1 | Cover: Gluten-Free Stuttgart | `gfgoneglobal-germany-stuttgart-cover.png` | 2.5 MB | 2.5 MB | Schlossplatz at dusk, lit colonnade + Christmas tree (IMG_3829). Zoomed right to drop a lamppost. The building isn't named on the card. Mid-distance crowd sits under the title scrim. **Spec asked Kelly to pick the cover. This is my pick, pending her call.** |
| 2 | Overview | `gfgoneglobal-germany-stuttgart-overview.png` | 1.1 MB | 1.1 MB | 6 GF restaurants · 7/10 · 3 are 100% GF · 4 scored 5/5 · May–Sep · 1–2 days. Strip: Ferris wheel (IMG_3828). "100% Gluten-Free" replaces the usual Landmarks stat, per the spec's headline. |
| 3 | Hans im Glück (4/5) | `gfgoneglobal-germany-stuttgart-hans-im-glueck.png` | 1.3 MB | 1.3 MB | Cream text card with a "Went Here" badge (no photo exists). Copy from the guide's Safety Notes / What to Order. The fryer line is a plain heads-up, not a script. |
| 4 | Christmas Stalls | `gfgoneglobal-germany-stuttgart-christmas-stalls.png` | 2.5 MB | 2.5 MB | Spec's optional slide 8, moved up to break up the text cards. Gravurhütte stall + tree (IMG_3817, not used in the Dec 8 post). People are seen from behind. Uses "stalls" wording; says the 2021 market was cancelled. |
| 5 | Three 100% GF spots | `gfgoneglobal-germany-stuttgart-100-gf.png` | 1.3 MB | 1.3 MB | Cream checklist with the "Traveler Recommended" label: Isabella (bakery), Energetic Life (GF + vegan), Tacolega (Mexican), each 5/5. Menu items from the guide's What to Order. |
| 6 | Markthalle Stuttgart | `gfgoneglobal-germany-stuttgart-markthalle.png` | 1.3 MB | 1.3 MB | Cream tip card, "Went Here". **No Markthalle photo exists** (see below). Copy is the guide's own; closes on "GF options inside are limited." Candidate to cut. |
| 7 | Two Car Museums, One Day | `gfgoneglobal-germany-stuttgart-car-museums.png` | 1.3 MB | 1.3 MB | From the guide's museum cards + tips (2–3 hrs Mercedes-Benz, 1.5–2 hrs Porsche, S-Bahn between, StuttCard Plus). Doesn't claim Kelly went. |
| 8 | Home of Germany's Celiac Association | `gfgoneglobal-germany-stuttgart-dzg.png` | 1.3 MB | 1.3 MB | DZG headquartered here, higher awareness, app tip. Guide wording. |
| 9 | Germany map end card | `gfgoneglobal-germany-end-card.png` | (shared) | (shared) | Unchanged shared file. |

## Card-type notes
The spec's "GF Gem trio", "Practical (DZG)" and museum slides use existing templates (`checklist`, `tip`). No new template code was written.

## Spec corrections
- **Reiskorn is 5/5 on the live guide**, so 4 restaurants score 5/5 (the spec only counted the three 100% GF ones). The overview shows both stats. Senzanome is 4/5. Neither gets its own slide.
- **Spec says the cover must come from Kelly's Mac library because the repo is thumbnails.** Only IMG_3816 is a thumbnail; IMG_3817–3830 are full-res 3024×4032 in the repo. The numbering runs straight on into Cologne (IMG_3832), so the library has no other Stuttgart stills (IMG_3826 is a video).

## Photo issues found
- **`markthalle-stuttgart/` is entirely misfiled:** all 15 files are outdoor Christmas stalls (3816–3820), Schillerplatz (3821–3822), a protest (3823–3825), the Schlossgarten Ferris wheel (3827–3828), and Schlossplatz (3829–3830). None show the Markthalle. The live guide only uses IMG_3816 on its Christmas Market card, which is correct, so there's no site bug.
- **IMG_3821–3825 excluded:** anti-vaccine protest signs and a police van. Political content, and identifiable people.
- **IMG_3818:** foreground shoppers' faces partly visible. Not used.

## Guardrails — all honored
- Only Hans im Glück and the Markthalle are "Went Here" (both match the guide). The 100% GF trio is labeled "Traveler Recommended" with no visit implied.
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
