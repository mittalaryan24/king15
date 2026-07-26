'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Drives a navigable horizontal rail.
 *
 * The rail itself is a plain overflow-scrolling element (see `.rail` in
 * globals.css) — this hook does not move it, it only reports where it is and
 * offers ways to nudge it. That separation is why the rail keeps working with
 * JS disabled, with a keyboard, with a screen reader and with a thumb: the
 * browser's own scrolling is the mechanism, and everything here is an optional
 * control surface layered on top.
 *
 * What it returns:
 *   ref        attach to the scrolling element
 *   index      index of the frame currently at the left edge
 *   atStart /
 *   atEnd      for disabling the step buttons
 *   step(±1)   move one frame
 *   goTo(i)    jump to a frame
 *
 * The travel rule is deliberately NOT returned as state. It changes on every
 * scrolled frame, and putting that in state would re-render the whole rail —
 * eight panels and their images — sixty times a second on a surface people
 * flick hard. Pass a ref to the rule's inner element instead and it is written
 * straight to the style, outside React. Everything else here changes a handful
 * of times per rail, so state is the right home for it.
 *
 * Pointer dragging is enabled for fine pointers only. Touch devices already
 * drag natively with momentum, and attaching our own handler there would
 * replace good native behaviour with a worse imitation.
 */

/** Ignore movement below this before treating a press as a drag, so clicking a frame still works. */
const DRAG_THRESHOLD = 6;

export function useRail<T extends HTMLElement = HTMLDivElement>(
  /** Inner element of the travel rule; written to directly, never re-rendered. */
  progressRef?: RefObject<HTMLElement | null>,
) {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  /* ---------------------------------------------------------------- measure */

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;

    // The rails are padded by the page margin so the first frame lines up with
    // the type above it. That padding is part of every child's offset, so it
    // has to come back out or every measurement here is off by a margin — and
    // `goTo` would park each frame hard against the screen edge.
    //
    // Cached, because reading it is a style recalc and this runs on every
    // scrolled frame directly after writing a transform: reading computed style
    // straight after a write is what turns a scroll handler into layout thrash.
    // Only a resize can change it.
    let pad = 0;
    const readPad = () => {
      pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    };

    const measure = () => {
      frame = 0;

      // Reads first, writes after — never interleaved.
      const max = el.scrollWidth - el.clientWidth;
      const x = el.scrollLeft;
      const items = Array.from(el.children) as HTMLElement[];
      const origin = el.offsetLeft + pad;

      let nearest = 0;
      let best = Infinity;
      for (let i = 0; i < items.length; i += 1) {
        const d = Math.abs(items[i].offsetLeft - origin - x);
        if (d < best) {
          best = d;
          nearest = i;
        }
      }

      if (progressRef?.current) {
        const p = max > 4 ? Math.min(1, Math.max(0, x / max)) : 0;
        progressRef.current.style.transform = `scaleX(${p})`;
      }

      // 2px of slack: sub-pixel layout means scrollLeft rarely hits max exactly.
      setAtStart(x <= 2);
      setAtEnd(x >= max - 2);
      if (items.length) setIndex(nearest);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const onResize = () => {
      readPad();
      onScroll();
    };

    readPad();
    measure();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // Frames are lazy-loaded, so scrollWidth grows after first paint. Without
    // this the rail believes it has already reached the end and both the
    // progress rule and the "next" button are wrong until the user scrolls.
    const settle = window.setTimeout(onResize, 1200);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [progressRef]);

  /* ------------------------------------------------------------ drag to pan */

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let down = false;
    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = true;
      dragging = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };

    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return;
        dragging = true;
        // Snapping mid-drag fights the pointer; it is restored on release.
        el.style.scrollSnapType = 'none';
        el.style.cursor = 'grabbing';
        el.setPointerCapture(e.pointerId);
      }
      el.scrollLeft = startLeft - dx;
    };

    const onUp = (e: PointerEvent) => {
      if (dragging) {
        el.style.scrollSnapType = '';
        el.style.cursor = '';
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        // A drag that ends on a link must not also activate it.
        const swallow = (c: MouseEvent) => {
          c.preventDefault();
          c.stopPropagation();
        };
        el.addEventListener('click', swallow, { capture: true, once: true });
        window.setTimeout(
          () => el.removeEventListener('click', swallow, { capture: true }),
          0,
        );
      }
      down = false;
      dragging = false;
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  }, []);

  /* --------------------------------------------------------------- controls */

  const scrollTo = useCallback((left: number) => {
    const el = ref.current;
    if (!el) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const el = ref.current;
      if (!el) return;
      const item = el.children[i] as HTMLElement | undefined;
      if (!item) return;
      // Read fresh here rather than sharing the cache: `goTo` is a one-off
      // click handler, so the recalc costs nothing and cannot be stale.
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      scrollTo(item.offsetLeft - el.offsetLeft - pad);
    },
    [scrollTo],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = ref.current;
      if (!el) return;
      const first = el.children[0] as HTMLElement | undefined;
      // Step by one frame where the frames are uniform, otherwise by a screen.
      const by = first ? first.getBoundingClientRect().width : el.clientWidth * 0.8;
      scrollTo(el.scrollLeft + dir * by);
    },
    [scrollTo],
  );

  return { ref, index, atStart, atEnd, step, goTo };
}
