'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { useRail } from '@/components/motion/useRail';
import { stripUpper, stripLower } from '@/content/worlds';

/**
 * CHAPTER 04 — EVERYTHING WE SHOOT.
 *
 * The loudest chapter, rebuilt around one principle: nothing here moves unless
 * the visitor either asked for it or can stop it.
 *
 * What went:
 *   - the two marquees dragging EVERYTHING / WE SHOOT past each other. Type
 *     that is permanently escaping the viewport cannot be read, and the words
 *     are the whole point. They are now set, still, at full scale.
 *   - the two film strips auto-scrolling in opposite directions, which was
 *     motion happening AT you with no way in.
 *
 * What replaced them: one strip you drive. It drifts on its own — slowly, about
 * a finger-width a second, so the chapter is alive when you arrive — and the
 * instant you touch it, wheel it, focus it or press a button, the drift stops
 * for good and it is yours. It never restarts and never fights you for control.
 *
 * That is the difference between an animation and an instrument.
 */

const STOCK = 'Licensed stock photograph, not KING15 work.';

/** Both original strips, now one continuous run of frames. */
const FRAMES = [...stripUpper, ...stripLower];

/** px per second. Slow enough to read as drift rather than as a carousel. */
const DRIFT_RATE = 18;

export function Storm() {
  const bar = useRef<HTMLSpanElement>(null);
  const { ref, atStart, atEnd, step } = useRail<HTMLUListElement>(bar);
  const driftRef = useRef(true);

  /* ------------------------------------------------------------ slow drift */

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let last = 0;
    // Sub-pixel travel has to accumulate somewhere: scrollLeft rounds, so
    // writing 0.3px repeatedly would round to zero every frame and never move.
    let carry = 0;

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    const frame = (now: number) => {
      // The loop is genuinely torn down when it is not needed rather than left
      // spinning on a no-op. An idle rAF that wakes sixty times a second to
      // decide it has nothing to do is exactly the kind of thing that quietly
      // costs a phone its battery for the rest of the session.
      if (!driftRef.current) {
        stop();
        return;
      }

      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;

      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 1) {
        stop();
        return;
      }

      if (dt) {
        carry += (DRIFT_RATE * dt) / 1000;
        const whole = Math.floor(carry);
        if (whole >= 1) {
          carry -= whole;
          el.scrollLeft += whole;
        }
      }

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !driftRef.current) return;
      last = 0; // Restart the clock so an absence is not spent all at once.
      raf = requestAnimationFrame(frame);
    };

    // Any expression of intent ends the drift permanently.
    const surrender = () => {
      driftRef.current = false;
      stop();
    };

    // A wheel event over the strip is usually just the page being scrolled
    // past it, and killing the drift for that would mean almost no desktop
    // visitor ever sees it. Only sideways intent counts.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) surrender();
    };

    // The strip only drifts while it is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: '10% 0px' },
    );
    observer.observe(el);

    el.addEventListener('pointerdown', surrender, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('keydown', surrender);
    el.addEventListener('focusin', surrender);

    return () => {
      stop();
      observer.disconnect();
      el.removeEventListener('pointerdown', surrender);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('keydown', surrender);
      el.removeEventListener('focusin', surrender);
    };
  }, [ref]);

  const takeOver = () => {
    driftRef.current = false;
  };

  return (
    <section id="ch-04" className="ch ch-ink grain overflow-hidden py-16 md:py-24">
      <div className="shell">
        <span className="edge">
          <span className="edge-mark">04</span>
          <span className="mx-2 opacity-40">/</span>
          Everything We Shoot
        </span>
      </div>

      {/* ------------------------------------------- the statement, held still */}
      <div className="shell mt-5 md:mt-8">
        <Reveal variant="none">
          <h2 className="structural text-[clamp(2.4rem,12.5vw,10.5rem)] leading-[0.88] tracking-[-0.05em]">
            <span className="cut-mask">
              <span className="cut">EVERYTHING</span>
            </span>
            <span className="cut-mask">
              <span className="cut block text-ink-dim md:pl-[14%]">WE SHOOT</span>
            </span>
          </h2>
        </Reveal>
      </div>

      {/* ------------------------------------------------------------ the strip */}
      <div className="mt-10 md:mt-16">
        <ul
          ref={ref}
          tabIndex={0}
          aria-label="A strip of frames — scroll sideways"
          className="rail rail-free rail-drag gap-[3px] px-[var(--page-pad)]"
        >
          {FRAMES.map((frame, i) => (
            <li
              key={`${frame.src}-${i}`}
              className={`relative h-[30svh] max-h-[340px] min-h-[180px] overflow-hidden bg-ink-raised md:h-[38svh] md:max-h-[440px] ${
                frame.wide ? 'aspect-[3/2]' : 'aspect-[4/5]'
              }`}
            >
              <Image
                src={frame.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 768px) 40vw, 60vw"
                className="object-cover brightness-[1.02]"
              />
            </li>
          ))}
        </ul>

        {/* Controls sit under the strip, on the same rule as chapter 03 so the
            two rails are learned once. */}
        <div className="shell mt-5 md:mt-7">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  takeOver();
                  step(-1);
                }}
                disabled={atStart}
                className="rail-btn"
                aria-label="Previous frames"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  takeOver();
                  step(1);
                }}
                disabled={atEnd}
                className="rail-btn"
                aria-label="More frames"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <span className="h-px flex-1 overflow-hidden bg-ink-line">
              <span
                ref={bar}
                aria-hidden="true"
                className="block h-full w-full origin-left bg-select"
                style={{ transform: 'scaleX(0)' }}
              />
            </span>

            <span className="edge shrink-0 text-ink-dim">
              {FRAMES.length} frames · drag
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------- the last frame */}
      <div className="mt-14 md:mt-20">
        <Reveal variant="none">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink-raised md:aspect-[21/9]">
            <Image
              data-parallax="0.1"
              src="/media/worlds/property-wide.jpg"
              alt={`A marble arcade receding towards a lit archway. ${STOCK}`}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <span className="wipe" />
          </div>
        </Reveal>
      </div>

      <div className="shell mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:mt-8">
        <p className="prose-lede max-w-[30ch]">
          Eight kinds of shoot. One studio, one standard.
        </p>
        <p className="edge text-ink-dim">
          Imagery is licensed placeholder, not KING15 work
        </p>
      </div>
    </section>
  );
}
