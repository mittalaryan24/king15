'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * One client component that animates the whole page by attribute, so the
 * chapters can stay Server Components with no motion code in them.
 *
 *   data-anim="mask"      wipe-up reveal — for headings and display type
 *   data-anim="rise"      short lift and fade — for supporting copy
 *   data-anim="stagger"   reveals direct children in sequence
 *   data-parallax="0.1"   scroll-linked drift; positive lags, negative leads
 *
 * Everything uses gsap.from(), so the markup holds the finished state and the
 * page is correct if this never runs. ScrollTrigger measures with
 * getBoundingClientRect rather than IntersectionObserver, so unlike the CSS
 * reveal this file replaced, clipping an element does NOT stop it from being
 * detected — the deadlock that hid a whole chapter earlier cannot recur here.
 */
export function Choreograph() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const shown = { start: 'top 88%', once: true } as const;

      // Timings are deliberately short. The old ones ran to 1.15s, which meant
      // every heading on the page drifted in at the same funereal pace and the
      // reader arrived before the type did. A cut lands; it does not float.
      gsap.utils.toArray<HTMLElement>('[data-anim="mask"]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0% 0% 100% 0%)',
          y: 26,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, ...shown },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="rise"]').forEach((el) => {
        gsap.from(el, {
          y: 20,
          autoAlpha: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, ...shown },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-anim="stagger"]').forEach((el) => {
        gsap.from(Array.from(el.children), {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, ...shown },
        });
      });
    });

    // Parallax is a desktop-only enhancement, and matchMedia is what reverts it
    // cleanly when a tablet is rotated across the breakpoint.
    //
    // It is off on phones because the cost is entirely out of proportion there:
    // each layer has to be over-scaled to give the drift somewhere to go, so a
    // full-bleed frame becomes an oversized composited texture repainting on
    // every scroll frame — on a mid-range handset that is a visible stutter,
    // bought in exchange for a few pixels of movement nobody notices at that
    // size.
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax ?? 0.1);
        // Headroom. These are object-cover fill images pinned to their frame,
        // so shifting them without over-scaling first would slide the edge of
        // the picture into view.
        gsap.set(el, { scale: 1 + Math.abs(amount) * 1.9 });
        gsap.fromTo(
          el,
          { yPercent: -amount * 50 },
          {
            yPercent: amount * 50,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    });

    // Lazy media changes the page height as it loads; without this the
    // triggers stay pinned to stale positions.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = window.setTimeout(refresh, 1200);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(t);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return null;
}
