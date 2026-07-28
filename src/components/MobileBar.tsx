import Link from 'next/link';
import { site } from '@/content/site';
import { telHref, whatsappHref } from '@/lib/contact';

/**
 * Persistent conversion bar, mobile only.
 *
 * Three routes, equal weight, 48px minimum target. Deliberately plain: it is
 * the one piece of the page allowed to be pure utility, and dressing it up
 * would make it read as an ad rather than as the phone number.
 *
 * `pb-[env(safe-area-inset-bottom)]` matters on an iPhone — without it the row
 * sits under the home indicator and the bottom few millimetres of every target
 * are unreachable.
 */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-page/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3">
        <a
          href={telHref}
          className="flex min-h-13 items-center justify-center gap-2 border-r border-line py-3.5 text-[0.875rem] font-semibold text-ink"
        >
          Call
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-13 items-center justify-center gap-2 border-r border-line py-3.5 text-[0.875rem] font-semibold text-ink"
        >
          WhatsApp
        </a>
        <Link
          href="/#book"
          className="flex min-h-13 items-center justify-center gap-2 bg-sky-deep py-3.5 text-[0.875rem] font-semibold text-white"
        >
          Book Now
        </Link>
      </div>
      <span className="sr-only">KING15 · {site.phoneDisplay}</span>
    </div>
  );
}
