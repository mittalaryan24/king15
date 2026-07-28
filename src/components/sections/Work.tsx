'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRail } from '@/components/motion/useRail';
import { featuredWork } from '@/content/gallery';
import { draftCopy } from '@/content/copy';

/**
 * Featured work — blueprint requirement #5.
 *
 * A rail the visitor drives: flick it with a thumb, drag it with a mouse, step
 * it with the buttons, arrow-key it from the keyboard. It does NOT auto-scroll
 * and it does not take the page scroll to move sideways. The previous version
 * drifted on its own until touched; that was charming and it was still motion
 * happening at someone who had not asked for it.
 *
 * Every frame has a real alt naming its service category. The previous strip
 * ran eighteen images at `alt=""` with `aria-hidden`, which made a whole
 * section of the page invisible to screen readers and to image search — an odd
 * default for a business whose product is photographs.
 */
export function Work() {
  const bar = useRef<HTMLSpanElement>(null);
  const { ref, atStart, atEnd, step } = useRail<HTMLUListElement>(bar);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[52ch]">
            <p className="eyebrow">{draftCopy.workEyebrow}</p>
            <h2 id="work-heading" className="h2 mt-3">
              {draftCopy.workHeading}
            </h2>
            <p className="lede mt-4">{draftCopy.workBody}</p>
          </div>

          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              className="rail-btn"
              aria-label="Previous frames"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              className="rail-btn"
              aria-label="More frames"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bleeds off both edges — a strip running past the frame rather than a
          carousel sitting inside a container. */}
      <ul
        ref={ref}
        tabIndex={0}
        aria-label="Featured frames — scroll sideways"
        className="rail rail-free rail-drag mt-9 gap-3 px-[var(--page-pad)] md:mt-12"
      >
        {featuredWork.map((frame) => (
          <li
            key={frame.src}
            className={`card-media relative h-[38svh] max-h-[420px] min-h-[220px] md:h-[46svh] md:max-h-[520px] ${
              frame.wide ? 'aspect-[3/2]' : 'aspect-[4/5]'
            }`}
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes="(min-width: 768px) 38vw, 70vw"
              className="object-cover"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-film/70 to-transparent px-4 pt-10 pb-3 text-[0.8125rem] font-medium text-white">
              {frame.category}
            </span>
          </li>
        ))}
      </ul>

      <div className="shell mt-6">
        <div className="flex items-center gap-4">
          <span className="h-px flex-1 overflow-hidden bg-line">
            <span
              ref={bar}
              aria-hidden="true"
              className="block h-full w-full origin-left bg-sky-deep"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>
          <Link href="/services" className="btn btn-secondary shrink-0">
            All services
          </Link>
        </div>
      </div>
    </section>
  );
}
