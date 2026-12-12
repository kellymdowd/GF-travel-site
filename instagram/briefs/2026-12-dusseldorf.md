# Brief: Düsseldorf city carousel

Prepared by Claude, 2026-12-11, for Moose and Kelly (workflow step 2; see `README.md`). Moose's spec (`specs/dusseldorf-carousel.md`) was written before this brief, so the brief checks it against the live guide and the photos that actually exist. **Decisions for Kelly and Moose are at the bottom.**

Slot: **Tue Dec 22** (moved up from Dec 29 by Kelly 2026-12-12) (carousel ~6:30pm CT, pins ~7:30pm CT).

## Guide fixes done first (2026-12-11, local, not yet pushed)
Removed from `countries/germany/dusseldorf.html` per Kelly's veto:
- the **Vabali Spa** thing-card and its booking link (Rhine Tower is now the only card in Activities & Experiences)
- the "Book Vabali Spa in advance" travel tip
- the green-button sentence in the Getting Around "Good to know" box (the DüsseldorfCard sentence stays)

Vabali appeared nowhere else: not in the spreadsheet, `data/germany/dusseldorf.json`, the maps or other pages.

**Still open on the guide (Kelly's call):**
- The snapshot says **Best For: Shopping & Spa**, but the spa was Vabali. It needs a new second half, or just "Shopping". The spec's overview slide quotes this line, so it should be settled before the build.
- The JSON-LD description says "with 1 GF-rated restaurant". The page has 5 rated restaurants. Probably a leftover from when only Isabella was counted as visited. A small fix if Kelly agrees.

## Verified guide facts (live page read 2026-12-11, after the fixes)
- City score **7/10 (Easy)**. Page header: "Last traveled · December 2022". Best months **May–Sep**, ideal stay **1–2 days**.
- Restaurant scores (card marks `data-gf` and the map pins agree):

| Restaurant | Score | Tag | Visited? |
|---|---|---|---|
| Isabella Glutenfreie Pâtisserie (Oberkassel + Kö-Galerie) | **5/5** | 100% GF bakery | **Went here** |
| Ruthis Café & Bistro (near Schloss Benrath) | **5/5** | 100% GF | Traveler recommended |
| Backbrüder | **5/5** | 100% GF organic bakery | Traveler recommended |
| Bistro Erminig (Altstadt) | **4/5** | GF options (buckwheat galettes; shared-griddle caveat on the card) | Traveler recommended |
| Casita Mexicana | **3/5** | GF options (arrange ahead; one branch reportedly has no GF menu) | Traveler recommended |

  These are the three scores the spec asked to confirm: **Ruthis 5, Backbrüder 5, Erminig 4.**
- Isabella "Our Take" (Kelly's words on the guide): "Lots of options — some better than others. Pretty expensive, but worth it for the peace of mind of a fully dedicated facility."
- Hotel: **carathotel Düsseldorf City**, "Where I stayed". Central, steps from Königsallee, free breakfast, walking distance to Isabella and the Christmas markets. Hotels.com link.
- Landmark: **Königsallee**, Went here. Experience: **Rhine Tower Observation Deck** (240 m, rheinturm.de). The guide doesn't say whether Kelly went up the Rhine Tower, so treat it as a suggestion, not a visit.
- Travel tips still on the guide: Glühwein is naturally GF but be careful with food stalls. Altbier is not GF.

## Photos (all checked by eye, 2026-12-11)
Photo picker for Kelly: https://claude.ai/artifact/6vPXteSLkvvth2ro1uTBqz (private to Kelly).

**There are only 12 Düsseldorf photos in the repo, all from one day: 21 Dec 2021.** The guide says the last trip was December 2022. The Dec 2022 trip produced no Düsseldorf photos in the repo.

| Photo(s) | What it shows | Notes |
|---|---|---|
| IMG_3943 | Königsallee canal, sunny, green banks, reflections | The guide's landmark photo and og:image. Only a 1200×1600 copy exists, which is still enough for 1080-wide slides. |
| IMG_3947, 3948, 3949 | Königsallee at dusk with the **lit Christmas arch** over the bridge, mirror reflection | The festive cover option. Full resolution. |
| IMG_3952 | **Johanneskirche** at sunset, statue, bikes | **Correction to the spec:** this isn't "the view from the carathotel". It was shot at street level outside the church. The guide uses it on the hotel card, with alt text that correctly names the church. If it goes in the deck, it's a city shot, not a hotel shot. |
| IMG_3954 | Equestrian statue beside the church | |
| IMG_3953 | Church, wide angle | A masked passer-by is partly visible on the left edge. Crop or skip. |
| IMG_3950, 3951 | Street view toward the church | A person in a dark coat walking away (no face), probably Kelly's friend. Kelly to decide. |
| IMG_3944 | Two Glühwein mugs, "Kaffeepott Cronenberg" | Not on the guide. Possibly a Christmas market stall. Needs Kelly's confirmation before use. |
| IMG_3945, 3946 | **Bob & Mary** restaurant front | Not on the guide or in the spreadsheet. Masked passers-by in 3945. Kelly to say whether she ate there. |

**No photos exist** of Isabella, Ruthis, Backbrüder, Erminig, Casita, the carathotel (beyond 3952, which isn't the hotel) or the Rhine Tower. Under the spec, slides 3–7 would all be text cards (cream "printed menu" standard) unless Kelly has unexported photos. With no stock photos allowed, Moose may want fewer text slides.

## Pin design pilot (from `specs/pinterest-pin-design.md`)
- **Stacked-restaurants pin:** works well here. Five rated spots, three of them 100% GF, and no restaurant photos needed.
- **Fun monument pin:** the dusk Königsallee arch (3947–3949) is the strongest candidate. **There's no Rhine Tower photo**, so a Rhine Tower treatment would have to be illustration or type only.
- The standard pin set gets built as well, so Dec 29 isn't blocked.

## Kelly's answers (2026-12-12)
1. **Cover: IMG_3949** (Königsallee at dusk with the lit Christmas arch).
2. **IMG_3944 (Glühwein mugs) is a Düsseldorf Christmas market**, so it's usable. Copy can say Kelly had Glühwein at a Düsseldorf Christmas market in December 2021.
3. **Bob & Mary is not a restaurant visit.** It was a personal photo. Dropped: not for the deck, guide or spreadsheet.
4. **Church: use IMG_3952.** Skip 3950/3951 (person in frame) and 3953.
5. **"Best For":** Claude recommends **"Luxury Shopping & Rhine Walks"** (the Kö is one of Germany's best-known luxury streets; the Rheinuferpromenade is the city's signature riverside walk). Waiting for Kelly's okay before it changes on the guide. The overview slide uses whatever is live.
6. **JSON-LD description fixed** to the site pattern: "5 GF-rated restaurants, 7/10 GF friendliness score, hotel reviews, and interactive maps. Visited December 2022."
7. Guide fixes and this brief committed 2026-12-12. Push waits for Kelly's go.

**Workflow note:** per the 2026-12-12 role change, Düsseldorf still builds from Moose's existing spec, and Claude writes the DRAFT caption in `captions/dusseldorf-caption.md` at build time.

**Still open for Moose:** slides 3–7 have no photos (text cards). Keep 8 slides, or merge to keep the deck photo-led? Now that IMG_3944 is confirmed, it could carry a Christmas market slide.

## Decisions for Kelly and Moose (original)
1. **Cover:** IMG_3943 (sunny Kö), IMG_3947–3949 (Kö at dusk with the Christmas arch), or IMG_3952 (Johanneskirche)? A post on Dec 29 suits the arch.
2. **Other photos to use**, if any, from the picker.
3. **IMG_3944 (Glühwein mugs):** a Düsseldorf Christmas market stall? Usable?
4. **Bob & Mary (3945/3946):** did Kelly eat there? If so, it's missing from the guide and the spreadsheet.
5. **IMG_3950/3951:** is the person walking away OK in frame (no face), or skip?
6. **"Best For: Shopping & Spa":** what replaces "Spa" on the guide?
7. **JSON-LD "1 GF-rated restaurant":** fix to 5?
8. **Moose:** with no photos for slides 3–7, do you want to keep 8 slides, or merge (e.g. Ruthis + Backbrüder + Erminig on one card) to keep the deck photo-led?
9. **Push:** the Vabali and green-button removal is ready to commit. Push when Kelly says go.
