'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { site } from '@/content/site';
import { whatsappHref, telHref } from '@/lib/contact';
import { lockScroll, unlockScroll } from '@/lib/scrollLock';

/**
 * THE SLATE.
 *
 * The bar's job is to name the reel, say which chapter is running, and keep the
 * booking route one tap away. Everything else belongs in the index.
 *
 * The fix that mattered most is not a new layout — it is that the bar now knows
 * what it is sitting on. It was styled for the black chapters only, so the
 * moment it crossed onto warm white it became a dark slab floating over paper
 * with no relationship to anything: the single thing that made the page look
 * unfinished at the top of every editorial chapter. It now samples the chapter
 * under the header line and inverts, so the mark reads as printed onto the
 * page rather than pasted over it.
 *
 * The mode is read from the `.ch-ink` / `.ch-paper` class the chapters already
 * carry, so no chapter had to be taught about the header to make this work.
 *
 * The chapter readout is apparatus, not navigation — a running slate, the
 * number in the select blue because it is the chapter you are currently in.
 */

const CHAPTERS = [
  { id: 'ch-01', n: '01', title: 'Opening Frame' },
  { id: 'ch-02', n: '02', title: 'The Select' },
  { id: 'ch-03', n: '03', title: 'Eight Worlds' },
  { id: 'ch-04', n: '04', title: 'Everything We Shoot' },
  { id: 'ch-05', n: '05', title: 'Pure Emotions' },
  { id: 'ch-06', n: '06', title: 'How It Is Made' },
  { id: 'ch-07', n: '07', title: 'Dream Car Delivery' },
  { id: 'ch-08', n: '08', title: 'Book' },
];

/** The index carries a frame each, so the menu is a reel rather than a list. */
const INDEX = [
  { label: 'The Select', href: '#ch-02', frame: '/media/frames/frame-02-wide.jpg' },
  { label: 'Eight Worlds', href: '#ch-03', frame: '/media/worlds/business-branding-wide.jpg' },
  { label: 'Everything We Shoot', href: '#ch-04', frame: '/media/frames/frame-01-wide.jpg' },
  { label: 'How It Is Made', href: '#ch-06', frame: '/media/frames/process-wide.jpg' },
  { label: 'Packages', href: '#ch-07', frame: '/media/worlds/dream-car-delivery-wide.jpg' },
  { label: 'Book a Shoot', href: '#ch-08', frame: '/media/worlds/wedding-wide.jpg' },
];

/** Sampled this far down the viewport — the middle of the bar. */
const PROBE_Y = 30;

