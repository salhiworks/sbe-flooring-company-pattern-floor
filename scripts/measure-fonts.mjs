#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text in the web font divided by
// its width in the local fallback at the same size. Run against a served
// build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4188 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4188/]
//
// Needs Playwright's Chromium. Copy the percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4188/';
const HEADLINES = ['Floors, laid by pattern.', 'Try the floor in a pattern', 'The sample rack', 'Tell us about the floor.', 'A floor is only as good as what is under it.'];
const TEXT = [
  'Wood, laminate, luxury vinyl, carpet and tile for homes and small workplaces — fitted on a floor that has been checked and prepared first, and measured before any price is given.',
  'Request a quote Try a pattern Services Projects About Areas Contact',
];
const LABELS = ['FLOORING · NORWICH AND AROUND', 'OAK PARQUET VINYL CARPET TILE STONE', 'DEMONSTRATION PHOTOGRAPH · OAK BOARDS, STRAIGHT ROWS'];
const CASES = [
  { use: 'display (Instrument Serif 400)', family: "'Instrument Serif'", weight: 400, stretch: '100%', fallback: 'Georgia', fallbackWeight: 400, samples: HEADLINES },
  { use: 'text (Instrument Sans 400)', family: "'Instrument Sans Variable'", weight: 400, stretch: '100%', fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (Instrument Sans 600)', family: "'Instrument Sans Variable'", weight: 600, stretch: '100%', fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
  { use: 'labels (Instrument Sans 650, 78%)', family: "'Instrument Sans Variable'", weight: 650, stretch: '78%', fallback: "'Arial Narrow'", fallbackWeight: 700, samples: LABELS },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, stretch, text) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontStretch: stretch, fontSize: '100px' });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.stretch === '100%' ? '' : 'condensed '}${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, c.stretch, t);
      local += measure(c.fallback, c.fallbackWeight, '100%', t);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
