'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { HeroFilm } from '@/components/HeroFilm';
import { SplitText } from '@/components/motion/SplitText';
import { site } from '@/content/site';
import { whatsappHref } from '@/lib/contact';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * CHAPTER 01 — THE OPENING FRAME.
 *
 * The film owns the entire first viewport. Nothing is beside it and nothing is
 * below it — you arrive inside the footage.
 *
 * The title reveals character by character out of a mask, and it is driven by
 * CSS animation-delay rather than a JS timeline so it begins at first paint.
 * Its delay is tuned to land just as the entry curtain splits, so the two read
 * as one continuous move rather than two separate events.
 *
 * On scroll the film sinks and dims while the title climbs faster than it —
 * the parallax that makes the hero feel like a layer you are travelling
 * through rather than a picture you are scrolling past.
 */
export function Opening() {
  const scope = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const scrub = {
        trigger: scope.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      } as const;

      gsap.to(media.current, { yPercent: 18, scale: 1.06, ease: 'none', scrollTrigger: scrub });
      gsap.to(title.current, { yPercent: -55, ease: 'none', scrollTrigger: scrub });
      // Darkens as it leaves, so the next chapter arrives out of black.
      gsap.to(veil.current, { opacity: 0.92, ease: 'none', scrollTrigger: scrub });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="ch-01"
      className="ch ch-ink vh-full relative w-full overflow-hidden"
    >
      <div ref={media} className="absolute inset-0 will-change-transform">
        <HeroFilm />
      </div>

      {/* Legibility, and the exit fade */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/45" />
      <div ref={veil} className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      <div className="grain pointer-events-none absolute inset-0" />

      {/* Title block, anchored to the floor of the frame */}
      <div
        ref={title}
        className="absolute inset-x-0 bottom-0 z-10 will-change-transform"
      >
        <div className="shell pb-10 md:pb-14">
          <h1 className="structural text-[clamp(3.6rem,18vw,16rem)] leading-[0.78] tracking-[-0.055em]">
            <SplitText text="KING15" delay={1.75} stagger={0.055} duration={1.1} />
            {/* SplitText exposes "KING15" to assistive tech and hides the
                animated glyphs; this completes the accessible name. */}
            <span className="sr-only">
              {' '}
              — cinematic films and photography across Delhi NCR
            </span>
          </h1>

          <div className="intro-meta mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mt-8">
            <p className="max-w-[28ch] text-[0.95rem] leading-relaxed text-paper/70 md:text-[1.05rem]">
              Cinematic films and photography across {site.serviceAreas[0]}.
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#ch-08"
                className="structural marklink text-[1rem] tracking-[-0.02em] md:text-[1.15rem]"
              >
                Book a shoot <span aria-hidden="true">↗</span>
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="structural marklink text-[1rem] tracking-[-0.02em] text-paper/70 md:text-[1.15rem]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3 md:mt-9">
            <span className="scroll-rule relative h-px w-16 overflow-hidden bg-paper/25" />
            <span className="edge text-paper/50">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
