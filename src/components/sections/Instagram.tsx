import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { site } from '@/content/site';
import { draftCopy } from '@/content/copy';
import { featuredWork } from '@/content/gallery';

/**
 * Instagram — blueprint requirement #10.
 *
 * NOT A LIVE FEED, and the distinction is deliberate. A real feed needs an
 * Instagram Graph API token tied to a Business account, which KING15 has not
 * supplied, and the third-party widgets that avoid that requirement are the
 * worst thing you can put on a page like this: a cross-origin iframe that
 * blocks paint, drops a tracking cookie, breaks when the vendor changes their
 * embed, and eventually renders "This content is no longer available".
 *
 * So this is a strong link out, built from images the site already ships. It
 * costs nothing extra to load and it cannot rot.
 *
 * TO MAKE IT LIVE: add an Instagram Graph API token, fetch recent media in a
 * server component, and swap the `tiles` array below for the response. The
 * layout does not need to change.
 */
export function Instagram() {
  const tiles = featuredWork.slice(0, 6);

  return (
    <section className="band section" aria-labelledby="instagram-heading">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-[46ch]">
            <p className="eyebrow">Instagram</p>
            <h2 id="instagram-heading" className="h2 mt-3">
              {draftCopy.instagramHeading}
            </h2>
            <p className="lede mt-4">{draftCopy.instagramBody}</p>
          </Reveal>

          <Reveal className="shrink-0">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              {site.instagramHandle}
            </a>
          </Reveal>
        </div>

        <Reveal as="ul" self={false} className="mt-9 grid grid-cols-3 gap-2 md:mt-12 md:gap-3 lg:grid-cols-6">
          {tiles.map((tile) => (
            <li key={tile.src} className="card-media relative aspect-square">
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 15vw, 30vw"
                className="object-cover"
              />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
