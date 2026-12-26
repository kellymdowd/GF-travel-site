#!/usr/bin/env node
/**
 * Pre-commit guard (Kelly, 2026-12-26): a "Traveler recommended" restaurant
 * card that is NEW or CHANGED in this commit must have an opened-page URL in
 * travel_master.xlsx → fact_sources. Cards untouched by the commit are not
 * checked here (the full backlog shows up in validate-city-page.js).
 *
 * Usage:
 *   node scripts/check-card-sources.js            # staged city pages (pre-commit)
 *   node scripts/check-card-sources.js --all      # every city page, every researched card
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { checkPage, parseCards } = require('./lib/card-sources');

const repoRoot = path.resolve(__dirname, '..');
const git = (...a) => execFileSync('git', a, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const isCityPage = (f) => /^countries\/[^/]+\/[^/]+\.html$/.test(f);

let report = [], skipped = null;
if (process.argv.includes('--all')) {
  for (const c of fs.readdirSync(path.join(repoRoot, 'countries'))) {
    const dir = path.join(repoRoot, 'countries', c);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.html'))) {
      const rel = `countries/${c}/${f}`;
      const r = checkPage(rel, fs.readFileSync(path.join(repoRoot, rel), 'utf8'));
      skipped = skipped || r.skipped;
      r.problems.forEach((p) => report.push(`${rel}: ${p}`));
    }
  }
} else {
  const staged = git('diff', '--cached', '--name-only', '--diff-filter=ACM').split('\n').filter(isCityPage);
  for (const f of staged) {
    const now = git('show', `:${f}`);
    let before = '';
    try { before = git('show', `HEAD:${f}`); } catch { /* new page */ }
    const old = new Map(parseCards(before).map((c) => [c.name, c.text]));
    const r = checkPage(f, now, (card) => old.get(card.name) !== card.text);
    skipped = skipped || r.skipped;
    r.problems.forEach((p) => report.push(`${f}: ${p}`));
  }
}

if (skipped) console.error(`check-card-sources: ${skipped}`);
if (report.length) {
  console.error(`Unsourced researched restaurant cards (${report.length}):\n  ` + report.join('\n  '));
  console.error('\nOpen a real page for each claim (venue site, Atly, archived FMGF, HappyCow) and save its URL in');
  console.error('travel_master.xlsx → fact_sources, or remove the claim. Search summaries and sheet notes are not sources.');
  process.exit(1);
}