export function SiteHeader() {
  const [current, setCurrent] = useState(CHAPTERS[0]);
  const [mode, setMode] = useState<'ink' | 'paper'>('ink');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /* ------------------------------------------- which chapter, which surface */

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      // Read position from geometry rather than IntersectionObserver: three
      // chapters are pinned by ScrollTrigger, and a pinned section's
      // intersection ratio stops tracking the reading position entirely.
      let live = CHAPTERS[0];
      let surface: 'ink' | 'paper' = 'ink';

      for (let i = 0; i < sections.length; i += 1) {
        const el = sections[i];
        const r = el.getBoundingClientRect();
        if (r.top <= PROBE_Y && r.bottom > PROBE_Y) {
          live = CHAPTERS[i];
          surface = el.classList.contains('ch-paper') ? 'paper' : 'ink';
        }
      }

      setCurrent(live);
      setMode(surface);
      setScrolled(window.scrollY > 40);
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

  /* ------------------------------------------------------------ index modal */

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

  const onPaper = mode === 'paper';

  /* Colour is derived once here rather than repeated at every usage site. */
  const ui = onPaper
    ? {
        mark: 'text-ink',
        dim: 'text-ink/45',
        capsule: scrolled
          ? 'border-ink/12 bg-paper/80 supports-[backdrop-filter]:bg-paper/55'
          : 'border-ink/10 bg-paper/40 supports-[backdrop-filter]:bg-paper/20',
        ghost: 'text-ink/60 hover:text-ink',
        bars: 'bg-ink',
      }
    : {
        mark: 'text-paper',
        dim: 'text-paper/45',
        capsule: scrolled
          ? 'border-paper/15 bg-ink/80 supports-[backdrop-filter]:bg-ink/55'
          : 'border-paper/10 bg-ink/40 supports-[backdrop-filter]:bg-ink/20',
        ghost: 'text-paper/60 hover:text-paper',
        bars: 'bg-paper',
      };

  return (
    <>
      <a
        href="#ch-02"
        className="edge sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-select focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        {/* Scrim only over the film, and only before the page has moved. */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-transparent transition-opacity duration-700 ${
            scrolled || onPaper ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <div className="shell relative flex items-center justify-between gap-3 py-3 md:py-5">
          {/* --------------------------------------------------- the mark */}
          <a
            href="#ch-01"
            className={`pointer-events-auto flex min-h-11 items-center gap-2.5 transition-colors duration-500 ${ui.mark}`}
          >
            <span className="structural text-[1.1rem] tracking-[-0.045em] md:text-[1.25rem]">
              KING15
            </span>
            {/* Running light. The page is a reel; this says it is rolling. */}
            <span
              aria-hidden="true"
              className="rec-dot hidden h-1.5 w-1.5 rounded-full bg-select sm:block"
            />
          </a>

          {/* ----------------------------------------- the running slate */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 transition-opacity duration-500 lg:flex ${
              scrolled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="num text-select">{current.n}</span>
            <span className={`block h-px w-6 transition-colors duration-500 ${ui.bars} opacity-25`} />
            {/* Keyed so the label re-cuts on every chapter change instead of
                silently swapping text under the reader. */}
            <span key={current.id} className={`edge slate-cut ${ui.dim}`}>
              {current.title}
            </span>
          </div>

          {/* ------------------------------------------------- the controls */}
          <div
            className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 backdrop-blur-md transition-colors duration-500 ${ui.capsule}`}
          >
            <a
              href="#ch-08"
              className="edge flex min-h-11 items-center rounded-full bg-select px-4 text-ink transition-[background-color,transform] duration-300 hover:bg-paper active:scale-[0.97] md:px-5"
            >
              Book
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`edge flex min-h-11 items-center gap-2.5 rounded-full px-4 transition-colors duration-300 md:px-5 ${ui.ghost}`}
              aria-expanded={menuOpen}
              aria-controls="site-index"
            >
              <span className="hidden sm:inline">Index</span>
              <span aria-hidden="true" className="flex w-4 flex-col gap-[3px]">
                <span className={`block h-px w-full ${ui.bars}`} />
                <span className={`block h-px w-full ${ui.bars}`} />
              </span>
              <span className="sr-only">Open index</span>
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------ chapter rail */}
      <nav
        aria-label="Chapter position"
        // 1760px, not a standard breakpoint, because the number that matters is
        // the shell: it caps at 1560px, so below roughly this width there is no
        // gutter outside the measure and the rail lands on top of the type
        // instead of beside it. It appears only once the page has margins to
        // spare for it.
        className={`pointer-events-none fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-700 min-[1760px]:flex ${
          scrolled && !menuOpen ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {CHAPTERS.map((c) => {
          const live = c.id === current.id;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="pointer-events-auto group flex items-center gap-2.5 py-1"
            >
              <span className="sr-only">{`Chapter ${c.n}, ${c.title}`}</span>
              <span
                aria-hidden="true"
                className={`block h-px transition-all duration-500 ${
                  live
                    ? 'w-7 bg-select'
                    : `w-3 group-hover:w-5 ${onPaper ? 'bg-ink/25 group-hover:bg-ink/60' : 'bg-paper/30 group-hover:bg-paper/60'}`
                }`}
              />
              <span
                aria-hidden="true"
                className={`num transition-all duration-500 ${
                  live
                    ? 'text-select opacity-100'
                    : `opacity-0 group-hover:opacity-100 ${onPaper ? 'text-ink/50' : 'text-paper/50'}`
                }`}
              >
                {c.n}
              </span>
            </a>
          );
        })}
      </nav>

      {/* ------------------------------------------------------- the index */}
      <div
        id="site-index"
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Index"
        className="ch-ink grain fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto px-[var(--page-pad)] py-3 md:py-5"
      >
        {/* Desktop only: the hovered chapter shows its frame behind the list. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
          {INDEX.map((item) => (
            <div
              key={item.href}
              className={`absolute inset-0 transition-opacity duration-[900ms] ease-[var(--ease-frame)] ${
                preview === item.href ? 'opacity-25' : 'opacity-0'
              }`}
            >
              <Image
                src={item.frame}
                alt=""
                fill
                sizes="100vw"
                className="scale-105 object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" />
        </div>

        <div className="relative flex min-h-11 items-center justify-between">
          <span className="structural text-[1.1rem] tracking-[-0.045em] md:text-[1.25rem]">
            KING15
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            className="edge flex min-h-11 items-center gap-3 rounded-full border border-paper/15 px-5 transition-colors hover:border-select hover:text-select"
          >
            Close
            <span aria-hidden="true" className="relative block h-3 w-3">
              <span className="absolute top-1/2 left-0 block h-px w-full rotate-45 bg-current" />
              <span className="absolute top-1/2 left-0 block h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>

        <nav className="relative w-full py-8">
          <ul onMouseLeave={() => setPreview(null)}>
            {INDEX.map((item, i) => (
              <li key={item.href} className="border-t border-ink-line last:border-b">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={() => setPreview(item.href)}
                  onFocus={() => setPreview(item.href)}
                  className="group flex items-baseline gap-4 py-3 md:gap-6 md:py-5"
                >
                  <span className="num w-7 shrink-0 text-ink-dim transition-colors group-hover:text-select">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="display text-[clamp(1.75rem,7vw,4.25rem)] leading-[1.05] transition-transform duration-500 ease-[var(--ease-frame)] group-hover:translate-x-2 group-focus-visible:translate-x-2">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <a href={telHref} className="edge marklink flex min-h-11 items-center text-paper">
            {site.phoneDisplay}
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="edge marklink flex min-h-11 items-center text-paper"
          >
            WhatsApp
          </a>
          <span className="edge text-ink-dim">{site.serviceAreas.join(' · ')}</span>
        </div>
      </div>
    </>
  );
}
