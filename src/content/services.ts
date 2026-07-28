import { site } from '@/content/site';

/**
 * The eight services (BP), with everything each landing page needs.
 *
 * This file replaces `worlds.ts`. That file described the services as a visual
 * index only — a name, a code and a photograph — which was honest but left
 * eight pages' worth of search intent unaddressed. Per-service landing pages
 * are where a local service business actually ranks: "wedding photographer in
 * Gurgaon" wants a page about wedding photography in Gurgaon, not a section on
 * a homepage.
 *
 * ---------------------------------------------------------------------------
 * WHAT IS CLIENT-SUPPLIED AND WHAT IS NOT — read before editing.
 *
 * CLIENT-SUPPLIED (do not reword):
 *   - the eight service names, from the blueprint
 *   - the service areas, tagline and car positioning line (src/content/site.ts)
 *   - the three Dream Car Delivery packages and prices (src/content/packages.ts)
 *   - the six process steps (src/content/process.ts)
 *
 * AUTHORED BY US — DRAFT, needs client approval before launch:
 *   - every `headline`, `intro`, `covers` and `faqs` entry below
 *
 * The rule those drafts were written under: describe the SHOOT, never promise
 * a deliverable the client has not stated. So there are no turnaround times,
 * no shot counts, no "within 48 hours", no team sizes, and no prices for the
 * seven services the client has not priced — those say "on enquiry", which is
 * both true and the behaviour the blueprint wants, since the goal is a
 * WhatsApp conversation.
 *
 * No testimonial, rating, award or client name appears anywhere, because none
 * has been supplied.
 * ---------------------------------------------------------------------------
 */

export interface Faq {
  readonly q: string;
  readonly a: string;
}

export interface Service {
  readonly slug: string;
  readonly name: string;
  /** Nav / card label where the full name is too long. */
  readonly short: string;
  readonly wide: string;
  readonly portrait: string;
  /** Describes the photograph. Never claims it is KING15's work. */
  readonly alt: string;

  /** Page <h1>. Carries the service and the place — that is the query. */
  readonly h1: string;
  /** Card and hero supporting line. One sentence, no adjective stacking. */
  readonly headline: string;
  /** Opening paragraph of the landing page. */
  readonly intro: string;
  /** What the shoot covers. Descriptive, never a guaranteed deliverable. */
  readonly covers: readonly string[];
  /** Extra frames for the page gallery, beyond the hero image. */
  readonly gallery: readonly { src: string; alt: string }[];
  readonly faqs: readonly Faq[];
  /** <title> and meta description for the landing page. */
  readonly metaTitle: string;
  readonly metaDescription: string;
}

const AREAS = site.serviceAreas.join(', ');

/** Shared, because the answers are identical on every service page and the
 *  facts behind them live in one place. */
const commonFaqs: readonly Faq[] = [
  {
    q: `Which areas does KING15 cover?`,
    a: `KING15 works across ${AREAS}. If your shoot is outside these areas, message us on WhatsApp and we will tell you whether we can travel to it.`,
  },
  {
    q: 'How do I book a shoot?',
    a: 'Send an enquiry through the booking form, message us on WhatsApp, or call the studio. Tell us the date, the location and what the day looks like, and we will come back with what it takes and what it costs.',
  },
  {
    q: 'What happens after I book?',
    a: 'Six steps: book, plan, shoot, edit, deliver, celebrate. We plan the detail around your date and location, shoot it, edit the selects, and deliver the photos and films.',
  },
];

