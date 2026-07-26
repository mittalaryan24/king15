'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { draftCopy } from '@/content/copy';
import { clientClaims, site } from '@/content/site';

/**
 * CHAPTER 02 — THE SELECT.
 *
 * This chapter was a paragraph next to two photographs, and it was the flattest
 * thing on the page: it TOLD you the studio has judgement and then showed you
 * nothing. The headline was already the right idea — a thousand frames, you see
 * the one — so the fix was not new copy, it was making the page do what the
 * sentence says.
 *
 * So it is now a real contact sheet, and the studio edits it in front of you.
 * Twelve frames sit dimmed and desaturated; one is ringed in the select blue,
 * lifted, and returned to full colour — and every few seconds the ring moves
 * to a different frame. Rejecting eleven frames to keep one is the entire
 * product, and this is the only place on the page where the visitor watches it
 * happen rather than reading a claim about it.
 *
 * The ring is the one legitimate use of blue in the colour law: it is literally
 * the editor's grease-pencil mark on the keeper.
 *
 * Cost control matters here because this runs forever: the cycle is opacity and
 * transform only, it never touches layout, and an IntersectionObserver stops
 * the timer whenever the chapter is off screen — so it is free on a phone that
 * has scrolled past it.
 */

/** Twelve frames, edge-coded like a real sheet. Licensed stock; see MEDIA_SOURCES.md. */
const SHEET = [
  { src: '/media/frames/frame-02-portrait.jpg', code: 'MUA / 02' },
  { src: '/media/frames/frame-01-wide.jpg', code: 'CAR / 01' },
  { src: '/media/frames/frame-04-portrait.jpg', code: 'POR / 04' },
  { src: '/media/frames/frame-05-wide.jpg', code: 'PRP / 05' },
  { src: '/media/frames/frame-07-portrait.jpg', code: 'BRD / 07' },
  { src: '/media/frames/frame-08-wide.jpg', code: 'CAR / 08' },
  { src: '/media/frames/frame-09-portrait.jpg', code: 'WED / 09' },
  { src: '/media/frames/frame-11-wide.jpg', code: 'GYM / 11' },
  { src: '/media/frames/frame-13-wide.jpg', code: 'DRN / 13' },
  { src: '/media/frames/frame-14-portrait.jpg', code: 'POR / 14' },
  { src: '/media/frames/frame-16-wide.jpg', code: 'PRP / 16' },
  { src: '/media/frames/frame-17-portrait.jpg', code: 'WED / 17' },
];

/** The order the editor works in. Deliberately not sequential. */
const KEEPERS = [4, 1, 9, 6, 11, 3];
const HOLD_MS = 2600;

export function Studio() {
  const sheet = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const el = sheet.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = 0;

    // The edit only runs while it is being watched. Off screen it costs nothing,
    // which is the difference between a nice touch and a battery complaint.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !timer) {
          timer = window.setInterval(
            () => setBeat((b) => (b + 1) % KEEPERS.length),
            HOLD_MS,
          );
        } else if (!entry.isIntersecting && timer) {
          window.clearInterval(timer);
          timer = 0;
        }
      },
      { rootMargin: '10% 0px' },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, []);

  const keeper = KEEPERS[beat];

  return (
    <section id="ch-02" className="ch ch-paper overflow-hidden">
      <div className="shell py-16 md:py-24 lg:py-32">
        <div className="mb-8 md:mb-12">
          <span className="edge">
            <span className="edge-mark">02</span>
            <span className="mx-2 opacity-40">/</span>
            The Select
          </span>
        </div>

        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10 lg:gap-x-16">
          {/* --------------------------------------------------- the argument */}
          <div className="col-span-12 md:col-span-5">
            <Reveal variant="none">
              <h2 className="display text-[clamp(2.1rem,5.4vw,4rem)] leading-[1.02] tracking-[-0.025em]">
                <span className="cut-mask">
                  <span className="cut">{draftCopy.heroLead}</span>
                </span>
                <span className="cut-mask">
                  <span className="cut italic text-paper-dim">{draftCopy.heroTurn}</span>
                </span>
              </h2>
            </Reveal>

            <Reveal variant="none" className="pull mt-7">
              <p className="prose-lede max-w-[40ch]">{draftCopy.studioBody}</p>
            </Reveal>
          </div>

          {/* ------------------------------------------------ the contact sheet */}
          <div className="col-span-12 md:col-span-7">
            <div
              ref={sheet}
              /* Four across on desktop: at three, twelve frames made a column
                 twice the height of the argument sitting beside it. */
              className="grid grid-cols-3 gap-1.5 md:grid-cols-4 md:gap-2"
              /* Decorative in aggregate: the argument is the composition, and
                 every frame is unattributed stock. The sheet is described once,
                 below, rather than twelve times in a row. */
              aria-hidden="true"
            >
              {SHEET.map((frame, i) => {
                const kept = i === keeper;
                return (
                  <div
                    key={frame.src}
                    className={`relative aspect-[4/5] overflow-hidden bg-paper-raised transition-[transform,opacity] duration-[900ms] ease-[var(--ease-frame)] ${
                      kept ? 'z-10 scale-[1.035] opacity-100' : 'scale-100 opacity-45'
                    }`}
                  >
                    <Image
                      src={frame.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 19vw, 31vw"
                      className={`object-cover transition-[filter] duration-[900ms] ease-[var(--ease-frame)] ${
                        kept ? 'grayscale-0' : 'grayscale'
                      }`}
                    />

                    {/* The grease-pencil ring. Inset so it reads as drawn ON the
                        print rather than as a border around a div. */}
                    <span
                      className={`pointer-events-none absolute inset-[3px] border transition-opacity duration-500 ${
                        kept ? 'border-select opacity-100' : 'border-transparent opacity-0'
                      }`}
                    />

                    <span
                      className={`num absolute bottom-1.5 left-1.5 transition-colors duration-500 ${
                        kept ? 'text-select' : 'text-paper/70'
                      }`}
                    >
                      {frame.code}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4">
              <p className="edge text-paper-dim">
                Contact sheet · licensed placeholder frames
              </p>
              <p className="edge edge-mark">
                <span className="sr-only">Currently selected: frame </span>
                {SHEET[keeper]?.code}
              </p>
            </div>
          </div>
        </div>

        {/* Client statements, as a band under the whole chapter.
            They sit here rather than in the left column so that on a phone the
            sheet — the thing that makes the argument — is reached immediately
            after the sentence that sets it up, instead of behind three claims. */}
        <Reveal variant="none" className="pull mt-14 md:mt-20">
          <ul className="grid grid-cols-1 border-t border-paper-line sm:grid-cols-3">
            {clientClaims.map((claim, i) => (
              <li
                key={claim.label}
                className="flex items-baseline gap-4 border-b border-paper-line py-5 sm:border-b-0 sm:pr-8"
              >
                <span className="num shrink-0 text-select-deep">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="structural text-[1.05rem] tracking-[-0.025em]">
                    {claim.label}
                  </p>
                  <p className="mt-1 max-w-[28ch] text-[0.9rem] leading-relaxed text-paper-dim">
                    {claim.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="edge text-paper-dim">Stated by KING15</p>
          <p className="edge text-paper-dim">{site.serviceAreas.join(' · ')}</p>
        </div>
      </div>
    </section>
  );
}
