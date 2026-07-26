/**
 * Dream Car Delivery packages — CLIENT-SUPPLIED, verbatim from page 3 of
 * "Car delivery shoot.pdf" ("CHOOSE YOUR PERFECT PACKAGE").
 *
 * THE FEATURE LISTS BELOW MUST NOT BE EDITED.
 *
 * CLIENT-CONFIRMED 2026-07-25: we raised that the ladder reads oddly —
 * Essential (Rs 5,999) includes "Unlimited Photos" while Signature (Rs 7,999)
 * includes "10 Premium Photos". The client confirmed this is INTENTIONAL and
 * the packages stand exactly as supplied.
 *
 * So: do not rationalise the wording, do not give Signature unlimited photos,
 * do not add a photo limit to Essential, do not reorder the inclusions.
 */

export interface Pkg {
  readonly id: string;
  readonly name: string;
  readonly priceInr: number;
  /** The deck marks Signature "MOST POPULAR". */
  readonly highlight: boolean;
  readonly features: readonly string[];
}

export const packages: readonly Pkg[] = [
  {
    id: 'essential',
    name: 'Essential',
    priceInr: 5999,
    highlight: false,
    features: ['1 Cinematic Reel', 'Unlimited Photos', '5 Premium Edited Photos'],
  },
  {
    id: 'signature',
    name: 'Signature',
    priceInr: 7999,
    highlight: true,
    features: ['2 Cinematic Reels', '10 Premium Photos', 'Priority Delivery'],
  },
  {
    id: 'luxury',
    name: 'Luxury',
    priceInr: 15999,
    highlight: false,
    features: [
      '2 Cinematic Films',
      'Luxury Storytelling',
      'Fast Delivery',
      'Drone Takes',
      'Car Running Takes',
    ],
  },
];

export const formatInr = (n: number): string => `₹${n.toLocaleString('en-IN')}`;
