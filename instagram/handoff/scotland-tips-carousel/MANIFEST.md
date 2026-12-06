# Handoff: Scotland Tips Carousel (last Scotland post)

**Status: NOT cleared to publish.** Images are ready. No caption yet: Moose drafts it, and Kelly approves. Built 2026-12-05 to `specs/scotland-tips-carousel.md`.

Five slides, Instagram 4:5 (1080×1350) only, in `instagram/exports/`. Per the spec, there's no Pinterest set unless Kelly wants pins: `node instagram/scripts/render.js scotland-tips --only pinterest`.

| # | Slide | Filename | Notes |
|---|---|---|---|
| 1 | Cover | `gfgoneglobal-scotland-tips-cover.png` | Kelly's pick (B, 2026-12-05): her photo IMG_9547 of Victoria Street, Edinburgh. It's filed under `greyfriars-bobbys-grave/`. Not used in any earlier post. Pedestrians are distant and unidentifiable, but a parked car's number plate is readable. The subtitle "Two things worth knowing before you order" is my placeholder, so swap it if your caption angle differs. |
| 2 | Coeliac UK accreditation | `gfgoneglobal-scotland-tips-coeliac-uk.png` | New cream `tip` card. The copy follows the spec: verified prep processes, staff trained on coeliac disease, regular audits, "not just a sticker", and the ask "Are you Coeliac UK accredited?". The Browns line refers to **Glasgow** Browns, which carries the Coeliac UK tag and scores 5/5 on `countries/scotland/glasgow.html`. |
| 3 | Say "coeliac" | `gfgoneglobal-scotland-tips-say-coeliac.png` | New cream `tip` card using Kelly's wording from the Scotland FAQ, plus an "I'm coeliac." phrase box (my addition, to give the card a takeaway). |
| 4 | Score tiers | `gfgoneglobal-scotland-tips-scores.png` | Kelly's call (2026-12-05): show all **three** score tiers, each with a real example from this deck. **Country Score 9/10 (Scotland)**, matching `countries/scotland.html`. **City Score 10/10 (Edinburgh)**, matching `countries/scotland/edinburgh.html` and tying to the Edinburgh cover. **Restaurant Score 5/5 (Browns, Glasgow)**, tying to the tip cards. This is a new `score-tiers` card replacing the old two-score explainer. The posted Portree asset `gfgoneglobal-explainer-gf-scores.png` is untouched. |
| 5 | Scotland end card | `gfgoneglobal-scotland-end-card.png` | Shared, unchanged. |

Link target: https://gfgoneglobal.com/countries/scotland

## Differences from the spec (Moose, please check)

- **"Say coeliac" wording.** The spec says to say "coeliac," not "gluten-free." Kelly's FAQ actually says to say coeliac, **not "celiac"** (the UK spelling and term on menus and used by staff). The card follows the FAQ. The caption's "say coeliac" line should follow it too.
- **The "existing Day 7 tip card" render doesn't exist.** `instagram/exports/gfgoneglobal-scotland-day-7.png` is actually a square photo card of The View restaurant in Portree, not the Coeliac UK tip. Slide 2 is a fresh build in the cream tip style, and I didn't touch the day-7 file. The old batch-page tip copy ("the gold standard", "Scotland has more than you'd expect") was dropped as unverified.
- **The spec's explainer (one city score + restaurant score, labeled Fort William) is replaced** by a three-tier card: country, city, restaurant. Kelly's change: the Fort William label read like a Scotland-wide score, and a Scotland post should show all three tiers. The caption shouldn't mention Fort William's 7/10.
- **No Pinterest set**, per the spec.

## Alt text (paste-ready)

| Slide | Alt text |
|---|---|
| 1 | Victoria Street in Edinburgh: a curving cobbled street of brightly painted shopfronts in teal, red, yellow and purple, with bunting strung overhead. Text: Scotland Tips. |
| 2 | Tip card: Look for Coeliac UK accreditation. It means verified gluten-free preparation processes, staff trained on coeliac disease, and regular audits. Worth asking: "Are you Coeliac UK accredited?" Browns in Glasgow is accredited and scored 5/5. |
| 3 | Tip card: Say "coeliac." In the UK it's coeliac, not celiac. When you order: "I'm coeliac." At Browns in Glasgow, they asked me straight out if I was coeliac. |
| 4 | How to read my GF scores, three tiers: country score, for example Scotland at 9 out of 10; city score, for example Edinburgh at 10 out of 10; and restaurant score, for example Browns in Glasgow at 5 out of 5. |
| 5 | Map of Scotland marking the cities in the GF Gone Global guide, with "Thanks for following along." |

## Supporting data

- **Regenerate:** `node instagram/scripts/render.js scotland-tips --only 4x5`. Settings are in `instagram/carousels/scotland-tips.json`.
- **Template changes:**
  - New `tip` card type (cream frame, globe ornament, body, optional phrase box and closing note).
  - New `score-tiers` card type (country → city → restaurant rows, number or dots plus a real example). The `explainer` card also takes optional `bigNum`/`cityNote`/`bigName`/`bigDesc`/`footer`, and its defaults reproduce the original exactly.
