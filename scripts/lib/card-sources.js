/**
 * Restaurant-card sourcing checks (Kelly, 2026-12-26).
 *
 * Rule (AGENTS.md → "Every researched fact needs a source someone actually
 * opened"): every "Traveler recommended" restaurant card must match a row in
 * travel_master.xlsx whose `fact_sources` holds at least one URL of a page that
 * was actually opened (venue site, Atly, archived FMGF, HappyCow, ...).
 * Search-engine result pages don't count, and neither do the sheet's own
 * `notes` — many of those were written by an agent at build time.
 *
 * Used by scripts/validate-city-page.js (full-page check) and
 * scripts/check-card-sources.js (pre-commit: only new or changed cards).
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const SHEET = path.join(repoRoot, 'travel_master.xlsx');

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', mdash: '—', ndash: '–', eacute: 'é', egrave: 'è', aacute: 'á', uacute: 'ú', iacute: 'í', oacute: 'ó', auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', acirc: 'â', ecirc: 'ê', ccedil: 'ç', ntilde: 'ñ', aring: 'å', oslash: 'ø', aelig: 'æ', agrave: 'à', igrave: 'ì', ograve: 'ò', ugrave: 'ù', iuml: 'ï', euml: 'ë', ocirc: 'ô', icirc: 'î', ucirc: 'û', atilde: 'ã', otilde: 'õ', Eacute: 'É', Aring: 'Å', Oslash: 'Ø', AElig: 'Æ', eth: 'ð', thorn: 'þ', yacute: 'ý' };
function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => (n in NAMED ? NAMED[n] : m));
}
const plain = (s) => decode(String(s)).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/&/g, ' and ');
const norm = (s) => plain(s).replace(/[^a-z0-9]/g, '');
const STOP = new Set(['the', 'and', 'restaurant', 'cafe', 'bar']);
const tokens = (s) => plain(s).split(/[^a-z0-9]+/).filter((t) => t.length > 2 && !STOP.has(t));

let cachedRows;
function loadSheet() {
  if (cachedRows !== undefined) return cachedRows;
  if (!fs.existsSync(SHEET)) return (cachedRows = null);
  const X = require('xlsx');
  cachedRows = X.utils.sheet_to_json(X.readFile(SHEET).Sheets.places, { defval: '' });
  return cachedRows;
}

/** Restaurant cards from a city page's HTML. */
function parseCards(html) {
  const sec = html.match(/<section class="restaurants"[\s\S]*?<\/section>/);
  if (!sec) return [];
  return sec[0]
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .split(/(?=<div class="restaurant-card[" ])/)
    .filter((b) => /restaurant-source-(visited|researched)/.test(b))
    .map((block) => {
      const name = decode(((block.match(/class="restaurant-name"[^>]*>([^<]+)/) || [])[1] || '').trim());
      const text = block.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return { name, visited: /restaurant-source-visited/.test(block), closed: /restaurant-tag-closed/.test(block), text };
    });
}

const SEARCH_ENGINE = /(google\.[a-z.]+\/search|bing\.com\/search|duckduckgo\.com\/\?|search\.yahoo\.)/i;
/** URLs in a fact_sources cell that count as opened pages. */
function realSources(cell) {
  return (String(cell).match(/https?:\/\/[^\s;|"')]+/g) || []).filter((u) => !SEARCH_ENGINE.test(u));
}

/** Sheet row for a card: same country, name match, same city preferred. */
function findRow(rows, countrySlug, citySlug, name) {
  const c = norm(countrySlug), n = norm(name), city = norm(citySlug);
  const inCountry = rows.filter((r) => norm(r.country) === c);
  let m = inCountry.filter((r) => norm(r.place_name) === n);
  if (!m.length) m = inCountry.filter((r) => { const p = norm(r.place_name); return p.length >= 5 && n.length >= 5 && (p.includes(n) || n.includes(p)); });
  if (!m.length) {
    const want = tokens(name);
    if (want.length) m = inCountry.filter((r) => { const have = new Set(tokens(r.place_name)); return want.every((t) => have.has(t)); });
  }
  if (m.length > 1) {
    const sameCity = m.filter((r) => { const rc = norm(r.city); return rc && (city.includes(rc) || rc.includes(city)); });
    if (sameCity.length) m = sameCity;
  }
  return m[0] || null;
}

/**
 * Problems for the researched cards of one page.
 * @param {string} pagePath  countries/<country>/<city>.html (absolute or repo-relative)
 * @param {string} html
 * @param {(card)=>boolean} [only]  restrict to some cards (pre-commit: changed ones)
 * @returns {{problems: string[], skipped: string|null}}
 */
function checkPage(pagePath, html, only) {
  const rows = loadSheet();
  if (!rows) return { problems: [], skipped: 'travel_master.xlsx not found — card sourcing not checked' };
  const rel = path.relative(repoRoot, path.resolve(repoRoot, pagePath)).split(path.sep);
  const countrySlug = rel[1], citySlug = path.basename(rel[2] || '', '.html');
  const problems = [];
  for (const card of parseCards(html)) {
    if (card.visited) continue;
    if (only && !only(card)) continue;
    const row = findRow(rows, countrySlug, citySlug, card.name);
    if (!row) { problems.push(`"${card.name}": researched card has no row in travel_master.xlsx`); continue; }
    if (!realSources(row.fact_sources).length) problems.push(`"${card.name}": researched card has no opened-page URL in fact_sources (sheet row "${row.place_name}")`);
  }
  return { problems, skipped: null };
}

module.exports = { checkPage, parseCards, loadSheet, findRow, realSources, norm, decode };
