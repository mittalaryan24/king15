/**
 * Visual QA harness.
 *
 * Captures every route at every required width and reports the things a
 * passing build cannot tell you: horizontal overflow, console errors, heading
 * structure, dead anchors and missing alt text.
 *
 * Runs in real Chrome, not bundled Chromium — the hero clip is H.264 and
 * bundled Chromium cannot decode it, which would make every hero screenshot a
 * black rectangle and hide exactly the thing being reviewed.
 *
 * Usage: node scripts/visual-qa.mjs [baseUrl] [outDir]
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.argv[2] ?? 'http://localhost:3210';
const OUT = process.argv[3] ?? '.qa/shots';
// 360 is the floor worth designing to — still the most common width on older
// and budget Android handsets, and where a layout that merely "works at 390"
// starts overflowing.
const WIDTHS = [360, 390, 768, 1440, 1920];
const ROUTES = [
  ['home', '/'],
  ['services', '/services'],
  ['car', '/services/dream-car-delivery'],
  ['wedding', '/services/wedding'],
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome' });
const report = { pages: [], console: [], headings: {}, anchors: {}, alt: {} };

for (const [name, path] of ROUTES) {
  for (const width of WIDTHS) {
    const context = await browser.newContext({
      viewport: { width, height: width < 768 ? 844 : 900 },
      deviceScaleFactor: 1,
      reducedMotion: 'no-preference',
    });
    const page = await context.newPage();

    const errors = [];
    page.on('console', (m) => {
      if (m.type() === 'error' || m.type() === 'warning') {
        errors.push(`[${name} ${width}] ${m.type()}: ${m.text()}`);
      }
    });
    page.on('pageerror', (e) => errors.push(`[${name} ${width}] pageerror: ${e.message}`));

    await page.goto(BASE + path, { waitUntil: 'networkidle' });

    // Drive every reveal to its end state so screenshots show the finished page.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 70));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });

    await page
      .waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 })
      .catch(() => console.log(`[${name} ${width}] warning: images did not all settle`));
    await page.waitForTimeout(700);

    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: true });

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      height: document.body.scrollHeight,
      offenders: [...document.querySelectorAll('body *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (r.width < 2) return false;
          // Absolutely-positioned media inside an overflow-hidden frame is
          // meant to exceed its box; only report things that actually push
          // the document wider.
          return r.right > document.documentElement.clientWidth + 1 &&
            getComputedStyle(el).position !== 'absolute' &&
            getComputedStyle(el).position !== 'fixed';
        })
        .slice(0, 6)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 70)}`),
    }));

    report.pages.push({ name, width, ...metrics, overflow: metrics.scrollWidth > metrics.clientWidth });
    report.console.push(...errors);

    if (width === 1440) {
      report.headings[name] = await page.evaluate(() =>
        [...document.querySelectorAll('h1,h2,h3')].map(
          (h) => `${h.tagName} ${h.textContent.trim().slice(0, 56)}`,
        ),
      );
      report.anchors[name] = await page.evaluate(() =>
        [...document.querySelectorAll('a[href^="#"], a[href*="/#"]')]
          .map((a) => a.getAttribute('href'))
          .map((h) => (h.includes('#') ? '#' + h.split('#')[1] : h))
          .filter((h) => h !== '#' && !document.querySelector(h)),
      );
      report.alt[name] = await page.evaluate(() =>
        [...document.querySelectorAll('img')].filter(
          (i) => !i.alt && i.getAttribute('aria-hidden') !== 'true',
        ).length,
      );
    }

    await context.close();
  }
}

await browser.close();
writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));

console.log('\n=== LAYOUT ===');
for (const p of report.pages) {
  const flag = p.overflow ? `OVERFLOW ${p.scrollWidth}>${p.clientWidth}` : 'ok';
  console.log(`${p.name.padEnd(10)} ${String(p.width).padStart(5)}px  page=${String(p.height).padStart(6)}px  ${flag}`);
  if (p.offenders.length) p.offenders.forEach((o) => console.log(`             ! ${o}`));
}
console.log('\n=== HEADINGS (1440) ===');
for (const [name, hs] of Object.entries(report.headings)) {
  console.log(` ${name}:`);
  hs.forEach((h) => console.log('   ' + h));
}
console.log('\n=== DEAD ANCHORS ===');
for (const [name, a] of Object.entries(report.anchors)) {
  console.log(` ${name}: ${a.length ? a.join(', ') : 'none'}`);
}
console.log('\n=== IMAGES MISSING ALT ===');
for (const [name, n] of Object.entries(report.alt)) console.log(` ${name}: ${n}`);
console.log('\n=== CONSOLE ===');
console.log(report.console.length ? report.console.join('\n') : '  clean');
