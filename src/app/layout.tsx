import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Schibsted_Grotesk, Martian_Mono } from 'next/font/google';
import './globals.css';

/**
 * Three families, three jobs (docs/CREATIVE_DIRECTION.md §Typography):
 *   serif     — editorial / emotional voice
 *   grotesk   — structural voice
 *   mono      — the film apparatus (frame numbers, edge codes)
 *
 * Self-hosted by next/font, so there is no request to Google at runtime and no
 * layout shift. Archivo + Inter are deliberately NOT inherited from V1.
 */

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

const mono = Martian_Mono({
  subsets: ['latin'],
  variable: '--font-martian-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KING15 — Cinematic Films & Photography, Delhi NCR',
  description:
    'KING15 is a photography and cinematic production studio working across Delhi NCR, ' +
    'Faridabad, Gurgaon and Noida.',
};

export const viewport: Viewport = {
  themeColor: '#0b0d0f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
