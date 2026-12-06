# Spec — llms.txt / About / site-description count fix + standing sync rule
From Moose, 2026-12-06. Approved by Kelly 2026-12-06. Small fix now, plus a rule so the numbers never drift again.

## Verified counts (2026-12-06, from the repo)
- **74 city guides**, **28 countries**, **9 itineraries**, 116 sitemap URLs.
- llms.txt header already says 74 city guides ✓ — but its About link blurb says "28 countries and **76 cities**" ✗.

## Fix now
1. Audit every place a count appears: llms.txt (header + About blurb), the About page, the homepage (hero/meta description/any stats), gf-scoring, and the itineraries index. Correct all to the verified counts above (74 cities / 28 countries / 9 itineraries), or remove the number where it adds nothing.
2. While in llms.txt: confirm every live city/country/itinerary page is listed (115 links vs 116 sitemap URLs — reconcile the one-link gap; the homepage itself is the likely difference, which is fine — note it in the commit message).

## Standing rule (Kelly, 2026-12-06: keep About and the site description up to date "always")
Add to brand_assets/content-review-criteria.md:
- **Counts rule:** whenever a city guide, country page, or itinerary is added or removed, the same commit updates the counts in llms.txt, the About page, and the homepage description. No separate "fix the numbers" commits should ever be needed again.
- **Description rule:** when the site's scope materially changes (new region, new content type like the Europe roundup), the About page + llms.txt descriptions get a same-commit refresh.
Moose will spot-check counts in future site audits against the repo (74/28/9 as of 2026-12-06).
