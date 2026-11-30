/**
 * Build the Features page social previews (melveo/melveo-web#47).
 *
 * Same pipeline as build-og.mjs: an in-memory HTML page with the
 * production Comfortaa and Inter variable woff2 inlined, rendered in
 * headless Chromium at @2x, downscaled with sharp. Each language uses
 * its own app cut-outs from public/images/features/<lang>/, so the
 * Czech preview never shows English screens.
 *
 * Run:    bun run scripts/build-og-features.mjs
 * Output: public/og-features-<STAMP>-{cs,en}.jpg (STAMP below; bump it
 *         when the image changes so social caches pick up the new file,
 *         and update ogImage in src/components/FeaturesPage.astro).
 */

import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const STAMP = '2026-11-30';
const W = 1200;
const H = 630;

const COPY = {
  cs: { lead: 'Všechno, co', accent: 'Melveo umí.', sub: 'Pro trenéra i pro hráče' },
  en: { lead: 'Everything', accent: 'Melveo does.', sub: 'For coaches and players' },
};
// Same three screens as the page's hero collage.
const SHOTS = ['my-development', 'coach-today', 'season-weeks'];

const b64 = async (rel) => (await readFile(resolve(ROOT, rel))).toString('base64');

const [comfortaa, inter] = await Promise.all([
  b64('node_modules/@fontsource-variable/comfortaa/files/comfortaa-latin-wght-normal.woff2'),
  b64('node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2'),
]);
const interLatin = await b64('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');

// channel 'chrome' uses the installed Google Chrome, so no browser download is needed.
const browser = await chromium.launch({ channel: process.env.OG_BROWSER_CHANNEL ?? 'chrome' });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });

for (const lang of ['cs', 'en']) {
  const copy = COPY[lang];
  const shots = await Promise.all(SHOTS.map((name) => b64(`public/images/features/${lang}/${name}-960.webp`)));
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
    @font-face { font-family: 'Comfortaa Variable'; font-display: block; font-weight: 300 700;
      src: url(data:font/woff2;base64,${comfortaa}) format('woff2-variations'); }
    @font-face { font-family: 'Inter Variable'; font-display: block; font-weight: 100 900;
      src: url(data:font/woff2;base64,${interLatin}) format('woff2-variations');
      unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
    @font-face { font-family: 'Inter Variable'; font-display: block; font-weight: 100 900;
      src: url(data:font/woff2;base64,${inter}) format('woff2-variations');
      unicode-range: U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
    body { position: relative; font-family: 'Inter Variable', sans-serif; color: #e8f7fb;
      background: radial-gradient(ellipse 55% 80% at 78% 50%, rgba(0,240,255,0.13) 0%, transparent 70%), #050608; }
    .copy { position: absolute; left: 64px; top: 52px; bottom: 52px; width: 560px;
      display: flex; flex-direction: column; justify-content: space-between; }
    .wordmark { font-family: 'Comfortaa Variable', sans-serif; font-weight: 600; font-size: 40px;
      letter-spacing: -0.03em; color: #00f0ff; text-shadow: 0 0 24px rgba(0,240,255,0.35); }
    h1 { font-weight: 600; font-size: 84px; line-height: 1.04; letter-spacing: -0.035em; }
    h1 span { display: block; color: #00f0ff; }
    .sub { margin-top: 26px; font-weight: 450; font-size: 30px; color: rgba(232,247,251,0.72); }
    .shot { position: absolute; border-radius: 26px; filter: drop-shadow(0 24px 40px rgba(0,0,0,0.65)); }
    .s1 { width: 330px; right: 300px; top: 70px; transform: rotate(-4deg); }
    .s2 { width: 330px; right: 40px; top: 46px; transform: rotate(3deg); }
    .s3 { width: 420px; right: 70px; bottom: 44px; transform: rotate(-1.5deg); }
  </style></head><body>
    <img class="shot s1" src="data:image/webp;base64,${shots[0]}">
    <img class="shot s2" src="data:image/webp;base64,${shots[1]}">
    <img class="shot s3" src="data:image/webp;base64,${shots[2]}">
    <div class="copy">
      <div class="wordmark">melveo</div>
      <div><h1>${copy.lead}<span>${copy.accent}</span></h1><p class="sub">${copy.sub}</p></div>
      <div></div>
    </div>
  </body></html>`;
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png' });
  const out = resolve(ROOT, `public/og-features-${STAMP}-${lang}.jpg`);
  await sharp(png).resize(W, H).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
  console.log(`• ${out}`);
}

await browser.close();
