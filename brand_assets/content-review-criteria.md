# Content Review Criteria

Kelly's checklist for reviewing published pages "as Kelly", agreed 2026-12-06. Pilot: Germany (country page + all city pages).

Companion docs: `brand_assets/voice-and-tone.md` (voice), `specs/scoring-rubric.md` (scores).

## Severity buckets

- 🔴 **Must fix** — factually wrong, or a GF-safety risk.
- 🟡 **Should fix** — tone, score consistency, staleness.
- ❓ **Only Kelly knows** — can't be verified from data or the web (did she go, what happened, would she do this). Never guess; ask.

## 1. Visited vs. researched

- "Went here" / "Traveler recommended" matches `actually_visited` in the spreadsheet. A place with Kelly's photos in the manifest = visited.
- Researched places carry no first-person experience ("I loved", "we ordered", "staff told me"). Their info is attributed to reviews/research.
- First-person trip facts are true: dates, companions (solo vs. with a friend), transport, season. Nothing invented.

## 2. Still open and current

- Every place checked for permanent closure or relocation (Google Maps, own site, recent reviews). Report as *confirmed closed* vs. *possibly closed*.
- GF offering changed (dedicated GF went mixed, GF menu dropped, new certification).
- No specific opening hours. Prices flagged only if likely stale.
- **GF landscape check per city:** has celiac/GF friendliness grown or shrunk since the page was built? New notable GF places worth adding (suggest, don't add) / places that dropped off.

## 3. Scores (restaurant, city, country)

- **Restaurant:** score fits the card's documented evidence (Rubric 3). Every 100% GF tag verified. Similar places scored similarly across cities.
- **City:** headline consistent everywhere; fits its restaurants and the city's real GF landscape; holds up against comparable cities.
- **Country:** fits its cities; country-vs-country ranking passes a gut check.
- **Copy vs. score:** prose that says "easy" on a low score (or the reverse) is a flag.
- Flag clear outliers only, plus a side-by-side ranking table for Kelly to eyeball.
- Never lower a visited place's score unilaterally — propose, Kelly decides.

## 4. GF safety framing

- No absolute safety claims ("completely safe for celiacs"); cross-contamination caveats where they matter (fryers, soy sauce, buffets, beer).
- No medical advice.

## 5. Tone and voice

- **Nothing stronger than the source.** Strong words are fine when they match Kelly's notes/experience; copy that inflates her notes ("good" → "the best in Europe") is a flag.
- **No opinions put in Kelly's mouth.** Praise, verdicts, and "I'd recommend" must trace to her notes or visit. Unsourced → ❓.
- **Researched places get no personal enthusiasm** — attribute it ("reviewers rave about…") or tone it down.
- **Never recommend anything Kelly wouldn't do herself:** celiac dining cards (optional at most — "if that makes you feel more comfortable"), asking about accreditation, ordering scripts ("say coeliac"), invented habits/precautions.
- **NOT flagged:** enthusiastic adjectives (stunning, magical, must-visit, hidden gem, nestled) when the claim behind them is real.
- Still flagged: condescending, stereotyping, or exoticizing language about local food or people.

## 6. Privacy and photos

- No identifiable friends or strangers. Kelly's own face: per her current rule (under review 2026-12).
- Each photo shows the place it claims to. Stock photos credited, never presented as Kelly's.
- Only email on the site: gfgoneglobal@gmail.com.

## 7. Site counts and description (standing rule, Kelly 2026-12-06)

- **Counts rule:** whenever a city guide, country page, or itinerary is added or removed, the same commit updates the counts in `llms.txt` (header + About blurb), the About page (meta/og descriptions + stats block), and the homepage meta/og descriptions. No separate "fix the numbers" commits.
- **Description rule:** when the site's scope materially changes (new region, new content type like the Europe roundup), the About page + `llms.txt` descriptions get a same-commit refresh.
- Verified baseline 2026-12-06: **74 city guides / 28 countries / 9 itineraries** (117 sitemap URLs incl. the Europe ranking page added 2026-12-06; llms.txt lists 116 — the homepage itself is the only one not listed, by design).
- Quick check: `ls countries/*/*.html | wc -l`, `ls countries/*.html | wc -l`, `ls itineraries/*.html | grep -v index | wc -l`.

## How to check

- Put each card's copy side by side with that place's `notes` from `travel_master.xlsx` (via `data/[country]/[city].json`) and check direction/strength of every claim.
- Reuse: `scripts/audit-gf-scores.js` (scores), `scripts/extract-audit-content.js` (prose/images), city-page-updater method (closures, WebSearch not WebFetch for FMGF).
- Report as an approval page; apply nothing until Kelly approves.
