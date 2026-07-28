import Link from 'next/link';
import { site } from '@/content/site';
import { services } from '@/content/services';
import { draftCopy } from '@/content/copy';
import { telHref, mailHref, whatsappHref } from '@/lib/contact';

/**
 * Footer.
 *
 * Light rather than the near-black slab it used to be, because the blueprint's
 * design system says white background and a dark footer is the one place a
 * "minimal luxury" layout usually breaks that rule without noticing.
 *
 * It also carries every service link. That is not decoration: internal links
 * from a site-wide element are how the eight new landing pages get discovered
 * and how link equity reaches them from every page on the site.
 *
 * The "visual prototype / licensed placeholder material" notice that used to
 * sit here has gone. It was accurate, but it was development scaffolding
 * printed on the live page — it told every visitor and every crawler that the
 * work was not the studio's. Provenance is recorded per file in
 * docs/MEDIA_SOURCES.md, which is where a licence trail belongs. The imagery
 * still has to be replaced before launch; that is tracked as a launch blocker,
 * not as body copy.
 */
export function SiteFooter() {
  return (
    <footer className="band border-t border-line">
      <div className="shell py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-[1.5rem] font-semibold tracking-[-0.04em]">KING15</p>
            <p className="quote mt-3 max-w-[22ch] text-[1.25rem] text-ink-soft">
              {site.tagline}
            </p>
            <p className="body mt-5 max-w-[34ch] text-[0.9375rem]">
              {draftCopy.footerBlurb}
            </p>
          </div>

          <nav aria-label="Services" className="md:col-span-4">
            <h2 className="text-[0.8125rem] font-semibold text-ink">Services</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[0.9375rem] text-ink-soft transition-colors hover:text-sky-deep"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[0.8125rem] font-semibold text-ink">Contact</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={telHref} className="text-[0.9375rem] text-ink-soft transition-colors hover:text-sky-deep">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={mailHref}
                  className="text-[0.9375rem] break-all text-ink-soft transition-colors hover:text-sky-deep"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.9375rem] text-ink-soft transition-colors hover:text-sky-deep"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.9375rem] text-ink-soft transition-colors hover:text-sky-deep"
                >
                  {site.instagramHandle}
                </a>
              </li>
            </ul>

            <h2 className="mt-8 text-[0.8125rem] font-semibold text-ink">Working in</h2>
            <p className="mt-3 text-[0.9375rem] text-ink-soft">
              {site.serviceAreas.join(' · ')}
            </p>
          </div>
        </div>

        <hr className="my-10 border-0 border-t border-line" />

        <p className="text-[0.8125rem] text-ink-soft">
          &copy; {new Date().getFullYear()} {site.name} · {site.descriptor} ·{' '}
          {site.serviceAreas.join(' · ')}
        </p>
      </div>
    </footer>
  );
}
