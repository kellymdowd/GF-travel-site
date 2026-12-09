# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** only when designing new UI components or pages from scratch (e.g. new page layouts, new card designs, new sections). Skip it for data-driven builds using existing templates (city pages, country pages), photo updates, validation, or content edits.

## Project Structure
- **Data source:** `travel_master.xlsx` — the single source of truth for all places, hotels, restaurants, GF scores, coordinates, and visit history. Read with Node.js `xlsx` package (installed in `node_modules/`).
- **Pre-extracted data:** `data/[country]/[city].json` — cached per-city JSON extracted from the spreadsheet. Use these instead of parsing the xlsx directly. Regenerate with `node scripts/extract-city-data.js` after spreadsheet changes.
- **Maps registry:** `map downloads/maps_registry.json` — index of all Google My Maps (local KML files + Google Maps IDs).
- **City pages:** `countries/[country]/[city].html` — self-contained HTML with inline CSS/JS.
- **Photos:** `photos/[country]/[city]/[place-name]/` — exported from Apple Photos, organized by place. Each city folder has a `photo_manifest.json`.
  - `photos/` is git-ignored by default, with an explicit per-country/city/place allowlist layered on in `.gitignore`. A photo referenced by a city page's HTML is NOT live on the deployed site until it's allowlisted and committed.
  - Before staging, resize/compress each photo for web use — max ~1600px on the long edge, JPEG quality ~80 (e.g. `sips -Z 1600 -s format jpeg -s formatOptions 80 file.jpeg --out file.jpeg`). Do not commit full-resolution originals; a 20MB+ source photo should land well under 500KB after this step.
  - After adding/changing photos on a city page, run `node scripts/sync-photo-gitignore.js countries/[country]/[city].html` (or `--all` to backfill every page) to update `.gitignore` and stage exactly the referenced photos.
  - Committing is **pre-authorized only for the commit this script produces** — i.e. a commit containing *just* the `.gitignore` update and the photo files this script staged, with message `git commit -m "Add committed photos for [City] city page"`. Do not fold in other unrelated changes under this authorization, and do not extend it to any other kind of commit. Never `git push` without explicit confirmation, and never use `--all` without telling the user the file count/size first.
- **Python venv:** `.venv/` — Python 3.13 virtual environment with `osxphotos` installed. Activate with `source .venv/bin/activate`. Note: `osxphotos` requires Full Disk Access; use AppleScript as fallback for Photos access.
- **Node.js:** `/opt/homebrew/bin/node` — always set PATH before running Node scripts.

## Commit Attribution (every agent, every commit)
Kelly, Claude Code and Moose all push through Kelly's GitHub account, so every commit must say who made it.
- **Author:** commit with your own author identity — Claude Code: `--author="Claude Code <noreply@anthropic.com>"`; Moose: `--author="Moose <moose@agents.invalid>"`; Kelly: her normal git identity. GitHub then shows "[agent] authored, kellymdowd committed".
- **Trailer:** the commit message must end with exactly one of `Agent: Claude Code`, `Agent: Moose`, `Agent: Kelly` (on its own line, before any `Co-Authored-By:` line). This applies to the pre-authorized photo commit above too.
- **Enforced:** `.githooks/commit-msg` rejects commits without the trailer (`git config core.hooksPath .githooks` — already set in Kelly's clone; run it once in any new clone). Never bypass it with `--no-verify`.
- `main` is branch-protected: force-pushes and deletions are blocked. If a push is rejected because the remote is ahead, `git pull --rebase` and push normally.

## Visited vs. Researched Places
- The `actually_visited` column in the spreadsheet tracks whether a place was visited (1), not visited (0), or unknown (empty).
- On city pages, visited places show a rose-colored "Went here" indicator; others show "Traveler recommended" in light gray.
- This indicator appears on both restaurant cards (between cuisine and GF score) and landmark cards (after location).

## Packing Section Order
- Always list Essential items first, then country-specific items (tagged with country name, e.g. "Japan", "Scotland"), then city-specific items (tagged with city name, e.g. "Tokyo", "Edinburgh").
- Country-specific items are things relevant across the whole country: celiac dining card in the local language, power adapters, GF soy sauce packets for Japan, etc.
- City-specific items are weather/season and locale-specific: layers for March weather, compact umbrella, etc.

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color