import { site } from '@/content/site';
import { draftCopy } from '@/content/copy';
import { whatsappHref, telHref, mailHref } from '@/lib/contact';

/**
 * CHAPTER 08 — BOOK.
 *
 * The finale gets a full viewport. After eight chapters arguing that this
 * studio has taste, ending on a row of pills would undo it — so the contact
 * routes are oversized typographic lines that fill the frame, each one opening
 * a rule as you move across it.
 *
 * No booking form yet: the backend, spam protection and rate limiting are out
 * of scope for this phase, and a form that silently drops enquiries is worse
 * than a WhatsApp link that works.
 */

const ROUTES = [
  {
    label: 'WhatsApp',
    value: 'Message the studio',
    href: whatsappHref(),
    external: true,
  },
  { label: 'Call', value: site.phoneDisplay, href: telHref, external: false },
  { label: 'Email', value: site.email, href: mailHref, external: false },
];

export function Book() {
  return (
    <section
      id="ch-08"
      className="ch ch-paper vh-full-min flex flex-col justify-center overflow-hidden py-20"
    >
      <div className="shell w-full">
        <div className="mb-10 md:mb-14">
          <span className="edge">
            <span className="edge-mark">08</span>
            <span className="mx-2 opacity-40">/</span>
            Book
          </span>
        </div>

        <h2
          data-anim="mask"
          className="display max-w-[12ch] text-[clamp(3rem,11vw,8.5rem)] leading-[0.88]"
        >
          {draftCopy.bookLead}
        </h2>

        <p data-anim="rise" className="prose-lede mt-7 max-w-[44ch]">
          {draftCopy.bookBody}
        </p>

        <ul data-anim="stagger" className="mt-14 md:mt-20">
          {ROUTES.map((route) => (
            <li key={route.label} className="border-t border-paper-line last:border-b">
              <a
                href={route.href}
                {...(route.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group relative flex items-baseline justify-between gap-6 py-6 md:py-9"
              >
                {/* The rule fills across as you move over the row */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-select-deep transition-transform duration-700 ease-[var(--ease-frame)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span className="structural text-[clamp(2rem,6.5vw,3.75rem)] tracking-[-0.04em] transition-colors duration-500 group-hover:text-select-deep">
                  {route.label}
                </span>
                <span className="flex shrink-0 items-baseline gap-4">
                  <span className="hidden text-[0.95rem] text-paper-dim sm:inline">
                    {route.value}
                  </span>
                  <span
                    className="text-[1.2rem] text-paper-dim transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-select-deep"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="edge mt-10 text-paper-dim">
          Serving {site.serviceAreas.join(' · ')}
        </p>
      </div>
    </section>
  );
}
