// HTML builders for every carousel card type. Each takes a slide spec (from
// instagram/carousels/<slug>.json) and the render dims, and returns a full
// HTML document. Photo/map paths in specs are repo-relative; `abs()` turns
// them into file:// URLs.
//
// Card types: photo, text-restaurant, overview, map-end-card, explainer, packing,
// checklist, cta, photo-pair

const path = require('path');

const REPO_ROOT = path.join(__dirname, '..', '..', '..');
const abs = (p) => 'file://' + path.join(REPO_ROOT, p);

const FONTS = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">`;

const doc = (css, body) =>
  `<!DOCTYPE html><html><head><meta charset="UTF-8">${FONTS}<style>${css}</style></head><body>${body}</body></html>`;

function dotsHtml(score, dotClass) {
  return Array.from({ length: score.max }, (_, i) =>
    `<span class="${dotClass}${i < score.score ? ' filled' : ''}"></span>`
  ).join('');
}

// ─── photo: full-bleed photo, bottom scrim, label/title/subtitle/score ───
function photo(s, dims, pinterest) {
  const css = `
    :root { --slate-light: #D9979E; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${dims.w}px; height: ${dims.h}px; overflow: hidden; }
    .card { width: ${dims.w}px; height: ${dims.h}px; position: relative; }
    .card-bg { position: absolute; inset: 0; background-size: cover; }
    .scrim {
      position: absolute; left: 0; right: 0; bottom: 0; height: 56%;
      background: linear-gradient(to top,
        rgba(42,32,24,0.92) 0%, rgba(42,32,24,0.78) 22%,
        rgba(42,32,24,0.38) 50%, rgba(42,32,24,0) 100%);
    }
    .content { position: absolute; left: 0; right: 0; bottom: 0; padding: 2.3rem 2.1rem 2.5rem; z-index: 2; }
    .edition {
      display: inline-block; font-family: 'Jost', sans-serif; font-size: 0.82rem; font-weight: 500;
      letter-spacing: 0.22em; text-transform: uppercase; color: #fff; background: #C8717A;
      padding: 0.42rem 0.95rem; margin-bottom: 0.85rem;
    }
    .label {
      font-family: 'Jost', sans-serif; font-size: 0.5rem; font-weight: 500;
      letter-spacing: 0.3em; text-transform: uppercase; color: var(--slate-light); margin-bottom: 0.5rem;
    }
    .title {
      font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 2rem;
      letter-spacing: 0.05em; text-transform: uppercase; color: #fff; line-height: 1.12;
    }
    .title.long { font-size: 1.5rem; text-transform: none; letter-spacing: 0.01em; line-height: 1.35; max-width: 430px; }
    .subtitle { font-family: 'Jost', sans-serif; font-weight: 300; font-size: 0.78rem; color: rgba(255,255,255,0.75); margin-top: 0.5rem; }
    .score { display: flex; align-items: center; gap: 0.6rem; margin-top: 0.9rem; }
    .dots { display: flex; gap: 0.3rem; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.22); }
    .dot.filled { background: var(--slate-light); }
    .score-label {
      font-family: 'Jost', sans-serif; font-size: 0.52rem; font-weight: 400;
      letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.5);
    }
    .watermark {
      position: absolute; top: 1.6rem; right: 1.8rem; z-index: 2;
      font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.55rem;
      letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.55);
      text-shadow: 0 1px 4px rgba(0,0,0,0.5);
    }`;
  const bgPos = (pinterest && s.pinBgPos) || s.bgPos || 'center';
  const bgSize = (pinterest && s.pinBgSize) || s.bgSize || 'cover';
  const score = s.score
    ? `<div class="score"><div class="dots">${dotsHtml(s.score, 'dot')}</div><span class="score-label">GF Score</span></div>`
    : '';
  return doc(css, `
    <div class="card">
      <div class="card-bg" style="background-image:url('${abs(s.photo)}'); background-position:${bgPos}; background-size:${bgSize};"></div>
      <div class="scrim"></div>
      <div class="watermark">GF Gone Global</div>
      <div class="content">
        ${s.edition ? `<div class="edition">${s.edition}</div>` : ''}
        ${s.label ? `<div class="label">${s.label}</div>` : ''}
        <div class="${s.longTitle ? 'title long' : 'title'}">${s.title}</div>
        ${s.subtitle ? `<div class="subtitle">${s.subtitle}</div>` : ''}
        ${score}
      </div>
    </div>`);
}

