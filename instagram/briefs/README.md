# Carousel workflow (agreed by Kelly 2026-12-06)

The goal is to move fact-checking and Kelly's subjective calls (photos, tone) to **before** the spec and build, not after. Most rework on the Scotland posts came from specs written without sight of the photos or the live pages. Examples: "three 5/5s" when there were six, a "Day 7 tip card" render that was really The View restaurant, "say coeliac, not gluten-free" when the FAQ says not *celiac*, and a Morrisons haul that was really Tesco. The rest came from photo and tone choices Kelly could only make late.

| Step | Who | What |
|---|---|---|
| 1. Pick | **Moose + Kelly** | Which city or theme is next, the angle, and why now (analytics, season). |
| 2. Brief | **Claude** | `instagram/briefs/<slug>.md`: verified guide facts (scores, visited vs researched, counts), what photos actually exist (contact sheet / picker link), guide-page fixes needed first, and open questions. |
| 2b. Photo picks | **Kelly** | Picks photos from the brief's picker before anything is built. |
| 3. Spec | **Moose** | `specs/<slug>.md`: slide-by-slide deck written from the brief, so it only uses facts and photos the brief confirmed. |
| 4. Build | **Claude** | Renders both ratios, writes the handoff manifest, commits. Pushes only on Kelly's go. |
| 5. Approve, caption, post | **Kelly → Moose** | Kelly approves the slides. Moose drafts the caption (DRAFT → APPROVED), schedules and posts. |

Standing rules still apply: no stock photos, no photos of Kelly, no invented first-person claims, no specific opening hours, no prescriptive "say this / ask this" ordering scripts, and the status header in `captions/` is authoritative.
