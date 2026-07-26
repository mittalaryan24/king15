import { site } from '@/content/site';
import { telHref, whatsappHref } from '@/lib/contact';

/**
 * Persistent conversion bar, mobile only.
 *
 * Three routes, equal weight, 48px minimum target height. Deliberately plain:
 * it is the one piece of the page allowed to be pure utility, and dressing it
 * up would make it read as an ad rather than as the phone number.
 */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-line bg-ink/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3">
        <a
          href={telHref}
          className="edge flex min-h-12 items-center justify-center border-r border-ink-line text-paper"
        >
          Call
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="edge flex min-h-12 items-center justify-center border-r border-ink-line text-paper"
        >
          WhatsApp
        </a>
        <a
          href="#ch-08"
          className="edge edge-mark flex min-h-12 items-center justify-center"
        >
          Book
        </a>
      </div>
      <span className="sr-only">KING15 · {site.phoneDisplay}</span>
    </div>
  );
}
