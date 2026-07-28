import { Reveal } from '@/components/Reveal';
import { reviews } from '@/content/reviews';

/**
 * Testimonials — blueprint requirement #9.
 *
 * Built, wired, and currently rendering nothing, because KING15 has supplied no
 * reviews. It turns itself on the moment real entries are added to
 * src/content/reviews.ts — no code change needed.
 *
 * This is the honest way to satisfy the slot. The alternative — placeholder
 * quotes, stock avatars, five gold stars and a name like "Rohit S." — would be
 * a fabricated endorsement on a page that is asking strangers for money, and
 * the matching `aggregateRating` markup is exactly what Google issues manual
 * actions for.
 */
export function Testimonials({
  items = reviews,
  heading = 'What clients say',
}: {
  items?: typeof reviews;
  heading?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="section" aria-labelledby="reviews-heading">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Reviews</p>
          <h2 id="reviews-heading" className="h2 mt-3">
            {heading}
          </h2>
        </Reveal>

        <Reveal as="ul" self={false} className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((review) => (
            <li key={`${review.author}-${review.service}`} className="reveal card p-6">
              {review.rating ? (
                <p className="text-[0.875rem] font-semibold text-sky-deep">
                  <span aria-hidden="true">{'★'.repeat(review.rating)}</span>
                  <span className="sr-only">{review.rating} out of 5</span>
                </p>
              ) : null}
              <blockquote className="body mt-3 text-[1rem] text-ink">
                {review.body}
              </blockquote>
              <p className="mt-4 text-[0.875rem] font-semibold">{review.author}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
