import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/**
 * Explicit beats absent. Without a robots policy the site was relying on
 * crawler defaults and shipping no pointer to its own sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Next's own build assets carry no ranking value and only spend crawl budget.
      disallow: ['/_next/static/chunks/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
