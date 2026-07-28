# BLUEPRINT AUDIT

The site measured line by line against `_client/KING15_Website_Blueprint_v1.pdf`
(KING15 Website Blueprint v1.0), recording what is built, what is not, and — for
everything outstanding — whether it is blocked on a decision, on client-supplied
content, or on time.

The blueprint's closing instruction is treated as the governing one:

> **Do not build a photography portfolio. Build a premium business website
> optimized for trust, SEO, performance and conversions.**

---

## 1 — SCORECARD

| Blueprint requirement | Status | Note |
|---|---|---|
| **Vision** — premium, conversion-focused, WhatsApp leads | 🟢 Done | Form, floating buttons, mobile bar and sticky Book Now all route to WhatsApp |
| **Pages** — Home, Services, Portfolio, Reviews, About, Blog, Contact, Book Now | 🟡 3 of 8 | Home, Services, and 8 service pages. See §4 |
| Sticky navigation | 🟢 Done | Real page nav; inverts over dark heroes |
| Full-screen hero video | 🟢 Done | Blue master restored, per-viewport encodes, watermark removed at source |
| Trust section | 🟡 Partial | Three client claims; no reviews or credentials — **blocked** |
| Service cards | 🟢 Done | Eight cards, **each linking to its own landing page** |
| Featured work | 🟢 Done | Twelve frames, all with real alt text |
| Why KING15 | 🟢 Done | Its own section, three concrete method claims |
| Process | 🟢 Done | All six steps in the DOM |
| Package preview | 🟢 Done | Three tiers verbatim, each with its own CTA |
| Testimonials | 🔴 Missing | Built and wired; renders nothing. **Blocked — no client reviews** |
| Instagram feed | 🟡 Partial | Linked band with six tiles. A live feed needs a Graph API token |
| Final CTA | 🟢 Done | With the booking form |
| **Service pages** — hero, portfolio, packages, FAQs, reviews, booking | 🟢 Done | All eight, statically generated |
| **Portfolio** — separate categories, not one gallery | 🟢 Done | One page per category |
| Floating WhatsApp | 🟢 Done | |
| Floating Call | 🟢 Done | |
| Sticky Book Now | 🟢 Done | Header + mobile bar, every page, every scroll position |
| Booking form (Name, Phone, Service, Date, Location, Budget, Message) | 🟢 Done | Composes a WhatsApp message — see §3 |
| **Design system** — minimal luxury, white, sky-blue accent, charcoal, rounded | 🟢 Done | Followed literally. See §2 |
| Next.js 16 · TypeScript · Tailwind · GSAP | 🟡 Partial | GSAP now used only by Lenis smooth scroll — see §5 |
| SEO | 🟢 Done | See §3 |
| Image optimization | 🟢 Done | `next/image`, responsive `sizes`, modern formats |
| Mobile-first | 🟢 Done | Verified 360 / 390 / 768 / 1440 / 1920, no overflow |
| GA4 · Meta Pixel · GTM · Microsoft Clarity | 🟡 Wired | Env-gated; nothing loads until IDs exist. **Blocked on IDs** |

---

## 2 — THE DESIGN SYSTEM IS NOW FOLLOWED LITERALLY

The previous pass diverged from the blueprint deliberately: it alternated
near-black and warm-white chapters with sharp-cornered media, numbered the
sections 01–08, and wrapped the whole thing in a film-apparatus layer (mono edge
codes, a running chapter slate, a loading counter, a custom cursor).

That divergence has been reversed, on instruction. The site is now what the
blueprint asks for:

> *"Minimal luxury. White background, premium sky-blue accent, charcoal text,
> generous whitespace, large typography, rounded cards."*

| Token | Value | Contrast |
|---|---|---|
| Page | `#ffffff` | — |
| Charcoal text | `#1b1f24` | 15.8:1 on white |
| Secondary text | `#5b646d` | 5.9:1 on white |
| Sky accent | `#2e8bc7` | decorative only — never carries text |
| Sky deep | `#1f6a99` | 5.9:1 both as link text on white and under white text |
| Cards | `1.25rem` radius | |

The only dark surfaces left are the hero film and the service-page heroes,
because a full-screen hero video is the blueprint's own first homepage
requirement and film is dark by nature.

**What was removed, and why:** the loading counter (it counted to 100 against
nothing — theatre, and a direct hit to Largest Contentful Paint), the custom
cursor ring, the pulsing record light, the chapter numbering and running slate,
the mono edge-code type layer, and the per-character title split. Individually
each was well made. Together they were a portfolio's art direction on a business
brief, and they were the specific things that made the page read as generated
rather than commissioned.

---

## 3 — WHAT THIS PASS ADDED

### Bugs fixed

1. **The hero video was a red car; the poster and the client's master are blue.**
   The poster painted first and the film faded over it, so the car changed colour
   a second after load. Both encodes rebuilt from the master.
2. **The mobile encode was 16:9 fading over a 4:5 poster** — and a landscape film
   was being scaled ~2.4× to cover a portrait phone. Mobile now gets a
   purpose-cut 4:5 encode.
