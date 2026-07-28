import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { Hero } from '@/components/sections/Hero';
import { Trust } from '@/components/sections/Trust';
import { ServiceCards } from '@/components/sections/ServiceCards';
import { Work } from '@/components/sections/Work';
import { WhyKing15 } from '@/components/sections/WhyKing15';
import { Process } from '@/components/sections/Process';
import { Packages } from '@/components/sections/Packages';
import { Testimonials } from '@/components/sections/Testimonials';
import { Instagram } from '@/components/sections/Instagram';
import { Faqs } from '@/components/sections/Faqs';
import { Book } from '@/components/sections/Book';
import { homeFaqs } from '@/content/services';
import { JsonLd } from '@/components/JsonLd';
import { faqSchema } from '@/lib/seo';

/**
 * The homepage, in the blueprint's own order:
 *
 *   Sticky navigation ....... SiteHeader (app/layout.tsx)
 *   Full-screen hero video .. Hero
 *   Trust section ........... Trust
 *   Service cards ........... ServiceCards
 *   Featured work ........... Work
 *   Why KING15 .............. WhyKing15
 *   Process ................. Process
 *   Package preview ......... Packages
 *   Testimonials ............ Testimonials  (renders nothing until real ones exist)
 *   Instagram feed .......... Instagram
 *   Final CTA ............... Book
 *
 * The previous homepage was an eight-chapter cinematic sequence with its own
 * pacing theory. It was the better piece of design and the worse business
 * site: it buried the services behind a drag-rail that linked nowhere, hid
 * five of six process steps from crawlers, and never asked for the booking.
 * The blueprint's closing instruction is the one that decides it —
 *
 *   "Do not build a photography portfolio. Build a premium business website
 *    optimized for trust, SEO, performance and conversions."
 *
 * Sections alternate white and a barely-tinted band so the page has rhythm
 * without a second colour, which is what the "minimal luxury, white background"
 * design system allows.
 */
export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <JsonLd data={faqSchema(homeFaqs)} />

      <main id="main">
        <Hero />
        <Trust />
        <ServiceCards />
        <Work />
        <WhyKing15 />
        <Process />
        <Packages />
        <Testimonials />
        <Instagram />
        <Faqs items={homeFaqs} />
        <Book />
      </main>
    </>
  );
}
