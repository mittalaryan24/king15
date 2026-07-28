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
 * The hero posters USED to be built here, from a saved frame grab, with the
 * crop sized to keep a generator watermark out of shot.
 *
 * They now belong to `scripts/build-hero.mjs`, which builds the posters, both
 * video encodes and the social card together from the client master — so the
 * poster and the film it fades into can no longer drift apart, which is exactly
 * what had happened (a blue poster over a red film). Run that script instead.
 * -------------------------------------------------------------------------- */

console.log('\ndone  (hero assets: node scripts/build-hero.mjs)');
