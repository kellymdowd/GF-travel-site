# AGENTS.md — shared rules for every agent working on GF Gone Global

This file is the single source of truth for rules that apply to **every** agent on this repo (Claude Code, Moose, and anyone added later). Tool-specific instructions live elsewhere (Claude Code: `CLAUDE.md`; Moose: its own home files). If a rule here conflicts with an older note somewhere else, this file wins — and say so, so the old note gets fixed.

**This repo is public and the site serves every tracked file.** Nothing private goes in commits: no personal email addresses, tokens, account details, internal trip documents, or unpublished plans.

## Who does what

| Who | Owns | Does not |
|---|---|---|
| **Kelly** | Every decision: what ships, tone, photos, scores, and every push of site pages. | — |
| **Claude Code** | Site pages (`countries/`, `itineraries/`, homepage and other pages), `scripts/`, photos, validation, carousel briefs (`instagram/briefs/`, including the slide plan) and carousel builds (`instagram/carousels/`, `instagram/exports/`, `instagram/handoff/`). First DRAFT of each carousel caption, written from the brief's verified facts. Site analytics → site fixes: the weekly traffic report, plus recommendations that change pages (titles, descriptions, which pages to fix, packing-link performance). | Approve captions, decide posting schedules, or post. Push without Kelly's go-ahead. |
| **Moose** | The pick (city/theme, angle, why now). Finishing captions in `captions/` (hook, hashtags, platform fit) and taking them DRAFT → APPROVED with Kelly. Posting, scheduling, reminders and the country playbook. Social analytics → what to post and when. Specs in `specs/` for site-page changes Moose wants. | Edit site pages directly — page changes go to Claude as a spec in `specs/`. Add facts to a caption that aren't in the brief. |

Moose pushes Kelly-approved specs and captions per the workflow below. Claude pushes site changes only when Kelly says so (one standing exception: the photo commit described in `CLAUDE.md`).

## Handoff workflow (carousels)

Full version: `instagram/briefs/README.md`.

1. **Pick** — Moose + Kelly choose the city/theme, the angle and why now.
2. **Brief** — Claude writes `instagram/briefs/<slug>.md`: verified facts from the live guide, the photos that actually exist, and a proposed slide plan.
3. **Photo picks** — Kelly picks photos and okays the slide plan before anything is built.
4. **Build** — Claude renders, writes the handoff manifest and a DRAFT caption in `captions/`, commits; pushes on Kelly's go.
5. **Approve, caption, post** — Kelly approves slides; Moose finishes the caption (hook, hashtags — no new facts), takes it DRAFT → APPROVED with Kelly, schedules and posts.

There is no separate carousel spec any more (changed 2026-12-12): it restated the brief and was one more place for details to drift.

In `captions/`, the DRAFT / APPROVED header line is authoritative. Never post or publish a DRAFT.

## Commits and pushes

Kelly, Claude Code and Moose all push through Kelly's GitHub account, so **every commit message must end with a line saying who made it**, on its own line:

```
Agent: Kelly        Agent: Claude Code        Agent: Moose
```

- **Claude Code** also sets the author: `--author="Claude Code <noreply@anthropic.com>"`.
- **Moose** commits through the GitHub API, which can't set an author, so the `Agent: Moose` line is the attribution.
- Local commits are checked by `.githooks/commit-msg` (enable once per clone: `git config core.hooksPath .githooks`). Never bypass it with `--no-verify`.
- `main` is branch-protected: force-pushes and deletions are blocked for everyone. If a push is rejected because the remote is ahead, pull the latest and push normally.
- Before committing, check what's staged. Commit only the files you meant to change, and say in the message what changed and why.
- Pull before you read files to verify anything — a stale copy has already caused a wrong "this was never committed" report.

## Content rules for anything that ends up public

Applies to site pages, carousels and captions alike.

- **Voice:** follow `brand_assets/voice-and-tone.md` — conversational and understated, no influencer hype.
- **Truthfulness:** never invent first-person claims (where Kelly went, how she travelled, what she ate). Visited places can say "I"; traveler-recommended places are attributed to research and reviews, never "they told me".
- **Only recommend what Kelly actually does.** No prescriptive "say this / ask if they're accredited" scripts. Don't tell readers to bring a celiac dining card as a flat instruction — at most "if that makes you more comfortable".
- **No specific opening hours** anywhere — they go stale.
- **Every researched fact needs a source someone actually opened.** Restaurant scores and facts are the most critical information on this site. A specific claim about a place we didn't visit (a dish, an exception, an address, "100% GF", a fryer, a closure) only goes on a page, slide, pin or caption if it was read on a real page (the venue's own site first, then directories like Atly or Find Me Gluten Free), and that page's URL is recorded in `travel_master.xlsx` → `fact_sources`. Search-engine answer summaries and snippets are leads, not sources: they have mixed up two restaurants before. If a claim can't be sourced, leave it out. Scores for places Kelly visited come from Kelly; a backfilled or assumed mark is flagged for her, never published as fact.
  - The spreadsheet's own `notes` are not a source either: many were written by an agent at build time. Save the URL in `fact_sources` when you write the claim, not afterwards.
  - Visited cards: practice claims (fryer, oven, separate prep) need Kelly's own note or an opened source, just like researched ones. Her experience lines need neither.
  - Enforced: `node scripts/check-card-sources.js` runs in the pre-commit hook and blocks new or changed "Traveler recommended" restaurant cards with no opened-page URL in `fact_sources`; `validate-city-page.js` reports every unsourced card as an error (`--all` lists the site-wide backlog).
  - Never report a page as "fully verified". Report counts (e.g. "31 of 35 cards sourced") and name the gaps.
- **100% GF claims** must be verified (the place's own site, FMGF, local-language sources) before they're stated.
- **Photos:** no stock photos without Kelly's approval, and no photos of Kelly or other identifiable people (the hidden stadiums page is the only exception).
- **Contact:** the only email on the site is gfgoneglobal@gmail.com.
- **Packing lists are the priority call to action** — on city and country pages the packing link is the prominent button; itineraries and other links stay secondary.
