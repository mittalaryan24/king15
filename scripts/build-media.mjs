/**
 * Derives the site's media masters from the reviewed candidate pool.
 *
 * Produces one wide (3:2) and one portrait (4:5) master per select. next/image
 * handles format negotiation and responsive resizing from these, so masters are
 * high-quality JPEG rather than hand-rolled AVIF/WebP sets.
 *
 * The hero posters are cut from the first video frame with the generator
 * watermark cropped OUT of the file, framed to match exactly what the CSS crop
 * shows for the video itself (see docs/MEDIA_SOURCES.md).
 *
 * Usage: node scripts/build-media.mjs
 */
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const selects = JSON.parse(readFileSync('scripts/media-selects.json', 'utf8'));
const CAND = '.qa/candidates';

const WIDE = { w: 2000, h: 1333 }; // 3:2
const PORT = { w: 1200, h: 1500 }; // 4:5

async function emit(srcFile, outDir, slug, focus = 'center') {
  mkdirSync(outDir, { recursive: true });
  const position = focus === 'center' ? sharp.strategy.attention : focus;

  await sharp(srcFile)
    .resize(WIDE.w, WIDE.h, { fit: 'cover', position })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(outDir, `${slug}-wide.jpg`));

  await sharp(srcFile)
    .resize(PORT.w, PORT.h, { fit: 'cover', position })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(outDir, `${slug}-portrait.jpg`));

  console.log(`  ${slug}  <- ${srcFile.split(/[\\/]/).pop()}`);
}

console.log('worlds:');
for (const w of selects.worlds) {
  await emit(join(CAND, `${w.src}.jpg`), 'public/media/worlds', w.slug, w.focus);
}

console.log('frames:');
for (const f of selects.frames) {
  await emit(join(CAND, `${f.src}.jpg`), 'public/media/frames', f.slug);
}

/* -------------------------------------------------------------------------- *
 * Hero posters, cut from the opening frame of the hero film.
 *
 * Master frame is 1280x720. The generator watermark sits at x 1136..1184,
 * y 576..625, so every crop below stops short of x=1136 and the watermark is
 * absent from the shipped file rather than merely covered.
 * -------------------------------------------------------------------------- */
console.log('hero posters:');
mkdirSync('public/media/hero', { recursive: true });
const heroFrame = '.qa/frames-commercial/f00_0.00s.png';

// Desktop: a 2.25:1 cinematic band, source y 0..569 — matches
// `object-position: top` on the video.
//
// The watermark is cropped VERTICALLY here rather than horizontally. That is
// deliberate: cropping the width to 1080 threw away 16% of the only horizontal
// resolution this 1280px master has, and the hero then had to be upscaled 1.78x
// to fill a 1920 viewport, which is exactly why it looked soft. Cropping the
// height instead keeps the full 1280 width — a 1.5x upscale at 1920 and
// near-native at 1440 — and yields a wider, more cinematic frame at the same
// time.
// 1280x560 is exactly 16:7. The hero box is locked to that ratio in CSS rather
// than to a vh height: with a vh height the box aspect changes with the
// viewport, and at 1440x900 it worked out to 2.10:1, which revealed source
// y 0..608 and put the watermark back on screen. A fixed ratio is the only way
// the crop is guaranteed. 560 leaves 16px of margin above the watermark at 576.
await sharp(heroFrame)
  .extract({ left: 0, top: 0, width: 1280, height: 560 })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile('public/media/hero/poster-wide.jpg');
console.log('  poster-wide.jpg   1280x560 (16:7)');

// Mobile: 4:5, source x 352..928 — matches `object-position: center` on the video.
await sharp(heroFrame)
  .extract({ left: 352, top: 0, width: 576, height: 720 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile('public/media/hero/poster-portrait.jpg');
console.log('  poster-portrait.jpg 576x720 (4:5)');

console.log('\ndone');
