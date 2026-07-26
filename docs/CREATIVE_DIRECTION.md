# KING15 V2 — CREATIVE DIRECTION

Internal creative brief for the homepage visual prototype. Written before
implementation; every decision downstream is answerable to it.

---

## PART 1 — WHAT THE REFERENCES TAUGHT

Each reference was studied for one principle. Nothing was copied. What was
deliberately left behind is recorded as carefully as what was taken, because
the failure mode of a reference stack is averaging it.

### A — Builders Club · media dominance

**Principle extracted.** The work is not placed *inside* the interface; the
work *is* the interface. Chrome shrinks until the imagery is doing the
structural job — carrying weight, setting rhythm, defining edges.

**Deliberately rejected.** Their project-grid navigation model and the density
of simultaneous moving thumbnails. KING15 is a local commercial studio, not a
collective's index — a visitor must be able to find a price and a phone number,
and a wall of autoplaying tiles buries that.

**Where it lands.** Media is the page's structural material. Sections are
defined by image edges rather than by cards or containers. No image is ever
decoration sitting beside "the real content".

### B — Wow Tapes · the moving image as brand material

**Principle extracted.** Film is not a background layer behind a headline. It
is one of the primary brand materials, treated with the same seriousness as the
logotype. Very little conventional UI is needed when the footage is good.

**Deliberately rejected.** The full-bleed autoplaying showreel opening. Our
hero film is 10 seconds of a single vehicle; stretching it to full-viewport
wallpaper would expose it as a loop and reduce it to texture.

**Where it lands.** The hero film sits in a **held frame**, not a background.
It is the first thing that reads as *film*, and it is given a border, a frame
number and an edge code — apparatus that says "this is footage", not "this is a
hero section".

### C — Studio Freight · the website itself is designed

**Principle extracted.** Typography, navigation, spacing, motion and state all
read as expressions of a single authored concept. Nothing looks defaulted.

**Deliberately rejected.** Scroll hijacking, cursor-following novelties, and
experimental navigation that costs discoverability. This site must convert.

**Where it lands.** The frame-number system, the edge codes, the selection
mark, the rule weights and the transition timing all derive from one idea (see
Part 2). Native scrolling is untouched.

### D — Form Films · commercial clarity

**Principle extracted.** A production company still has to generate enquiries.
Restraint and legibility are not opposites of art direction.

**Deliberately rejected.** Their comparatively conventional section stacking.

**Where it lands.** Booking, WhatsApp and phone are reachable from the sticky
header at every scroll position, the packages chapter is unambiguous about
price and inclusion, and the final chapter is a real conversion moment rather
than a decorative outro.

### E — BX Film Studio · editorial composition

**Principle extracted.** Images may break the grid, interrupt typography, and
appear at radically different scales. Contact-sheet and collage thinking beats
uniform tiles. Tension is a compositional tool.

**Deliberately rejected.** Its visual identity, its colour work, and
grid-breaking for its own sake. Every break here has a reason.

**Where it lands.** The Selected Frames chapter is a genuine contact sheet with
deliberately unequal frames. Typography crosses image boundaries in the
philosophy chapter. Nothing is `width:100%; border-radius:16px`.

### F — Hispano Suiza · let the hero object breathe

**Principle extracted.** Premium automotive presentation is mostly negative
space and patience. The object is not improved by putting three buttons on it.

**Deliberately rejected.** The near-empty luxury-brochure pacing — KING15 needs
more information density than a marque site.

**Where it lands.** Nothing is ever overlaid on the car within the film frame.
Typography sits *beside* and *below* the frame, in its margins. The film is
allowed several seconds of silence before the page asks for anything.

---

## PART 2 — THE KING15 CREATIVE THESIS

> ## THE SELECT
> **A studio is judged by what it chooses to keep.**

A photographer shoots hundreds of frames. The craft — the thing actually being
sold — is not the shutter press. It is the judgement that discards 400 frames
and keeps one. KING15's real product is taste.

So the website does not merely *display* finished work. It performs the act
that produces the work: **it selects, in front of you.**

### The visual grammar: SHEET → SELECT → HOLD

