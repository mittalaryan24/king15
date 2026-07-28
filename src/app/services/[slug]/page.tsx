import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { services, serviceBySlug } from '@/content/services';
import { site } from '@/content/site';
import { packages, formatInr } from '@/content/packages';
import { steps, processStrapline } from '@/content/process';
import { reviewsFor } from '@/content/reviews';
import { Faqs } from '@/components/sections/Faqs';
import { Testimonials } from '@/components/sections/Testimonials';
import { Book } from '@/components/sections/Book';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/seo';
import { whatsappHref } from '@/lib/contact';

/**
 * Service landing page — the blueprint's Service Pages section, with the exact
 * blocks it asks for: Hero, Portfolio, Packages, FAQs, Reviews, Booking CTA.
 *
 * THIS IS THE HIGHEST-LEVERAGE PAGE ON THE SITE for the client's actual goal.
 * A local service business does not rank for "photographer" — it ranks for
 * "wedding photographer in Gurgaon", and that query wants a page about wedding
 * photography, not a section on a homepage. Eight of these, each with its own
 * title, description, H1, FAQ set and Service schema, is the single biggest
 * search gain available here.
 *
 * Statically generated at build time via generateStaticParams, so every one is
 * a plain HTML file on the CDN — nothing to render on request, nothing to go
 * slow under load.
 *
 * Packages appear ONLY on Dream Car Delivery, because that is the only service
 * KING15 has priced. The others carry an honest "quoted against the day" block
 * instead of an invented price.
 */

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: 'website',
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.wide, width: 2000, height: 1333, alt: service.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.wide],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const isCar = service.slug === 'dream-car-delivery';
  const serviceReviews = reviewsFor(service.slug);
  const others = services.filter((s) => s.slug !== service.slug);

  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(service.faqs)} />

      <main id="main">
        {/* ------------------------------------------------------------ hero */}
        {/* `data-surface="film"` is what tells SiteHeader to render white-on-
            dark here. Without it the bar drew its white surface on top of this
            dark hero. */}
        <section
          data-surface="film"
          className="relative overflow-hidden bg-film pt-24 pb-14 md:pt-32 md:pb-20"
        >
          <div className="absolute inset-0">
            <Image
              src={service.wide}
              alt={service.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-45"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-film via-film/70 to-film/50" />

          <div className="shell relative">
            <div className="[&_*]:text-white/70 [&_[aria-current]]:text-white">
              <Breadcrumbs trail={trail} />
            </div>

            <h1 className="h1 mt-5 max-w-[20ch] text-white">{service.h1}</h1>
            <p className="lede mt-5 max-w-[52ch] text-white/80">{service.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#book" className="btn btn-primary">
                Book this shoot
              </Link>
              <a
                href={whatsappHref(service.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-film"
              >
                Ask a question
              </a>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- what it covers */}
        <section className="section" aria-labelledby="covers-heading">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-5">
                <p className="eyebrow">What the shoot covers</p>
                <h2 id="covers-heading" className="h2 mt-3">
                  {service.headline}
                </h2>
                <p className="lede mt-4">
                  Working across {site.serviceAreas.join(', ')}. Tell us the date and
                  the location and we will plan the day around them.
                </p>
              </Reveal>

              <Reveal as="ul" self={false} className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {service.covers.map((item) => (
                  <li key={item} className="reveal card flex gap-3 p-5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.35em] block h-1.5 w-1.5 shrink-0 rounded-full bg-sky-deep"
                    />
                    <span className="text-[0.9375rem] text-ink">{item}</span>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- portfolio */}
        {service.gallery.length ? (
          <section className="band section" aria-labelledby="portfolio-heading">
            <div className="shell">
              <Reveal className="max-w-[52ch]">
                <p className="eyebrow">Portfolio</p>
                <h2 id="portfolio-heading" className="h2 mt-3">
                  {service.name} work
                </h2>
              </Reveal>

              <Reveal
                as="ul"
                self={false}
                className="mt-9 grid gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-3"
              >
                {[{ src: service.wide, alt: service.alt }, ...service.gallery].map((frame) => (
                  <li key={frame.src} className="reveal card-media relative aspect-[3/2]">
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover"
                    />
                  </li>
                ))}
              </Reveal>
            </div>
          </section>
        ) : null}

        {/* -------------------------------------------------------- packages */}
        <section className="section" aria-labelledby="pkg-heading">
          <div className="shell">
            <Reveal className="max-w-[52ch]">
              <p className="eyebrow">Packages</p>
              <h2 id="pkg-heading" className="h2 mt-3">
                {isCar ? 'Dream Car Delivery packages' : `${service.name} pricing`}
              </h2>
            </Reveal>

            {isCar ? (
              <Reveal as="ul" self={false} className="mt-9 grid gap-4 md:mt-12 lg:grid-cols-3">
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
                          <span
                            aria-hidden="true"
                            className="mt-[0.45em] block h-1 w-1 shrink-0 rounded-full bg-sky-deep"
                          />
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
            ) : (
              /* No invented price. The client has priced exactly one service,
                 and quoting a plausible range for the other seven would be
                 fabricating a commercial commitment on their behalf. */
              <Reveal className="card mt-9 max-w-[64ch] p-6 md:mt-12 md:p-8">
                <p className="lede">
                  {service.name} shoots are quoted against the day — how long it
                  runs, where it is, and what you need delivered. Send us those
                  three things and we will come back with a price.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/#book" className="btn btn-primary">
                    Get a quote
                  </Link>
                  <a
                    href={whatsappHref(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* --------------------------------------------------------- process */}
        <section className="band section" aria-labelledby="proc-heading">
          <div className="shell">
            <Reveal className="max-w-[52ch]">
              <p className="eyebrow">How it works</p>
              <h2 id="proc-heading" className="h2 mt-3">
                {processStrapline}
              </h2>
            </Reveal>

            <Reveal as="ol" self={false} className="mt-9 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
              {steps.map((step) => (
                <li key={step.n} className="reveal card flex gap-4 p-6">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-tint text-[0.875rem] font-semibold text-sky-deep"
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3 className="h3">{step.title}</h3>
                    <p className="body mt-1.5 text-[0.9375rem]">{step.description}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Renders nothing until real reviews exist. See content/reviews.ts. */}
        <Testimonials items={serviceReviews} heading={`${service.name} reviews`} />

        <Faqs items={service.faqs} heading={`${service.name} questions`} id="service-faqs" />

        {/* ------------------------------------------------- other services */}
        <section className="band section" aria-labelledby="other-heading">
          <div className="shell">
            <h2 id="other-heading" className="h2">
              Other services
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={`/services/${other.slug}`} className="btn btn-secondary">
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Book />
      </main>
    </>
  );
}
