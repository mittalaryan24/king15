import { Reveal } from '@/components/Reveal';
import type { Faq } from '@/content/services';
import { draftCopy } from '@/content/copy';

/**
 * FAQs.
 *
 * Native `<details>` rather than a JS accordion, and that is the whole point:
 * the answers are in the served HTML whether or not anything is expanded, so a
 * crawler reads all of them, in-page search (Ctrl-F) finds them, and the
 * keyboard and screen-reader behaviour is the browser's own rather than an
 * imitation of it. Every FAQ answer is also structured data on the pages that
 * use this — see `faqSchema` in src/lib/seo.ts.
 *
 * Every answer is derivable from a client-supplied fact, the process, or the
 * contact routes. Nothing here invents a turnaround time, a price for an
 * unpriced service, or a capability the client has not stated.
 */
export function Faqs({
  items,
  heading = draftCopy.faqHeading,
  id = 'faqs',
  banded = false,
}: {
  items: readonly Faq[];
  heading?: string;
  id?: string;
  banded?: boolean;
}) {
  if (!items.length) return null;

  return (
    <section
      id={id}
      className={`section ${banded ? 'band' : ''}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">{draftCopy.faqEyebrow}</p>
            <h2 id={`${id}-heading`} className="h2 mt-3">
              {heading}
            </h2>
          </Reveal>

          <Reveal as="ul" self={false} className="lg:col-span-8">
            {items.map((faq) => (
              <li key={faq.q} className="reveal border-b border-line first:border-t">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[1.0625rem] font-semibold [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="relative block h-4 w-4 shrink-0 text-sky-deep"
                    >
                      <span className="absolute top-1/2 left-0 block h-[1.5px] w-full -translate-y-1/2 rounded bg-current" />
                      <span className="absolute top-1/2 left-0 block h-[1.5px] w-full -translate-y-1/2 rotate-90 rounded bg-current transition-transform duration-300 group-open:rotate-0" />
                    </span>
                  </summary>
                  <p className="body pb-5 text-[0.9375rem]">{faq.a}</p>
                </details>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
