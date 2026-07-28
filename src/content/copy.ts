/**
 * DRAFT COPY — authored by us, NOT supplied by the client.
 *
 * Everything in this file is temporary and must be approved or replaced before
 * launch. It is kept in one place precisely so it can be reviewed in one pass.
 *
 * Rules it was written under:
 *   - no cliché photography language ("moments that last forever", "where
 *     stories come alive", "turning moments into memories")
 *   - no invented client names, project names, locations, awards or numbers
 *   - nothing that contradicts or paraphrases a client-supplied line
 *   - every heading states what the section is, in words someone would
 *     actually search for — the previous set ("The Select", "Everything We
 *     Shoot", "One lens. Eight kinds of day.") were stylish and told a search
 *     engine nothing
 *
 * The client-supplied lines — "Not just pictures. Pure emotions.", the car
 * positioning line, the six process steps and the three packages — live in
 * src/content/site.ts, process.ts and packages.ts, and are used verbatim.
 */

export const draftCopy = {
  /* --------------------------------------------------------------- hero */
  heroH1: 'Cinematic photography & films in Delhi NCR',
  heroSub:
    'Car delivery days, weddings, brand shoots, portraits and drone work across Faridabad, Gurgaon and Noida.',

  /* -------------------------------------------------------------- trust */
  trustHeading: 'Why studios and car owners book KING15',
  trustBody:
    'One studio for eight kinds of shoot, working across Delhi NCR. Fixed packages where the work is fixed, an honest quote where it is not.',

  /* ------------------------------------------------------------ services */
  servicesEyebrow: 'What we shoot',
  servicesHeading: 'Eight services, one standard',
  servicesBody:
    'Every service has its own page — what the shoot covers, what it costs where we can say, and the questions people ask before they book.',

  /* --------------------------------------------------------------- work */
  workEyebrow: 'Featured work',
  workHeading: 'Recent frames',
  workBody:
    'A cross-section of the work KING15 takes on, across all eight services.',

  /* ------------------------------------------------------------ why us */
  whyEyebrow: 'Why KING15',
  whyHeading: 'We shoot a thousand frames. You see the one.',
  whyBody:
    'Anyone can hand over four hundred photographs. The work is deciding which eleven you will still want to look at in ten years — and that judgement is what you are actually booking.',
  whyPoints: [
    {
      title: 'Planned before the day',
      body: 'The shot list is built against your date, your location and where the images are going, so the shoot is not improvised on arrival.',
    },
    {
      title: 'Photo and film together',
      body: 'Stills and cinematic video from one team on one day, cut so they look like they belong to each other.',
    },
    {
      title: 'Edited, not just delivered',
      body: 'Selects are chosen and graded. You get the frames worth keeping rather than everything the card held.',
    },
  ],

  /* ------------------------------------------------------------ process */
  processEyebrow: 'How it works',
  processHeading: 'Six steps from enquiry to delivery',

  /* ----------------------------------------------------------- packages */
  packagesEyebrow: 'Package preview',
  packagesHeading: 'Dream Car Delivery packages',
  packagesNote:
    'These are the packages for Dream Car Delivery. Every other service is quoted against the day — send us the details and we will come back with a price.',

  /* ---------------------------------------------------------- instagram */
  instagramHeading: 'See the latest work on Instagram',
  instagramBody:
    'New frames from recent shoots go up on Instagram first.',

  /* ---------------------------------------------------------------- faq */
  faqEyebrow: 'Questions',
  faqHeading: 'Before you book',

  /* --------------------------------------------------------------- book */
  bookEyebrow: 'Book now',
  bookHeading: 'Tell us what you are shooting',
  bookBody:
    'Dates, location and what the day looks like. We will come back with what it takes and what it costs.',

  /* ------------------------------------------------------------- footer */
  footerBlurb:
    'KING15 is a photography and cinematic film studio working across Delhi NCR.',
} as const;
