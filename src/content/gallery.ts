/**
 * Featured work — the homepage gallery strip.
 *
 * Every frame carries a real alt describing the picture and naming the service
 * category it illustrates. The previous strip ran eighteen images with
 * `alt=""` and `aria-hidden`, which treated a whole section of the page as
 * decoration: nothing in it was available to a screen reader, and nothing in it
 * was available to image search either. For a business whose product is
 * photographs, that is the wrong default.
 *
 * Provenance for every file is in docs/MEDIA_SOURCES.md. All of it is licensed
 * temporary stock and must be replaced with approved KING15 work before
 * launch — none of it is KING15's own photography.
 */

export interface Frame {
  readonly src: string;
  readonly alt: string;
  readonly category: string;
  /** Landscape frames get a 3:2 box; the rest get 4:5. */
  readonly wide?: boolean;
}

export const featuredWork: readonly Frame[] = [
  {
    src: '/media/frames/frame-01-wide.jpg',
    alt: 'Car delivery shoot — a glowing tail light against dark bodywork.',
    category: 'Dream Car Delivery',
    wide: true,
  },
  {
    src: '/media/frames/frame-06-portrait.jpg',
    alt: 'Wedding photography — a couple in soft window light.',
    category: 'Wedding',
  },
  {
    src: '/media/frames/frame-07-wide.jpg',
    alt: 'Business branding photography — a product lit on a clean set.',
    category: 'Business Branding',
    wide: true,
  },
  {
    src: '/media/frames/frame-02-portrait.jpg',
    alt: 'Beauty photography — makeup detail under directional light.',
    category: 'Makeup',
  },
  {
    src: '/media/frames/frame-05-wide.jpg',
    alt: 'Interior photography — a room lit through a large window.',
    category: 'Property',
    wide: true,
  },
  {
    src: '/media/frames/frame-04-portrait.jpg',
    alt: 'Portrait photography — a subject lit from the side against a dark ground.',
    category: 'Portrait',
  },
  {
    src: '/media/frames/frame-03-wide.jpg',
    alt: 'Car photography — a low front-quarter view of a performance car.',
    category: 'Dream Car Delivery',
    wide: true,
  },
  {
    src: '/media/frames/frame-09-portrait.jpg',
    alt: 'Fitness photography — training equipment in a low-lit gym.',
    category: 'Gym',
  },
  {
    src: '/media/frames/frame-10-wide.jpg',
    alt: 'Aerial drone photography — a landscape seen from above.',
    category: 'Drone',
    wide: true,
  },
  {
    src: '/media/frames/frame-17-portrait.jpg',
    alt: 'Portrait photography — a natural-light portrait in close frame.',
    category: 'Portrait',
  },
  {
    src: '/media/frames/frame-11-wide.jpg',
    alt: 'Wedding photography — a candid moment during a ceremony.',
    category: 'Wedding',
    wide: true,
  },
  {
    src: '/media/frames/frame-14-portrait.jpg',
    alt: 'Makeup photography — a finished bridal look in soft light.',
    category: 'Makeup',
  },
];
