import type { CSSProperties } from 'react';

/**
 * Splits a string into per-character or per-word masked spans so each unit can
 * rise independently.
 *
 * Deliberately a SERVER component doing the split in markup rather than a
 * client library mutating the DOM after hydration: the reveal is driven by CSS
 * animation-delay, so it begins at first paint instead of waiting ~1.2s for JS.
 * That is the same lesson as the hero intro — a reveal that starts late is
 * worse than no reveal.
 *
 * The whole string stays readable to assistive tech via the visually-hidden
 * copy; the split spans are hidden from it.
 */
export function SplitText({
  text,
  by = 'char',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.04,
  duration = 1,
}: {
  text: string;
  by?: 'char' | 'word';
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}) {
  const units = by === 'char' ? Array.from(text) : text.split(' ');

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={lineClassName}>
        {units.map((unit, i) => (
          <span
            key={`${unit}-${i}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <span
              className="split-unit inline-block"
              style={
                {
                  animationDelay: `${delay + i * stagger}s`,
                  animationDuration: `${duration}s`,
                } as CSSProperties
              }
            >
              {unit === ' ' ? ' ' : unit}
              {by === 'word' && i < units.length - 1 ? ' ' : ''}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
