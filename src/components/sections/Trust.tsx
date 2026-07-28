import { Reveal } from '@/components/Reveal';
import { clientClaims, site } from '@/content/site';
import { draftCopy } from '@/content/copy';

/**
 * Trust section — blueprint requirement #3, and the first thing below the fold.
 *
 * The three statements are the CLIENT'S OWN, verbatim from their deck. Nothing
 * here frames them as measured, audited or third-party verified, and no number,
 * rating, award or client logo has been invented to sit beside them. When real
 * reviews exist this is where they belong, and `aggregateRating` markup can go
 * into the schema at the same time — not before.
 */
export function Trust() {
  return (
    <section className="section" aria-labelledby="trust-heading">
      <div className="shell">
        <Reveal className="max-w-[52ch]">
          <h2 id="trust-heading" className="h2">
            {draftCopy.trustHeading}
          </h2>
          <p className="lede mt-4">{draftCopy.trustBody}</p>
        </Reveal>

        <Reveal as="ul" self={false} className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
          {clientClaims.map((claim) => (
            <li key={claim.label} className="reveal card p-6 md:p-7">
              <h3 className="h3">{claim.label}</h3>
              <p className="body mt-2 text-[0.9375rem]">{claim.detail}</p>
            </li>
          ))}
        </Reveal>

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9375rem] text-ink-soft">
          <span className="font-medium text-ink">Working across</span>
          <span>{site.serviceAreas.join(' · ')}</span>
        </Reveal>
      </div>
    </section>
  );
}
