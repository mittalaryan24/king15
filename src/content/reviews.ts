/**
 * Client reviews.
 *
 * DELIBERATELY EMPTY. KING15 has supplied no testimonials, and the blueprint
 * asks for a testimonials section on the homepage and a reviews block on every
 * service page.
 *
 * Those sections are built and wired. They render nothing while this array is
 * empty, and the `aggregateRating` / `review` structured data stays out of the
 * page for the same reason (see src/lib/seo.ts). Inventing reviews would be
 * dishonest to visitors and carries a manual-action risk with Google, which
 * treats fabricated review markup as spam.
 *
 * TO TURN THE SECTIONS ON: add real entries here. Nothing else needs changing —
 * the homepage section, the service-page block and the schema all read from
 * this file and appear automatically.
 *
 * What each entry needs:
 *   author   the reviewer's real name, with their permission to publish it
 *   service  which service they booked (use a slug from services.ts)
 *   body     their words, not ours
 *   rating   1-5, only if they actually gave one
 *   date     ISO date the review was given
 */

export interface Review {
  readonly author: string;
  readonly service: string;
  readonly body: string;
  readonly rating?: number;
  readonly date?: string;
}

export const reviews: readonly Review[] = [];

export const reviewsFor = (slug: string): readonly Review[] =>
  reviews.filter((r) => r.service === slug);
