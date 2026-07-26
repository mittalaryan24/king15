/**
 * Holding the page still while a full-screen layer is open.
 *
 * `overflow: hidden` on the body is not enough on its own here. Lenis drives
 * the real window scroll from its own rAF loop, so it will happily keep
 * scrolling a body that CSS believes is locked — you close the index and find
 * yourself somewhere else entirely. The scroller therefore has to be told to
 * stop, and the only thing that can tell it is the instance itself.
 *
 * SmoothScroll registers that instance here on mount. Module scope is the whole
 * mechanism: both files are in the same client bundle, so nothing needs to go
 * on `window` and nothing needs a context provider.
 *
 * If Lenis never initialised — reduced motion, or JS that failed earlier — the
 * body rule alone is the correct fallback, because in that case native
 * scrolling is what is actually running.
 */

interface Scroller {
  stop(): void;
  start(): void;
}

let scroller: Scroller | null = null;
let locks = 0;

export function registerScroller(instance: Scroller | null) {
  scroller = instance;
}

export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  scroller?.stop();
  document.body.style.overflow = 'hidden';
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  scroller?.start();
  document.body.style.overflow = '';
}
