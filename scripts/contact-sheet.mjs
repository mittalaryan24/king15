/**
 * Renders every asset in a media folder as a labelled grid so the whole
 * library can be judged at once. Design tool, not part of the build.
 *
 * Usage: node scripts/contact-sheet.mjs <mediaDir> <out.png> [globSuffix]
 */
import { chromium } from 'playwright';
import { writeFileSync, rmSync, readdirSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve, dirname, join } from 'node:path';

const dir = resolve(process.argv[2] ?? 'public/media/stock');
const out = resolve(process.argv[3] ?? '.qa/contact-sheet.png');
const suffix = process.argv[4] ?? '.webp';

mkdirSync(dirname(out), { recursive: true });

const files = readdirSync(dir)
  .filter((f) => f.endsWith(suffix))
  .sort();

const cells = files
  .map(
    (f) => `<figure style="margin:0">
      <div style="aspect-ratio:3/2;overflow:hidden;background:#111">
        <img src="${f}" style="width:100%;height:100%;object-fit:cover;display:block">
      </div>
      <figcaption style="font:11px ui-monospace,monospace;color:#bbb;padding:4px 2px">${f.replace(suffix, '')}</figcaption>
    </figure>`,
  )
  .join('');

const harness = join(dir, `.__sheet_${Date.now()}.html`);
writeFileSync(
  harness,
  `<body style="margin:0;background:#000;padding:16px">
     <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${cells}</div>
   </body>`,
);

const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  await page.goto(pathToFileURL(harness).href);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: out, fullPage: true });
  console.log(`wrote ${out} (${files.length} assets)`);
} finally {
  await browser.close();
  rmSync(harness, { force: true });
}
