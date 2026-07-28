import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/content/services';
import { site } from '@/content/site';
import { Faqs } from '@/components/sections/Faqs';
import { Book } from '@/components/sections/Book';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema } from '@/lib/seo';
import { homeFaqs } from '@/content/services';

export const metadata: Metadata = {
  title: 'Photography & Film Services in Delhi NCR',
  description:
    'All eight KING15 services — dream car delivery, wedding, business branding, makeup, gym, property, portrait and drone — across Delhi NCR, Faridabad, Gurgaon and Noida.',
  alternates: { canonical: '/services' },
};

/**
 * The Services index — the hub the eight landing pages hang off.
 *
 * It matters for more than navigation: a hub page that links to every service,
 * and is linked to from the header, the footer and the homepage, is what makes
 * the eight new pages reachable in one hop from anywhere on the site. That is
 * the structure crawlers reward, and it is the reason this exists as a real
 * page rather than the header dropping straight to the homepage section.
 */
export default function ServicesPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(homeFaqs)} />

      <main id="main" className="pt-20 md:pt-28">
        <div className="shell">
          <Breadcrumbs trail={trail} />

          <div className="mt-6 max-w-[56ch]">
            <p className="eyebrow">Services</p>
            <h1 className="h1 mt-3">Photography &amp; film services in Delhi NCR</h1>
            <p className="lede mt-5">
              Eight kinds of shoot, one studio, working across{' '}
              {site.serviceAreas.join(', ')}. Each page below covers what the
              shoot includes, what it costs where we can say, and the questions
              people ask before they book.
            </p>
          </div>
        </div>

        <section className="section pt-10 md:pt-14" aria-label="All services">
          <div className="shell">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="card group flex h-full flex-col">
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface-2">
                      <Image
                        src={service.wide}
                        alt={service.alt}
                        fill
                        loading={i < 3 ? 'eager' : 'lazy'}
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 md:p-6">
                      <h2 className="h3 text-[1.25rem]">{service.name}</h2>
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
            </ul>
          </div>
        </section>

        <Faqs items={homeFaqs} banded id="service-faqs" />
        <Book />
      </main>
    </>
  );
}