// ─── photo-pair: two photos stacked (e.g. a wide scene over a close-up),
// thin cream divider, label/title/subtitle over the bottom photo ───
// photos: [{ photo, bgPos, bgSize, pinBgPos, pinBgSize }, { ... }], split = top share (0–1)
function photoPair(s, dims, pinterest) {
  const split = s.split || 0.5;
  const pane = (p) => `background-image:url('${abs(p.photo)}'); background-position:${(pinterest && p.pinBgPos) || p.bgPos || 'center'}; background-size:${(pinterest && p.pinBgSize) || p.bgSize || 'cover'};`;
  const css = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${dims.w}px; height: ${dims.h}px; overflow: hidden; background: #FFFCF9; }
    .card { width: ${dims.w}px; height: ${dims.h}px; position: relative; display: flex; flex-direction: column; gap: 4px; }
    .pane { position: relative; background-repeat: no-repeat; }
    .top { height: calc(${split * 100}% - 2px); }
    .bottom { flex: 1; }
    .scrim { position: absolute; left: 0; right: 0; bottom: 0; height: 62%;
      background: linear-gradient(to top, rgba(42,32,24,0.9) 0%, rgba(42,32,24,0.65) 35%, rgba(42,32,24,0) 100%); }
    .content { position: absolute; left: 0; right: 0; bottom: 0; padding: 0 2.1rem 2.3rem; z-index: 2; }
    .label { font-family: 'Jost', sans-serif; font-size: 0.5rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: #D9979E; margin-bottom: 0.5rem; }
    .title { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 2rem; letter-spacing: 0.05em; text-transform: uppercase; color: #fff; line-height: 1.12; }
    .subtitle { font-family: 'Jost', sans-serif; font-weight: 300; font-size: 0.78rem; color: rgba(255,255,255,0.78); margin-top: 0.5rem; }
    .watermark { position: absolute; top: 1.6rem; right: 1.8rem; z-index: 2; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.55rem;
      letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.7); text-shadow: 0 1px 4px rgba(0,0,0,0.5); }`;
  const [a, b] = s.photos;
  return doc(css, `
    <div class="card">
      <div class="pane top" style="${pane(a)}"><div class="watermark">GF Gone Global</div></div>
      <div class="pane bottom" style="${pane(b)}">
        <div class="scrim"></div>
        <div class="content">
          ${s.label ? `<div class="label">${s.label}</div>` : ''}
          <div class="title">${s.title}</div>
          ${s.subtitle ? `<div class="subtitle">${s.subtitle}</div>` : ''}
        </div>
      </div>
    </div>`);
}

// ─── text-restaurant: no-photo restaurant card ───
// Default (Kelly's pick, 2026-10-25): cream "printed menu" card. Centered,
// globe monogram between rules, inset frame, 1.1rem description. Overrides:
// theme ("cream" | "menu" | "wine" | "glow" | "dark" = original plain dark),
// layout ("centered" | "bottom"), monogram (true/false), quoteSize. `score` is optional,
// so the same card works for a hotel with no photo ("Where I Stayed").
const GLOBE_SVG = (size, stroke) => `
  <svg class="monogram" width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" stroke="${stroke}" stroke-width="1.2">
    <circle cx="20" cy="20" r="17"/><ellipse cx="20" cy="20" rx="8" ry="17"/>
    <line x1="3" y1="20" x2="37" y2="20"/>
    <path d="M 5.6 12 Q 20 15.5 34.4 12"/><path d="M 5.6 28 Q 20 24.5 34.4 28"/>
  </svg>`;

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`;

// Framed "printed menu" structure shared by menu/cream/wine: inset hairline
// frame, everything centered, globe flanked by rules above, a rule below.
const FRAMED_CSS = (c) => `
    .card { align-items: center; text-align: center; background: ${c.bg}; }
    .card::before { background: ${c.glow}, ${GRAIN}; }
    .card::after { content: ''; position: absolute; inset: 0.85rem; border: 1px solid ${c.frame}; pointer-events: none; }
    .badge { top: 1.65rem; left: 50%; transform: translateX(-50%); background: ${c.badgeBg}; color: ${c.badgeInk}; }
    .watermark { top: auto; bottom: 1.55rem; right: 50%; transform: translateX(50%); color: ${c.faint}; }
    .ornament { position: relative; display: flex; align-items: center; gap: 0.8rem; width: 70%; margin-bottom: 1.2rem; }
    .ornament .rule, .rule-bottom { flex: 1; height: 1px; background: ${c.rule}; }
    .ornament .monogram { margin: 0; }
    .rule-bottom { position: relative; flex: none; width: 70%; margin-top: 1.5rem; }
    .city-label { color: ${c.accent}; }
    .r-name { color: ${c.ink}; }
    .r-cuisine { color: ${c.muted}; }
    .r-quote { color: ${c.body}; max-width: 390px; }
    .r-dot { background: ${c.dotOff}; }
    .r-dot.filled { background: ${c.accent}; }
    .r-score-label { color: ${c.muted}; }`;

const TEXT_THEMES = {
  menu: { globe: '#C8717A', css: FRAMED_CSS({
    bg: '#2A2018', glow: 'radial-gradient(ellipse at 50% 45%, rgba(200,113,122,0.20) 0%, transparent 60%)',
    frame: 'rgba(217,151,158,0.35)', rule: 'rgba(217,151,158,0.55)', badgeBg: '#C8717A', badgeInk: '#fff',
    accent: '#D9979E', ink: '#fff', muted: 'rgba(255,255,255,0.5)', body: 'rgba(255,255,255,0.72)',
    faint: 'rgba(255,255,255,0.35)', dotOff: 'rgba(255,255,255,0.15)' }) },
  cream: { globe: '#C8717A', css: FRAMED_CSS({
    bg: '#FFFCF9', glow: 'radial-gradient(ellipse at 50% 40%, rgba(200,113,122,0.10) 0%, transparent 65%), radial-gradient(ellipse at 80% 90%, rgba(184,144,122,0.10) 0%, transparent 55%)',
    frame: 'rgba(200,113,122,0.35)', rule: 'rgba(200,113,122,0.5)', badgeBg: '#C8717A', badgeInk: '#fff',
    accent: '#C8717A', ink: '#2A2018', muted: '#9A907A', body: 'rgba(42,32,24,0.72)',
    faint: 'rgba(42,32,24,0.35)', dotOff: 'rgba(42,32,24,0.12)' }) },
  wine: { globe: '#F0C9CC', css: FRAMED_CSS({
    bg: 'linear-gradient(165deg, #6E3640 0%, #4A2329 55%, #2E1A1A 100%)',
    glow: 'radial-gradient(ellipse at 50% 35%, rgba(240,201,204,0.16) 0%, transparent 60%)',
    frame: 'rgba(240,201,204,0.3)', rule: 'rgba(240,201,204,0.5)', badgeBg: '#FFFCF9', badgeInk: '#6E3640',
    accent: '#F0C9CC', ink: '#FFFCF9', muted: 'rgba(255,252,249,0.55)', body: 'rgba(255,252,249,0.8)',
    faint: 'rgba(255,252,249,0.4)', dotOff: 'rgba(255,252,249,0.18)' }) },
  // Keeps the left-aligned layout; fills the space with an oversized globe
  // bleeding off the right edge plus a warmer glow and short accent rules.
  glow: { globe: '#C8717A', css: `
    .card::before { background:
      radial-gradient(ellipse at 20% 50%, rgba(200,113,122,0.30) 0%, transparent 55%),
      radial-gradient(ellipse at 90% 10%, rgba(184,144,122,0.18) 0%, transparent 50%), ${GRAIN}; }
    .bg-globe { position: absolute; right: -38%; top: 50%; transform: translateY(-50%); width: 115%; opacity: 0.13; }
    .city-label::before { content: ''; display: block; width: 2.2rem; height: 1px; background: #D9979E; margin-bottom: 0.9rem; }
    .r-quote { border-left: 1px solid rgba(217,151,158,0.5); padding-left: 1rem; }` },
};

function textRestaurant(spec, dims) {
  const s = { theme: 'cream', layout: 'centered', monogram: true, quoteSize: '1.1rem', ...spec };
  const theme = TEXT_THEMES[s.theme];
  const framed = theme && s.theme !== 'glow';
    const css = `
    :root { --ink: #2A2018; --slate: #C8717A; --slate-light: #D9979E; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${dims.w}px; height: ${dims.h}px; overflow: hidden; font-family: 'Jost', sans-serif; }
    .card {
      width: ${dims.w}px; height: ${dims.h}px; position: relative; background: var(--ink);
      padding: 2.4rem 2.3rem 2.6rem; display: flex; flex-direction: column; justify-content: ${s.layout === 'centered' ? 'center' : 'flex-end'};
    }
    .monogram { position: relative; display: block; margin-bottom: 1.1rem; }
    .card::before {
      content: ''; position: absolute; inset: 0;
      background:
        radial-gradient(ellipse at 30% 25%, rgba(200,113,122,0.16) 0%, transparent 55%),
        radial-gradient(ellipse at 75% 75%, rgba(184,144,122,0.12) 0%, transparent 55%);
    }
    .badge {
      position: absolute; top: 1.6rem; left: 1.8rem; z-index: 2;
      font-size: 0.48rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase;
      padding: 0.3rem 0.7rem; background: var(--slate); color: #fff;
    }
    .watermark {
      position: absolute; top: 1.6rem; right: 1.8rem; z-index: 2;
      font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.55rem;
      letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.3);
    }
    .city-label { position: relative; font-size: 0.5rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--slate-light); margin-bottom: 0.5rem; }
    .r-name { position: relative; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 2.3rem; letter-spacing: 0.06em; text-transform: uppercase; color: #fff; line-height: 1.1; }
    .r-cuisine { position: relative; font-size: 0.72rem; font-weight: 300; color: rgba(255,255,255,0.55); margin-top: 0.4rem; }
    .r-quote { position: relative; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: ${s.quoteSize}; line-height: 1.65; color: rgba(255,255,255,0.65); margin-top: 1.4rem; max-width: 400px; }
    .r-score { position: relative; display: flex; align-items: center; gap: 0.6rem; margin-top: 1.3rem; }
    .r-dots { display: flex; gap: 0.3rem; }
    .r-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.15); }
    .r-dot.filled { background: var(--slate-light); }
    .r-score-label { font-size: 0.52rem; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.4); }
    ${theme ? theme.css : ''}`;
  const globe = s.monogram ? GLOBE_SVG(32, theme ? theme.globe : '#C8717A') : '';
  return doc(css, `
    <div class="card">
      ${s.theme === 'glow' ? GLOBE_SVG(400, '#C8717A').replace('class="monogram"', 'class="bg-globe"') : ''}
      ${s.badge ? `<div class="badge">${s.badge}</div>` : ''}
      <div class="watermark">GF Gone Global</div>
      ${framed ? `<div class="ornament"><span class="rule"></span>${globe}<span class="rule"></span></div>` : globe}
      <div class="city-label">${s.city}</div>
      <div class="r-name">${s.name}</div>
      <div class="r-cuisine">${s.cuisine}</div>
      <div class="r-quote">${s.quote}</div>
      ${s.score ? `<div class="r-score"><div class="r-dots">${dotsHtml(s.score, 'r-dot')}</div><span class="r-score-label">GF Score</span></div>` : ''}
      ${framed ? '<div class="rule-bottom"></div>' : ''}
    </div>`);
}

// ─── overview: photo strip + 6-stat grid on cream ───
function overview(s, dims) {
  const css = `
    :root { --cream: #FFFCF9; --slate: #C8717A; --rose: #B8907A; --ink: #2A2018; --ink-light: #9A907A; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${dims.w}px; height: ${dims.h}px; overflow: hidden; font-family: 'Jost', sans-serif; }
    .card { width: ${dims.w}px; height: ${dims.h}px; position: relative; background: var(--cream); display: flex; flex-direction: column; }
    .photo-strip { height: 42%; position: relative; overflow: hidden; }
    .photo-strip .bg { position: absolute; inset: 0; background-size: cover; }
    .photo-strip::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 55%; background: linear-gradient(to top, var(--cream) 0%, transparent 100%); }
    .body { flex: 1; padding: 0 2.3rem 2.3rem; display: flex; flex-direction: column; justify-content: center; position: relative; }
    .country { font-size: 0.55rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--slate); margin-bottom: 0.3rem; }
    .city { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 2.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink); line-height: 1; margin-bottom: 1.1rem; }
    .rule { width: 2.5rem; height: 1px; background: var(--rose); margin-bottom: 1.3rem; }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem 1rem; }
    .stat-num { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.7rem; color: var(--slate); line-height: 1; display: block; }
    .stat-label { font-size: 0.52rem; font-weight: 400; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-light); display: block; margin-top: 0.15rem; }
    .watermark { position: absolute; bottom: 1.6rem; right: 2.2rem; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-light); opacity: 0.5; }`;
  const stats = s.stats.map(st =>
    `<div><span class="stat-num">${st.num}</span><span class="stat-label">${st.label}</span></div>`
  ).join('');
  return doc(css, `
    <div class="card">
      <div class="photo-strip"><div class="bg" style="background-image:url('${abs(s.photo)}'); background-position:${s.bgPos || 'center'};"></div></div>
      <div class="body">
        <div class="country">${s.country}</div>
        <div class="city">${s.city}</div>
        <div class="rule"></div>
        <div class="stats">${stats}</div>
      </div>
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

// ─── cream text cards: map-end-card, explainer, packing ───
function creamCss(dims) {
  return `
    :root { --cream: #FFFCF9; --slate: #C8717A; --slate-light: #D9979E; --rose: #B8907A; --ink: #2A2018; --ink-mid: #5A5048; --ink-light: #9A907A; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${dims.w}px; height: ${dims.h}px; overflow: hidden; font-family: 'Jost', sans-serif; }
    .card {
      width: ${dims.w}px; height: ${dims.h}px; position: relative; background: var(--cream);
      padding: 3.4rem 2.3rem 3rem; display: flex; flex-direction: column; justify-content: space-between;
    }
    .header { position: relative; }
    .card::before {
      content: ''; position: absolute; inset: 0;
      background:
        radial-gradient(ellipse at 15% 85%, rgba(200,113,122,0.07) 0%, transparent 55%),
        radial-gradient(ellipse at 85% 15%, rgba(184,144,122,0.07) 0%, transparent 55%);
    }
    .label { font-size: 0.5rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--slate); margin-bottom: 0.5rem; position: relative; text-align: center; }
    .title { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.75rem; letter-spacing: 0.02em; color: var(--ink); line-height: 1.25; text-align: center; position: relative; margin-top: 0.6rem; }
    .watermark { position: absolute; bottom: 1.8rem; right: 2.2rem; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-light); opacity: 0.5; }
    .footer-note { position: relative; text-align: center; font-size: 0.68rem; color: var(--ink-light); letter-spacing: 0.04em; margin-top: 1.4rem; }

    .split { position: relative; display: flex; align-items: center; justify-content: center; gap: 1.6rem; }
    .stat-block { flex: 1; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.5rem; }
    .stat-block .big-num { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 3.2rem; color: var(--slate); line-height: 1; }
    .stat-block .dots { display: flex; gap: 0.4rem; }
    .stat-block .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--slate-light); }
    .stat-block .stat-name { font-size: 0.6rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; color: var(--ink); }
    .stat-block .stat-desc { font-size: 0.72rem; color: var(--ink-mid); line-height: 1.6; max-width: 180px; }
    .divider { width: 1px; align-self: stretch; background: rgba(42,32,24,0.1); }

    .icon-grid { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 1.8rem 1.2rem; }
    .icon-item { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.6rem; }
    .icon-circle { width: 56px; height: 56px; border-radius: 50%; background: var(--slate-light); display: flex; align-items: center; justify-content: center; }
    .icon-circle svg { width: 26px; height: 26px; stroke: #fff; }
    .icon-name { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.05rem; color: var(--ink); }
    .icon-why { font-size: 0.66rem; color: var(--ink-mid); line-height: 1.5; max-width: 190px; }

    .card.end-card-map { justify-content: flex-start; gap: 1.5rem; }
    .map-frame { position: relative; width: 100%; aspect-ratio: 1 / 1; border-radius: 6px; overflow: hidden; background: #F0ECE6; }
    .map-frame .map-bg { position: absolute; inset: 0; background-size: cover; }
    .end-title { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.5rem; letter-spacing: 0.01em; color: var(--ink); line-height: 1.3; text-align: center; position: relative; max-width: 420px; align-self: center; }
    .end-subtitle { font-size: 0.7rem; color: var(--ink-light); text-align: center; position: relative; align-self: center; }`;
}

function mapEndCard(s, dims) {
  return doc(creamCss(dims), `
    <div class="card end-card-map">
      <div class="label" style="margin-bottom:0;">Thanks for Following Along</div>
      <div class="map-frame"><div class="map-bg" style="background-image:url('${abs(s.map)}'); background-position:${s.mapPos || '38% 55%'};"></div></div>
      <div class="end-title">The full guide — every restaurant, GF score, and map — is on the site.</div>
      <div class="end-subtitle">Link in bio</div>
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

function explainer(s, dims) {
  return doc(creamCss(dims), `
    <div class="card">
      <div class="header">
        <div class="label">How to Read My GF Scores</div>
        <div class="title">Two scores, two different jobs</div>
      </div>
      <div class="split">
        <div class="stat-block">
          <div class="big-num">${s.bigNum || '7/10'}</div>
          ${s.cityNote ? `<div style="font-size:0.62rem;letter-spacing:0.14em;text-transform:uppercase;color:#C8717A;margin:-0.2rem 0 0.35rem">${s.cityNote}</div>` : ''}
          <div class="stat-name">${s.bigName || 'City Score'}</div>
          <div class="stat-desc">${s.bigDesc || 'How GF-friendly the whole destination is — density, staff awareness, dedicated kitchens.'}</div>
        </div>
        <div class="divider"></div>
        <div class="stat-block">
          <div class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="dot" style="background:rgba(0,0,0,0.12)"></span></div>
          <div class="stat-name">Restaurant Score</div>
          <div class="stat-desc">Just for that one place — how safely I’d eat there as a celiac.</div>
        </div>
      </div>
      <div class="footer-note">${s.footer || 'Both scores, every city — on the site'}</div>
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

const ICONS = {
  boots: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l1-13 5 1 2 4h9c1.5 2 1.5 4.5 0 8H3z"/><path d="M4 7l5 1"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 12a5 5 0 00-9.8-1.5A4 4 0 006 18h11a4 4 0 000-8h-.2"/><path d="M9 20l-1 2M13 20l-1 2M17 20l-1 2"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 18l9 5 9-5"/></svg>',
  bug: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="13" rx="4.5" ry="6"/><path d="M12 7V4M9 6l-2-2M15 6l2-2M7 11l-3-1M7 15l-3 1M17 11l3-1M17 15l3 1M9.5 19l-1.5 2M14.5 19l1.5 2"/></svg>',
};

function packing(s, dims) {
  const items = s.items.map(i => {
    if (!ICONS[i.icon]) throw new Error(`Unknown packing icon "${i.icon}" — add it to ICONS in templates.js`);
    return `<div class="icon-item"><div class="icon-circle">${ICONS[i.icon]}</div><div class="icon-name">${i.name}</div><div class="icon-why">${i.why}</div></div>`;
  }).join('');
  return doc(creamCss(dims), `
    <div class="card">
      <div class="header">
        <div class="label">${s.label}</div>
        <div class="title">${s.title}</div>
      </div>
      <div class="icon-grid">${items}</div>
      <div class="footer-note">${s.footer}</div>
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

// ─── checklist + cta: cream "packing slip" cards ───
// Same frame and globe ornament as the cream text-restaurant card. Checklist
// groups: { heading, intro?, columns? (1|2), items: ["name" | {name, note}] }.
// Optional top-level `note` prints a closing line under the groups; `edition` adds a rose badge under the title.
const TICK = `<svg class="tick" viewBox="0 0 16 16" fill="none"><path d="M3.2 8.6 C4.6 9.6 5.6 10.8 6.4 12.4 C8.2 8.4 10.6 5.2 13.6 2.8" stroke="#C8717A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function slipCss(dims, compact) {
  return `
    :root { --cream: #FFFCF9; --rose: #C8717A; --tan: #B8907A; --ink: #2A2018; --ink-mid: #5A5048; --ink-light: #9A907A; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${dims.w}px; height: ${dims.h}px; overflow: hidden; font-family: 'Jost', sans-serif; }
    .card {
      width: ${dims.w}px; height: ${dims.h}px; position: relative; background: var(--cream);
      padding: 2.6rem 2.4rem 2.6rem; display: flex; flex-direction: column; justify-content: center; align-items: center;
    }
    .card::before { content: ''; position: absolute; inset: 0; background:
      radial-gradient(ellipse at 50% 30%, rgba(200,113,122,0.09) 0%, transparent 60%),
      radial-gradient(ellipse at 85% 90%, rgba(184,144,122,0.10) 0%, transparent 55%), ${GRAIN}; }
    .card::after { content: ''; position: absolute; inset: 0.85rem; border: 1px solid rgba(200,113,122,0.35); pointer-events: none; }
    .card > * { position: relative; }
    .ornament { display: flex; align-items: center; gap: 0.8rem; width: 62%; margin-bottom: 1rem; }
    .ornament .rule { flex: 1; height: 1px; background: rgba(200,113,122,0.5); }
    .label { font-size: 0.56rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--rose); text-align: center; }
    .title { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: ${compact ? '2.05rem' : '2.4rem'}; letter-spacing: 0.01em; line-height: 1.15; color: var(--ink); text-align: center; margin-top: 0.4rem; max-width: 400px; text-wrap: balance; }
    .groups { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: ${compact ? '1.3rem' : '1.6rem'}; margin-top: ${compact ? '1.4rem' : '1.8rem'}; }
    .g-head { display: flex; align-items: center; gap: 0.6rem; font-size: 0.56rem; font-weight: 500; letter-spacing: 0.24em; text-transform: uppercase; color: var(--tan); }
    .g-head::after { content: ''; flex: 1; height: 1px; background: rgba(184,144,122,0.35); }
    .g-intro { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.15rem; line-height: 1.5; color: var(--ink-mid); margin-top: 0.5rem; }
    .items { list-style: none; display: grid; grid-template-columns: repeat(var(--cols, 1), 1fr); column-gap: 1.2rem; margin-top: 0.35rem; }
    .item { display: flex; align-items: flex-start; gap: 0.7rem; padding: ${compact ? '0.5rem' : '0.7rem'} 0; border-bottom: 1px dotted rgba(200,113,122,0.35); }
    .box { flex: none; width: 13px; height: 13px; border: 1px solid rgba(42,32,24,0.45); margin-top: 0.28rem; position: relative; }
    .tick { position: absolute; width: 20px; height: 20px; left: -1px; top: -8px; }
    .i-text { display: flex; flex-direction: column; gap: 0.1rem; }
    .i-name { font-size: ${compact ? '0.92rem' : '1.02rem'}; font-weight: 400; color: var(--ink); line-height: 1.35; }
    .i-note { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.05rem; color: var(--ink-mid); line-height: 1.35; }
    .closing { max-width: 420px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.15rem; line-height: 1.5; color: var(--ink-mid); text-align: center; margin-top: 1.3rem; }
    .edition { margin-top: 0.75rem; padding: 0.4rem 0.9rem; background: #C8717A; color: #fff; font-size: 0.72rem; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; }
    .footer { margin-top: ${compact ? '1.4rem' : '1.8rem'}; font-size: 0.7rem; letter-spacing: 0.06em; color: var(--ink-light); text-align: center; }
    .watermark { position: absolute; bottom: 1.55rem; left: 50%; transform: translateX(-50%); font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(42,32,24,0.35); white-space: nowrap; }
    .cta-line { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 2.2rem; line-height: 1.3; color: var(--ink); text-align: center; max-width: 380px; text-wrap: balance; margin-top: 0.4rem; }
    .cta-url { margin-top: 1.9rem; padding: 0.7rem 1.3rem; border: 1px solid var(--rose); font-size: 0.78rem; font-weight: 500; letter-spacing: 0.08em; color: var(--rose); }
    .cta-sub { margin-top: 1rem; font-size: 0.7rem; letter-spacing: 0.06em; color: var(--ink-light); }`;
}

const ornament = () => `<div class="ornament"><span class="rule"></span>${GLOBE_SVG(28, '#C8717A')}<span class="rule"></span></div>`;

function checklist(s, dims) {
  const groups = s.groups.map(g => {
    const items = g.items.map(it => {
      const { name, note } = typeof it === 'string' ? { name: it } : it;
      return `<li class="item"><span class="box">${TICK}</span><span class="i-text"><span class="i-name">${name}</span>${note ? `<span class="i-note">${note}</span>` : ''}</span></li>`;
    }).join('');
    return `<section>
      ${g.heading ? `<div class="g-head">${g.heading}</div>` : ''}
      ${g.intro ? `<p class="g-intro">${g.intro}</p>` : ''}
      <ul class="items" style="--cols:${g.columns || 1}">${items}</ul>
    </section>`;
  }).join('');
  return doc(slipCss(dims, s.compact), `
    <div class="card">
      ${ornament()}
      <div class="label">${s.label}</div>
      <div class="title">${s.title}</div>
      ${s.edition ? `<div class="edition">${s.edition}</div>` : ''}
      <div class="groups">${groups}</div>
      ${s.note ? `<p class="closing">${s.note}</p>` : ''}
      ${s.footer ? `<div class="footer">${s.footer}</div>` : ''}
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

// ─── tip: cream "printed card" GF travel tip (same frame/ornament as checklist) ───
// fields: label, title, body (string or [paragraphs]), ask? (phrase to say, shown in a rose box),
// askLabel?, note? (italic closing line, e.g. a real example from the guide)
function tip(s, dims) {
  const body = [].concat(s.body || []).map(b => `<p class="t-body">${b}</p>`).join('');
  const css = slipCss(dims) + `
    .t-body { max-width: 430px; font-size: 1.02rem; font-weight: 300; line-height: 1.7; color: var(--ink-mid); text-align: center; margin-top: 1.1rem; text-wrap: pretty; }
    .t-body:first-of-type { margin-top: 1.5rem; }
    .card .closing { text-wrap: balance; max-width: 400px; }
    .ask { margin-top: 1.7rem; display: flex; flex-direction: column; align-items: center; gap: 0.55rem; }
    .ask-label { font-size: 0.52rem; font-weight: 500; letter-spacing: 0.28em; text-transform: uppercase; color: var(--tan); }
    .ask-phrase { padding: 0.75rem 1.4rem; border: 1px solid var(--rose); font-family: 'Cormorant Garamond', serif; font-size: 1.55rem; font-style: italic; color: var(--ink); text-align: center; }`;
  return doc(css, `
    <div class="card">
      ${ornament()}
      <div class="label">${s.label}</div>
      <div class="title">${s.title}</div>
      ${body}
      ${s.ask ? `<div class="ask"><div class="ask-label">${s.askLabel || 'Ask'}</div><div class="ask-phrase">${s.ask}</div></div>` : ''}
      ${s.note ? `<p class="closing">${s.note}</p>` : ''}
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

// ─── score-tiers: cream card explaining the three score tiers (country → city → restaurant) ───
// tiers: [{ name, example, num? , dots? (filled of 5), desc }], label, title, footer
function scoreTiers(s, dims) {
  const css = slipCss(dims) + `
    .tiers { width: 100%; max-width: 470px; margin-top: 1.9rem; display: flex; flex-direction: column; }
    .tier { display: grid; grid-template-columns: 128px 1fr; align-items: center; column-gap: 1.4rem; padding: 1.15rem 0; border-bottom: 1px dotted rgba(200,113,122,0.4); }
    .tier:first-child { border-top: 1px dotted rgba(200,113,122,0.4); }
    .t-score { display: flex; flex-direction: column; align-items: center; gap: 0.35rem; }
    .t-num { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 2.6rem; line-height: 1; color: var(--rose); }
    .t-dots { display: flex; gap: 5px; height: 2.6rem; align-items: center; }
    .t-dots span { width: 13px; height: 13px; border-radius: 50%; background: var(--rose); opacity: 0.85; }
    .t-dots span.off { background: rgba(42,32,24,0.14); opacity: 1; }
    .t-ex { font-size: 0.5rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--tan); text-align: center; }
    .t-name { font-size: 0.66rem; font-weight: 500; letter-spacing: 0.24em; text-transform: uppercase; color: var(--ink); }
    .t-desc { font-size: 0.9rem; font-weight: 300; line-height: 1.6; color: var(--ink-mid); margin-top: 0.3rem; text-wrap: pretty; }`;
  const tiers = s.tiers.map(t => `
    <div class="tier">
      <div class="t-score">
        ${t.num ? `<div class="t-num">${t.num}</div>` : `<div class="t-dots">${[1,2,3,4,5].map(i => `<span${i > t.dots ? ' class="off"' : ''}></span>`).join('')}</div>`}
        <div class="t-ex">${t.example}</div>
      </div>
      <div><div class="t-name">${t.name}</div><div class="t-desc">${t.desc}</div></div>
    </div>`).join('');
  return doc(css, `
    <div class="card">
      ${ornament()}
      <div class="label">${s.label}</div>
      <div class="title">${s.title}</div>
      <div class="tiers">${tiers}</div>
      ${s.footer ? `<div class="footer">${s.footer}</div>` : ''}
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

function cta(s, dims) {
  return doc(slipCss(dims), `
    <div class="card">
      ${ornament()}
      ${s.label ? `<div class="label">${s.label}</div>` : ''}
      <div class="cta-line">${s.line}</div>
      <div class="cta-url">${s.url}</div>
      ${s.sub ? `<div class="cta-sub">${s.sub}</div>` : ''}
      <div class="watermark">GF Gone Global</div>
    </div>`);
}

const BUILDERS = {
  photo,
  'photo-pair': photoPair,
  tip,
  'score-tiers': scoreTiers,
  'text-restaurant': textRestaurant,
  overview,
  'map-end-card': mapEndCard,
  explainer,
  packing,
  checklist,
  cta,
};

module.exports = { BUILDERS, REPO_ROOT };