3. **The generator watermark was hidden by CSS, not removed.** A 1.22 over-scale
   and `object-position: left` kept it off screen, which made the hero's crop and
   drift load-bearing for a rights problem — and shipped the mark anyway. Now
   removed at source with `delogo`, verified absent.
4. **The manifesto body copy was invisible on every viewport.** `.pull` only
   matched on the element carrying `data-shown`, and it was written as a child.
5. **`scroll-margin-top` was 4.5rem against an 85px header**, so anchor jumps
   parked chapters behind the bar.
6. **The OG image was declared 1080×720 and was actually 1280×560**, and was a
   macro headlight — unreadable as a thumbnail. Replaced with a 1200×630 card.
7. **Five of six process steps were absent from the DOM.** The tabbed stepper
   rendered only the active panel, so a section whose entire job is answering
   "what happens if I book?" answered one sixth of it to every crawler.
8. **Eight service cards linked nowhere.** The highest-intent surface on the site
   was not clickable.
9. **Eighteen gallery images had `alt=""` and `aria-hidden`** — a whole section
   invisible to screen readers and image search.
10. **The header rendered a white bar over dark heroes**, and went solid 24px
    into a full-viewport film.

### SEO

- Per-page `title`, `description` and canonical on all 10 routes
- **`Service` schema** on each of the eight landing pages, with `offers` only on
  the one service that has client-supplied prices
- **`FAQPage` schema** on the homepage, the services hub and all eight service
  pages — legitimate because the FAQ component uses native `<details>`, so every
  answer is in the served HTML rather than injected on click
- **`BreadcrumbList` schema** plus matching visible breadcrumbs
- `LocalBusiness` with `areaServed`, an `OfferCatalog` of all eight services now
  carrying real URLs, and `makesOffer` for the three packages
- Sitemap generated from `services.ts` — adding a service adds its URL
- Headings rewritten to carry search intent. "The Select" and "Everything We
  Shoot" became "Eight services, one standard" and "Recent frames"; every service
  H1 names the service and the region

**Deliberately NOT added:** `aggregateRating` or `review` markup. It appears
automatically the day `src/content/reviews.ts` has real entries.

### Booking form

Validates client-side, then opens WhatsApp with all seven fields pre-filled.
No backend, no database, no API key, no spam surface, nothing to silently break.

**The trade-off, stated plainly:** nothing is recorded on our side. If someone
abandons WhatsApp before pressing send, that enquiry is lost with no record it
existed. A `booking_form_submit` event fires at the handoff so the gap between
submissions and messages received is at least measurable.

### Analytics

GA4, GTM, Meta Pixel and Clarity are all wired and all env-gated. Nothing loads
until an ID exists, and all four load `afterInteractive` so no marketing tag sits
in front of the hero.

**Consent is not handled.** The site will have EU visitors and GA4 plus the Pixel
both need a consent signal to be lawful for them. That needs a decision from
KING15 about which tool to use.

---

## 4 — BLOCKED ON YOU

None of these are hard once unblocked.

1. **`NEXT_PUBLIC_SITE_URL`.** Until it is set, canonicals, OG URLs, the sitemap
   and `robots.txt` all point at the fallback Vercel domain, which splits ranking
   signals across two hostnames. **This is the first thing to do at deploy.**
2. **Real photography and a new hero film.** Every image is licensed temporary
   stock and the hero is AI-generated footage of a badged Aston Martin. See
   `MEDIA_SOURCES.md`. **Launch blocker**, both for rights and because the site
   currently shows work that is not KING15's.
3. **Testimonials.** Need real ones — name, service, and permission to publish.
   The sections are built and switch themselves on.
4. **Analytics IDs**, plus a consent decision.
5. **Business address.** Google strongly prefers a postal address on
   `LocalBusiness`, and it is the anchor for a Google Business Profile — the
   single highest-leverage remaining item for "photographer near me".
6. **The remaining pages:** About, Blog, Contact, Reviews. About needs your story
   copy, Blog needs posts, Reviews needs testimonials. Contact could be built
   now if you want it as a separate page rather than the homepage section.
7. **Approve the draft copy.** Everything in `src/content/copy.ts` and every
   `headline`, `intro`, `covers` and `faqs` entry in `src/content/services.ts` was
   written by us and marked as draft. It was written to describe the shoot and
   never to promise a deliverable you have not stated — no turnaround times, no
   shot counts, and no prices for the seven services you have not priced.

---

## 5 — ONE NOTE ON THE STACK

The blueprint's checklist names GSAP. It is still installed and still running —
Lenis drives the smooth scroll off GSAP's ticker — but the scroll-linked
animation it used to do has gone with the chapter sequence. What replaced it is
one CSS-driven reveal behind an IntersectionObserver.

That is a deliberate trade and worth flagging rather than burying: the animation
budget on a conversion-focused site is better spent on the page being fast than
on the page being choreographed. If you want the motion back, GSAP is there.
