'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { registerScroller } from '@/lib/scrollLock';

/**
 * Inertial scrolling, driven off GSAP's ticker.
 *
 * This is the single biggest reason a page like this feels alive rather than
 * composed-but-inert: native wheel scrolling is instant and mechanical, and
 * every scroll-linked effect on top of it inherits that stutter. Lenis
 * interpolates the scroll position, ScrollTrigger reads from the same clock,
 * and everything downstream moves on one timeline.
 *
 * Lenis drives the real window scroll, so window.scrollY, anchors and the
 * header's own scroll state all keep working.
 *
 * Under prefers-reduced-motion it does not initialise at all — the page falls
 * back to ordinary native scrolling, which is the correct answer rather than a
 * degraded one.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.05,
      // Long, soft tail — the deceleration is what reads as "expensive".
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    });

    lenis.on('scroll', ScrollTrigger.update);

    // So full-screen layers can actually hold the page still — see scrollLock.
    registerScroller(lenis);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      registerScroller(null);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
