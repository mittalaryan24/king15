import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { packages, formatInr } from '@/content/packages';
import { site } from '@/content/site';
import { whatsappHref } from '@/lib/contact';

/**
 * CHAPTER 07 — DREAM CAR DELIVERY.  State: SELECT.
 *
 * The automotive world enters the commercial chapter. A monumental still holds
 * sticky on the left, bleeding off the viewport edge, while the three tiers
 * progress beside it — so the price ladder is read against the thing being
 * sold rather than in a typographic vacuum.
 *
 * Still not pricing cards: tiers remain editorial rows, prices are set in the
 * display face at scale, and inclusions are plain text. Commercial clarity is
 * non-negotiable — the price, what is included and how to enquire must survive
 * the art direction, so nothing overlaps the numbers.
 *
 * The Signature tier carries the select mark because the CLIENT'S deck marks
 * it "MOST POPULAR"; the blue is reporting a client fact, not decoration.
 *
 * Names, prices and inclusions are reproduced EXACTLY as supplied — see
 * src/content/packages.ts before changing a single string.
 */
export function Packages() {
  return (
    <section id="ch-07" className="ch ch-ink grain overflow-hidden py-16 md:py-24">
      <div className="shell">
        <span className="edge">
          <span className="edge-mark">07</span>
          <span className="mx-2 opacity-40">/</span>
          Dream Car Delivery
        </span>
      </div>

      <div className="mt-6 grid grid-cols-12 gap-y-10 md:mt-10 md:gap-x-8">
        {/* The monolith — sticky, bleeding off the left edge of the viewport */}
        <div className="col-span-12 md:col-span-5">
          <div className="md:sticky md:top-20">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-raised md:aspect-[4/5] md:h-[78vh]">
              <Image
                src="/media/worlds/dream-car-delivery-portrait.jpg"
                alt="Front of a dark performance car, headlight lit. Licensed stock photograph, not KING15 work."
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="breathe object-cover brightness-[1.12]"
              />
            </div>
          </div>
        </div>

        {/* The tiers */}
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <div className="px-[var(--page-pad)] md:pl-0 md:pr-[var(--page-pad)]">
            <h2 data-anim="mask" className="display max-w-[14ch] text-[clamp(2.2rem,7vw,4rem)]">
              Delivery day, shot like a launch film.
            </h2>
            <p className="prose-lede mt-5 max-w-[36ch]">{site.carPositioning}</p>
          </div>

          <ul className="mt-10 px-[var(--page-pad)] md:mt-14 md:pl-0 md:pr-[var(--page-pad)]">
            {packages.map((pkg) => (
              <Reveal
                key={pkg.id}
                as="li"
                variant="rise"
                className="border-t border-ink-line last:border-b"
              >
                <div className="py-7 md:py-9">
                  <div className="flex items-baseline justify-between gap-5">
                    <div className="flex items-center gap-3">
                      <h3 className="structural text-[1.45rem] tracking-[-0.03em] md:text-[2.1rem]">
                        {pkg.name}
                      </h3>
                      {pkg.highlight && (
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-select"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="display shrink-0 text-[clamp(1.9rem,6vw,3rem)] leading-none">
                      {formatInr(pkg.priceInr)}
                    </span>
                  </div>

                  {pkg.highlight && (
                    <span className="edge edge-mark mt-2 block">Most popular</span>
                  )}

                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-[0.9rem] leading-relaxed text-ink-dim"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappHref(`the ${pkg.name} package`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="structural marklink mt-5 inline-block text-[0.95rem] tracking-[-0.02em]"
                  >
                    Enquire <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </ul>

          <p className="edge mt-6 px-[var(--page-pad)] text-ink-dim md:pl-0 md:pr-[var(--page-pad)]">
            Prices as supplied by KING15 · Dream Car Delivery only
          </p>
        </div>
      </div>
    </section>
  );
}
