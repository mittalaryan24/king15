/**
 * Builds every hero asset — both video encodes, both posters and the social
 * card — from the single client master in `_client/`.
 *
 * Usage: node scripts/build-hero.mjs
 *
 * ---------------------------------------------------------------------------
 * WHY THIS EXISTS, AND WHAT CHANGED
 *
 * The shipped hero had drifted off the master in three ways at once:
 *
 *   1. The video was a DIFFERENT CAR from the poster. `hero-desktop.mp4` /
 *      `hero-mobile.mp4` were a red coupe; the posters, and the client's own
 *      master, are a blue one. The poster painted first, then the film faded
 *      over it and the car changed colour mid-shot.
 *   2. The mobile encode was 16:9 while the mobile poster was 4:5, so the
 *      handoff also changed framing, and a landscape film was being blown up
 *      ~2.4x to cover a portrait phone viewport.
 *   3. The watermark was handled by CROPPING IN CSS. That worked, but it made
 *      the layout load-bearing for a rights problem: any future change to the
 *      hero's aspect, object-position or scale could put the mark back on
 *      screen, and the shipped file still contained it either way.
 *
 * All three are fixed at the source here rather than in the layout.
 *
 * WATERMARK. The master carries a four-point generator sparkle at
 * x 1136..1184, y 576..625 of its 1280x720 frame, static in every frame
 * (measured by scripts/measure-watermark.mjs). `delogo` interpolates it away
 * from the surrounding pixels, so it is PHYSICALLY ABSENT from every file this
 * script writes. Verified with measure-watermark.mjs against the output.
 *
 * Because the mark is genuinely gone, the CSS no longer has to defend against
 * it: the hero can use the whole frame, centred, at a gentle drift scale — see
 * HeroFilm.tsx.
 *
 * STILL A LAUNCH BLOCKER. Removing the watermark does not make this footage
 * KING15's to use. It is AI-generated and the car is an identifiable Aston
 * Martin. See docs/MEDIA_SOURCES.md §2.
 * ---------------------------------------------------------------------------
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const MASTER = '_client/A_premium_cinematic_commercial.mp4';
const OUT_VIDEO = 'public/media/video';
const OUT_HERO = 'public/media/hero';

/** The measured watermark box, padded by ~10px on every side. */
const DELOGO = 'delogo=x=1126:y=566:w=70:h=70';

/**
 * The mobile crop: 4:5, source x 352..928.
 *
 * Chosen by inspecting the whole clip, not by centring on principle. The film
 * is a slow orbit that ends on a held rear-three-quarter, and at this window
 * the car fills the portrait frame at every point in the arc. Tighter (9:16)
 * lost the nose and tail on the side-profile beat and read as an abstract blue
 * panel rather than a car.
 */
const MOBILE_CROP = { w: 576, h: 720, x: 352, y: 0 };

/** The frame the social card is cut from — the held rear-three-quarter. */
const CARD_AT = '00:00:09.2';

const run = (args) => execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const kb = (f) => `${Math.round(statSync(f).size / 1024)} KB`;

mkdirSync(OUT_VIDEO, { recursive: true });
mkdirSync(OUT_HERO, { recursive: true });

/* -------------------------------------------------------------- the encodes */

/**
 * Desktop — full frame, no crop. `faststart` moves the index to the head of the
 * file so playback can begin before the whole thing has arrived; without it a
 * progressive download has to complete first, which on the hero is the entire
 * first impression.
 */
console.log('video:');
run([
  '-i', MASTER,
  '-vf', DELOGO,
  '-an',
  '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-crf', '23', '-preset', 'slow',
  '-movflags', '+faststart',
  `${OUT_VIDEO}/hero-desktop.mp4`,
]);
console.log(`  hero-desktop.mp4  1280x720   ${kb(`${OUT_VIDEO}/hero-desktop.mp4`)}`);

/**
 * Mobile — cropped to portrait BEFORE encoding, so a phone downloads only the
 * pixels it will actually display. The previous 16:9 encode spent most of its
 * bitrate on parts of the frame that object-cover threw away off both sides.
 */
const { w, h, x, y } = MOBILE_CROP;
run([
  '-i', MASTER,
  '-vf', `${DELOGO},crop=${w}:${h}:${x}:${y}`,
  '-an',
  '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p',
  '-crf', '27', '-preset', 'slow',
  '-movflags', '+faststart',
  `${OUT_VIDEO}/hero-mobile.mp4`,
]);
console.log(`  hero-mobile.mp4   ${w}x${h}    ${kb(`${OUT_VIDEO}/hero-mobile.mp4`)}`);

/* -------------------------------------------------------------- the posters */

/**
 * Cut from frame 0 of the DELOGGED master, at exactly the framing each encode
 * uses. That is what makes the poster-to-video handoff invisible: the first
 * video frame the browser paints is pixel-identical to the poster it replaces.
 */
console.log('posters:');
const frame0 = '.qa/hero-frame0.png';
mkdirSync('.qa', { recursive: true });
run(['-i', MASTER, '-vf', DELOGO, '-frames:v', '1', frame0]);

await sharp(frame0)
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${OUT_HERO}/poster-wide.jpg`);
console.log(`  poster-wide.jpg     1280x720   ${kb(`${OUT_HERO}/poster-wide.jpg`)}`);

await sharp(frame0)
  .extract({ left: x, top: y, width: w, height: h })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${OUT_HERO}/poster-portrait.jpg`);
console.log(`  poster-portrait.jpg ${w}x${h}    ${kb(`${OUT_HERO}/poster-portrait.jpg`)}`);

/* ------------------------------------------------------------ the social card */

/**
 * A dedicated 1200x630 card rather than reusing the hero poster.
 *
 * The poster is a macro headlight — beautiful at full-bleed, unreadable as a
 * 400px-wide thumbnail in a WhatsApp preview, which is the single place this
 * business's links actually get shared. The card is cut from the held wide
 * shot instead, where the subject is legible at any size.
 */
console.log('social:');
const cardFrame = '.qa/hero-card.png';
run(['-ss', CARD_AT, '-i', MASTER, '-vf', DELOGO, '-frames:v', '1', cardFrame]);

await sharp(cardFrame)
  .resize(1200, 630, { fit: 'cover', position: 'center' })
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${OUT_HERO}/social-card.jpg`);
console.log(`  social-card.jpg     1200x630   ${kb(`${OUT_HERO}/social-card.jpg`)}`);

console.log('\ndone');