Every chapter is in one of three states, and the page's pacing is the rhythm of
moving between them:

| State | What it looks like | What it does |
|---|---|---|
| **SHEET** | Many small frames, dense, edge-coded, contact-sheet | Establishes range and volume of work |
| **SELECT** | One frame marked and lifted out of the sheet | The moment of judgement — where blue appears |
| **HOLD** | A single frame given the whole viewport and silence | Lets the image do the emotional work |

Dense → singular → dense is the pacing engine. It is why the page has rhythm
instead of being a stack of sections, and it is the direct answer to the
"dead space vs. luxury whitespace" problem: whitespace in this system is always
*the space around a select*, which is anticipation, not absence.

### The colour law

This is the single most important constraint in the system, and it is what
prevents the V1 failure of "pale grey page + blue lines".

> **Powder blue is the editor's grease-pencil mark. It appears only on what has
> been selected.**

On a physical contact sheet, the editor rings the keeper in chinagraph pencil.
That is the *only* job blue has here:

- the active/current item in the services index
- the frame number of the chapter you are currently in
- focus rings and hover marks
- the rule under a live link
- the "MOST POPULAR" mark on the Signature tier

Blue is never a background, never a gradient, never a large fill, and never
applied to something the user has not touched or that the studio has not
chosen. It is scarce by law, which is what makes it read as identity rather
than as corporate trim.

### Why this thesis and not the examples offered

"Eight worlds through one lens" describes the services chapter but gives no
grammar for the rest of the page. "Every scroll advances another frame" is a
motion idea, not an identity. *The Select* is stronger because it is
simultaneously a **business argument** (you are paying for judgement), a
**layout system** (sheet/select/hold), a **colour law** (blue = chosen), and a
**typographic system** (frame numbers, edge codes) — one idea that answers
every design question the page asks.

---

## PART 3 — THE SYSTEM

### Typography

Three families, each with a distinct semantic job. The contrast between them is
the brand voice.

| Role | Family | Job |
|---|---|---|
| **Editorial / emotional** | **Instrument Serif** | Chapter titles, the manifesto, prices. High-contrast, cinematic, unmistakably art-directed. |
| **Structural** | **Schibsted Grotesk** | Service names, navigation, body, buttons. Clean and modern without being Inter. |
| **Apparatus** | **Martian Mono** | Frame numbers, edge codes, captions, timecodes. Only ever 10–12px, wide-tracked, uppercase. |

Archivo and Inter are deliberately not used — V1's pairing is not inherited.
All three are self-hosted through `next/font/google`, so there is no external
font request and no layout shift.

The serif/grotesk contrast maps directly onto the brand line: *Not just
pictures* (grotesk, factual) / *Pure emotions* (serif italic, felt).

### Colour

```
--paper   #F2EEE7   warm white — editorial chapters
--ink     #0B0D0F   near-black, faintly blue — cinematic chapters
--select  #7FB2D4   powder blue — the mark of selection ONLY
```

The page alternates between **ink chapters** (media-dominant, cinematic) and
**paper chapters** (editorial, typographic). That alternation is the second
pacing device after sheet/select/hold. Neither mode is "the background colour";
both are deliberate stock choices.

Warm white, not grey. V1's pale grey is exactly what made it read as a
template.

### Composition

A 12-column grid exists so that things can be placed *against* it. Frames are
allowed to break the margin, bleed off one edge, or sit at deliberately
unequal scale within a sheet. But every break is intentional and repeated —
grid-breaking becomes a system rather than an accident.

### Motion

Motion serves reveal, focus and continuity. Techniques used: frame-mask reveals
(images uncover rather than fade), a focus pull for type (blur and lift, like a
lens racking in), hard cuts for display lines, the live select mark cycling
across the contact sheet, and desktop-only parallax on full-bleed frames.

Explicitly avoided: everything fading upward, bounce, springs, 3D — and,
above all, **scroll hijacking**.

That last one is the rule most easily broken by accident, because pinning the
page and scrubbing content sideways looks like film-making. It is not. A camera
move the viewer cannot stop, reverse or skip is not cinematic; it is a loss of
control dressed up as one. Chapters 03, 04 and 06 all move laterally and none
of them touch the page scroll to do it:

