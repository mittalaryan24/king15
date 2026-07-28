# MEDIA SOURCES

Every externally sourced asset in this prototype, with provenance.

> **NONE OF THIS IS KING15's WORK.**
> All imagery and footage below is licensed temporary development media. It
> exists so the site could be designed against real photography instead of grey
> placeholder plates. No project name, client name, vehicle, location, date,
> award or testimonial is attached to any asset anywhere on the site, and the
> only claim made about any image is its service category.

---

## 1 — STILL PHOTOGRAPHY

**Library:** Pexels · **Licence:** [Pexels License](https://www.pexels.com/license/)
— free for commercial use, no attribution required, modification permitted.
Photographers are credited here regardless, because not being obliged to credit
someone is not a reason not to.

**Status:** all TEMPORARY. Replace with approved KING15 work before launch.

**Processing:** each master was downloaded at 1800px, then cut to a wide (3:2,
2000×1333) and a portrait (4:5, 1200×1500) master by `scripts/build-media.mjs`
using an attention-based crop. `next/image` derives responsive sizes and modern
formats from these.

### The eight worlds

| Local file | Category | Photographer | Source |
|---|---|---|---|
| `worlds/dream-car-delivery-{wide,portrait}.jpg` | Dream Car Delivery | svjae | https://www.pexels.com/photo/27968215/ |
| `worlds/wedding-{wide,portrait}.jpg` | Wedding | The Visionary Vows | https://www.pexels.com/photo/37331192/ |
| `worlds/business-branding-{wide,portrait}.jpg` | Business Branding | ogutomacedo | https://www.pexels.com/photo/19222066/ |
| `worlds/makeup-{wide,portrait}.jpg` | Makeup | Hayana Fernanda | https://www.pexels.com/photo/16458598/ |
| `worlds/gym-{wide,portrait}.jpg` | Gym | Tima Miroshnichenko | https://www.pexels.com/photo/6389516/ |
| `worlds/property-{wide,portrait}.jpg` | Property | toulouse | https://www.pexels.com/photo/3098894/ |
| `worlds/portrait-{wide,portrait}.jpg` | Portrait | Nikhil Aryan | https://www.pexels.com/photo/20793678/ |
| `worlds/drone-{wide,portrait}.jpg` | Drone | Denys | https://www.pexels.com/photo/12534224/ |

### Selected frames (contact sheet)

| Local file | Category | Photographer | Source |
|---|---|---|---|
| `frames/frame-01-*.jpg` | Automotive detail | Tima Miroshnichenko | https://www.pexels.com/photo/6872573/ |
| `frames/frame-02-*.jpg` | Beauty detail | Galina Yarovaya | https://www.pexels.com/photo/10292573/ |
| `frames/frame-03-*.jpg` | Automotive detail | Kagan Karatay | https://www.pexels.com/photo/29909550/ |
| `frames/frame-04-*.jpg` | Portrait | Eric Moura | https://www.pexels.com/photo/35964821/ |
| `frames/frame-05-*.jpg` | Property / interior | Nada Ashraf | https://www.pexels.com/photo/34971588/ |
| `frames/frame-06-*.jpg` | Wedding | SVEM Mark | https://www.pexels.com/photo/34575973/ |
| `frames/frame-07-*.jpg` | Business branding | Pexels contributor | https://www.pexels.com/photo/11388583/ |
| `frames/frame-08-*.jpg` | Automotive detail | Ron Lach | https://www.pexels.com/photo/9530584/ |
| `frames/frame-09-*.jpg` | Gym | vasmith | https://www.pexels.com/photo/33360904/ |
| `frames/frame-10-*.jpg` | Drone | Fatih Turan | https://www.pexels.com/photo/8417928/ |
| `frames/process-*.jpg` | Business branding | Ron Lach | https://www.pexels.com/photo/7778897/ |

The full reviewed candidate pool (33 images, of which 18 were selected) is
recorded in `scripts/media-candidates.json`; the selection in
`scripts/media-selects.json`.

---

## 2 — HERO FILM

Every hero asset is built by **`node scripts/build-hero.mjs`** from the single
client master. Do not hand-edit any of them — regenerate.

| Output | Spec | Size |
|---|---|---|
| `video/hero-desktop.mp4` | 1280×720, 10.0s, H.264 high, CRF 23, faststart | 1.78 MB |
| `video/hero-mobile.mp4` | 576×720 (4:5 crop at x 352), CRF 27, faststart | 576 KB |
| `hero/poster-wide.jpg` | 1280×720, frame 0 | 83 KB |
| `hero/poster-portrait.jpg` | 576×720, frame 0, same crop as the mobile encode | 42 KB |
| `hero/social-card.jpg` | 1200×630, cut from t=9.2s | 63 KB |

| | |
|---|---|
| **Master** | `_client/A_premium_cinematic_commercial.mp4` (git-ignored) |
| **Category** | Dream Car Delivery — hero |
| **Origin** | Supplied by the client |
| **Provenance** | **AI-generated.** Carried a Google/Gemini-family generator watermark. |
| **Master specs** | 1280×720, 10.01s, H.264, 2.4 MB |
| **Status** | **TEMPORARY — must be replaced before launch** |

The clip matches the intended hero arc almost exactly: macro headlight detail →
front-quarter reveal → full side profile → held rear-three-quarter composition
in a concrete architectural space.

### Three faults that were fixed

**1. The shipped video was a different car from the poster.**
`hero-desktop.mp4` and `hero-mobile.mp4` were a **red** coupe while both
posters — and the client's own master — are a **blue** one. The poster painted
first and the film faded over it, so the hero visibly changed vehicle about a
second after load. Both encodes are now rebuilt from the master.

**2. The mobile encode did not match its own poster.**
A 16:9 video faded over a 4:5 poster, and a landscape film was then scaled
~2.4× to cover a portrait phone viewport — most of its bitrate spent on pixels
`object-fit: cover` immediately discarded, and the visible part soft. Mobile now
gets a purpose-cut 4:5 encode and a poster cut from the identical window, so
the handoff is invisible.

**3. The watermark was hidden by the layout rather than removed.**
A four-point sparkle sat at **x 1136–1184, y 576–625** of the 1280×720 frame,
static in every frame (measured by `scripts/measure-watermark.mjs`). It was
kept off screen by a 1.22 CSS over-scale plus `object-position: left`, which
made the hero's crop, aspect ratio and drift animation all load-bearing for a
rights problem — and shipped the mark to every browser regardless.

It is now removed at the source with ffmpeg `delogo`, so it is **physically
absent from every file the site serves**. Verified by re-running
`measure-watermark.mjs` against a frame of the output: no bright pixels in the
bottom-right quadrant. With the mark genuinely gone the CSS was freed to frame
the film on its merits — full frame, centred, at a gentle 1.03→1.10 push.

### ⚠ Still a launch blocker

Removing a watermark does not make this footage KING15's to use.

- **It is AI-generated**, and it is not the studio's own work.
- **The car is a clearly identifiable Aston Martin DBS**, with the winged badge
  visible on the rear and the wheel centre caps. Using a marque's trademarked
  design and badging to advertise an unrelated commercial service is a rights
  question KING15 has no clearance for. No text anywhere on the site names the
  vehicle, but the footage itself remains a risk.

**Recommendation:** regenerate the hero film from `docs/HERO_VIDEO_PROMPT.md`,
which specifies a non-badged vehicle of no identifiable marque and no
watermark — then re-run `scripts/build-hero.mjs`, which needs no changes.

A minor note: the clip is 10s where the brief asked for 5–8s. It loops
acceptably but a purpose-generated 6s film would loop better.

---

## 3 — WHAT WAS DELIBERATELY NOT USED

The V1 project's stock library (`/d/King15/public/media/stock`, 30 files) was
reviewed and **rejected wholesale**:

- Wide and portrait variants were the same photograph re-cropped, so the
  library was ~15 distinct images presented as 30.
- Palette conflicts that could not be graded out: a hot-pink beauty backdrop,
  green Scottish highlands standing in for "Drone", a beige living room.
- Category mismatches: "Business Branding" was an empty office interior;
  "Drone" was a ground-level landscape.
- **Rights problems:** visible BUGATTI, PORSCHE, Chevrolet and Audi badging,
  and in one case a **readable number plate** — all explicitly ruled out.
- V1 recorded only library-level provenance (“Unsplash / Mixkit”) with no
  per-asset URLs or photographer credits, so its assets could not have been
  documented to the standard this file requires.

Nothing from that library ships in V2.

---

## 4 — FONTS

| Family | Source | Licence |
|---|---|---|
| Instrument Serif | Google Fonts via `next/font/google` | SIL Open Font License 1.1 |
| Schibsted Grotesk | Google Fonts via `next/font/google` | SIL Open Font License 1.1 |
| Martian Mono | Google Fonts via `next/font/google` | SIL Open Font License 1.1 |

All self-hosted at build time — no runtime request to Google, no CLS.

---

## 5 — BEFORE LAUNCH

- [ ] Replace all 18 stills with approved KING15 photography
- [ ] Replace the hero film — it is AI-generated and the car is a badged Aston
      Martin. The watermark is gone; the rights problem is not.
- [ ] Re-encode at 5–8s with a clean loop point (`scripts/build-hero.mjs` needs
      no changes — point it at the new master)
- [ ] Confirm no asset implies a client relationship KING15 does not have
- [ ] Set `NEXT_PUBLIC_SITE_URL` so canonicals, OG URLs and the sitemap resolve
      to the real domain
