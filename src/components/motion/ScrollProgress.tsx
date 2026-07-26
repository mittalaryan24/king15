'use client';

import { useEffect, useRef } from 'react';

/**
 * A hairline that fills across the top edge as the reel runs.
 *
 * Orientation, not decoration: with three pinned scenes the page no longer
 * maps cleanly onto scrollbar position, so this is the only honest indicator
 * of how far through you are. It is one transform on one element, updated on
 * rAF, so it costs effectively nothing.
 */
export function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] block h-px overflow-hidden"
    >
      <span
        ref={bar}
        className="block h-full w-full origin-left scale-x-0 bg-select"
      />
    </span>
  );
}
