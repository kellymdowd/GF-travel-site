# Handoff: Inverness Carousel (Scotland relaunch post)

**Status: NOT cleared to publish.** Images are ready. No caption yet: Moose drafts it from this manifest and the guide, and Kelly approves the assembled post. Built 2026-12-05 to `specs/inverness-carousel.md`.

Seven slides, matching the spec's deck. Two complete sets, same filenames in each folder:
- **Instagram (4:5, 1080×1350):** `instagram/exports/`
- **Pinterest (2:3, 1000×1500):** `instagram/exports/pinterest/`. All true re-renders, and every slide checked at 2:3.

| # | Slide | Filename | 4:5 | 2:3 | Notes |
|---|---|---|---|---|---|
| 1 | The River Ness (cover) | `gfgoneglobal-scotland-inverness-river-ness.png` | 1.7M | 1.7M | Your photo IMG_9371 (filed under `prime-steak-seafood/`, but it's a river view). No people. No subtitle, since I couldn't confirm which church spire is in shot. |
| 2 | The Kitchen | `gfgoneglobal-scotland-inverness-the-kitchen.png` | 1.3M | 1.3M | 5/5, visited. Cream text card, because there's no photo of The Kitchen. Quote taken from the guide's card: GF clearly marked, almost everything adaptable, staff knowledgeable. |
| 3 | Inverness Highland Games | `gfgoneglobal-scotland-inverness-highland-games.png` | 1.4M | 1.4M | A still frame from your video IMG_9382 (pipe band at Bught Park, 1080×1920). The band is mid-distance and nobody is identifiable. The frame is local only (`IMG_9382-frame.jpg`) and not committed, following the carousel-only photo precedent. |
| 4 | Royal Highland Hotel | `gfgoneglobal-scotland-inverness-royal-highland-hotel.png` | 1.3M | 1.3M | "Where I Stayed" (the guide's badge). Cream text card because Kelly has no photo of the hotel: the site's `royal-highland-hotel/exterior.jpeg` is a 600×360 web image, not hers, so the no-stock rule applies. Booking link: https://www.hotels.com/affiliate/F28roTE |
| 5 | GF grocery run | `gfgoneglobal-scotland-inverness-grocery-run.png` | 2.0M | 2.0M | Your photo IMG_9430 of a Tesco free-from haul and Nairn's Oaties (filed under `pizza-express/`). The subtitle keeps the guide's tip that Morrisons has a whole free-from aisle. |
| 6 | Inverness overview | `gfgoneglobal-scotland-inverness-overview.png` | 949K | 938K | 12 restaurants · 7/10 · **6 scored 5/5** · 2 landmarks · Jun–Aug · 1–2 days. Photo IMG_9396 (River Ness and hanging baskets). |
| 7 | Scotland end card | `gfgoneglobal-scotland-end-card.png` | 493K | 499K | The shared `gfgoneglobal-scotland-end-card.png`, unchanged. |

## Differences from the spec (Moose, please check)

- **Six restaurants score 5/5, not three.** The spec's 5/5 trio (The Kitchen, Pizza Express, Hou Hou Mei) predates the 2026-10-26 recount. McBain's, Prime and Number 27 are also 5/5 now. The overview shows **6**, and the caption should not say "three".
- **Hotel slide is text-only.** Kelly has no photo of the Royal Highland Hotel, and the site's hotel image is from the web.
- **Cover is the River Ness, not the Highland Games.** The best Games stills are an owl display with clearly identifiable faces in the crowd (excluded) and distant tents. The pipe-band video frame works as slide 3 but isn't strong enough for a cover.
- **Conditional slides skipped:** no GF Gem, since Inverness has no 100% GF venue, and no bookable experience, since the guide carries no Viator or GetYourGuide link (the only matches were analytics code).
- **Pizza Express isn't a separate slide.** Kelly's GF dough-balls photo (IMG_9370) exists and is usable if you'd rather have a restaurant photo than the grocery slide. Kept out so the deck stays at 7 slides.
- **Loch Ness:** Kelly has her own Loch Ness shore photos (IMG_9419–9424, not yet exported to the site). The guide's Loch Ness card uses a stock Unsplash image. That's a possible site fix, separate from this post.

## Photo issues found

- `loch-ness/loch-ness-unsplash.jpg` is stock (not used).
- `royal-highland-hotel/exterior.jpeg` is a 600×360 web image of the lobby, not Kelly's (not used).
- Misfiled but usable: IMG_9371 (river view) and IMG_9396 (river) sit in `prime-steak-seafood/`, and IMG_9430 (groceries) sits in `pizza-express/`.
- `ticket-to-ride/IMG_9416` shows a person's hands and body (not used).

## Alt text (paste-ready)

| Slide | Alt text |
|---|---|
| 1 | The River Ness flowing through Inverness under blue sky and clouds, with church spires and stone buildings along the banks. |
| 2 | Text card: The Kitchen, Inverness, modern Scottish on the River Ness, GF score 5 out of 5. GF is clearly marked on the menu and almost everything can be adapted, haggis included. |
| 3 | A pipe band in black uniforms playing on the field at Bught Park during the Inverness Highland Games. |
| 4 | Text card: Royal Highland Hotel, Station Square, where I stayed. A Victorian railway hotel right next to Inverness train station. |
| 5 | A spread of gluten-free snacks: Tesco free-from cookies and chocolate wafers, Nairn's gluten-free Oaties and a Lazy Day rocky road. |
| 6 | Inverness overview: 12 GF restaurants, a 7 out of 10 GF safety score, 6 scored 5 out of 5, 2 landmarks, best months June to August, ideal stay 1 to 2 days. |
| 7 | Map of Scotland marking the cities in the GF Gone Global guide, with "Thanks for following along." |

## Supporting data

- **Source guide page:** `countries/scotland/inverness.html`.
- **Regenerate:** `node instagram/scripts/render.js inverness`. Settings are in `instagram/carousels/inverness.json`.
- **Template change:** the `text-restaurant` card's score is now optional, so the hotel card has no GF score row.
