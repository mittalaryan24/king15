'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

/**
 * Flags a block as "in view" by setting data-shown on it, once.
 *
 * The motion itself lives in CSS (globals.css) so prefers-reduced-motion can
 * neutralise it without this component knowing — the observer still fires and
 * still sets data-shown, the CSS just resolves it instantly. Reduced motion
 * therefore yields a fully composed page rather than a page missing content.
 *
 * IMPORTANT: this element must never be given clip-path or any zero-area
 * clipping. Clipping is folded into the intersection rect, so an element that
 * clips itself to nothing is reported as never intersecting and deadlocks —
 * it never shows, and lazy images inside it never load. Frame uncovering is
 * done with a .wipe overlay child instead.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  variant = 'rise',
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  as?: ElementType;
  /** 'rise' nudges the block in; 'none' only sets the flag, for .wipe children. */
  variant?: 'rise' | 'none';
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );

    observer.observe(el);

    // Safety net. A reveal that never fires leaves its content permanently
    // invisible, which is a far worse failure than an un-animated entrance —
    // so after a few seconds the block shows regardless of what the observer
    // did or did not report.
    const failsafe = window.setTimeout(() => setShown(true), 3000);

    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${variant === 'rise' ? 'rise ' : ''}${className}`}
      data-shown={shown || undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
