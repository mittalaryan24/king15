import { site } from '@/content/site';
import { telHref, mailHref, whatsappHref } from '@/lib/contact';

/**
 * Footer as the tail of the film — edge codes, then the reel runs out.
 *
 * Carries the prototype disclosure. That notice is not decoration: this site
 * shows licensed stock imagery, and a photography studio's site must never let
 * a visitor believe borrowed work is the studio's own.
 */
export function SiteFooter() {
  return (
    <footer className="ch ch-ink grain border-t border-ink-line">
      <div className="shell py-12 md:py-16">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-8">
          <div className="col-span-12 md:col-span-5">
            <p className="structural text-[1.6rem] tracking-[-0.04em] md:text-[2rem]">
              KING15
            </p>
            <p className="edge mt-2">{site.descriptor}</p>
            <p className="display mt-6 max-w-[20ch] text-[1.35rem] leading-tight text-ink-dim">
              {site.tagline}
            </p>
          </div>

          <div className="col-span-6 md:col-span-3 md:col-start-7">
            <p className="edge mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <a href={telHref} className="marklink text-[0.95rem]">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailHref} className="marklink text-[0.95rem] break-all">
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="marklink text-[0.95rem]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="edge mb-4">Working in</p>
            <ul className="space-y-2.5">
              {site.serviceAreas.map((area) => (
                <li key={area} className="text-[0.95rem] text-ink-dim">
                  {area}
                </li>
              ))}
            </ul>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="marklink mt-5 inline-block text-[0.95rem]"
            >
              {site.instagramHandle}
            </a>
          </div>
        </div>

        <hr className="hair my-10" />

        <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
          <p className="edge max-w-[62ch] leading-[1.7]">
            Visual prototype. All photography and footage shown is licensed
            placeholder material, not KING15&rsquo;s work.
          </p>
          <p className="edge shrink-0">
            <span className="edge-mark">K15</span> · Reel ends
          </p>
        </div>
      </div>
    </footer>
  );
}
