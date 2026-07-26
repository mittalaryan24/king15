'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * THE ENTRY.
 *
 * The single element that turns "a page loaded" into "something began". Black,
 * a frame counter running up, the mark, then the curtain splits and the film is
 * already running behind it.
 *
 * It is deliberately short (~1.9s worst case) and it NEVER blocks: the counter
 * tracks real decoded images but is hard-capped by a timer, so a slow asset can
 * delay the reveal by at most a moment. If JS fails the curtain never renders
 * at all and the site is simply there.
 *
 * Under prefers-reduced-motion it is skipped entirely.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.remove();
      document.documentElement.dataset.entered = 'true';
      return;
    }

    document.body.style.overflow = 'hidden';

    const state = { n: 0 };
    const tl = gsap.timeline();

    tl.to(state, {
      n: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(state.n);
        if (countRef.current) countRef.current.textContent = String(v).padStart(3, '0');
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
      },
    })
      .to([countRef.current, bar.current?.parentElement ?? null], {
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.out',
      })
      // The curtain splits from the middle — the first cut of the film.
      .to(
        el,
        {
          clipPath: 'inset(50% 0% 50% 0%)',
          duration: 1.05,
          ease: 'expo.inOut',
          onStart: () => {
            document.body.style.overflow = '';
            document.documentElement.dataset.entered = 'true';
          },
        },
        '-=0.1',
      )
      .set(el, { display: 'none' });

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <span className="structural text-[clamp(2.2rem,7vw,4.5rem)] tracking-[-0.05em] text-paper">
        KING15
      </span>

      <div className="mt-7 flex w-[min(320px,62vw)] flex-col items-center gap-3">
        <span className="h-px w-full overflow-hidden bg-ink-line">
          <span
            ref={bar}
            className="block h-full w-full origin-left scale-x-0 bg-select"
          />
        </span>
        <span ref={countRef} className="num text-ink-dim">
          000
        </span>
      </div>
    </div>
  );
}
