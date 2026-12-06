#!/usr/bin/env node
// Tells Bing (and other IndexNow search engines: Yandex, Seznam, Naver) which pages
// changed, so they recrawl right away instead of waiting. ChatGPT search leans on Bing.
// Google does not use IndexNow — it reads sitemap.xml as before.
//
// Run AFTER `git push` and after GitHub Pages has deployed (the key file must be live):
//   node scripts/indexnow-submit.js                 # pages changed in the last commit
//   node scripts/indexnow-submit.js --since 9c2c2d6 # pages changed since a commit
//   node scripts/indexnow-submit.js --all           # every page in sitemap.xml
//   node scripts/indexnow-submit.js countries/germany/munich.html  # specific files
//   add --dry-run to any of these to list the URLs without sending.
//
// Only URLs listed in sitemap.xml are sent, so noindex/private pages never go out.
// The key file <KEY>.txt at the repo root proves we own the site — don't delete it.

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const HOST = 'gfgoneglobal.com';
const SITE = `https://${HOST}`;
const KEY = 'f37ae35e752b94b159324badd5e58cb4';
const KEY_URL = `${SITE}/${KEY}.txt`;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const all = args.includes('--all');
const sinceIdx = args.indexOf('--since');
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null;
const files = args.filter((a, i) => !a.startsWith('--') && !(sinceIdx >= 0 && i === sinceIdx + 1));

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
const inSitemap = new Set(sitemapUrls);

function fileToUrl(f) {
  f = f.replace(/^\.?\//, '');
  if (!f.endsWith('.html')) return null;
  if (f === 'index.html') return `${SITE}/`;
  return `${SITE}/${f.replace(/\/index\.html$/, '').replace(/\.html$/, '')}`;
}

let candidates;
if (all) {
  candidates = sitemapUrls;
} else {
  let changed = files;
  if (!changed.length) {
    const range = since ? `${since}..HEAD` : 'HEAD~1..HEAD';
    changed = execSync(`git diff --name-only --diff-filter=AM ${range}`, { cwd: ROOT, encoding: 'utf8' })
      .split('\n').filter(Boolean);
  }
  candidates = changed.map(fileToUrl).filter(Boolean);
}

const urls = [...new Set(candidates)].filter(u => inSitemap.has(u));
const skipped = candidates.filter(u => !inSitemap.has(u));
if (skipped.length) console.log(`Skipping ${skipped.length} URL(s) not in sitemap.xml:\n  ${skipped.join('\n  ')}`);
if (!urls.length) { console.log('No sitemap pages to submit.'); process.exit(0); }

console.log(`${urls.length} URL(s):\n  ${urls.join('\n  ')}`);
if (dryRun) { console.log('Dry run — nothing sent.'); process.exit(0); }

(async () => {
  const keyRes = await fetch(KEY_URL, { cache: 'no-store' });
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : '';
  if (keyBody !== KEY) {
    console.error(`Key file not live at ${KEY_URL} (HTTP ${keyRes.status}). Push and wait for GitHub Pages to deploy, then rerun.`);
    process.exit(1);
  }
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList: urls }),
  });
  const meaning = { 200: 'OK', 202: 'Accepted (key check pending)', 400: 'Bad request', 403: 'Key not valid', 422: 'URLs do not match host/key', 429: 'Too many requests' };
  console.log(`IndexNow: HTTP ${res.status} ${meaning[res.status] || ''}`);
  if (res.status >= 300) { console.log(await res.text()); process.exit(1); }
})();
