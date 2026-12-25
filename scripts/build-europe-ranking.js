#!/usr/bin/env node
/**
 * Builds best-gluten-free-cities-europe.html — the "Best Gluten-Free Cities in
 * Europe" roundup — entirely from the live city guides under countries/.
 *
 * Every number on the page (score, open restaurant count, visited count,
 * 100% GF count, top picks, visit dates) is read from the guide HTML at build
 * time, so the roundup can never drift from the guides. Re-run after any
 * score/restaurant change to a European guide:
 *
 *   PATH=/opt/homebrew/bin:$PATH node scripts/build-europe-ranking.js
 *
 * Spec: specs/best-gf-cities-europe.md (Moose, approved by Kelly 2026-12-06).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'best-gluten-free-cities-europe.html');
const SITE = 'https://gfgoneglobal.com';
const HERO = 'photos/scotland/edinburgh/edinburgh-castle/IMG_9439-wide.jpg';
const DATE_PUBLISHED = '2026-12-06';
const DATE_MODIFIED = process.env.DATE_MODIFIED || new Date().toLocaleDateString('en-CA');

const COUNTRIES = {
  austria: 'Austria', 'czech-republic': 'Czech Republic', england: 'England', finland: 'Finland',
  france: 'France', germany: 'Germany', hungary: 'Hungary', ireland: 'Ireland', italy: 'Italy',
  liechtenstein: 'Liechtenstein', netherlands: 'Netherlands', norway: 'Norway', scotland: 'Scotland',
  slovakia: 'Slovakia', slovenia: 'Slovenia', spain: 'Spain', sweden: 'Sweden', switzerland: 'Switzerland',
};
// Guide H1s that aren't in display case
const NAME_FIX = { AMSTERDAM: 'Amsterdam', NIJMEGEN: 'Nijmegen' };
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', middot: '·' };
const ACCENT = { acute: '\u0301', grave: '\u0300', circ: '\u0302', uml: '\u0308', tilde: '\u0303', ring: '\u030A', cedil: '\u0327' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  if (NAMED[e]) return NAMED[e];
  const m = e.match(/^([a-zA-Z])(acute|grave|circ|uml|tilde|ring|cedil)$/);
  if (m) return (m[1] + ACCENT[m[2]]).normalize('NFC');
  if (e === 'szlig') return 'ß'; if (e === 'oslash') return 'ø'; if (e === 'Oslash') return 'Ø'; if (e === 'aelig') return 'æ'; if (e === 'AElig') return 'Æ';
  throw new Error('Unknown HTML entity &' + e + ';');
});
const strip = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parseGuide(country, file) {
  const html = fs.readFileSync(path.join(ROOT, 'countries', country, file), 'utf8');
  const m = (re) => { const r = html.match(re); return r ? r[1] : null; };
  const slug = file.replace(/\.html$/, '');
  let name = strip(m(/<h1[^>]*>([\s\S]*?)<\/h1>/) || slug);
  name = NAME_FIX[name] || name;
  const score = parseInt(m(/gf-score-total-num">\s*(\d+)/), 10);
  const verdict = (strip(m(/gf-guide-difficulty[^"]*"><span class="gf-dot"><\/span>([^<]+)/) || '').match(/^[A-Za-z ]+?(?=\s*(?:—|\(|$))/) || [''])[0].trim();
  // Ranges and repeat visits ("August-September 2024 and April 2026"): use the last month named.
  const visitedRaw = m(/Visited ([^"<.]*?\d{4})(?=[."<])/);
  const visited = visitedRaw ? (visitedRaw.match(/[A-Z][a-z]+ \d{4}/g) || [null]).pop() : null;

  // Restaurant cards: split on the card container (not -inner / -content)
  const parts = html.split(/<div class="restaurant-card(?: [^"]*)?"[^>]*>/).slice(1);
  const cards = parts.map((p, i) => {
    const nm = strip((p.match(/<(h3|div|span) class="restaurant-name"[^>]*>([\s\S]*?)<\/\1>/) || [, , ''])[2]);
    if (!nm) throw new Error('Unnamed restaurant card in ' + country + '/' + file);
    const closed = /restaurant-tag-closed">/.test(p);
    const fullGF = /restaurant-tag-gf">100% GF</.test(p);
    const went = /restaurant-source-visited/.test(p);
    const pips = p.match(/class="restaurant-gf-pips">([\s\S]*?)<\/div>/) || p.match(/data-gf="[01]+" class="restaurant-gf-pips">([\s\S]*?)<\/div>/);
    let gf = null;
    const dg = p.match(/data-gf="([01]+)"/);
    if (dg) gf = dg[1].split('').filter((c) => c === '1').length;
    else if (pips) gf = (pips[1].match(/is-filled/g) || []).length;
    return { name: nm, closed, fullGF, went, gf, order: i };
  });
  const open = cards.filter((c) => !c.closed);
  const top = open.filter((c) => c.gf != null)
    .sort((a, b) => b.gf - a.gf || (b.fullGF - a.fullGF) || a.order - b.order)
    .slice(0, 2);
  return {
    country, countryName: COUNTRIES[country], slug, name, score, verdict, visited,
    open: open.length, closed: cards.length - open.length,
    went: open.filter((c) => c.went).length,
    fullGF: open.filter((c) => c.fullGF).length,
    top, url: `countries/${country}/${slug}`,
  };
}

const cities = [];
for (const c of Object.keys(COUNTRIES)) {
  const dir = path.join(ROOT, 'countries', c);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.html'))) cities.push(parseGuide(c, f));
}
for (const c of cities) {
  if (!Number.isFinite(c.score)) throw new Error(`No score found in ${c.url}`);
  if (!c.visited) throw new Error(`No visit date found in ${c.url}`);
}
cities.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

// ── Derived data ──────────────────────────────────────────────────────────
const tiers = [];
for (const c of cities) {
  let t = tiers.find((t) => t.score === c.score);
  if (!t) tiers.push((t = { score: c.score, cities: [] }));
  t.cities.push(c);
}
const verdictFor = (score) => (score >= 7 ? 'Easy' : score >= 5 ? 'Moderate' : score >= 3 ? 'Difficult' : 'Very Difficult');
const verdictClass = { Easy: 'v-easy', Moderate: 'v-moderate', Difficult: 'v-difficult', 'Very Difficult': 'v-very-difficult' };

const bestByCountry = Object.keys(COUNTRIES).map((k) => {
  const list = cities.filter((c) => c.country === k);
  if (!list.length) return null;
  const max = Math.max(...list.map((c) => c.score));
  return { country: COUNTRIES[k], score: max, best: list.filter((c) => c.score === max), total: list.length };
}).filter(Boolean).sort((a, b) => a.country.localeCompare(b.country));

const joinNames = (arr) => arr.length <= 1 ? arr.join('') : arr.length === 2 ? `${arr[0]} and ${arr[1]}` : `${arr.slice(0, -1).join(', ')}, and ${arr[arr.length - 1]}`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const visitKey = (v) => { const [mo, y] = v.split(' '); return +y * 12 + MONTHS.indexOf(mo); };

function oneLiner(c) {
  if (c.open === 0) return 'The guide doesn’t rate any restaurants here.';
  const bits = [];
  if (c.fullGF > 0) bits.push(`${c.fullGF === c.open && c.open > 1 ? 'All' : c.fullGF} ${c.fullGF === 1 ? 'is' : 'are'} 100% gluten-free.`);
  if (c.top.length) {
    const label = c.open === 1 ? 'Rated' : 'Top rated';
    const names = joinNames(c.top.map((t) => t.name));
    bits.push(`${label}: ${names}${/[.!?…]$/.test(names) ? '' : '.'}`);
  }
  return bits.join(' ');
}
function countLine(c) {
  if (c.open === 0) return 'No rated restaurants';
  const r = plural(c.open, 'restaurant', 'restaurants');
  const went = c.went === 0 ? 'all researched' : c.went === c.open ? (c.open === 1 ? 'I went there' : 'I went to all of them') : `I went to ${c.went}`;
  return `${r}, ${went}`;
}

// ── FAQ (answers built from the data) ────────────────────────────────────
const top = tiers[0];
const topCity = top.cities[0];
const germany = bestByCountry.find((b) => b.country === 'Germany');
const italyCities = cities.filter((c) => c.country === 'italy');
const visits = cities.map((c) => c.visited).sort((a, b) => visitKey(a) - visitKey(b));
const earliest = cities.find((c) => c.visited === visits[0]);
const latest = cities.filter((c) => c.visited === visits[visits.length - 1]);
const latestCountry = [...new Set(latest.map((c) => c.countryName))];

const faqs = [
  {
    q: 'What is the best city in Europe for celiacs?',
    a: top.cities.length === 1
      ? `${topCity.name}. It's the only European city I've scored ${top.score}/10, and its guide rates ${plural(topCity.open, 'open restaurant', 'open restaurants')}${topCity.fullGF ? `, ${topCity.fullGF} of them 100% gluten-free` : ''}.`
      : `${joinNames(top.cities.map((c) => c.name))}, all at ${top.score}/10.`,
    links: top.cities.map((c) => c),
  },
  {
    q: 'What is the best city in Germany for gluten-free travel?',
    a: `${joinNames(germany.best.map((c) => c.name))}, at ${germany.score}/10. ${germany.total > germany.best.length ? `I've scored ${germany.total} German cities in all; ${joinNames(cities.filter((c) => c.country === 'germany' && c.score < germany.score).slice(0, 6).map((c) => `${c.name} (${c.score})`))} round out the list.` : ''}`.trim(),
    links: germany.best,
  },
  {
    q: 'Is Italy hard for gluten-free travel?',
    a: `Not in my experience. ${joinNames(italyCities.map((c) => `${c.name} scored ${c.score}/10`))}, which puts Italy near the top of this list.`,
    links: italyCities,
  },
  {
    q: 'How are the cities scored?',
    a: 'Every city gets the same five categories, each scored 0 to 2: dedicated GF restaurants, menu labeling, staff knowledge and safety, density of GF dining, and grocery availability. That adds up to a score out of 10. The full rubric is on the scoring page.',
    links: [{ name: 'How things are scored', url: 'gf-scoring' }],
  },
  {
    q: 'When did you visit these cities?',
    a: `Each guide shows its own visit date. The trips on this list run from ${earliest.visited} (${earliest.name}) to ${latest[0].visited} (${joinNames(latestCountry)}). Every score is from a trip I actually took.`,
    links: [],
  },
];

// ── HTML ─────────────────────────────────────────────────────────────────
const nCities = cities.length;
const nCountries = new Set(cities.map((c) => c.country)).size;
const updated = (() => { const [y, mo] = DATE_MODIFIED.split('-'); return `${MONTHS[+mo - 1]} ${y}`; })();
const title = 'Best Gluten-Free Cities in Europe | Ranked by a Celiac';
const desc = `${nCities} European cities I've visited, ranked by the same first-hand gluten-free score out of 10. ${topCity.name} tops the list at ${topCity.score}/10.`;

const tierHTML = tiers.map((t) => {
  const v = verdictFor(t.score);
  const rows = t.cities.map((c) => `
          <li class="city">
            <a class="city-link" href="${c.url}">
              <span class="city-head">
                <span class="city-name">${esc(c.name)}</span>
                <span class="city-country">${esc(c.countryName)}</span>
              </span>
              <span class="city-count">${esc(countLine(c))}</span>
              <span class="city-line">${esc(oneLiner(c))}</span>
            </a>
          </li>`).join('');
  return `
      <section class="tier" aria-labelledby="tier-${t.score}">
        <div class="tier-mark">
          <h3 class="tier-num" id="tier-${t.score}"><span class="visually-hidden">Score </span>${t.score}<span class="tier-of">/10</span></h3>
          <span class="verdict ${verdictClass[v]}"><span class="verdict-dot"></span>${v}</span>
        </div>
        <ol class="tier-list">${rows}
        </ol>
      </section>`;
}).join('');

const bestHTML = bestByCountry.map((b) => `
          <tr>
            <th scope="row">${esc(b.country)}</th>
            <td>${b.best.map((c) => `<a href="${c.url}">${esc(c.name)}</a>`).join(', ')}</td>
            <td class="num">${b.score}/10</td>
          </tr>`).join('');

const faqHTML = faqs.map((f, i) => `
        <details class="faq"${i === 0 ? ' open' : ''}>
          <summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary>
          <div class="faq-a"><p>${esc(f.a)}${f.links.length ? ` ${f.links.map((l) => `<a href="${l.url}">${esc(l.name === 'How things are scored' ? 'See how things are scored' : `Read the ${l.name} guide`)}</a>`).join(' · ')}` : ''}</p></div>
        </details>`).join('');

const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'The Best Gluten-Free Cities in Europe, Ranked by a Celiac',
      description: desc,
      image: `${SITE}/${HERO}`,
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
      author: { '@type': 'Person', name: 'GF Gone Global' },
      publisher: { '@type': 'Organization', name: 'GF Gone Global' },
      mainEntityOfPage: `${SITE}/best-gluten-free-cities-europe`,
    },
    {
      '@type': 'ItemList',
      name: 'Best gluten-free cities in Europe',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: nCities,
      itemListElement: cities.map((c, i) => ({
        '@type': 'ListItem', position: i + 1, name: `${c.name}, ${c.countryName} (${c.score}/10)`, url: `${SITE}/${c.url}`,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

const scoringNote = `Within each score, cities are listed alphabetically.`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <!-- GENERATED by scripts/build-europe-ranking.js from the live city guides. Do not hand-edit; re-run the script. -->
  <!-- Old .html URLs → clean URL (GitHub Pages can't do server redirects). Runs before analytics and carries the original referrer (e.g. google.com) across the redirect so GA credits the right source. -->
  <script>(function(l){var s;try{s=window.sessionStorage;}catch(e){}if(/(^|\\.)gfgoneglobal\\.com$/.test(l.hostname)&&/\\.html$/.test(l.pathname)){try{s.setItem('gfg_ref',document.referrer);}catch(e){}l.replace(l.pathname.replace(/\\/index\\.html$/,'/').replace(/\\.html$/,'')+l.search+l.hash);return;}try{var r=s.getItem('gfg_ref');if(r!==null){s.removeItem('gfg_ref');window.gfgRef=r;}}catch(e){}})(location);</script>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="canonical" href="${SITE}/best-gluten-free-cities-europe">
  <meta property="og:site_name" content="GF Gone Global">
  <meta property="og:type" content="article">
  <meta property="og:title" content="The Best Gluten-Free Cities in Europe, Ranked by a Celiac">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${SITE}/best-gluten-free-cities-europe">
  <meta property="og:image" content="${SITE}/${HERO}">
  <meta property="og:image:width" content="1600">
  <meta property="og:image:height" content="900">
  <meta property="og:image:alt" content="Edinburgh Castle on its rock under a cloudy sky">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="description" content="${esc(desc)}">
  <title>${esc(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
  </script>
  <style>
    :root {
      --cream: #FFFFFF; --slate: #C8717A; --slate-deep: #A9545E; --slate-bg: #FBF0F1; --rose: #B8907A;
      --ink: #2A2018; --ink-mid: #5A5048; --ink-light: #8A8070; --line: rgba(42, 32, 24, 0.08); --line-soft: rgba(42, 32, 24, 0.05);
      --s1: 0.5rem; --s2: 1rem; --s3: 1.5rem; --s4: 2.5rem; --s5: 4rem; --s6: 6rem;
      --spring: cubic-bezier(0.16, 1, 0.3, 1);
      --shadow-float: 0 1px 2px rgba(120, 60, 70, 0.04), 0 8px 24px -12px rgba(120, 60, 70, 0.18);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: var(--cream); color: var(--ink); font-family: 'Jost', sans-serif; font-weight: 300; line-height: 1.7; padding-top: 52px; }
    body::before { content: ''; position: fixed; inset: 0; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E"); pointer-events: none; z-index: 100; opacity: 0.6; }
    a { color: inherit; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

    /* ─── Nav (site standard) ───────────────────────────── */
    .site-nav { position: fixed; top: 0; left: 0; right: 0; height: 52px; background: var(--cream); border-bottom: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; padding: 0 2.5rem; z-index: 300; }
    .nav-home { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.85rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink); text-decoration: none; transition: color 0.2s ease; }
    .nav-links { display: flex; align-items: center; gap: 2rem; }
    .nav-link { font-family: 'Jost', sans-serif; font-size: 0.68rem; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-mid); text-decoration: none; transition: color 0.2s ease; }
    .nav-home:hover, .nav-link:hover { color: var(--slate); }
    .nav-home:focus-visible, .nav-link:focus-visible { outline: 1.5px solid var(--slate); outline-offset: 4px; border-radius: 2px; }
    .nav-home:active, .nav-link:active { opacity: 0.6; }

    /* ─── Hero ──────────────────────────────────────────── */
    .hero { position: relative; display: flex; align-items: flex-end; min-height: min(68vh, 620px); overflow: hidden; background: #3a3530; }
    .hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 40%; }
    .hero::before { content: ''; position: absolute; inset: 0; background: var(--slate); mix-blend-mode: multiply; opacity: 0.22; z-index: 1; }
    .hero::after { content: ''; position: absolute; inset: 0; z-index: 2;
      background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0) 75%),
                  radial-gradient(ellipse at 15% 100%, rgba(42,32,24,0.35), transparent 60%); }
    .hero-inner { position: relative; z-index: 3; width: 100%; max-width: 1040px; margin: 0 auto; padding: var(--s5) 2.5rem var(--s5); color: #fff;
      opacity: 0; transform: translateY(14px); animation: rise 1s var(--spring) 0.15s forwards; }
    .hero h1 { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(2.4rem, 6vw, 4.4rem); line-height: 1.02; letter-spacing: -0.03em; max-width: 17ch; text-wrap: balance; }
    .hero-sub { margin-top: var(--s2); font-size: 0.95rem; letter-spacing: 0.01em; color: rgba(255,255,255,0.86); max-width: 46ch; }
    .hero-credit { position: absolute; z-index: 3; right: 1rem; bottom: 0.7rem; font-size: 0.62rem; letter-spacing: 0.04em; color: rgba(255,255,255,0.7); }

    /* ─── Layout ────────────────────────────────────────── */
    .wrap { max-width: 1040px; margin: 0 auto; padding: 0 2.5rem; }
    .prose { max-width: 640px; }
    .intro { padding: var(--s5) 0 var(--s4); }
    .intro p { font-family: 'Cormorant Garamond', serif; font-size: 1.22rem; line-height: 1.75; color: var(--ink-mid); }
    .intro p + p { margin-top: var(--s2); }
    .intro a, .faq-a a, .close a, .meta-line a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--slate); transition: color 0.2s ease; }
    .intro a:hover, .faq-a a:hover, .close a:hover, .meta-line a:hover { color: var(--slate-deep); }
    .intro a:focus-visible, .faq-a a:focus-visible, .close a:focus-visible, .meta-line a:focus-visible, .best a:focus-visible { outline: 1.5px solid var(--slate); outline-offset: 3px; border-radius: 2px; }
    .intro a:active, .faq-a a:active, .close a:active, .best a:active { opacity: 0.6; }
    .meta-line { font-size: 0.78rem; color: var(--ink-light); margin-top: var(--s3); }

    .block { padding: var(--s5) 0; border-top: 1px solid var(--line); }
    .block-title { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.7rem, 3.2vw, 2.3rem); letter-spacing: -0.02em; line-height: 1.1; margin-bottom: var(--s1); }
    .block-desc { font-size: 0.9rem; color: var(--ink-mid); max-width: 60ch; margin-bottom: var(--s4); }

    /* ─── The score ladder ──────────────────────────────── */
    .ladder { border-top: 1px solid var(--line); }
    .tier { display: grid; grid-template-columns: 11rem 1fr; gap: var(--s4); padding: var(--s4) 0; border-bottom: 1px solid var(--line); }
    .tier-mark { position: sticky; top: calc(52px + var(--s3)); align-self: start; }
    .tier-num { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(4.2rem, 8vw, 6.5rem); line-height: 0.85; letter-spacing: -0.04em; color: var(--ink); font-variant-numeric: lining-nums; }
    .tier-of { font-size: 0.3em; letter-spacing: 0; color: var(--ink-light); margin-left: 0.15em; }
    .verdict { display: inline-flex; align-items: center; gap: 0.4rem; margin-top: var(--s2); padding: 0.2rem 0.7rem 0.2rem 0.5rem; border-radius: 100px; font-size: 0.72rem; font-weight: 400; letter-spacing: 0.04em; }
    .verdict-dot { width: 6px; height: 6px; border-radius: 50%; }
    .v-easy { background: rgba(76,140,80,0.08); color: #3d6e40; } .v-easy .verdict-dot { background: #4c8c50; }
    .v-moderate { background: rgba(180,140,60,0.1); color: #7a6228; } .v-moderate .verdict-dot { background: #b48c3c; }
    .v-difficult { background: rgba(180,70,60,0.08); color: #8a3a30; } .v-difficult .verdict-dot { background: #b4463c; }
    .v-very-difficult { background: rgba(160,50,40,0.08); color: #7a2a20; } .v-very-difficult .verdict-dot { background: #a03228; }

    .tier-list { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--s4); }
    .tier:first-of-type .tier-list { grid-template-columns: 1fr; }
    .city { border-top: 1px solid var(--line-soft); }
    .tier-list .city:nth-child(-n+2) { border-top: none; }
    .tier:first-of-type .city { border-top: none; }
    .city-link { position: relative; display: block; padding: var(--s2) 0 var(--s2) var(--s2); margin-left: calc(var(--s2) * -1); text-decoration: none; color: var(--ink); border-radius: 6px; }
    .city-link::before { content: ''; position: absolute; inset: 0; border-radius: 6px; background: var(--slate-bg); box-shadow: var(--shadow-float); opacity: 0; transform: scale(0.98); transition: opacity 0.25s ease, transform 0.35s var(--spring); z-index: -1; }
    .city-link:hover::before { opacity: 1; transform: scale(1); }
    .city-link:focus-visible { outline: 1.5px solid var(--slate); outline-offset: 2px; }
    .city-link:active::before { opacity: 0.7; transform: scale(0.99); }
    .city-head { display: flex; align-items: baseline; gap: 0.6rem; flex-wrap: wrap; }
    .city-name { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.5rem; line-height: 1.2; letter-spacing: -0.01em; }
    .city-link:hover .city-name { color: var(--slate-deep); }
    .city-country { font-size: 0.78rem; color: var(--ink-light); }
    .city-count { display: block; font-size: 0.82rem; font-weight: 400; color: var(--ink-mid); margin-top: 0.15rem; }
    .city-line { display: block; font-size: 0.85rem; color: var(--ink-mid); line-height: 1.55; margin-top: 0.3rem; max-width: 46ch; }
    .tier:first-of-type .city-name { font-size: 2.1rem; }
    .tier:first-of-type .city-line { font-size: 0.95rem; }

    /* ─── Best in each country ──────────────────────────── */
    .best { width: 100%; max-width: 720px; border-collapse: collapse; font-size: 0.9rem; }
    .best th, .best td { text-align: left; padding: 0.7rem 0; border-bottom: 1px solid var(--line-soft); vertical-align: baseline; }
    .best thead th { font-size: 0.75rem; font-weight: 400; color: var(--ink-light); border-bottom: 1px solid var(--line); padding-top: 0; }
    .best tbody th { font-weight: 400; color: var(--ink); width: 34%; padding-right: var(--s2); }
    .best td a { color: var(--ink); text-decoration: none; border-bottom: 1px solid rgba(200,113,122,0.45); transition: color 0.2s ease; }
    .best td a:hover { color: var(--slate-deep); border-color: var(--slate); }
    .best thead .num { font-family: 'Jost', sans-serif; font-size: 0.75rem; }
    .best .num { text-align: right; font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-variant-numeric: tabular-nums; white-space: nowrap; }

    /* ─── FAQ ───────────────────────────────────────────── */
    .faqs { max-width: 720px; border-top: 1px solid var(--line); }
    .faq { border-bottom: 1px solid var(--line); }
    .faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: var(--s2); padding: 1.1rem 0; font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 400; line-height: 1.3; transition: color 0.2s ease; }
    .faq summary::-webkit-details-marker { display: none; }
    .faq summary:hover { color: var(--slate-deep); }
    .faq summary:focus-visible { outline: 1.5px solid var(--slate); outline-offset: 3px; border-radius: 2px; }
    .faq summary:active { opacity: 0.7; }
    .faq-icon { position: relative; flex-shrink: 0; width: 12px; height: 12px; }
    .faq-icon::before, .faq-icon::after { content: ''; position: absolute; left: 0; top: 50%; width: 12px; height: 1px; background: var(--slate); transition: transform 0.35s var(--spring); }
    .faq-icon::after { transform: rotate(90deg); }
    .faq[open] .faq-icon::after { transform: rotate(0deg); }
    .faq-a { padding: 0 0 var(--s3); font-size: 0.95rem; color: var(--ink-mid); max-width: 62ch; }

    /* ─── Close ─────────────────────────────────────────── */
    .close { padding-bottom: var(--s6); }
    .trip-links { list-style: none; margin-top: var(--s3); display: grid; gap: var(--s2); max-width: 720px; }
    .trip-link { display: block; padding: var(--s3); border-radius: 8px; background: var(--slate-bg); text-decoration: none; color: var(--ink); box-shadow: 0 1px 2px rgba(120,60,70,0.04); transition: transform 0.35s var(--spring), box-shadow 0.35s var(--spring); }
    .trip-link:hover { transform: translateY(-2px); box-shadow: var(--shadow-float); }
    .trip-link:focus-visible { outline: 1.5px solid var(--slate); outline-offset: 3px; }
    .trip-link:active { transform: translateY(0); }
    .trip-title { display: block; font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; line-height: 1.25; }
    .trip-desc { display: block; font-size: 0.85rem; color: var(--ink-mid); margin-top: 0.2rem; }
    .close .all-trips { display: inline-block; margin-top: var(--s3); font-size: 0.9rem; }

    /* ─── Footer ────────────────────────────────────────── */
    .site-footer { padding: 2rem 1.2rem 2.5rem; text-align: center; border-top: 1px solid var(--line); }
    .site-footer-link { font-size: 0.68rem; font-weight: 400; letter-spacing: 0.08em; color: var(--ink-light); text-decoration: none; border-bottom: 1px solid rgba(154,144,122,0.4); padding-bottom: 1px; transition: color 0.2s ease; }
    .site-footer-link:hover { color: var(--slate); border-color: var(--slate); }
    .site-footer-link:focus-visible { outline: 1.5px solid var(--slate); outline-offset: 3px; border-radius: 2px; }
    .site-footer-link:active { opacity: 0.6; }

    @keyframes rise { to { opacity: 1; transform: translateY(0); } }
    @media (prefers-reduced-motion: reduce) {
      .hero-inner { animation: none; opacity: 1; transform: none; }
      .city-link::before, .trip-link, .faq-icon::before, .faq-icon::after { transition: none; }
    }

    /* ─── Responsive ────────────────────────────────────── */
    @media (max-width: 860px) {
      .tier { grid-template-columns: 1fr; gap: var(--s2); padding: var(--s3) 0; }
      .tier-mark { position: static; display: flex; align-items: center; gap: var(--s2); }
      .verdict { margin-top: 0; }
      .tier-num { font-size: 3.6rem; }
      .tier-list { grid-template-columns: 1fr; }
      .tier-list .city:nth-child(2) { border-top: 1px solid var(--line-soft); }
    }
    @media (max-width: 600px) {
      .site-nav { padding: 0 1rem; }
      .wrap, .hero-inner { padding-left: 1rem; padding-right: 1rem; }
      .hero-inner { padding-bottom: var(--s4); }
      .intro { padding-top: var(--s4); }
      .block { padding: var(--s4) 0; }
      .tier:first-of-type .city-name { font-size: 1.8rem; }
      .city-link { padding-left: var(--s1); margin-left: calc(var(--s1) * -1); }
    }
    @media (max-width: 480px) {
      .nav-links { gap: 0.8rem; }
      .nav-home { font-size: 0.72rem; letter-spacing: 0.1em; }
      .nav-link { font-size: 0.56rem; letter-spacing: 0.1em; }
    }
  </style>

  <!-- Google Analytics (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-J5LD1HTY75"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-J5LD1HTY75', window.gfgRef != null ? { page_referrer: window.gfgRef } : {});
    document.addEventListener('DOMContentLoaded', function() {
      var scrollMarks = { 25: false, 50: false, 75: false, 100: false }, ticking = false;
      window.addEventListener('scroll', function() {
        if (ticking) return; ticking = true;
        window.requestAnimationFrame(function() {
          var pct = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
          [25, 50, 75, 100].forEach(function(m) { if (pct >= m && !scrollMarks[m]) { scrollMarks[m] = true; gtag('event', 'scroll_depth', { event_category: 'engagement', event_label: m + '%', page_title: document.title }); } });
          ticking = false;
        });
      });
      document.querySelectorAll('.city-link, .best a').forEach(function(a) {
        a.addEventListener('click', function() { gtag('event', 'city_click', { event_category: 'navigation', event_label: (a.querySelector('.city-name') || a).textContent.trim(), page_title: document.title }); });
      });
      document.querySelectorAll('.nav-link, .nav-home, .trip-link, .all-trips').forEach(function(a) {
        a.addEventListener('click', function() { gtag('event', 'internal_nav', { event_category: 'navigation', event_label: a.textContent.trim().slice(0, 80), link_url: a.href || '' }); });
      });
      [30, 60, 120, 300].forEach(function(s) { setTimeout(function() { if (!document.hidden) gtag('event', 'time_on_page', { event_category: 'engagement', event_label: s + 's', page_title: document.title }); }, s * 1000); });
    });
  </script>
</head>
<body>
  <nav class="site-nav">
    <a href="./" class="nav-home">GF Gone Global</a>
    <div class="nav-links">
      <a href="./" class="nav-link">Places</a>
      <a href="./itineraries/" class="nav-link">Plan a Trip</a>
      <a href="gf-scoring" class="nav-link">GF Scoring</a>
      <a href="about" class="nav-link">About Me</a>
    </div>
  </nav>

  <header class="hero">
    <img src="${HERO}" alt="Edinburgh Castle on its rock under a cloudy sky" width="1600" height="900" fetchpriority="high">
    <div class="hero-inner">
      <h1>The Best Gluten‑Free Cities in Europe, Ranked by a Celiac</h1>
      <p class="hero-sub">${nCities} cities across ${nCountries} countries, every one scored first-hand on the same scale.</p>
    </div>
  </header>

  <main>
    <div class="wrap">
      <div class="intro prose">
        <p>Every city on this list is one I've actually been to, and every one is scored on the same five-part rubric out of 10 (<a href="gf-scoring">here's how the scoring works</a>). The scores come from my own trips and the restaurants in each guide, not from directory listings.</p>
        <p>The restaurant counts are the open places each guide rates. "I went to" is how many of those I ate at myself; the rest are researched recommendations, and each guide marks which is which.</p>
        <p class="meta-line">Updated ${updated}. ${scoringNote}</p>
      </div>

      <section class="block" aria-labelledby="ranking">
        <h2 class="block-title" id="ranking">The ranking</h2>
        <p class="block-desc">Tap any city to open its full guide: restaurants, hotels, maps, and what to know before you go.</p>
        <div class="ladder">${tierHTML}
        </div>
      </section>

      <section class="block" aria-labelledby="by-country">
        <h2 class="block-title" id="by-country">Best city in each country</h2>
        <p class="block-desc">The top-scoring city I've visited in each country, from the same ranking. Ties are listed together.</p>
        <table class="best">
          <thead><tr><th scope="col">Country</th><th scope="col">City</th><th scope="col" class="num">Score</th></tr></thead>
          <tbody>${bestHTML}
          </tbody>
        </table>
      </section>

      <section class="block" aria-labelledby="faq">
        <h2 class="block-title" id="faq">Questions</h2>
        <div class="faqs">${faqHTML}
        </div>
      </section>

      <section class="block close" aria-labelledby="trips">
        <h2 class="block-title" id="trips">See the top cities on one trip</h2>
        <p class="block-desc">Several of these cities were stops on the same trip. These itineraries show how I strung them together, day by day.</p>
        <ul class="trip-links">
          <li><a class="trip-link" href="itineraries/scotland-2024-highlands-islands"><span class="trip-title">2 Weeks in Scotland</span><span class="trip-desc">Edinburgh, Glasgow, Inverness, Fort William, and Portree</span></a></li>
          <li><a class="trip-link" href="itineraries/austria-slovakia-hungary-liechtenstein-switzerland-2023"><span class="trip-title">12 Nights in Central Europe</span><span class="trip-desc">Austria, Slovakia, Hungary, Liechtenstein, and Switzerland</span></a></li>
        </ul>
        <a class="all-trips" href="itineraries/">See all itineraries</a>
      </section>
    </div>
  </main>

  <footer class="site-footer">
    <a href="privacy" class="site-footer-link">Privacy Policy</a>
  </footer>
</body>
</html>
`;

fs.writeFileSync(OUT, html);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${nCities} cities, ${nCountries} countries, ${tiers.length} tiers, dateModified ${DATE_MODIFIED}`);
for (const t of tiers) console.log(`  ${t.score}/10: ${t.cities.map((c) => `${c.name} (${c.open} open, went ${c.went}, ${c.fullGF}×100%)`).join(', ')}`);

// ─── "Where to go" scoreboard on the Plan a Trip hub (itineraries/index.html) ───
// Fills the block between the europe-top markers with the top of the ranking, so the
// hub never shows stale scores. Takes whole score tiers until at least 5 cities.
{
  const HUB = path.join(ROOT, 'itineraries', 'index.html');
  const START = '<!-- europe-top:start (generated by scripts/build-europe-ranking.js) -->';
  const END = '<!-- europe-top:end -->';
  let hub = fs.existsSync(HUB) ? fs.readFileSync(HUB, 'utf8') : '';
  if (hub.includes(START) && hub.includes(END)) {
    const shown = [];
    for (const t of tiers) { if (shown.length >= 5) break; shown.push(...t.cities); }
    const pips = (n) => Array.from({ length: 10 }, (_, i) => `<span class="pip${i < n ? ' is-on' : ''}"></span>`).join('');
    const rows = shown.map((c) => `          <li class="ranking-row">
            <span class="ranking-score" aria-label="${c.score} out of 10">${c.score}</span>
            <span class="ranking-city"><a href="../${c.url}">${c.name}</a><span class="ranking-country">${c.countryName}</span></span>
            <span class="ranking-pips" aria-hidden="true">${pips(c.score)}</span>
          </li>`).join('\n');
    const block = `${START}
      <div class="ranking">
        <div class="ranking-intro">
          <h3 class="ranking-title"><a href="../best-gluten-free-cities-europe" data-itin="The Best Gluten-Free Cities in Europe">The Best Gluten&#8209;Free Cities in Europe</a></h3>
          <p class="ranking-desc">Every European city I&rsquo;ve visited, ranked on the same first-hand gluten-free score, with a link to each city&rsquo;s full guide.</p>
          <a class="ranking-cta" href="../best-gluten-free-cities-europe" data-itin="The Best Gluten-Free Cities in Europe">See all ${nCities} cities</a>
        </div>
        <ol class="ranking-list" aria-label="Top of the ranking">
${rows}
        </ol>
      </div>
      ${END}`;
    hub = hub.slice(0, hub.indexOf(START)) + block + hub.slice(hub.indexOf(END) + END.length);
    fs.writeFileSync(HUB, hub);
    console.log(`Updated itineraries/index.html scoreboard: ${shown.map((c) => `${c.name} ${c.score}`).join(', ')}`);
  }
}
