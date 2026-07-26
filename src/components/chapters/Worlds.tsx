'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useRail } from '@/components/motion/useRail';
import { worlds } from '@/content/worlds';

/**
 * CHAPTER 03 — EIGHT WORLDS.
 *
 * This was a pinned scene: the page froze and the panels were dragged sideways
 * by your vertical scroll. It looked like a camera move and behaved like a trap
 * — you could not tell how long it would last, you could not go back, you could
 * not skip it, and on a phone it fought the browser's own gestures.
 *
 * It is now a rail you drive. Same lateral movement, same breadth, but the
 * controls belong to the visitor: flick it with a thumb, drag it with a mouse,
 * step it with the buttons, arrow-key it from the keyboard. The page scroll is
 * never touched, so leaving is always one gesture away.
 *
 * That is not a compromise on the cinema. A camera move you cannot stop is not
 * cinematic, it is just someone else holding the controls.
 *
 * Everything below the rail is a report on it: the live world's name, the
 * count, and a rule showing the travel.
 */
export function Worlds() {
  const bar = useRef<HTMLSpanElement>(null);
  const { ref, index, atStart, atEnd, step, goTo } = useRail<HTMLUListElement>(bar);
  const live = worlds[Math.min(index, worlds.length - 1)];

  return (
    <section id="ch-03" className="ch ch-ink grain relative overflow-hidden py-14 md:py-20">
      {/* Stacked on a phone: right-aligned here would put the strapline
          directly under the header's own controls and read as a collision. */}
      <div className="shell mb-6 flex flex-col gap-y-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6 md:mb-9">
        <span className="edge">
          <span className="edge-mark">03</span>
          <span className="mx-2 opacity-40">/</span>
          Eight Worlds
        </span>
        <h2 className="display text-[clamp(1.05rem,2.2vw,1.6rem)] tracking-[-0.02em]">
          One lens. Eight kinds of day.
        </h2>
      </div>

      {/* The rail bleeds off both edges — a strip of film running past the
          frame, not a carousel sitting inside a container. */}
      <ul
        ref={ref}
        // Focusable so the arrow keys scroll it, which is what a keyboard user
        // will try first and what the browser already implements correctly.
        //
        // Deliberately NOT role="region": overriding the role on the element
        // that carries the <li>s throws away the list semantics, and "list, 8
        // items" is worth more to a screen reader here than a landmark. The
        // accessible name comes from aria-label instead.
        tabIndex={0}
        aria-label="Eight worlds — scroll sideways"
        className="rail rail-drag gap-1.5 px-[var(--page-pad)] md:gap-2"
      >
        {worlds.map((world, i) => (
          <li
            key={world.slug}
            aria-current={i === index ? 'true' : undefined}
            className="group relative h-[62svh] max-h-[680px] min-h-[380px] w-[80vw] overflow-hidden bg-ink-raised sm:w-[54vw] md:h-[72svh] lg:w-[31vw]"
          >
            {/* The hover push lives on this wrapper, not on the image. The
                image is running the `breathe` keyframes, and a running CSS
                animation beats a plain declaration for the same property — so
                a `scale` utility on the image itself would simply never apply.
                One transform each, no collision. */}
            <div className="absolute inset-0 overflow-hidden transition-transform duration-[900ms] ease-[var(--ease-frame)] group-hover:scale-[1.03]">
              <Image
                src={world.portrait}
                alt={world.alt}
                fill
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 54vw, 80vw"
                className={`object-cover brightness-[0.92] transition-[filter] duration-[900ms] ease-[var(--ease-frame)] group-hover:brightness-110 ${
                  i % 2 === 0 ? 'breathe' : 'breathe-slow'
                }`}
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-6">
              <div className="flex items-baseline gap-3">
                <span className="num text-select">{String(i + 1).padStart(2, '0')}</span>
                <span className="edge text-paper/40">{world.code}</span>
              </div>
              {/* Padding-bottom for the descenders that were clipping. */}
              <h3 className="structural mt-2.5 pb-[0.12em] text-[clamp(1.5rem,3.2vw,2.35rem)] leading-[1.05] tracking-[-0.035em]">
                {world.name}
              </h3>
              {/* A rule that draws in under the live frame. */}
              <span
                className={`mt-3 block h-px origin-left bg-select transition-transform duration-700 ease-[var(--ease-frame)] ${
                  i === index ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </div>
          </li>
        ))}
      </ul>

      {/* ------------------------------------------------------- the controls */}
      <div className="shell mt-6 md:mt-8">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              className="rail-btn"
              aria-label="Previous world"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              className="rail-btn"
              aria-label="Next world"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* Travel */}
          <span className="h-px flex-1 overflow-hidden bg-ink-line">
            <span
              ref={bar}
              aria-hidden="true"
              className="block h-full w-full origin-left bg-select"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>

          <span className="num shrink-0 text-ink-dim">
            <span className="text-select">{String(index + 1).padStart(2, '0')}</span>
            <span className="mx-1.5 opacity-40">/</span>
            {String(worlds.length).padStart(2, '0')}
          </span>
        </div>

        {/* Direct access. Eight taps beats eight swipes when you already know
            which one you came for. Hidden on the narrowest screens, where the
            targets would be under 44px and the swipe is the natural gesture. */}
        <div className="mt-5 hidden flex-wrap gap-x-1 gap-y-2 sm:flex">
          {worlds.map((world, i) => (
            <button
              key={world.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index ? 'true' : undefined}
              className={`edge flex min-h-11 items-center rounded-full px-3.5 transition-colors duration-300 ${
                i === index
                  ? 'bg-select text-ink'
                  : 'text-ink-dim hover:bg-ink-raised hover:text-paper'
              }`}
            >
              {world.name}
            </button>
          ))}
        </div>

        {/* On a phone the buttons are gone, so the live name is named here. */}
        <p className="structural mt-4 text-[1.1rem] tracking-[-0.03em] sm:hidden">
          {live?.name}
        </p>
      </div>
    </section>
  );
}
