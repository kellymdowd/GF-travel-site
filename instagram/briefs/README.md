# Carousel workflow (agreed by Kelly 2026-12-06)

The goal is to move fact-checking and Kelly's subjective calls (photos, tone) to **before** the build, not after. Most rework on the Scotland posts came from specs written without sight of the photos or the live pages. Examples: "three 5/5s" when there were six, a "Day 7 tip card" render that was really The View restaurant, "say coeliac, not gluten-free" when the FAQ says not *celiac*, and a Morrisons haul that was really Tesco. The rest came from photo and tone choices Kelly could only make late.

| Step | Who | What |
|---|---|---|
| 1. Pick | **Moose + Kelly** | Which city or theme is next, the angle, and why now (analytics, season). |
| 2. Brief | **Claude** | `instagram/briefs/<slug>.md`: verified guide facts (scores, visited vs researched, counts), what photos actually exist (contact sheet / picker link), a proposed slide-by-slide plan, guide-page fixes needed first, and open questions. |
| 2b. Photo picks | **Kelly** | Picks photos from the brief's picker and okays the slide plan before anything is built. |
| 3. Build | **Claude** | Renders both ratios from the brief's slide plan and Kelly's picks, writes the handoff manifest and a DRAFT caption in `captions/<slug>-caption.md` (only facts the brief confirmed), commits. Pushes only on Kelly's go. |
| 4. Approve, caption, post | **Kelly → Moose** | Kelly approves the slides. Moose finishes the caption (hook, hashtags, platform fit — no new facts), takes it DRAFT → APPROVED with Kelly, schedules and posts. |

**Changed 2026-12-12:** the separate Moose spec step is gone. The brief now carries a proposed slide plan (Kelly okays it with her photo picks), and Claude writes the first caption draft because it has just verified the facts. Specs in `specs/` are still how Moose requests site-page changes. Carousels already spec'd before this change (e.g. Düsseldorf) build from their existing spec.

Standing rules still apply: no stock photos, no photos of Kelly, no invented first-person claims, no specific opening hours, no prescriptive "say this / ask this" ordering scripts, and the status header in `captions/` is authoritative.
