// Renders pin-concept HTML files (500×750 CSS @2x = 1000×1500) to PNGs next to them.
//   node instagram/pin-concepts/render-concepts.js dusseldorf
const puppeteer = require('puppeteer');
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, process.argv[2] || '');
(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 500, height: 750, deviceScaleFactor: 2 });
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
    await page.goto('file://' + path.join(dir, f), { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(dir, f.replace('.html', '.png'));
    await page.screenshot({ path: out });
    console.log('✓', path.relative(process.cwd(), out));
  }
  await browser.close();
})();
