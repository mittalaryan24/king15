import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { draftCopy } from '@/content/copy';
import { site } from '@/content/site';

/**
 * Why KING15 — blueprint requirement #6.
 *
 * This was previously carried implicitly by a full-bleed photograph with the
 * client's brand line reversed out of it and nothing else. It was the best
 * looking screen on the site and it made no argument, which is a strange thing
 * for the section whose entire job is to answer "why you".
 *
 * It now makes three concrete claims about how the work is done — all
 * describing method, none inventing a credential, a count or an award. The
 * client's brand line is kept and set in the serif, which is the one place on
 * the site that face still appears.
 */
export function WhyKing15() {
  return (
    <section id="why" className="section" aria-labelledby="why-heading">
      <div className="shell">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{draftCopy.whyEyebrow}</p>
            <h2 id="why-heading" className="h2 mt-3">
              {draftCopy.whyHeading}
            </h2>
            <p className="lede mt-5">{draftCopy.whyBody}</p>

            <figure className="mt-8 border-l-2 border-sky pl-5">
              <blockquote className="quote text-[1.5rem] text-ink md:text-[1.75rem]">
                {site.tagline}
              </blockquote>
              <figcaption className="mt-2 text-[0.875rem] text-ink-soft">
                KING15
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal className="card-media relative aspect-[4/3] w-full md:aspect-[16/10]">
              <Image
                src="/media/worlds/wedding-wide.jpg"
                alt="Wedding photography in Delhi NCR — a couple in quiet morning light at a window."
                fill
                sizes="(min-width: 1024px) 56vw, 92vw"
                className="object-cover"
              />
            </Reveal>

            <Reveal as="ul" self={false} className="mt-4 grid gap-4 sm:grid-cols-3">
              {draftCopy.whyPoints.map((point) => (
                <li key={point.title} className="reveal card p-5">
                  <h3 className="h3 text-[1.0625rem]">{point.title}</h3>
                  <p className="body mt-2 text-[0.9375rem]">{point.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
