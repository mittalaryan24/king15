'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hero film — poster first, video as enhancement.
 *
 * THE SOURCES ARE NOW BUILT, NOT IMPROVISED. Every file referenced here is
 * produced by `scripts/build-hero.mjs` from the single client master, which is
 * what fixes the three faults this component used to carry:
 *
 *   1. THE CAR CHANGED COLOUR. The shipped encodes were a red coupe while the
 *      posters — and the client's master — were a blue one. The poster painted
 *      first and the film faded over it, so the hero visibly swapped vehicles a
 *      second after load.
 *   2. THE MOBILE FRAMING DID NOT MATCH ITS POSTER. A 16:9 encode faded over a
 *      4:5 poster, and a landscape film was then blown up roughly 2.4x to cover
 *      a portrait phone viewport — most of the bitrate spent on pixels
 *      `object-fit: cover` immediately discarded, and the part you could see
 *      soft. Mobile now gets a purpose-cut 4:5 encode.
 *   3. THE WATERMARK WAS HIDDEN BY THE LAYOUT. A 1.22 over-scale and
 *      `object-position: left` existed solely to keep a generator watermark
 *      off screen, which made the crop, the aspect and the drift all
 *      load-bearing for a rights problem — and shipped the mark to the browser
 *      regardless. It is now removed from the files themselves, so this
 *      component is free to frame the film on its merits.
 *
 * WHAT SURVIVED, because it was right: the poster paints first at high
 * priority and is the LCP element, the video is chosen per viewport rather than
 * by `<source media>` (support for which is inconsistent — where it is ignored
 * the first source wins, which would put the phone encode on a 4K display), and
 * a blocked autoplay is retried on the visitor's first gesture.
 */

const DESKTOP_Q = '(min-width: 768px)';

const MEDIA = {
  desktop: { src: '/media/video/hero-desktop.mp4', poster: '/media/hero/poster-wide.jpg' },
  mobile: { src: '/media/video/hero-mobile.mp4', poster: '/media/hero/poster-portrait.jpg' },
};

export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Honour an explicit request to save data, and do not push half a megabyte
    // of video down a 2G connection already struggling with the poster.
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData) return;
    if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return;

    const mq = window.matchMedia(DESKTOP_Q);
    const cleanups: Array<() => void> = [];

    const attempt = () => {
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(releaseGestures).catch(() => {
          /* Left for the gesture handlers below to retry. */
        });
      }
    };

    /** Loads the encode that matches the current viewport shape. */
    const load = (resumeAt = 0) => {
      el.src = mq.matches ? MEDIA.desktop.src : MEDIA.mobile.src;
      el.load();
      if (resumeAt) {
        // The two encodes are the same 10s clip, so the cut point carries over.
        const seek = () => {
          el.currentTime = Math.min(resumeAt, el.duration || resumeAt);
          el.removeEventListener('loadedmetadata', seek);
        };
        el.addEventListener('loadedmetadata', seek);
      }
      attempt();
    };

    /**
     * A phone rotated into landscape crosses the breakpoint, and leaving the
     * 4:5 encode in a 16:9 box would show a narrow vertical slice of the car
     * stretched across the screen. Re-picking the source costs a re-buffer,
     * which a rotation already implies; showing the wrong crop does not
     * recover on its own.
     */
    const onBreakpoint = () => load(el.currentTime);
    mq.addEventListener('change', onBreakpoint);
    cleanups.push(() => mq.removeEventListener('change', onBreakpoint));

    /**
     * Low Power Mode and strict autoplay settings reject a programmatic play()
     * outright. Any real gesture lifts that, so the first one the visitor makes
     * is spent starting the film — then these come straight back off, because a
     * listener that has done its job is just overhead on every later scroll.
     */
    let gesturesLive = false;
    const onGesture = () => attempt();
    const gestureEvents: Array<keyof WindowEventMap> = [
      'touchstart',
      'pointerdown',
      'keydown',
      'scroll',
    ];

    function releaseGestures() {
      if (!gesturesLive) return;
      gesturesLive = false;
      gestureEvents.forEach((type) => window.removeEventListener(type, onGesture));
    }

    gesturesLive = true;
    gestureEvents.forEach((type) => {
      window.addEventListener(type, onGesture, { passive: true });
    });
    cleanups.push(releaseGestures);

    load();

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <div className="film-crop absolute inset-0">
        {/*
          The LCP element. It is a plain <picture> rather than next/image
          because it must be in the server-rendered HTML with no wrapper and no
          srcset negotiation — the preload scanner should find one URL and
          start it before anything else on the page parses.
        */}
        <picture>
          <source
            media={DESKTOP_Q}
            srcSet={MEDIA.desktop.poster}
            width={1280}
            height={720}
          />
          <img
            src={MEDIA.mobile.poster}
            alt="A blue sports car held in a concrete architectural space — a dream car delivery film by KING15."
            width={576}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>

        <video
          ref={videoRef}
          // The attributes iOS reads before it will consider a video eligible
          // for autoplay at all. `src` is attached on mount, per viewport.
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          // No `poster`: the <picture> above already holds the identical frame,
          // and a second copy would be decoded only to sit at opacity 0.
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
