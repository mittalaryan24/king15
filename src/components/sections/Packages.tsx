import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { packages, formatInr } from '@/content/packages';
import { draftCopy } from '@/content/copy';
import { whatsappHref } from '@/lib/contact';

/**
 * Package preview — blueprint requirement #8.
 *
 * Rounded cards, per the design system. Commercial clarity is non-negotiable:
 * the price, what is included and how to enquire must survive the art
 * direction, so nothing overlaps the numbers and every tier has its own CTA.
 *
 * The Signature tier carries the accent because the CLIENT'S deck marks it
 * "MOST POPULAR". The blue is reporting a client fact, not decorating a
 * middle column.
 *
 * Names, prices and inclusions are reproduced EXACTLY as supplied — read the
 * warning at the top of src/content/packages.ts before changing a single
 * string. In particular the Essential/Signature photo counts look wrong and
 * are not.
 *
 * The note underneath is load-bearing: these prices are Dream Car Delivery
 * only. Presenting them as the studio's pricing would misrepresent seven other
 * services the client has never priced.
 */
export function Packages() {
  return (
    <section id="packages" className="section" aria-labelledby="packages-heading">
      <div className="shell">
        <Reveal className="max-w-[52ch]">
          <p className="eyebrow">{draftCopy.packagesEyebrow}</p>
          <h2 id="packages-heading" className="h2 mt-3">
            {draftCopy.packagesHeading}
          </h2>
          <p className="lede mt-4">{draftCopy.packagesNote}</p>
        </Reveal>

        <Reveal as="ul" self={false} className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              className={`reveal card flex flex-col p-6 md:p-7 ${
                pkg.highlight ? 'border-sky-deep ring-1 ring-sky-deep' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="h3 text-[1.25rem]">{pkg.name}</h3>
                {pkg.highlight && (
                  <span className="rounded-full bg-sky-tint px-3 py-1 text-[0.75rem] font-semibold text-sky-deep">
                    Most popular
                  </span>
                )}
              </div>

              <p className="mt-4 text-[2.5rem] leading-none font-semibold tracking-[-0.04em]">
                {formatInr(pkg.priceInr)}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-[0.9375rem] text-ink-soft">
                    <span aria-hidden="true" className="mt-[0.45em] block h-1 w-1 shrink-0 rounded-full bg-sky-deep" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappHref(`the ${pkg.name} package for Dream Car Delivery`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn mt-6 w-full ${pkg.highlight ? 'btn-primary' : 'btn-secondary'}`}
              >
                Enquire about {pkg.name}
              </a>
            </li>
          ))}
        </Reveal>

        <Reveal className="mt-6 text-[0.875rem] text-ink-soft">
          Prices as supplied by KING15 for Dream Car Delivery.{' '}
          <Link href="/services" className="link font-medium">
            See all services
          </Link>{' '}
          for everything else — those are quoted against the day.
        </Reveal>
      </div>
    </section>
  );
}
