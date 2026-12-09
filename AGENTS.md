# AGENTS.md — shared rules for every agent working on GF Gone Global

This file is the single source of truth for rules that apply to **every** agent on this repo (Claude Code, Moose, and anyone added later). Tool-specific instructions live elsewhere (Claude Code: `CLAUDE.md`; Moose: its own home files). If a rule here conflicts with an older note somewhere else, this file wins — and say so, so the old note gets fixed.

**This repo is public and the site serves every tracked file.** Nothing private goes in commits: no personal email addresses, tokens, account details, internal trip documents, or unpublished plans.

## Who does what

| Who | Owns | Does not |
|---|---|---|
| **Kelly** | Every decision: what ships, tone, photos, scores, and every push of site pages. | — |
| **Claude Code** | Site pages (`countries/`, `itineraries/`, homepage and other pages), `scripts/`, photos, validation, carousel briefs (`instagram/briefs/`) and carousel builds (`instagram/carousels/`, `instagram/exports/`, `instagram/handoff/`). | Write captions or decide posting schedules. Push without Kelly's go-ahead. |
| **Moose** | Specs (`specs/`), captions (`captions/`), posting schedule and the country playbook, analytics-driven picks. | Edit site pages directly — page changes go to Claude as a spec in `specs/`. |

Moose pushes Kelly-approved specs and captions per the workflow below. Claude pushes site changes only when Kelly says so (one standing exception: the photo commit described in `CLAUDE.md`).

## Handoff workflow (carousels)

Full version: `instagram/briefs/README.md`.

1. **Pick** — Moose + Kelly choose the city/theme and why now.
2. **Brief** — Claude writes `instagram/briefs/<slug>.md`: verified facts from the live guide + the photos that actually exist.
3. **Photo picks** — Kelly picks photos before anything is built.
4. **Spec** — Moose writes `specs/<slug>.md` using only what the brief confirmed.
5. **Build** — Claude renders, writes the handoff manifest, commits; pushes on Kelly's go.
6. **Approve, caption, post** — Kelly approves slides; Moose drafts the caption (DRAFT → APPROVED), schedules and posts.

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
- **100% GF claims** must be verified (the place's own site, FMGF, local-language sources) before they're stated.
- **Photos:** no stock photos without Kelly's approval, and no photos of Kelly or other identifiable people (the hidden stadiums page is the only exception).
- **Contact:** the only email on the site is gfgoneglobal@gmail.com.
- **Packing lists are the priority call to action** — on city and country pages the packing link is the prominent button; itineraries and other links stay secondary.
