# KING15 HERO FILM — GENERATION BRIEF

Production-ready brief for generating the Dream Car Delivery hero film in
Google Veo / Flow.

**I do not have access to Veo or Flow.** Nothing in this document has been
generated or tested by me — it is a specification written to be pasted
directly into the tool by someone who does have access.

The current prototype ships a temporary clip supplied with the project. That
clip carries a generator watermark and a trademarked vehicle, so it must be
replaced regardless of how good it looks — see `MEDIA_SOURCES.md`.

---

## 1 — CREATIVE CONCEPT

The opening frame of the site is the opening shot of a car commercial. It is
the visual proof of the studio's central claim: KING15 films a delivery day
like a marque films a launch.

The film is **not** a montage and **not** a showreel. It is one continuous
move, and its job is to make the viewer believe the studio has taste before
they have read a single word.

Thesis alignment: this shot is a **HOLD** — one frame, given silence. The
camera never cuts. Restraint is the point.

## 2 — THE EXACT SHOT

A single unbroken take, 6 seconds.

```
0.0 – 1.6s   MACRO. Headlight internals fill the frame. Reflections drift
             across the lens housing as the camera creeps. Almost abstract —
             the viewer is not yet sure what they are looking at.

1.6 – 3.4s   REVEAL BEGINS. The move widens and slides back along the car's
             shoulder line. Front wing, mirror and wheel arch enter frame.
             The object resolves into "a car".

3.4 – 5.0s   FULL READ. The vehicle becomes legible in three-quarter front
             view, sitting in its environment.

5.0 – 6.0s   HOLD. Camera settles. The car is still. Composition is weighted
             to the RIGHT of frame, leaving clean negative space on the LEFT.
             No movement except a slow drift of reflection.
```

## 3 — CAMERA MOVEMENT

- Single continuous move. **No cuts.**
- Gimbal-stabilised lateral dolly, right to left, with a slight arc outward.
- Constant, slow velocity — roughly 0.15 m/s equivalent. It should feel
  motorised, not handheld.
- Gentle ease-out over the final 1.2s, settling to a complete stop.
- Camera height rises marginally through the move, from just below the
  headlight to roughly wheel-arch height.
- **No** whip pans, no crash zooms, no drone move, no orbit, no rack focus
  gimmicks.

## 4 — LENS AND CINEMATOGRAPHY

- Large-format digital cinema look; anamorphic-adjacent but not heavily
  streaked.
- Opening on the equivalent of a 100mm macro, resolving to roughly 35mm by the
  hold.
- Shallow but controlled depth of field — T2.8-equivalent. The car stays sharp;
  the background falls away softly.
- Slight highlight roll-off, gentle halation on specular hits.
- Fine, natural grain. No digital sharpening.
- 24fps, 180° shutter.

## 5 — LIGHTING

- Large soft overhead source, as if from a diffused skylight, producing one
  long unbroken specular highlight that travels down the body as the camera
  moves. **This travelling highlight is the most important lighting element —
  it is what makes the paint look expensive.**
- Cool ambient fill from open sky.
- One warm practical deep in the background for colour separation.
- Contrast is high; shadows are dense and blue-black, never lifted or milky.
- No visible lighting equipment, no light stands, no crew, no reflections of a
  film crew in the bodywork.

## 6 — ENVIRONMENT

Contemporary architectural space — board-formed concrete, polished floor,
full-height glazing, and an implied opening to daylight beyond.

Quiet, expensive, and **empty**. No people, no signage, no logos, no text on
walls, no other vehicles, no traffic cones, no clutter.

The floor should be reflective enough to carry a soft inverted image of the
car without becoming a mirror.

## 7 — VEHICLE CHARACTERISTICS

- A modern low-slung performance coupé of **no identifiable marque**.
- **Explicitly: no badges, no emblems, no grille logos, no wheel-centre logos,
  no model lettering, no number plate.** Where a badge would sit, the surface
  is clean.
- Paint: deep metallic blue-black or graphite. It must read almost black in
  shadow and reveal colour only in the highlight.
- Correct, believable automotive geometry: round wheels, consistent panel gaps,
  symmetrical lighting signature, wheels that stay the same size and shape
  throughout the move.
