import { Reveal } from '@/components/Reveal';
import { draftCopy } from '@/content/copy';
import { site } from '@/content/site';

/**
 * CHAPTER 05 — PURE EMOTIONS.
 *
 * The silence after the storm, and the one chapter that is only a sentence.
 *
 * It had two faults, and they were the same fault twice. It pinned the page and
 * assembled the line word by word as you scrolled, so the sentence could only
 * be read at the speed you happened to be scrolling — and on a phone it did not
 * resolve at all: the chapter rendered completely blank, every word still
 * parked below its own mask. A brand line that cannot be read is worse than no
 * brand line.
 *
 * It is now a title card. The page keeps scrolling normally, the three lines cut
 * up in sequence the moment the chapter arrives, and they are legible from the
 * first frame to the last. If the reveal never runs — no JS, reduced motion —
 * the sentence is simply there, which is the only acceptable failure mode for
 * the most important eight words on the site.
 *
 * On sizing: the line is capped in `min()` against the measure rather than left
 * to a raw vw clamp, so the serif italic — much wider than the grotesk at the
 * same size — cannot run off the right edge at any viewport. That was the
 * formatting break.
 *
 * The line is CLIENT-SUPPLIED (CD p2, p5) and set verbatim.
 */
export function Manifesto() {
  return (
    <section
      id="ch-05"
      className="ch ch-paper vh-full-min flex flex-col justify-center overflow-hidden py-20"
    >
      <div className="shell w-full">
        <span className="edge">
          <span className="edge-mark">05</span>
          <span className="mx-2 opacity-40">/</span>
          Pure Emotions
        </span>

        <Reveal variant="none" className="mt-10 md:mt-14">
          {/* vh, not svh: an unsupported unit anywhere inside a clamp() voids
              the whole font-size, which on an older phone would drop this line
              to the inherited body size. The few pixels svh would buy are not
              worth risking the one sentence the site is built around. */}
          <h2 className="text-[clamp(2.2rem,min(10.5vw,15vh),9.5rem)] leading-[0.95]">
            {/* One accessible sentence; the visual lines are decorative splits. */}
            <span className="sr-only">{site.tagline}</span>

            <span aria-hidden="true" className="cut-mask">
              <span className="cut structural tracking-[-0.05em]">Not just</span>
            </span>
            <span aria-hidden="true" className="cut-mask">
              <span className="cut structural tracking-[-0.05em]">pictures.</span>
            </span>
            <span aria-hidden="true" className="cut-mask">
              <span className="cut display italic tracking-[-0.02em] text-select-deep">
                Pure emotions.
              </span>
            </span>
          </h2>
        </Reveal>

        {/* The rule closes the card, drawn after the type has landed. */}
        <Reveal variant="none" className="mt-10 md:mt-14">
          <span className="block h-px w-full overflow-hidden bg-paper-line">
            <span className="cut-rule block h-full w-full bg-select-deep" />
          </span>
        </Reveal>

        {/* The thesis, stated plainly and small. The chapter is silent, not empty. */}
        <Reveal variant="none" className="pull mt-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <p className="prose-lede max-w-[42ch]">{draftCopy.manifestoBody}</p>
          <p className="edge text-paper-dim">{site.descriptor} · Delhi NCR</p>
        </Reveal>
      </div>
    </section>
  );
}
