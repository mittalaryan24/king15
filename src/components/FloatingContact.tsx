'use client';

import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import { telHref, whatsappHref } from '@/lib/contact';

/**
 * Floating WhatsApp and Call — a blueprint Lead Generation requirement.
 *
 * It stays out of the way of the opening frame and fades in once the visitor
 * has committed to reading, which is also the point at which an enquiry
 * becomes plausible. Hidden below `md`, where MobileBar owns the same job and
 * two stacked contact affordances would just be clutter.
 *
 * Restraint is deliberate: no pulsing badge, no "Chat with us!" bubble, no
 * green. Those read as a plugin bolted onto a template, which is precisely the
 * impression this site cannot afford.
 *
 * The right offset is tied to the page gutter rather than a fixed 20px. At
 * 1440–1560 the shell's content column runs almost to the viewport edge, and a
 * fixed offset put the buttons on top of the right-aligned package prices.
 */
export function FloatingContact() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * 0.8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      style={{ right: 'max(1.25rem, calc(var(--page-pad) - 3.5rem))' }}
      className={`fixed bottom-6 z-40 hidden flex-col gap-2.5 transition-all duration-400 ease-[var(--ease-out)] md:flex ${
        shown
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message KING15 on WhatsApp at ${site.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-page text-ink shadow-[0_8px_24px_-12px_rgb(27_31_36/0.4)] transition-colors duration-300 hover:border-sky-deep hover:bg-sky-deep hover:text-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
        </svg>
        <span className="sr-only">WhatsApp</span>
      </a>

      <a
        href={telHref}
        aria-label={`Call KING15 on ${site.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-page text-ink shadow-[0_8px_24px_-12px_rgb(27_31_36/0.4)] transition-colors duration-300 hover:border-sky-deep hover:bg-sky-deep hover:text-white"
      >
        <svg viewBox="0 0 24 24" className="h-[1.15rem] w-[1.15rem]" fill="currentColor" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.03-.24c1.12.37 2.33.57 3.56.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.44.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
        </svg>
        <span className="sr-only">Call {site.phoneDisplay}</span>
      </a>
    </div>
  );
}
