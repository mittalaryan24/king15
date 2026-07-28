import { Reveal } from '@/components/Reveal';
import { BookingForm } from '@/components/BookingForm';
import { draftCopy } from '@/content/copy';
import { site } from '@/content/site';
import { telHref, mailHref, whatsappHref } from '@/lib/contact';

/**
 * Final CTA — blueprint requirement #11 — carrying the booking form.
 *
 * The direct routes sit BESIDE the form rather than behind it. Two reasons:
 * the form needs JavaScript to compose its WhatsApp message and these links do
 * not, so there is always a working way to make contact; and a good number of
 * people would simply rather call, and making them fill in seven fields first
 * loses that enquiry.
 */
export function Book() {
  return (
    <section id="book" className="section" aria-labelledby="book-heading">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{draftCopy.bookEyebrow}</p>
              <h2 id="book-heading" className="h2 mt-3">
                {draftCopy.bookHeading}
              </h2>
              <p className="lede mt-4">{draftCopy.bookBody}</p>
            </Reveal>

            <Reveal as="ul" self={false} className="mt-8 space-y-2">
              <li className="reveal">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover flex items-center justify-between gap-4 px-5 py-4"
                >
                  <span>
                    <span className="block font-semibold">WhatsApp</span>
                    <span className="block text-[0.875rem] text-ink-soft">
                      Message the studio
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-sky-deep">→</span>
                </a>
              </li>
              <li className="reveal">
                <a
                  href={telHref}
                  className="card card-hover flex items-center justify-between gap-4 px-5 py-4"
                >
                  <span>
                    <span className="block font-semibold">Call</span>
                    <span className="block text-[0.875rem] text-ink-soft">
                      {site.phoneDisplay}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-sky-deep">→</span>
                </a>
              </li>
              <li className="reveal">
                <a
                  href={mailHref}
                  className="card card-hover flex items-center justify-between gap-4 px-5 py-4"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold">Email</span>
                    <span className="block truncate text-[0.875rem] text-ink-soft">
                      {site.email}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-sky-deep">→</span>
                </a>
              </li>
            </Reveal>

            <p className="mt-6 text-[0.875rem] text-ink-soft">
              Serving {site.serviceAreas.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
