/**
 * The eight service categories (BP).
 *
 * Names and slugs are structural facts from the blueprint. Only Dream Car
 * Delivery has supplied editorial content; the other seven carry NO invented
 * description, because writing speculative copy would fabricate business
 * claims. The homepage presents them as a visual index, which is honest at
 * this stage — it shows the range without asserting anything unsupported.
 *
 * Every image is licensed temporary stock, NOT KING15's work.
 * See docs/MEDIA_SOURCES.md.
 */

export interface World {
  readonly slug: string;
  readonly name: string;
  /** Mono edge-code label used on the contact sheet. */
  readonly code: string;
  readonly wide: string;
  readonly portrait: string;
  /** Describes the stock photograph only — never a KING15 project. */
  readonly alt: string;
}

const STOCK = 'Licensed stock photograph, not KING15 work.';

export const worlds: readonly World[] = [
  {
    slug: 'dream-car-delivery',
    name: 'Dream Car Delivery',
    code: 'CAR',
    wide: '/media/worlds/dream-car-delivery-wide.jpg',
    portrait: '/media/worlds/dream-car-delivery-portrait.jpg',
    alt: `Front of a dark performance car, headlight lit, almost black. ${STOCK}`,
  },
  {
    slug: 'wedding',
    name: 'Wedding',
    code: 'WED',
    wide: '/media/worlds/wedding-wide.jpg',
    portrait: '/media/worlds/wedding-portrait.jpg',
    alt: `A couple silhouetted against a bright window. ${STOCK}`,
  },
  {
    slug: 'business-branding',
    name: 'Business Branding',
    code: 'BRD',
    wide: '/media/worlds/business-branding-wide.jpg',
    portrait: '/media/worlds/business-branding-portrait.jpg',
    alt: `A camera operator filming a model under studio lights. ${STOCK}`,
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    code: 'MUA',
    wide: '/media/worlds/makeup-wide.jpg',
    portrait: '/media/worlds/makeup-portrait.jpg',
    alt: `Profile of a made-up face under hard directional light. ${STOCK}`,
  },
  {
    slug: 'gym',
    name: 'Gym',
    code: 'GYM',
    wide: '/media/worlds/gym-wide.jpg',
    portrait: '/media/worlds/gym-portrait.jpg',
    alt: `A loaded barbell on the floor of a misty training hall. ${STOCK}`,
  },
  {
    slug: 'property',
    name: 'Property',
    code: 'PRP',
    wide: '/media/worlds/property-wide.jpg',
    portrait: '/media/worlds/property-portrait.jpg',
    alt: `A marble arcade receding towards a lit archway. ${STOCK}`,
  },
  {
    slug: 'portrait',
    name: 'Portrait',
    code: 'POR',
    wide: '/media/worlds/portrait-wide.jpg',
    portrait: '/media/worlds/portrait-portrait.jpg',
    alt: `A rim-lit profile against near-black. ${STOCK}`,
  },
  {
    slug: 'drone',
    name: 'Drone',
    code: 'DRN',
    wide: '/media/worlds/drone-wide.jpg',
    portrait: '/media/worlds/drone-portrait.jpg',
    alt: `A city seen from the air at blue hour. ${STOCK}`,
  },
];

/* -------------------------------------------------------------------------- *
 * THE STORM (chapter 04).
 *
 * The one chapter whose job is to make the breadth undeniable. Frames are
 * grouped by the movement they belong to rather than by category, because the
 * composition — scale, orientation, adjacency — is what is being authored here.
 * All of it is licensed stock; see docs/MEDIA_SOURCES.md.
 * -------------------------------------------------------------------------- */

export interface StripFrame {
  readonly src: string;
  readonly alt: string;
  readonly wide?: boolean;
}

/** Upper drifting strip — mixed orientation for rhythm. */
export const stripUpper: readonly StripFrame[] = [
  { src: '/media/frames/frame-01-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-02-portrait.jpg', alt: '' },
  { src: '/media/frames/frame-11-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-04-portrait.jpg', alt: '' },
  { src: '/media/frames/frame-12-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-14-portrait.jpg', alt: '' },
  { src: '/media/frames/frame-03-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-17-portrait.jpg', alt: '' },
];

/** Lower drifting strip, running the other way. */
export const stripLower: readonly StripFrame[] = [
  { src: '/media/frames/frame-13-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-07-portrait.jpg', alt: '' },
  { src: '/media/frames/frame-18-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-15-portrait.jpg', alt: '' },
  { src: '/media/frames/frame-05-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-09-portrait.jpg', alt: '' },
  { src: '/media/frames/frame-16-wide.jpg', alt: '', wide: true },
  { src: '/media/frames/frame-06-wide.jpg', alt: '', wide: true },
];

/**
 * The contact-sheet chapter. Deliberately unequal spans — this is a sheet of
 * frames, not a gallery grid. `span` drives the desktop composition.
 */
export interface Frame {
  readonly id: string;
  readonly code: string;
  readonly src: string;
  readonly alt: string;
  readonly span: 'tall' | 'wide' | 'small';
  /** Marked as a select — the one the editor ringed. */
  readonly select?: boolean;
}

export const frames: readonly Frame[] = [
  {
    id: 'frame-01',
    code: 'CAR / 01',
    src: '/media/frames/frame-01-wide.jpg',
    alt: `A glowing circular tail light on a dark car body. ${STOCK}`,
    span: 'wide',
    select: true,
  },
  {
    id: 'frame-02',
    code: 'MUA / 02',
    src: '/media/frames/frame-02-portrait.jpg',
    alt: `Close crop of lips and an earring in low light. ${STOCK}`,
    span: 'tall',
  },
  {
    id: 'frame-03',
    code: 'CAR / 03',
    src: '/media/frames/frame-03-wide.jpg',
    alt: `Water beading on a car bonnet under strip lights. ${STOCK}`,
    span: 'small',
  },
  {
    id: 'frame-04',
    code: 'POR / 04',
    src: '/media/frames/frame-04-portrait.jpg',
    alt: `A man in shadow, lit from one side. ${STOCK}`,
    span: 'tall',
  },
  {
    id: 'frame-05',
    code: 'PRP / 05',
    src: '/media/frames/frame-05-wide.jpg',
    alt: `An ornate ceiling and stair detail. ${STOCK}`,
    span: 'small',
  },
  {
    id: 'frame-06',
    code: 'WED / 06',
    src: '/media/frames/frame-06-wide.jpg',
    alt: `A couple indoors in muted, moody light. ${STOCK}`,
    span: 'wide',
  },
  {
    id: 'frame-07',
    code: 'BRD / 07',
    src: '/media/frames/frame-07-portrait.jpg',
    alt: `A studio set with softboxes and a photographer at work. ${STOCK}`,
    span: 'tall',
  },
  {
    id: 'frame-08',
    code: 'CAR / 08',
    src: '/media/frames/frame-08-wide.jpg',
    alt: `A door handle picked out by a red light. ${STOCK}`,
    span: 'small',
  },
];
