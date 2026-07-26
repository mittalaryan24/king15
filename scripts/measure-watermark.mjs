/**
 * Finds the bounding box of the bright generator watermark in the
 * bottom-right quadrant of a frame grab, so the hero crop can be sized to
 * exclude it rather than cover it up.
 *
 * Usage: node scripts/measure-watermark.mjs <frame.png>
 */
import { chromium } from 'playwright';
import { writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve, dirname, basename, join } from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('usage: node scripts/measure-watermark.mjs <frame.png>');
  process.exit(1);
}

const abs = resolve(file);
const harness = join(dirname(abs), `.__measure_${Date.now()}.html`);
writeFileSync(harness, `<body><img id="i" src="${basename(abs)}"></body>`);

// Reading pixels back from a file:// image taints the canvas unless Chrome is
// told to treat local files as same-origin.
const browser = await chromium.launch({
  channel: process.env.QA_CHANNEL ?? 'chrome',
  args: ['--allow-file-access-from-files'],
});
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(harness).href);

  const box = await page.evaluate(async () => {
    const img = document.getElementById('i');
    if (!img.complete) await img.decode();
    const { naturalWidth: W, naturalHeight: H } = img;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    c.getContext('2d').drawImage(img, 0, 0);
    const d = c.getContext('2d').getImageData(0, 0, W, H).data;

    // Search only the bottom-right quadrant for near-white pixels.
    const x0 = Math.floor(W * 0.75);
    const y0 = Math.floor(H * 0.65);
    let minX = W, minY = H, maxX = 0, maxY = 0, hits = 0;
    for (let y = y0; y < H; y++) {
      for (let x = x0; x < W; x++) {
        const i = (y * W + x) * 4;
        if (d[i] > 205 && d[i + 1] > 205 && d[i + 2] > 205) {
          hits++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    return { W, H, hits, minX, minY, maxX, maxY };
  });

  if (!box.hits) {
    console.log('no bright pixels found in bottom-right quadrant');
  } else {
    const pct = (v, t) => ((v / t) * 100).toFixed(1) + '%';
    console.log(`frame ${box.W}x${box.H}, ${box.hits} bright px`);
    console.log(`  x: ${box.minX}..${box.maxX}  (${pct(box.minX, box.W)}..${pct(box.maxX, box.W)})`);
    console.log(`  y: ${box.minY}..${box.maxY}  (${pct(box.minY, box.H)}..${pct(box.maxY, box.H)})`);
    console.log(
      `  widest safe top-anchored crop ratio: ${(box.W / box.minY).toFixed(3)}:1 ` +
        `(visible height ${box.minY}px of ${box.H})`,
    );
  }
} finally {
  await browser.close();
  rmSync(harness, { force: true });
}
