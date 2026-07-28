import Link from 'next/link';
import { HeroFilm } from '@/components/HeroFilm';
import { draftCopy } from '@/content/copy';
import { site } from '@/content/site';
import { whatsappHref } from '@/lib/contact';

/**
 * Full-screen hero video — blueprint requirement #2 on the homepage.
 *
 * `data-surface="film"` is what SiteHeader watches to decide whether to render
 * white-on-film or charcoal-on-white. Reading the element beats a scroll
 * threshold: pages with no hero film simply never report it, so the header is
 * correct everywhere without knowing which page it is on.
 *
 * The H1 is the page's most important SEO asset and it now spends itself
 * accordingly. It used to read "KING15" — which ranks for people who already
 * know the name, the one audience that does not need to find the site. It now
 * names the service and the place, which is the query.
 */
export function Hero() {
  return (
    <section
      data-surface="film"
      className="vh-full relative flex w-full flex-col justify-end overflow-hidden bg-film"
    >
      <div className="absolute inset-0">
        <HeroFilm />
      </div>

      {/* Legibility. Weighted to the bottom, where the type lives. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-film via-film/40 to-film/20" />

      <div className="shell relative w-full pb-14 md:pb-20">
        <p className="text-[0.9375rem] font-medium text-white/75">
          {site.descriptor} · {site.serviceAreas[0]}
        </p>

        <h1 className="h1 mt-3 max-w-[18ch] text-white">{draftCopy.heroH1}</h1>

        <p className="lede mt-5 max-w-[46ch] text-white/80">{draftCopy.heroSub}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#book" className="btn btn-primary">
            Book a shoot
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-on-film"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
