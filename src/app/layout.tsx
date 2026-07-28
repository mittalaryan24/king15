import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Schibsted_Grotesk } from 'next/font/google';
import { SEO, SITE_URL, localBusinessSchema, websiteSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileBar } from '@/components/MobileBar';
import { FloatingContact } from '@/components/FloatingContact';
import { Analytics, AnalyticsNoScript } from '@/components/Analytics';
import './globals.css';

/**
 * Two families, two jobs:
 *   grotesk — everything structural: headings, UI, body copy
 *   serif   — the client's brand line and pull quotes, and nothing else
 *
 * Martian Mono was dropped. It existed to set frame numbers and edge codes —
 * the film-apparatus layer this pass removed — and wide-tracked uppercase
 * monospace on a business site is one of the loudest "generated template"
 * tells there is. Removing it also saves a font download.
 *
 * Self-hosted by next/font, so there is no runtime request to Google and no
 * layout shift.
 */

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

export const metadata: Metadata = {
  // Without metadataBase every OG/canonical URL resolves relative and social
  // crawlers silently drop the preview image.
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO.title,
    template: '%s | KING15',
  },
  description: SEO.description,
  applicationName: 'KING15',
  authors: [{ name: 'KING15' }],
  creator: 'KING15',
  publisher: 'KING15',
  alternates: { canonical: '/' },
  category: 'Photography',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'KING15',
    title: SEO.title,
    description: SEO.description,
    images: [
      {
        url: SEO.ogImage,
        width: SEO.ogImageWidth,
        height: SEO.ogImageHeight,
        alt: 'KING15 — cinematic photography and films in Delhi NCR',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO.title,
    description: SEO.description,
    images: [SEO.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  // White, because the page is white. It was #0b0d0f, which painted the
  // browser chrome near-black around a white site on Android.
  themeColor: '#ffffff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  // Deliberately NOT maximum-scale/user-scalable=no. Blocking pinch-zoom is an
  // accessibility failure and a documented Lighthouse penalty.
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning is scoped to these two elements only — it does
    // NOT silence mismatches anywhere in the app below. It exists because
    // <html> and <body> are the two nodes browser extensions commonly patch
    // before React hydrates (Grammarly, dark-mode toggles, translators). React
    // has no way to tell that apart from a real SSR/CSR difference, so without
    // this every visitor with such an extension sees a false-positive warning.
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Rendered server-side so it is present in the raw HTML a crawler
            fetches, rather than appearing only after hydration. */}
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <Analytics />
      </head>
      <body suppressHydrationWarning>
        <AnalyticsNoScript />
        <SiteHeader />
        {/* Clears the fixed mobile conversion bar. Without it the last few
            lines of every page sit underneath it. */}
        <div className="pb-14 md:pb-0">{children}</div>
        <SiteFooter />
        <MobileBar />
        <FloatingContact />
      </body>
    </html>
  );
}
