'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { site } from '@/content/site';
import { services } from '@/content/services';
import { whatsappHref, telHref } from '@/lib/contact';
import { lockScroll, unlockScroll } from '@/lib/scrollLock';

/**
 * Sticky navigation — a blueprint requirement, and now an actual navigation
 * rather than a running slate.
 *
 * WHAT WENT, AND WHY. The previous header carried a chapter readout ("02 —
 * THE SELECT") that re-cut on every scroll, a pulsing record light beside the
 * wordmark, and an "Index" that opened a full-screen list of chapter names. It
 * was well built and it was the wrong instrument: a visitor looking for
 * wedding prices does not want to know which chapter they are in. Those are
 * also the details that made the site read as a generated art project rather
 * than a business, which is the thing this pass was asked to remove.
 *
 * What replaced it is what the blueprint asks for: the real pages, a services
 * menu, and Book Now pinned at every scroll position.
 *
 * THE ONE PIECE OF THE OLD HEADER WORTH KEEPING is that the bar knows what it
 * is sitting on. Over the hero film it is white-on-film; the moment it crosses
 * onto the page it inverts to charcoal-on-white. Without that it was a dark
 * slab floating over a white page with no relationship to it.
 */

const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/#work' },
  { label: 'Process', href: '/#process' },
  { label: 'Packages', href: '/#packages' },
  { label: 'Contact', href: '/#book' },
];

export function SiteHeader() {
  /**
   * True while the bar is still over a dark full-bleed hero.
   *
   * Derived from the ELEMENT, not from a scroll threshold. A threshold gets
   * this wrong in both directions: the bar went solid white 24px into a
   * full-viewport film — a white slab sitting on the hero for the next 900px —
   * and on pages whose hero is a different height the number is simply wrong.
   * Measuring where the dark surface actually ends is correct on every page,
   * including ones that have no dark hero at all.
   */
  const [onFilm, setOnFilm] = useState(false);
  /** Has the page moved at all? Decides whether the bar needs a surface. */
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const film = document.querySelector('[data-surface="film"]');
      if (!film) {
        setOnFilm(false);
        return;
      }
      // 72px ≈ the bar's own height, so the swap happens as the dark surface
      // leaves the bar rather than as it leaves the viewport.
      setOnFilm(film.getBoundingClientRect().bottom > 72);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    lockScroll();
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      unlockScroll();
    };
  }, [menuOpen]);

  const light = onFilm;

  return (
    <>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110]">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        {/* THREE STATES, and each one is load-bearing.

            at the top of a dark hero  — no surface at all, just a soft scrim.
                                         A bar drawn across the opening frame
                                         is the fastest way to make a hero
                                         look like a template.
            scrolled, still over dark  — a dark translucent surface. Without
                                         it the page's own display type scrolls
                                         up through the nav links and the two
                                         overprint, which is exactly what the
                                         service-page H1 was doing.
            off the dark hero          — the white bar the rest of the site
                                         uses. */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b transition-opacity duration-300 ${
            light
              ? 'border-white/10 bg-film/80 backdrop-blur-md'
              : 'border-line bg-page/90 backdrop-blur-md'
          } ${light && !scrolled ? 'opacity-0' : 'opacity-100'}`}
        />
        {/* Holds white type legible before the surface arrives. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-film/60 to-transparent transition-opacity duration-300 ${
            light && !scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="shell relative flex items-center justify-between gap-4 py-3 md:py-4">
          <Link
            href="/"
            className={`flex min-h-11 items-center text-[1.15rem] font-semibold tracking-[-0.04em] transition-colors duration-300 md:text-[1.3rem] ${
              light ? 'text-white' : 'text-ink'
            }`}
          >
            KING15
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-300 ${
                  light
                    ? 'text-white/80 hover:text-white'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className={`hidden min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-300 sm:flex ${
                light ? 'text-white/80 hover:text-white' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {site.phoneDisplay}
            </a>

            {/* Sticky Book Now — blueprint requirement, present at every
                scroll position and on every page. */}
            <Link
              href="/#book"
              className={`btn ${light ? 'btn-on-film' : 'btn-primary'} min-h-11 px-5 text-[0.9375rem]`}
            >
              Book Now
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
                light
                  ? 'border-white/35 text-white'
                  : 'border-line text-ink'
              }`}
            >
              <span aria-hidden="true" className="flex w-4 flex-col gap-[4px]">
                <span className="block h-[1.5px] w-full rounded bg-current" />
                <span className="block h-[1.5px] w-full rounded bg-current" />
                <span className="block h-[1.5px] w-full rounded bg-current" />
              </span>
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------- mobile menu */}
      <div
        id="site-menu"
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-page px-[var(--page-pad)] py-3 lg:hidden"
      >
        <div className="flex min-h-11 items-center justify-between">
          <span className="text-[1.15rem] font-semibold tracking-[-0.04em]">KING15</span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            className="btn btn-secondary min-h-11 px-5"
          >
            Close
          </button>
        </div>

        <nav aria-label="All pages" className="mt-8 flex-1">
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-3 py-3 text-[1.75rem] font-semibold tracking-[-0.03em] transition-colors hover:bg-surface"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 mb-3 px-3 text-[0.8125rem] font-semibold text-sky-deep">
            Services
          </p>
          <ul className="space-y-0.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-[1.0625rem] text-ink-soft transition-colors hover:bg-surface hover:text-ink"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 grid grid-cols-2 gap-2 pb-4">
          <a href={telHref} className="btn btn-secondary">
            Call
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
