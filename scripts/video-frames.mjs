/**
 * Grabs evenly-spaced frames out of a local video file so the clip can be
 * judged visually (there is no ffmpeg on this machine). Renders the video in a
 * real Chrome, seeks, and screenshots the <video> element.
 *
 * Usage: node scripts/video-frames.mjs <path-to-mp4> <outDir> [frameCount]
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve, dirname, basename, join } from 'node:path';

const file = process.argv[2];
const outDir = process.argv[3] ?? '.qa/frames';
const count = Number(process.argv[4] ?? 8);

if (!file) {
  console.error('usage: node scripts/video-frames.mjs <mp4> <outDir> [count]');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const abs = resolve(file);
// The harness page must live beside the video: a file:// page may only read
// file:// siblings, and setContent() pages are about:blank so they cannot.
const harness = join(dirname(abs), `.__frames_${Date.now()}.html`);
writeFileSync(
  harness,
  `<body style="margin:0;background:#000">
     <video id="v" src="${basename(abs)}" muted playsinline
            style="width:100vw;height:100vh;object-fit:contain"></video>
   </body>`,
);

// Playwright's bundled Chromium has no H.264 decoder. Use the locally
// installed Chrome/Edge, which ships proprietary codecs, so the frames are
// real pixels rather than a black box.
const browser = await chromium.launch({ channel: process.env.QA_CHANNEL ?? 'chrome' });

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(pathToFileURL(harness).href);

  const meta = await page.evaluate(
    () =>
      new Promise((res, rej) => {
        const v = document.getElementById('v');
        v.onerror = () => rej(new Error('video failed to load/decode'));
        const done = () =>
          res({ duration: v.duration, w: v.videoWidth, h: v.videoHeight });
        if (v.readyState >= 1) done();
        else v.onloadedmetadata = done;
      }),
  );

  console.log(
    `duration=${meta.duration.toFixed(2)}s  ${meta.w}x${meta.h}  aspect=${(meta.w / meta.h).toFixed(3)}`,
  );

  const video = page.locator('#v');
  for (let i = 0; i < count; i++) {
    const t = (meta.duration * i) / (count - 1 || 1);
    await page.evaluate(
      (time) =>
        new Promise((res) => {
          const v = document.getElementById('v');
          v.onseeked = () => res(null);
          v.currentTime = Math.min(time, v.duration - 0.02);
        }),
      t,
    );
    await page.waitForTimeout(120);
    const name = `${outDir}/f${String(i).padStart(2, '0')}_${t.toFixed(2)}s.png`;
    await video.screenshot({ path: name });
    console.log('wrote', name);
  }
} finally {
  await browser.close();
  rmSync(harness, { force: true });
}
