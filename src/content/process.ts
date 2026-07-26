/**
 * CLIENT-SUPPLIED process, verbatim from page 4 of "Car delivery shoot.pdf"
 * ("OUR PROCESS — SIMPLE. SMOOTH. MEMORABLE."). Nothing reworded.
 *
 * The deck presents this as the Dream Car Delivery process. Whether it applies
 * unchanged to weddings, gym or property shoots is not stated, so the homepage
 * does not claim that it does.
 */

export interface Step {
  readonly n: string;
  readonly title: string;
  readonly description: string;
}

export const processStrapline = 'Simple. Smooth. Memorable.';

export const steps: readonly Step[] = [
  {
    n: '01',
    title: 'Book',
    description: 'Choose your package and book your preferred date & time.',
  },
  {
    n: '02',
    title: 'Plan',
    description: 'We plan every detail around your car, location and vision.',
  },
  {
    n: '03',
    title: 'Shoot',
    description: 'Our professional team captures every angle with cinematic precision.',
  },
  {
    n: '04',
    title: 'Edit',
    description: 'We handpick and edit every shot to perfection with premium quality.',
  },
  {
    n: '05',
    title: 'Deliver',
    description: 'Get your photos & cinematic films delivered on time, every time.',
  },
  {
    n: '06',
    title: 'Celebrate',
    description: 'Share your special moments and relive the experience forever.',
  },
];
