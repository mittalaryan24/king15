'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hero film — POSTER FIRST, video as enhancement, filling whatever box it is
 * given at any aspect ratio.
 *
 * CROP — load-bearing, see docs/MEDIA_SOURCES.md. The source clip carries a
 * generator watermark at x 1136..1184 of its 1280px width.
 *
 * A full-viewport hero has NO fixed aspect ratio, so the previous approach —
 * pick a ratio, crop to it — cannot work here. Instead the media is over-scaled
 * by 1.22 about a fixed origin, which bounds the visible source width no matter
 * what shape the box is:
 *
 *   desktop (origin/position LEFT)
 *     box wider than 16:9 -> visible width = 1280 / 1.22        = 1049
 *     box taller          -> visible width = 720 * A / 1.22, and A < 1.78
 *                                                              < 1051
 *   mobile (origin/position CENTRE, box is portrait so A < 1)
 *     visible width = 720 * A / 1.22 < 590, centred             < 935
 *
 * Every case stays clear of x = 1136. Left anchoring is used on desktop
 * precisely because centring breaks down as A approaches 16:9; centring is used
 * on mobile because left anchoring there would crop to the empty edge of frame.
 *
 * The over-scale doubles as the breathing room the drift animation needs.
 */
export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData) return;
    if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return;

    void el.play().catch(() => {});
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <div className="film-crop absolute inset-0">
        <picture>
          <source media="(min-width: 768px)" srcSet="/media/hero/poster-wide.jpg" />
          <img
            src="/media/hero/poster-portrait.jpg"
            alt="Macro detail of a car headlight, reflections drifting across the lens housing. Licensed stock footage frame, not KING15 work."
            width={1280}
            height={560}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center md:object-left"
          />
        </picture>

        <video
          ref={videoRef}
          src="/media/video/hero-commercial.mp4"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 md:object-left ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
