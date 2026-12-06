# Spec — Internal linking + freshness pass (sitewide)
From Moose, 2026-12-06. Approved by Kelly 2026-12-06 (items #1 and #3 from Moose's site audit). Two parts, one pass, all pages touched once.

## Part A — Deep-link city guides ↔ itineraries
Problem (verified 2026-12-06): a city guide carries ~9 internal links and its only itinerary link is the generic /itineraries/ index. Guides and itineraries barely funnel into each other, yet itineraries target broader queries and carry multi-city hotel bookings.

Rules:
1. Every city guide that appears in an itinerary gets a contextual deep link to THAT itinerary, in a consistent "See it on a trip" block placed near the Nearby Cities section. Anchor text names the itinerary (e.g., "Cologne is a stop on the 2 Weeks in Germany, Prague & Italy itinerary"), never "click here."
2. Mapping (from the 9 live itineraries):
   - Scotland cities (Edinburgh, Glasgow, Fort William, Portree, Inverness) → scotland-2024-highlands-islands; Edinburgh also → edinburgh-3-days.
   - Frankfurt, Berlin, Munich (+ Prague, Florence, Rome where guides exist) → germany-czech-italy-2018.
   - Vienna, Salzburg, Innsbruck (+ Bratislava, Budapest, Vaduz, Zurich) → austria-slovakia-hungary-liechtenstein-switzerland-2023.
   - Tokyo, Hakone, Kyoto, Osaka, Nara → japan-2025; Tokyo also → tokyo-4-days; Kyoto also → kyoto-4-days.
   - Oslo, Flåm-area guides, Bergen, Stavanger, Stockholm, Tampere, Helsinki → norway-sweden-finland-2019.
   - Slovenia (Soča) → soca-trail-trenta-bovec.
   - Cities in no itinerary: link to their country page's itinerary mentions if any; otherwise no forced link.
3. Reverse direction: each itinerary page links contextually to every city guide it covers (audit and fill gaps; most exist — make them uniform).
4. Country pages: add the relevant itinerary link(s) in the same block pattern.
5. No other copy changes in this pass. Keep anchors factual; no keyword stuffing.

## Part B — Freshness signals
Problem (verified 2026-12-06): Article JSON-LD has no dateModified, and pages show no "updated" line — substantive review passes (e.g., the Dec 2026 Germany review) are invisible to search engines.
1. Add `dateModified` to the Article JSON-LD on every page (city, country, itinerary, top-level). Initial value: the date of that page's last substantive content change (git history is the source; for never-reviewed pages, use the page's original publish/last-edit date from git).
2. Add a visible "Updated <Month Year>" line to city and country guides (footer area, small, on-brand) driven by the same date. Visit date stays as-is — "Visited" and "Updated" are different facts and both show.
3. **Standing rule (add to brand_assets/content-review-criteria.md):** any substantive content change to a page updates its dateModified + visible Updated line in the same commit. Formatting-only changes don't.

## Deliverables
One PR-style commit series (linking separate from freshness so either can be reverted), a short manifest in the commit message listing pages touched, and confirmation that sitemap lastmod values were refreshed for changed pages. Moose verifies a sample (Cologne, Stuttgart, Edinburgh, one itinerary) live after deploy.
