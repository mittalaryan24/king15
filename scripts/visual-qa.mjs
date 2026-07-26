/**
 * Visual QA harness.
 *
 * Captures the full page at every required width plus isolated chapter views,
 * and reports the things a passing build cannot tell you: horizontal overflow,
 * console errors, heading structure and dead anchors.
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
// 360 is the floor worth designing to — it is still the most common width on
// older and budget Android handsets, and it is where a layout that merely
// "works on mobile" at 390 starts overflowing.
const WIDTHS = [360, 390, 768, 1440, 1920];
const SECTIONS = [
  ['hero', '#ch-01'],
  ['studio', '#ch-02'],
  ['worlds', '#ch-03'],
  ['frames', '#ch-04'],
  ['manifesto', '#ch-05'],
  ['process', '#ch-06'],
  ['packages', '#ch-07'],
  ['book', '#ch-08'],
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome' });
const report = { widths: [], console: [], headings: null, anchors: null };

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
      errors.push(`[${width}] ${m.type()}: ${m.text()}`);
    }
  });
  page.on('pageerror', (e) => errors.push(`[${width}] pageerror: ${e.message}`));

  await page.goto(BASE, { waitUntil: 'networkidle' });

  // Drive every reveal to its end state so screenshots show the finished page.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });

  // Lazy images only begin loading once scrolled near, so settle before
  // shooting — otherwise the screenshots show half-empty frames that are a
  // artefact of the harness rather than a real defect.
  await page
    .waitForFunction(() => [...document.images].every((i) => i.complete), null, {
      timeout: 15000,
    })
    .catch(() => console.log(`[${width}] warning: images did not all settle`));
  await page.waitForTimeout(900);

  await page.screenshot({ path: `${OUT}/full-${width}.png`, fullPage: true });

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    height: document.body.scrollHeight,
    // Any element sticking out past the viewport is a real bug at this width.
    offenders: [...document.querySelectorAll('*')]
      .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .slice(0, 6)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`),
  }));

  report.widths.push({ width, ...metrics, overflow: metrics.scrollWidth > metrics.clientWidth });
  report.console.push(...errors);

  // Isolated chapter views at the review widths.
  if (width === 360 || width === 390 || width === 1440) {
    for (const [name, sel] of SECTIONS) {
      const el = await page.$(sel);
      if (!el) continue;
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(450);
      await el.screenshot({ path: `${OUT}/${name}-${width}.png` });
    }
  }

  if (width === 1440) {
    report.headings = await page.evaluate(() =>
      [...document.querySelectorAll('h1,h2,h3')].map(
        (h) => `${h.tagName} ${h.textContent.trim().slice(0, 52)}`,
      ),
    );
    report.anchors = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .map((a) => a.getAttribute('href'))
        .filter((h) => h !== '#' && !document.querySelector(h)),
    );
  }

  await context.close();
}

await browser.close();

writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));

console.log('\n=== WIDTHS ===');
for (const w of report.widths) {
  console.log(
    `${String(w.width).padStart(5)}px  page=${w.height}px  overflow=${w.overflow ? 'YES ' + w.scrollWidth + '>' + w.clientWidth : 'no'}`,
  );
  if (w.offenders.length) w.offenders.forEach((o) => console.log(`         ! ${o}`));
}
console.log('\n=== HEADINGS ===');
report.headings?.forEach((h) => console.log('  ' + h));
console.log('\n=== DEAD ANCHORS ===');
console.log(report.anchors?.length ? report.anchors.join(', ') : '  none');
console.log('\n=== CONSOLE ===');
console.log(report.console.length ? report.console.join('\n') : '  clean');
