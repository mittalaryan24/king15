import { site } from '@/content/site';

/**
 * Every outbound contact destination is derived from the single canonical
 * number in src/content/site.ts. Nothing else in the codebase writes a phone
 * number, so the number can only ever be wrong in one place.
 */

/** E.164 without the leading +, which is the form wa.me expects. */
export const waDigits = site.phoneE164.replace(/\D/g, '');

export const telHref = `tel:${site.phoneE164}`;

export const mailHref = `mailto:${site.email}`;

/**
 * WhatsApp prefill. Kept deliberately generic unless a context is passed — it
 * must not claim the sender is booking a specific package when they have not
 * chosen one.
 */
export function whatsappHref(context?: string): string {
  const message = context
    ? `Hi KING15, I'd like to enquire about ${context}.`
    : `Hi KING15, I'd like to enquire about a shoot.`;
  return `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
}
