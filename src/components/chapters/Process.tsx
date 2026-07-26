'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { steps, processStrapline } from '@/content/process';

/**
 * CHAPTER 06 — HOW IT IS MADE.
 *
 * The old version pinned the page and cross-wiped the six steps as you scrolled
 * through them. Two things were wrong with it, one cosmetic and one fatal.
 *
 * Cosmetic: a scrubbed pin means the reader cannot go back to step 02 without
 * scrolling upward through the whole scene, and cannot skip to step 06 at all.
 * For a section whose entire job is to answer "what actually happens if I book
 * this?", making the answer hard to navigate is the wrong trade.
 *
 * Fatal: the GSAP setup hid panels 2..6 unconditionally, but the stacked mobile
 * layout it was hiding them for only existed above `md`. On a phone five of the
 * six steps were invisible and the chapter rendered as one step floating in a
 * screen of empty paper.
 *
 * So it is a stepper now. Six labelled tabs, any of them one tap away, wired to
 * the standard tab keyboard pattern. It advances on its own so the chapter has
 * a pulse when you arrive, and the first time you touch it the auto-advance
 * stops for good and never takes the controls back.
 *
 * The frame still cuts rather than dissolves — a hard wipe from the left edge,
 * which is the one piece of the old scene worth keeping.
 *
 * Every title and description is CLIENT-SUPPLIED, verbatim (CD p4).
 */

/** One frame per step. Licensed stock; see docs/MEDIA_SOURCES.md. */
const STEP_MEDIA = [
  '/media/frames/frame-07-portrait.jpg',
  '/media/frames/frame-15-portrait.jpg',
  '/media/frames/process-portrait.jpg',
  '/media/frames/frame-04-portrait.jpg',
  '/media/frames/frame-01-portrait.jpg',
  '/media/frames/frame-11-portrait.jpg',
];

const ADVANCE_MS = 4800;

export function Process() {
  const scope = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const auto = useRef(true);

  /* --------------------------------------------------------- auto-advance */

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = 0;

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && auto.current && !timer) {
          timer = window.setInterval(
            () => setActive((i) => (i + 1) % steps.length),
            ADVANCE_MS,
          );
        } else if (!entry.isIntersecting) {
          stop();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);

    // Once the reader has expressed a preference, the chapter stops having
    // opinions about which step they should be looking at.
    const surrender = () => {
      auto.current = false;
      stop();
    };

    el.addEventListener('pointerdown', surrender, { passive: true });
    el.addEventListener('keydown', surrender);
    el.addEventListener('focusin', surrender);

    return () => {
      observer.disconnect();
      stop();
      el.removeEventListener('pointerdown', surrender);
      el.removeEventListener('keydown', surrender);
      el.removeEventListener('focusin', surrender);
    };
  }, []);

  /* ------------------------------------------------------ tab keyboard set */

  const onTabKey = useCallback(
    (e: React.KeyboardEvent) => {
      const last = steps.length - 1;
      let next: number;

      switch (e.key) {
        case 'ArrowRight':
          next = active === last ? 0 : active + 1;
          break;
        case 'ArrowLeft':
          next = active === 0 ? last : active - 1;
          break;
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = last;
          break;
        default:
          return;
      }

      e.preventDefault();
      setActive(next);

      // Roving focus follows selection, which is what the tab pattern expects.
      // Deferred by a frame so the newly-selected tab has its tabIndex of 0
      // before it is asked to take focus.
      requestAnimationFrame(() => {
        tabsRef.current
          ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
          ?.[next]?.focus();
      });
    },
    [active],
  );

  const step = steps[active];

  return (
    <section
      ref={scope}
      id="ch-06"
      className="ch ch-paper overflow-hidden py-16 md:py-24"
    >
      <div className="shell">
        <div className="mb-7 flex flex-col gap-y-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6 md:mb-10">
          <span className="edge">
            <span className="edge-mark">06</span>
            <span className="mx-2 opacity-40">/</span>
            How It Is Made
          </span>
          <h2 className="display text-[clamp(1.15rem,2.6vw,1.9rem)] tracking-[-0.02em]">
            {processStrapline}
          </h2>
        </div>

        {/* ------------------------------------------------------- the tabs */}
        {/* A rail on a phone so six 44px targets never crush into each other. */}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="The six steps"
          aria-orientation="horizontal"
          onKeyDown={onTabKey}
          className="rail rail-free -mx-[var(--page-pad)] gap-1 border-y border-paper-line px-[var(--page-pad)] py-2 md:mx-0 md:px-0"
        >
          {steps.map((s, i) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              id={`process-tab-${s.n}`}
              aria-selected={i === active}
              aria-controls="process-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`edge flex min-h-11 shrink-0 items-center gap-2.5 rounded-full px-4 transition-colors duration-300 ${
                i === active
                  ? 'bg-ink text-paper'
                  : 'text-paper-dim hover:bg-paper-raised hover:text-ink'
              }`}
            >
              <span className={i === active ? 'text-select' : 'opacity-50'}>{s.n}</span>
              {s.title}
            </button>
          ))}
        </div>

        {/* ------------------------------------------------------ the panel */}
        <div
          id="process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${step.n}`}
          className="mt-8 grid grid-cols-12 items-center gap-y-8 md:mt-12 md:gap-x-12"
        >
          <div className="col-span-12 md:col-span-5">
            {/* Height is capped against the viewport on desktop rather than
                left to the 4:5 ratio, which at this column width produced a
                frame far taller than the three lines of text beside it. */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-raised md:aspect-auto md:h-[56vh] md:max-h-[540px] md:min-h-[380px]">
              {STEP_MEDIA.map((src, i) => (
                <div
                  key={src}
                  aria-hidden={i !== active}
                  className="absolute inset-0 transition-[clip-path,opacity] duration-[750ms] ease-[var(--ease-frame)]"
                  style={{
                    // A hard wipe from the left edge. Opacity carries browsers
                    // that will not animate clip-path, so the frame always ends
                    // up correct even where the move is not.
                    clipPath: i === active ? 'inset(0 0 0 0)' : 'inset(0 0 0 100%)',
                    opacity: i === active ? 1 : 0,
                  }}
                >
                  <Image
                    src={src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}

              <span className="num absolute bottom-3 left-3 text-paper">
                {step.n} / {String(steps.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Keyed so the type re-cuts on every step change rather than
              silently swapping under the reader. */}
          <div key={step.n} className="col-span-12 md:col-span-6 md:col-start-7">
            <span
              aria-hidden="true"
              className="display slate-cut block text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.85] text-paper-line"
            >
              {step.n}
            </span>

            <h3
              className="structural slate-cut mt-2 text-[clamp(1.9rem,4.6vw,3.1rem)] tracking-[-0.035em]"
              style={{ animationDelay: '0.06s' }}
            >
              {step.title}
            </h3>

            <p
              className="prose-lede slate-cut mt-4 max-w-[36ch]"
              style={{ animationDelay: '0.12s' }}
            >
              {step.description}
            </p>
          </div>
        </div>

        {/* --------------------------------------------------- the progress */}
        <div className="mt-10 flex gap-1.5 md:mt-14" aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s.n} className="h-px flex-1 overflow-hidden bg-paper-line">
              <span
                className="block h-full w-full origin-left bg-select-deep transition-transform duration-700 ease-[var(--ease-frame)]"
                style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