- Clean and dry. No water beading, no dust.

## 8 — COMPOSITION

- Final frame: car occupies the **right 55–60%** of frame.
- Horizon/architectural lines kept level.
- The car's leading edge points into the empty left side, so the composition
  has direction.
- Generous headroom above the roofline.

## 9 — NEGATIVE-SPACE REQUIREMENT (critical for the web build)

The site places typography in the film's margins, never on the car.

- **The left 35% of the final held frame must remain visually quiet** — floor,
  wall or soft gradient only. No detail, no bright highlights, no hard edges.
- The lower-left corner especially must stay clean.
- Avoid any bright element in the outer 8% of any edge, which may be cropped.

If the generated take fills the left side with detail, it is unusable
regardless of how good the car looks.

## 10 — LOOP STRATEGY

The web player loops. The film must survive it.

- End the move fully settled, with only ambient reflection drift.
- The final frame should be **compositionally similar in luminance and colour**
  to the first frame's overall level, so a hard cut back to the macro reads as
  a deliberate return rather than a jump.
- The site additionally cross-fades the last 400ms into the first frame, so a
  perfect match is not required — but a wildly different exposure will show.
- Generate 6.5s and trim to 6.0s so there is material to find the cut point in.

## 11 — GENERATION FAILURE MODES TO REJECT

Discard and regenerate if any of these appear:

- Any watermark or generator badge
- Morphing or drifting body panels; the silhouette changing mid-move
- Malformed, oval or wobbling wheels; spokes that reorganise
- Wheels that do not sit correctly in the arches
- Invented brand marks, badges or lettering (very common — inspect the grille,
  boot and wheel centres frame by frame)
- Readable or half-readable number plates
- Text baked into the footage
- Impossible camera motion, or reflections inconsistent with the camera move
- Reflections showing a crew, a camera or a phone
- People, especially anyone looking at camera
- Doubled or ghosted highlights
- Background architecture that shifts geometry during the move

## 12 — PRODUCTION PROMPT (paste this)

```
A single continuous 6-second luxury automotive commercial shot, 24fps,
large-format digital cinema, anamorphic-adjacent.

Opening on an extreme macro of a modern performance coupe's headlight
internals, the frame almost abstract, faceted lens elements and a thin
LED signature catching a slow travelling reflection.

The camera performs one unbroken gimbal-stabilised lateral dolly from right
to left, arcing slightly outward and rising marginally, at a constant slow
motorised speed. The move progressively reveals the front wing, mirror and
wheel arch, then resolves into a three-quarter front view of the whole car,
easing to a complete stop over the final second.

The car is a low-slung modern performance coupe in deep metallic blue-black
paint, reading almost black in shadow and revealing colour only where a
single long soft specular highlight travels down its shoulder line. The
vehicle carries NO badges, NO emblems, NO grille logo, NO model lettering
and NO number plate; all such surfaces are clean and unmarked. Wheel centres
are plain. Geometry is precise and consistent: perfectly round wheels,
even panel gaps, a stable silhouette that does not change during the move.

The setting is a quiet contemporary architectural space: board-formed
concrete walls, a polished floor with soft inverted reflection, full-height
glazing with daylight beyond. The space is completely empty — no people,
no signage, no text, no other vehicles, no equipment.

Lighting is a single large soft overhead skylight source producing one
continuous travelling highlight on the bodywork, cool ambient fill, and one
warm practical far in the background. High contrast with dense blue-black
shadows, gentle highlight roll-off, subtle halation, fine natural grain.

Final composition places the car in the right 55 percent of frame, leading
edge pointing left, with the left third of the frame left deliberately
empty and visually quiet — plain floor and wall only, no detail, no bright
highlights.

Photorealistic, restrained, premium automotive commercial cinematography.
No text, no watermark, no logos, no on-screen graphics.
```

## 13 — ALTERNATIVE PROMPT (static-camera variant)

Use if the moving take keeps producing geometry drift — a locked-off camera is
far more stable to generate.

