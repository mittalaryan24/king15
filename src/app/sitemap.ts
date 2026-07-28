import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { services } from '@/content/services';

/**
 * Generated from the same content module the pages render from, so a new
 * service is one entry in services.ts and it appears here, in the header, in
 * the footer, on the homepage and as its own page — with nothing to remember.
 *
 * A sitemap is also how Search Console is told the canonical origin, which is
 * why NEXT_PUBLIC_SITE_URL has to be set at deploy time: every URL below
 * derives from it, and on the fallback domain they all point at the wrong host.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...services.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      // The service pages are where the search intent is, so they outrank the
      // hub in the priority hint.
      priority: 0.8,
    })),
  ];
}
