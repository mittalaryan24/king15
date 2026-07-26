'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * A ring that trails the pointer and opens over media.
 *
 * Restrained on purpose — it is a focus device, not a toy. It never replaces
 * the system cursor (which stays visible and keeps its own affordances), only
 * accompanies it, and it is disabled outright on coarse pointers and under
 * reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;

    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });

    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to(el, { opacity: 1, duration: 0.3 });
      }
      x(e.clientX);
      y(e.clientY);

      // Open over anything that reads as media or as a target.
      const over = (e.target as Element | null)?.closest?.(
        'img, video, a, button, li[class*="group"]',
      );
      gsap.to(el, {
        scale: over ? 2.6 : 1,
        borderColor: over
          ? 'color-mix(in srgb, var(--color-select) 90%, transparent)'
          : 'color-mix(in srgb, var(--color-paper) 45%, transparent)',
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const leave = () => {
      shown = false;
      gsap.to(el, { opacity: 0, duration: 0.25 });
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-6 w-6 rounded-full border border-paper/45 opacity-0 md:block"
    />
  );
}
