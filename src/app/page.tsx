import { Preloader } from '@/components/motion/Preloader';
import { Cursor } from '@/components/motion/Cursor';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { Choreograph } from '@/components/motion/Choreograph';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileBar } from '@/components/MobileBar';
import { Opening } from '@/components/chapters/Opening';
import { Studio } from '@/components/chapters/Studio';
import { Worlds } from '@/components/chapters/Worlds';
import { Storm } from '@/components/chapters/Storm';
import { Manifesto } from '@/components/chapters/Manifesto';
import { Process } from '@/components/chapters/Process';
import { Packages } from '@/components/chapters/Packages';
import { Book } from '@/components/chapters/Book';

/**
 * The homepage reads as one sequence, not a stack of sections.
 *
 * The chapter order alternates ink and paper, and alternates dense (SHEET)
 * against singular (HOLD) — that alternation is the pacing engine described in
 * docs/CREATIVE_DIRECTION.md.
 *
 *   01 ink    HOLD    the opening frame — title sequence
 *   02 paper  SELECT  the contact sheet, edited in front of you
 *   03 ink    SHEET   eight worlds — a rail you drive
 *   04 ink    STORM   everything we shoot — the loud one
 *   05 paper  HOLD    not just pictures. pure emotions. — the silence
 *   06 paper  —       how it is made — the stepper
 *   07 ink    SELECT  dream car delivery
 *   08 paper  —       book
 *
 * The storm exists to be spent: chapter 05 is quiet because 04 was not.
 *
 * On control: chapters 03, 04 and 06 all move sideways, and NONE of them take
 * the page scroll to do it. They were pinned scrubs — the page froze and the
 * content was dragged past you at whatever rate you happened to be scrolling,
 * with no way back and no way out. Every one of them is now something the
 * visitor operates: rails they can flick, drag, step or tab through, which run
 * gently on their own until the moment they are touched. The page scroll is
 * never intercepted anywhere on this site.
 */
export default function HomePage() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Choreograph />
      <Cursor />
      <ScrollProgress />
      <SiteHeader />
      <main className="pb-12 md:pb-0">
        <Opening />
        <Studio />
        <Worlds />
        <Storm />
        <Manifesto />
        <Process />
        <Packages />
        <Book />
      </main>
      <SiteFooter />
      <MobileBar />
    </>
  );
}
