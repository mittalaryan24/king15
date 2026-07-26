/**
 * KING15 business facts.
 *
 * Everything here is CLIENT-SUPPLIED, transcribed from the supplied material:
 *   BP   = KING15_Website_Blueprint_v1.pdf
 *   CD p<n> = "Car delivery shoot.pdf", page n
 *
 * Nothing in this file may be invented. If we do not have a fact, it is absent
 * and the UI does without it — it is never filled in with a plausible guess.
 */

export const site = {
  name: 'KING15',
  descriptor: 'Cinematic Films',

  /** CD p2, p5 — the brand line. Treated as a primary identity asset. */
  tagline: 'Not just pictures. Pure emotions.',

  /**
   * CD p2. NOTE: car-specific in the source deck. Used only inside the
   * Dream Car Delivery chapter, never as a site-wide positioning line.
   */
  carPositioning:
    "We don't just capture cars, we create timeless cinematic memories.",

  email: 'king15photographer@gmail.com',
  phoneDisplay: '8802890848',

  /**
   * Canonical number in E.164 (+91 confirmed by client 2026-07-25).
   * The ONLY place the number exists in international form — every tel: and
   * WhatsApp link is derived from it in src/lib/contact.ts. No component may
   * write a phone number literal.
   */
  phoneE164: '+918802890848',

  instagramHandle: '@king15_photography',
  instagramUrl: 'https://www.instagram.com/king15_photography/',

  /** CD p5 */
  serviceAreas: ['Delhi NCR', 'Faridabad', 'Gurgaon', 'Noida'],
} as const;

/**
 * Client-supplied marketing claims, verbatim from the deck (CD p2/p3/p5),
 * confirmed by the client 2026-07-25.
 *
 * These are the CLIENT'S OWN statements, not independently verified facts.
 * Nothing on the site may frame them as measured or audited, and nothing the
 * client did not supply may be added to this list.
 */
export const clientClaims = [
  { label: 'Trusted by Hundreds', detail: 'Loved by car owners across Delhi NCR.' },
  { label: 'On-Time Delivery', detail: 'We respect your time as much as you do.' },
  { label: 'Premium Quality', detail: 'Top-notch gear. Cinematic results.' },
] as const;
