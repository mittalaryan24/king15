import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { services } from '@/content/services';
import { draftCopy } from '@/content/copy';

/**
 * Service cards — blueprint requirement #4.
 *
 * THE FIX THAT MATTERS HERE IS THE LINK. The previous version showed all eight
 * services as a drag-rail of photographs that went nowhere: eight of the site's
 * highest-intent surfaces, and not one of them was clickable. A visitor who
 * wanted wedding prices had no route to them, and a crawler had no path to any
 * service page because there were no service pages.
 *
 * Now every card is an anchor to its own landing page. That is simultaneously
 * the conversion fix and the SEO fix — internal links from the homepage are how
 * those eight pages get crawled and how they inherit authority.
 *
 * A grid rather than a rail. A rail hides six of eight services behind a
 * gesture; a grid shows the whole range at once, which is the actual job of
 * this section.
 */
export function ServiceCards() {
  return (
    <section id="services" className="band section" aria-labelledby="services-heading">
      <div className="shell">
        <Reveal className="max-w-[52ch]">
          <p className="eyebrow">{draftCopy.servicesEyebrow}</p>
          <h2 id="services-heading" className="h2 mt-3">
            {draftCopy.servicesHeading}
          </h2>
          <p className="lede mt-4">{draftCopy.servicesBody}</p>
        </Reveal>

        <Reveal
          as="ul"
          self={false}
          className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4"
        >
          {services.map((service, i) => (
            <li key={service.slug} className="reveal">
              <Link
                href={`/services/${service.slug}`}
                className="card group flex h-full flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                  <Image
                    src={service.wide}
                    alt={service.alt}
                    fill
                    /* Only the first row is likely above the fold on a laptop;
                       the rest stay lazy so eight full-width images do not
                       compete with the hero film for bandwidth. */
                    loading={i < 4 ? 'eager' : 'lazy'}
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="h3">{service.name}</h3>
                  <p className="body mt-2 flex-1 text-[0.9375rem]">{service.headline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-sky-deep">
                    View service
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