| Chapter | Mechanism | Who is driving |
|---|---|---|
| 03 Eight Worlds | native scroll-snap rail | flick, drag, arrow keys, step buttons, direct jump |
| 04 Everything We Shoot | native free-scrolling rail | as above; drifts slowly until touched, then stops for good |
| 06 How It Is Made | tab pattern | tap or arrow-key any of six steps; auto-advances until touched |

Anything that moves on its own surrenders permanently on the first sign of
intent, and never takes the controls back.

`prefers-reduced-motion` produces a fully composed static page — all reveals
resolve to their end state, snapping and auto-advance are off, the hero shows
the poster, nothing is missing.

### Performance on real phones

The site is built to hold up on an old mid-range handset, which is a design
constraint here rather than an optimisation pass:

- viewport heights ship a `vh` fallback before `svh` — an unsupported unit
  voids the whole declaration and would collapse the hero to nothing
- the permanent `breathe` drift on stills is desktop-only; a dozen animating
  full-bleed layers is the most expensive thing on the page
- parallax is desktop-only for the same reason — it requires over-scaled layers
  that repaint on every scroll frame
- the `filter: blur()` half of the focus pull is desktop-only; small screens get
  the compositor-only half
- travel rules are written straight to `style` rather than held in React state,
  so flicking a rail does not re-render its panels sixty times a second
- every self-running effect is gated on an IntersectionObserver and genuinely
  torn down — no idle `requestAnimationFrame` loops
- grain drops its blend mode on small screens

### Mobile (390px is a primary target)

Mobile is recomposed, not stacked:

- Hero film switches to a **4:5 portrait crop** with its own poster
- The services index stays a rail, sized to one-and-a-bit frames so the swipe is
  self-evident, with the live world named beneath it
- The contact sheet runs 3 across instead of 4, and is reached immediately after
  the sentence it illustrates rather than behind the client claims
- The process stepper's six tabs become a scrolling rail, so every target keeps
  its full 44px
- Packages become stacked editorial rows, prices still oversized
- Conversion moves to a persistent bottom bar

Every interactive target is at least 44px, and layout is verified at **360px**
as well as 390 — 360 is still the common width on older Android hardware, and it
is where a layout that merely "works on mobile" starts to overflow.

### Conversion

Integrated, not bolted on. Booking lives in the header at all times, in the
packages chapter as typographic links, and as a full final chapter. WhatsApp
and phone are derived from one canonical number constant — no component writes
a phone number literal.

---

## PART 4 — CHAPTER PLAN

| # | Chapter | State | Mode |
|---|---|---|---|
| 01 | The opening frame — hero film held in an editorial frame | HOLD | ink |
| 02 | **The Select** — a contact sheet the studio edits in front of you | SHEET→SELECT | paper |
| 03 | Eight worlds — the services rail | SHEET | ink |
| 04 | Everything we shoot — the storm | SHEET | ink |
| 05 | **Not just pictures. Pure emotions.** — the manifesto | HOLD | paper |
| 06 | How it is made — the six-step process | — | paper |
| 07 | Dream Car Delivery — packages | SELECT | ink |
| 08 | Book the next one — final conversion | — | paper |

Chapter 02 is where the thesis stops being a claim. Twelve frames sit dimmed and
desaturated, one is ringed in the grease-pencil blue and returned to full
colour, and the ring moves every few seconds. Discarding eleven frames to keep
one *is* the product, and this is the only place the visitor watches it happen
rather than reading an assertion that it does.

---

## PART 5 — HONESTY CONSTRAINTS

These are not negotiable and are enforced in the content layer.

- All photography and the hero film are **licensed temporary stock**, not
  KING15's work. No project names, client names, vehicles, locations, dates or
  testimonials are attached to any asset.
- Only client-supplied claims appear as claims, rendered as client statements,
  never as verified fact.
- Package names, prices and inclusions are reproduced exactly as supplied and
  must not be rationalised.
- The hero film's known defects (generator watermark, trademarked vehicle) are
  recorded in `MEDIA_SOURCES.md` and must be resolved before launch.
