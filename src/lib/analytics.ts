/**
 * Analytics dispatch.
 *
 * The blueprint's developer checklist names GA4, Meta Pixel, GTM and Microsoft
 * Clarity. None of the IDs have been supplied, so every tag is env-gated and
 * the site ships without them rather than with placeholder IDs that would send
 * data nowhere and look installed.
 *
 * Set whichever of these exist at deploy time and the corresponding script
 * mounts itself. Nothing here needs a code change when they arrive:
 *
 *   NEXT_PUBLIC_GTM_ID          GTM-XXXXXXX
 *   NEXT_PUBLIC_GA_ID           G-XXXXXXXXXX
 *   NEXT_PUBLIC_META_PIXEL_ID   1234567890
 *   NEXT_PUBLIC_CLARITY_ID      xxxxxxxxxx
 *
 * If GTM is set, prefer configuring GA4 and the Pixel INSIDE GTM rather than
 * also setting their IDs here — otherwise both the container and the direct
 * tag fire and every conversion is counted twice.
 */

export const analyticsIds = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID,
  ga4: process.env.NEXT_PUBLIC_GA_ID,
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID,
} as const;

type Params = Record<string, string | number | boolean | undefined>;

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
}

/**
 * One call site for every conversion on the site, fanning out to whichever
 * tags are actually present.
 *
 * Deliberately silent when nothing is installed: a lead route must never break
 * because a marketing tag is missing, so this can only ever no-op.
 */
export function trackEvent(name: string, params: Params = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;

  try {
    // GTM — the container decides what to do with it.
    w.dataLayer?.push({ event: name, ...params });

    // GA4 direct, for deployments without a container.
    w.gtag?.('event', name, params);

    // Meta. Custom events avoid colliding with its reserved standard names.
    w.fbq?.('trackCustom', name, params);
  } catch {
    /* Analytics must never take the page down with it. */
  }
}

/** The events this site fires. Kept in one place so they stay consistent. */
export const EVENTS = {
  whatsappClick: 'whatsapp_click',
  callClick: 'call_click',
  bookingSubmit: 'booking_form_submit',
} as const;
