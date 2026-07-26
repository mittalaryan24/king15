/**
 * Enlarges a region of an image so it can be inspected by eye.
 *
 * Usage: node scripts/crop-inspect.mjs <img.png> <out.png> <x> <y> <w> <h> [zoom]
 */
import { chromium } from 'playwright';
import { writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve, dirname, basename, join } from 'node:path';

const [, , file, out, x, y, w, h, zoomArg] = process.argv;
if (!file || !out) {
  console.error('usage: node scripts/crop-inspect.mjs <img> <out> <x> <y> <w> <h> [zoom]');
  process.exit(1);
}
const zoom = Number(zoomArg ?? 4);
const abs = resolve(file);
mkdirSync(dirname(resolve(out)), { recursive: true });

const harness = join(dirname(abs), `.__crop_${Date.now()}.html`);
writeFileSync(
  harness,
  `<body style="margin:0">
     <div style="width:${Number(w) * zoom}px;height:${Number(h) * zoom}px;overflow:hidden;position:relative">
       <img src="${basename(abs)}" style="position:absolute;
            left:${-Number(x) * zoom}px; top:${-Number(y) * zoom}px;
            transform:scale(${zoom}); transform-origin:0 0;
            image-rendering:pixelated">
     </div>
   </body>`,
);

const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome' });
try {
  const page = await browser.newPage({
    viewport: { width: Number(w) * zoom, height: Number(h) * zoom },
  });
  await page.goto(pathToFileURL(harness).href);
  await page.waitForTimeout(200);
  await page.screenshot({ path: resolve(out) });
  console.log('wrote', out);
} finally {
  await browser.close();
  rmSync(harness, { force: true });
}
