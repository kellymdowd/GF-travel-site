# Handoff: Scotland Tips Carousel (last Scotland post)

**Status: NOT cleared to publish.** Images are ready. No caption yet: Moose drafts it, and Kelly approves. Built 2026-12-05 to `specs/scotland-tips-carousel.md`.

Five slides, Instagram 4:5 (1080×1350) only, in `instagram/exports/`. Per the spec, there's no Pinterest set unless Kelly wants pins: `node instagram/scripts/render.js scotland-tips --only pinterest`.

| # | Slide | Filename | Notes |
|---|---|---|---|
| 1 | Cover | `gfgoneglobal-scotland-tips-cover.png` | Kelly's pick (B, 2026-12-05): her photo IMG_9547 of Victoria Street, Edinburgh. It's filed under `greyfriars-bobbys-grave/`. Not used in any earlier post. Pedestrians are distant and unidentifiable, but a parked car's number plate is readable. The subtitle "Two things worth knowing before you order" is my placeholder, so swap it if your caption angle differs. |
| 2 | Coeliac UK accreditation | `gfgoneglobal-scotland-tips-coeliac-uk.png` | New cream `tip` card. The copy follows the spec: verified prep processes, staff trained on coeliac disease, regular audits, "not just a sticker", and the ask "Are you Coeliac UK accredited?". The Browns line refers to **Glasgow** Browns, which carries the Coeliac UK tag and scores 5/5 on `countries/scotland/glasgow.html`. |
| 3 | Say "coeliac" | `gfgoneglobal-scotland-tips-say-coeliac.png` | New cream `tip` card using Kelly's wording from the Scotland FAQ, plus an "I'm coeliac." phrase box (my addition, to give the card a takeaway). |
| 4 | Score explainer | `gfgoneglobal-scotland-tips-explainer.png` | Same explainer, with "e.g. Fort William" under the 7/10. Saved under a **new filename** so the posted Portree asset `gfgoneglobal-explainer-gf-scores.png` stays unchanged. |
| 5 | Scotland end card | `gfgoneglobal-scotland-end-card.png` | Shared, unchanged. |

Link target: https://gfgoneglobal.com/countries/scotland

## Differences from the spec (Moose, please check)

- **"Say coeliac" wording.** The spec says to say "coeliac," not "gluten-free." Kelly's FAQ actually says to say coeliac, **not "celiac"** (the UK spelling and term on menus and used by staff). The card follows the FAQ. The caption's "say coeliac" line should follow it too.
- **The "existing Day 7 tip card" render doesn't exist.** `instagram/exports/gfgoneglobal-scotland-day-7.png` is actually a square photo card of The View restaurant in Portree, not the Coeliac UK tip. Slide 2 is a fresh build in the cream tip style, and I didn't touch the day-7 file. The old batch-page tip copy ("the gold standard", "Scotland has more than you'd expect") was dropped as unverified.
- **No Pinterest set**, per the spec.

## Alt text (paste-ready)

| Slide | Alt text |
|---|---|
| 1 | Victoria Street in Edinburgh: a curving cobbled street of brightly painted shopfronts in teal, red, yellow and purple, with bunting strung overhead. Text: Scotland Tips. |
| 2 | Tip card: Look for Coeliac UK accreditation. It means verified gluten-free preparation processes, staff trained on coeliac disease, and regular audits. Worth asking: "Are you Coeliac UK accredited?" Browns in Glasgow is accredited and scored 5/5. |
| 3 | Tip card: Say "coeliac." In the UK it's coeliac, not celiac. When you order: "I'm coeliac." At Browns in Glasgow, they asked me straight out if I was coeliac. |
| 4 | Explainer card: two scores. A city score, for example Fort William's 7 out of 10, rates the whole destination. A restaurant score of up to 5 dots rates one place. |
| 5 | Map of Scotland marking the cities in the GF Gone Global guide, with "Thanks for following along." |

## Supporting data

- **Regenerate:** `node instagram/scripts/render.js scotland-tips --only 4x5`. Settings are in `instagram/carousels/scotland-tips.json`.
- **Template changes:**
  - New `tip` card type (cream frame, globe ornament, body, optional phrase box and closing note).
  - The `explainer` card takes an optional `cityNote` under the 7/10.