export const services: readonly Service[] = [
  {
    slug: 'dream-car-delivery',
    name: 'Dream Car Delivery',
    short: 'Car Delivery',
    wide: '/media/worlds/dream-car-delivery-wide.jpg',
    portrait: '/media/worlds/dream-car-delivery-portrait.jpg',
    alt: 'Dream car delivery photography — the front of a dark performance car with its headlight lit.',
    h1: 'Dream Car Delivery Photography & Films in Delhi NCR',
    headline: 'The day you collect the car, shot like a launch film.',
    intro:
      "Collecting a new car is a one-take day — it happens once, and it is over in an hour. KING15 shoots it the way a manufacturer shoots a launch: the walk up to it, the first door open, the drive away. " +
      site.carPositioning,
    covers: [
      'Delivery-day coverage at the showroom or your location',
      'Cinematic reel cut for Instagram and WhatsApp',
      'Premium edited stills',
      'Drone and running takes on the Luxury package',
    ],
    gallery: [
      {
        src: '/media/frames/frame-01-wide.jpg',
        alt: 'Car delivery shoot detail — a glowing tail light against dark bodywork.',
      },
      {
        src: '/media/frames/frame-03-wide.jpg',
        alt: 'Car photography — a low front-quarter view of a performance car.',
      },
      {
        src: '/media/frames/frame-08-wide.jpg',
        alt: 'Car detail photography — reflections running along a polished flank.',
      },
      {
        src: '/media/frames/frame-13-wide.jpg',
        alt: 'Car delivery film still — headlights lit in a dark space.',
      },
    ],
    faqs: [
      {
        q: 'How much does a car delivery shoot cost?',
        a: 'Three packages: Essential at ₹5,999, Signature at ₹7,999 and Luxury at ₹15,999. What is included in each is listed on this page.',
      },
      {
        q: 'Can you shoot at the showroom?',
        a: 'Yes. Tell us the showroom and the delivery slot when you enquire, and we will plan around it. Some showrooms require their own permission to film on the floor — worth checking with them when you book the delivery.',
      },
      {
        q: 'Do you shoot drone and running shots?',
        a: 'Drone takes and car running takes are included in the Luxury package. Drone work also depends on the location being one where flying is permitted.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Dream Car Delivery Photography & Films — Delhi NCR',
    metaDescription:
      'Cinematic car delivery shoots across Delhi NCR, Faridabad, Gurgaon and Noida. Packages from ₹5,999. Reels, premium edited photos, drone and running takes. Book on WhatsApp.',
  },

  {
    slug: 'wedding',
    name: 'Wedding',
    short: 'Wedding',
    wide: '/media/worlds/wedding-wide.jpg',
    portrait: '/media/worlds/wedding-portrait.jpg',
    alt: 'Wedding photography in Delhi NCR — a couple silhouetted against a bright window.',
    h1: 'Wedding Photography & Cinematography in Delhi NCR',
    headline: 'The day as it happened, not as it was posed.',
    intro:
      'A wedding is not one event, it is a week of them. KING15 covers the functions you booked us for the way they actually run — the getting-ready room, the ceremony, the people at the edge of the frame who make the day what it was.',
    covers: [
      'Coverage across the functions you book',
      'Cinematic wedding film',
      'Edited photo gallery',
      'Candid and portrait coverage through the day',
    ],
    gallery: [
      {
        src: '/media/frames/frame-06-wide.jpg',
        alt: 'Wedding photography — a couple in soft window light.',
      },
      {
        src: '/media/frames/frame-11-wide.jpg',
        alt: 'Wedding photography — a candid moment during a ceremony.',
      },
    ],
    faqs: [
      {
        q: 'How much does wedding photography cost?',
        a: 'Wedding pricing depends on how many functions you need covered, where they are and how many days it runs. Send us the dates and the venues and we will come back with a quote.',
      },
      {
        q: 'Do you cover more than one day?',
        a: 'Yes. Tell us which functions you want covered when you enquire so the plan and the quote match the actual schedule.',
      },
      {
        q: 'Do you shoot both photo and video?',
        a: 'Yes — KING15 shoots stills and cinematic film. Say which matters most to you and the coverage is planned around it.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Wedding Photography & Cinematography — Delhi NCR',
    metaDescription:
      'Wedding photography and cinematic wedding films across Delhi NCR, Faridabad, Gurgaon and Noida. Candid coverage, portraits and a wedding film. Enquire on WhatsApp.',
  },

  {
    slug: 'business-branding',
    name: 'Business Branding',
    short: 'Business',
    wide: '/media/worlds/business-branding-wide.jpg',
    portrait: '/media/worlds/business-branding-portrait.jpg',
    alt: 'Business branding shoot — a camera operator filming a model under studio lights.',
    h1: 'Business & Brand Photography in Delhi NCR',
    headline: 'Photography your business can actually run on.',
    intro:
      'Most brand shoots produce beautiful pictures that nobody can use, because nothing was shot in the shape the website, the ad or the storefront needed. KING15 plans the shot list against where the images are going first.',
    covers: [
      'Product, team and workspace photography',
      'Short-form video for social and ads',
      'Images framed for web, print and paid placements',
      'Shot list planned around where the images will be used',
    ],
    gallery: [
      {
        src: '/media/frames/frame-07-wide.jpg',
        alt: 'Business branding photography — a product lit on a clean set.',
      },
      {
        src: '/media/frames/frame-15-wide.jpg',
        alt: 'Brand photography — a workspace shot in natural light.',
      },
      {
        src: '/media/frames/process-wide.jpg',
        alt: 'Business branding shoot in progress — lighting set up around a subject.',
      },
    ],
    faqs: [
      {
        q: 'What does a brand shoot cost?',
        a: 'It depends on the shot list, the number of setups and whether you need video as well as stills. Send us what you need the images for and we will quote against that.',
      },
      {
        q: 'Do you shoot at our office or in a studio?',
        a: 'Either. Tell us which when you enquire — an on-site shoot and a studio shoot are planned quite differently.',
      },
      {
        q: 'Can we use the images in paid advertising?',
        a: 'Yes. Tell us at the planning stage where the images will run so they are framed for those placements from the start.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Business & Brand Photography — Delhi NCR',
    metaDescription:
      'Brand, product and team photography plus short-form video for businesses across Delhi NCR, Faridabad, Gurgaon and Noida. Shot for where the images will actually run.',
  },

  {
    slug: 'makeup',
    name: 'Makeup',
    short: 'Makeup',
    wide: '/media/worlds/makeup-wide.jpg',
    portrait: '/media/worlds/makeup-portrait.jpg',
    alt: 'Makeup and beauty photography — a profile under hard directional light.',
    h1: 'Makeup & Beauty Photography in Delhi NCR',
    headline: 'Shot so the work on the skin survives the edit.',
    intro:
      'Beauty work lives or dies on lighting and retouching discipline. Light it wrong and three hours of blending disappears; retouch it too hard and so does the artist. KING15 shoots makeup so the work stays visible.',
    covers: [
      'Portfolio photography for makeup artists and salons',
      'Bridal and editorial beauty looks',
      'Close detail coverage of the finished work',
      'Retouching that keeps skin texture',
    ],
    gallery: [
      {
        src: '/media/frames/frame-02-wide.jpg',
        alt: 'Beauty photography detail — makeup under directional light.',
      },
      {
        src: '/media/frames/frame-14-wide.jpg',
        alt: 'Makeup photography — a finished bridal look in soft light.',
      },
    ],
    faqs: [
      {
        q: 'Do you shoot makeup artist portfolios?',
        a: 'Yes. Tell us how many looks you need covered and whether you are bringing your own models, and we will plan the session around that.',
      },
      {
        q: 'What does a beauty shoot cost?',
        a: 'It depends on the number of looks and whether it is a studio or on-location session. Message us with what you need and we will quote it.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Makeup & Beauty Photography — Delhi NCR',
    metaDescription:
      'Beauty and makeup photography for artists, salons and brides across Delhi NCR, Faridabad, Gurgaon and Noida. Portfolio and editorial looks. Enquire on WhatsApp.',
  },

  {
    slug: 'gym',
    name: 'Gym',
    short: 'Gym',
    wide: '/media/worlds/gym-wide.jpg',
    portrait: '/media/worlds/gym-portrait.jpg',
    alt: 'Gym and fitness photography — a loaded barbell on the floor of a misty training hall.',
    h1: 'Gym & Fitness Photography in Delhi NCR',
    headline: 'Content that fills the floor, not just the feed.',
    intro:
      'A gym sells on atmosphere — the room at 6am, the weight actually moving, the person who looks like your member rather than a model. KING15 shoots fitness spaces and the people training in them.',
    covers: [
      'Gym and studio interiors',
      'Trainer and member photography',
      'Short-form video for reels and ads',
      'Transformation and personal-brand shoots',
    ],
    gallery: [
      {
        src: '/media/frames/frame-09-wide.jpg',
        alt: 'Fitness photography — training equipment in a low-lit gym.',
      },
      {
        src: '/media/frames/frame-18-wide.jpg',
        alt: 'Gym photography — a training floor shot in hard side light.',
      },
    ],
    faqs: [
      {
        q: 'Do you shoot while the gym is open?',
        a: 'Both are possible. A closed-floor shoot gives cleaner frames; an open-floor shoot gives real atmosphere. Say which you want when you enquire.',
      },
      {
        q: 'Can you shoot content for social ads?',
        a: 'Yes — short vertical video and stills, framed for the placements you are running.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Gym & Fitness Photography — Delhi NCR',
    metaDescription:
      'Gym interiors, trainer and member photography, and short-form fitness video across Delhi NCR, Faridabad, Gurgaon and Noida. Enquire on WhatsApp.',
  },

  {
    slug: 'property',
    name: 'Property',
    short: 'Property',
    wide: '/media/worlds/property-wide.jpg',
    portrait: '/media/worlds/property-portrait.jpg',
    alt: 'Property and interior photography — a marble arcade receding towards a lit archway.',
    h1: 'Property & Interior Photography in Delhi NCR',
    headline: 'Rooms that sell themselves in the first photograph.',
    intro:
      'A listing gets one thumbnail to earn the click. KING15 shoots property and interiors so the space reads correctly — the proportions honest, the light natural, the room recognisable when someone walks into it.',
    covers: [
      'Residential and commercial interiors',
      'Exterior and elevation photography',
      'Walkthrough video',
      'Drone exteriors where flying is permitted',
    ],
    gallery: [
      {
        src: '/media/frames/frame-05-wide.jpg',
        alt: 'Interior photography — a room lit through a large window.',
      },
      {
        src: '/media/frames/frame-12-wide.jpg',
        alt: 'Property photography — an architectural interior in natural light.',
      },
    ],
    faqs: [
      {
        q: 'Do you shoot for real estate listings?',
        a: 'Yes — interiors, exteriors and walkthrough video for listings and developer marketing.',
      },
      {
        q: 'Can you include drone shots of the building?',
        a: 'Where the location permits flying, yes. Send us the address when you enquire and we will confirm.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Property & Interior Photography — Delhi NCR',
    metaDescription:
      'Property, interior and architectural photography plus walkthrough video across Delhi NCR, Faridabad, Gurgaon and Noida. For listings and developer marketing.',
  },

  {
    slug: 'portrait',
    name: 'Portrait',
    short: 'Portrait',
    wide: '/media/worlds/portrait-wide.jpg',
    portrait: '/media/worlds/portrait-portrait.jpg',
    alt: 'Portrait photography — a rim-lit profile against near-black.',
    h1: 'Portrait Photography in Delhi NCR',
    headline: 'A photograph that looks like you on a good day.',
    intro:
      'Most people dislike being photographed because most portraits are taken at them rather than with them. KING15 shoots portraits slowly enough that the person in front of the camera stops performing.',
    covers: [
      'Personal and professional portraits',
      'Headshots for teams and profiles',
      'Studio or on-location sessions',
      'Editorial and personal-brand portraiture',
    ],
    gallery: [
      {
        src: '/media/frames/frame-04-wide.jpg',
        alt: 'Portrait photography — a subject lit from the side against a dark ground.',
      },
      {
        src: '/media/frames/frame-17-wide.jpg',
        alt: 'Portrait photography — a natural-light portrait in close frame.',
      },
    ],
    faqs: [
      {
        q: 'How long does a portrait session take?',
        a: 'It depends on how many looks and locations you want. Tell us what the photographs are for and we will plan a session around it.',
      },
      {
        q: 'Do you shoot corporate headshots?',
        a: 'Yes, including team sessions on site. Tell us how many people when you enquire so the day is planned correctly.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Portrait Photography & Headshots — Delhi NCR',
    metaDescription:
      'Portrait photography, headshots and personal-brand sessions across Delhi NCR, Faridabad, Gurgaon and Noida. Studio or on location. Enquire on WhatsApp.',
  },

  {
    slug: 'drone',
    name: 'Drone',
    short: 'Drone',
    wide: '/media/worlds/drone-wide.jpg',
    portrait: '/media/worlds/drone-portrait.jpg',
    alt: 'Drone videography — a city seen from the air at blue hour.',
    h1: 'Drone Photography & Aerial Videography in Delhi NCR',
    headline: 'The shot that shows the whole thing at once.',
    intro:
      'One aerial frame does what a dozen ground shots cannot: it shows scale, and it shows where a thing sits. KING15 flies for property, events, venues and car work where the location allows it.',
    covers: [
      'Aerial stills and video',
      'Property, venue and event coverage from the air',
      'Aerial takes cut into a ground-shot film',
      'Flown only where the location permits it',
    ],
    gallery: [
      {
        src: '/media/frames/frame-10-wide.jpg',
        alt: 'Aerial drone photography — a landscape seen from above.',
      },
    ],
    faqs: [
      {
        q: 'Can you fly anywhere?',
        a: 'No. Parts of Delhi NCR are restricted airspace and many venues have their own rules. Send us the exact location when you enquire and we will tell you whether it can be flown before you book.',
      },
      {
        q: 'Can drone shots be combined with a normal shoot?',
        a: 'Yes — aerial takes are usually cut together with ground coverage rather than delivered on their own.',
      },
      ...commonFaqs,
    ],
    metaTitle: 'Drone Photography & Aerial Videography — Delhi NCR',
    metaDescription:
      'Drone photography and aerial video for property, venues, events and cars across Delhi NCR, Faridabad, Gurgaon and Noida. Flown where permitted. Enquire on WhatsApp.',
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

/**
 * Site-wide FAQs for the homepage. Same rule as above: every answer is
 * derivable from a client-supplied fact, the process, or the contact routes.
 */
export const homeFaqs: readonly Faq[] = [
  {
    q: 'What areas does KING15 cover?',
    a: `KING15 shoots across ${AREAS}. For work outside these areas, message us and we will tell you whether we can travel to it.`,
  },
  {
    q: 'What kinds of shoot does KING15 do?',
    a: `Eight: ${services.map((s) => s.name).join(', ')}.`,
  },
  {
    q: 'How much does a shoot cost?',
    a: 'Dream Car Delivery has fixed packages from ₹5,999. Everything else is quoted against the day — how long it runs, where it is, and what you need delivered. Send us the details and we will come back with a price.',
  },
  {
    q: 'How do I book?',
    a: 'Use the booking form on this page, message us on WhatsApp, or call the studio. Tell us the date, the location and what the day looks like.',
  },
  {
    q: 'Do you shoot photos as well as video?',
    a: 'Both. KING15 is a photography and cinematic film studio — most shoots deliver stills and film together.',
  },
];