```
A locked-off 6-second luxury automotive commercial shot, 24fps, large-format
digital cinema, shallow depth of field.

The camera does not move. A modern low-slung performance coupe in deep
metallic graphite sits stationary in a quiet board-formed concrete
architectural space with a polished reflective floor and full-height glazing.

All motion in the frame comes from light alone: a large soft overhead source
slowly travels, drawing one long specular highlight down the car's shoulder
line from nose to tail across the full six seconds, while soft shadows shift
almost imperceptibly across the concrete behind.

The vehicle carries NO badges, NO emblems, NO grille logo, NO lettering and
NO number plate. Wheels are perfectly round with plain centres and do not
rotate. The space is empty of people, signage and equipment.

High contrast, dense blue-black shadows, cool ambient fill, one warm
practical in the far background, fine natural grain. The car occupies the
right 55 percent of frame; the left third is plain quiet floor and wall with
no detail.

Photorealistic premium automotive commercial cinematography. No text, no
watermark, no logos.
```

## 14 — DESKTOP GENERATION / CROP STRATEGY

- Generate at **16:9, highest available resolution** (target 1920×1080).
- The site presents the desktop hero in a **3:2 frame** using
  `object-fit: cover; object-position: left`.
- From a 16:9 master this shows the **left 84%** of the frame.
- **Therefore: compose for 3:2 safety.** Keep the car and all essential
  composition inside the left 84% of the 16:9 frame. Treat the right 16% as
  bleed.
- This is also why nothing important may sit in the outer edges.

## 15 — MOBILE GENERATION / CROP STRATEGY

- The site presents mobile in a **4:5 portrait frame**,
  `object-position: center`, which from a 16:9 master shows only the **central
  45%** of the width.
- A 16:9 master centre-cropped to 4:5 is a severe crop: the wide "car in
  architecture" composition will not survive it.
- **Preferred:** generate a **second, purpose-framed vertical take** at 4:5 or
  9:16 — a tighter move ending on a front-three-quarter or detail composition
  that reads at 390px. Deliver as `hero-mobile.mp4`.
- **Acceptable fallback:** centre-crop the desktop master, accepting that the
  environment is lost and the shot becomes a car detail.
- Mobile encode should be a genuinely separate, smaller file — never the
  desktop master.

## 16 — POSTER-FRAME STRATEGY

The hero is architected **poster first, video as enhancement** — the poster is
what the user sees at first paint, and it must look like a deliberate
composition on its own.

- Take the poster from **frame 0** of the final film so there is no visual jump
  when playback starts.
- Export two posters, each pre-cropped so no crop maths happens in the browser:
  - `poster-wide.jpg` — 3:2, matching the desktop crop window exactly
  - `poster-portrait.jpg` — 4:5, matching the mobile crop window exactly
- Quality ~85 JPEG. These are small; do not over-optimise them into mush.
- The poster must never be a black frame. If frame 0 is dark, choose the first
  frame with a readable composition and trim the film to start there.

## 17 — RECOMMENDED WEB ENCODE

| | Desktop | Mobile |
|---|---|---|
| Container | MP4 | MP4 |
| Codec | H.264 High, `yuv420p` | H.264 High, `yuv420p` |
| Resolution | 1920×1080 | 1080×1350 (4:5) |
| Bitrate | ~3.5 Mbps VBR, 2-pass | ~1.2 Mbps VBR |
| Target size | **≤ 3 MB** | **≤ 900 KB** |
| Audio | **none — strip entirely** | none |
| `faststart` | yes (`-movflags +faststart`) | yes |

Also ship a **WebM/VP9** sibling where convenient — it is typically 25–30%
smaller and lets headless/Chromium environments decode it, which the current
H.264-only clip cannot.

Reference commands:

```bash
# strip audio, faststart, 2-pass
ffmpeg -i master.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -b:v 3500k -pass 1 -movflags +faststart -f mp4 /dev/null
ffmpeg -i master.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -b:v 3500k -pass 2 -movflags +faststart hero-desktop.mp4

# poster from frame 0
ffmpeg -i hero-desktop.mp4 -vf "select=eq(n\,0)" -vframes 1 -q:v 3 poster.jpg
```

Playback attributes in the page: `muted playsinline loop preload="none"`,
`autoPlay` only after the poster has painted, suppressed entirely under
`prefers-reduced-motion` and under Save-Data.
