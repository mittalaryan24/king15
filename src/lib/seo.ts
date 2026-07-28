import { site } from '@/content/site';
import { packages, formatInr } from '@/content/packages';
import { services, type Faq, type Service } from '@/content/services';
import { reviews } from '@/content/reviews';

/**
 * Search and social metadata, derived from the same content modules the pages
 * render from — so a business fact can never disagree with itself between the
 * visible page and the structured data a crawler reads.
 *
 * The blueprint names SEO in its developer checklist, and its closing
 * instruction is the important one: "Do not build a photography portfolio.
 * Build a premium business website optimized for trust, SEO, performance and
 * conversions." A local service business lives or dies on local search.
 *
 * NOTHING HERE IS INVENTED. Every value traces to src/content/. In particular
 * there is deliberately no `aggregateRating` and no `review` markup unless
 * src/content/reviews.ts actually contains reviews — fabricating them is both
 * dishonest and a manual-action risk with Google.
 */

/**
 * Set NEXT_PUBLIC_SITE_URL to the production domain at deploy time. The
 * fallback only exists so local builds resolve absolute URLs — canonical tags
 * and OG images are wrong on a preview domain by definition, and leaving this
 * unset in production splits ranking signals across two hostnames.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://king15.vercel.app'
).replace(/\/$/, '');

export const abs = (path: string): string =>
  path.startsWith('http') ? path : `${SITE_URL}${path}`;

export const SEO = {
  title: 'KING15 — Cinematic Photography & Films in Delhi NCR',
  /**
   * 155 characters or under, leads with the service and the place, and names
   * the highest-intent offering. This is the line that has to earn the click.
   */
  description:
    'Cinematic photography and film production across Delhi NCR — car delivery ' +
    'shoots, weddings, brand shoots, portraits and drone work in Faridabad, ' +
    'Gurgaon and Noida. Book on WhatsApp.',
  /**
   * A purpose-built 1200x630 card, NOT the hero poster.
   *
   * Two things were wrong with reusing the poster: its declared dimensions
   * here were 1080x720 while the file was actually 1280x560 — and a crawler
   * told the wrong aspect either reserves the wrong box or drops the preview —
   * and the poster is a macro headlight, which full-bleed is the right opening
   * frame but as a 400px thumbnail in a WhatsApp forward is an unreadable blue
   * smear. 1200x630 is the ratio every platform crops toward.
   */
  ogImage: '/media/hero/social-card.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
} as const;

/* -------------------------------------------------------------------------- *
 * Organisation / LocalBusiness
 * -------------------------------------------------------------------------- */

const BUSINESS_ID = `${SITE_URL}/#business`;

/**
 * LocalBusiness — the schema that matters for "photographer near me" queries
 * and the record a Google Business Profile reconciles against.
 *
 * KNOWN GAP: no `address`. Google strongly prefers a real postal address here,
 * and KING15 has not supplied one. `areaServed` carries the geography in the
 * meantime; the moment an address exists it belongs in this object, and it is
 * the single highest-leverage thing left for local search.
 */
export function localBusinessSchema() {
  const rated = reviews.filter((r) => typeof r.rating === 'number');

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    additionalType: 'https://schema.org/PhotographBusiness',
    name: site.name,
    description: SEO.description,
    url: SITE_URL,
    telephone: site.phoneE164,
    email: site.email,
    image: abs(SEO.ogImage),
    priceRange: `${formatInr(packages[0].priceInr)}–${formatInr(packages[packages.length - 1].priceInr)}`,
    areaServed: site.serviceAreas.map((name) => ({ '@type': 'City', name })),
    sameAs: [site.instagramUrl],
    slogan: site.tagline,
    knowsLanguage: ['en', 'hi'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography and film services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          serviceType: service.name,
          url: abs(`/services/${service.slug}`),
          provider: { '@id': BUSINESS_ID },
          areaServed: site.serviceAreas.join(', '),
        },
      })),
    },
    makesOffer: packages.map((pkg) => ({
      '@type': 'Offer',
      name: `${pkg.name} — Dream Car Delivery`,
      price: pkg.priceInr,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: abs('/services/dream-car-delivery'),
      itemOffered: {
        '@type': 'Service',
        name: 'Dream Car Delivery shoot',
        description: pkg.features.join(', '),
      },
    })),
    /* Only present when real reviews exist. See src/content/reviews.ts. */
    ...(rated.length
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: (
              rated.reduce((sum, r) => sum + (r.rating ?? 0), 0) / rated.length
            ).toFixed(1),
            reviewCount: rated.length,
          },
        }
      : {}),
  };
}

/** Lets Google render the site name and a sitelinks box. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    description: SEO.description,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-IN',
  };
}

/* -------------------------------------------------------------------------- *
 * Per-page schema
 * -------------------------------------------------------------------------- */

/**
 * FAQPage. Every answer rendered on the page is included, which is only
 * legitimate because the FAQ component renders them all into the HTML with
 * native <details> — Google requires the answer to be visible on the page, and
 * a JS accordion that injects answers on click does not satisfy that.
 */
export function faqSchema(items: readonly Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

/** Service page — the schema that can win a rich result for a service query. */
export function serviceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': abs(`/services/${service.slug}#service`),
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: abs(`/services/${service.slug}`),
    image: abs(service.wide),
    provider: { '@id': BUSINESS_ID },
    areaServed: site.serviceAreas.map((name) => ({ '@type': 'City', name })),
    /* Only Dream Car Delivery has client-supplied prices. Every other service
       carries no `offers` block at all rather than a guessed price range. */
    ...(service.slug === 'dream-car-delivery'
      ? {
          offers: packages.map((pkg) => ({
            '@type': 'Offer',
            name: pkg.name,
            price: pkg.priceInr,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          })),
        }
      : {}),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: abs(crumb.path),
    })),
  };
}
