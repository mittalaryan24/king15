import { Reveal } from '@/components/Reveal';
import { steps, processStrapline } from '@/content/process';
import { draftCopy } from '@/content/copy';

/**
 * Process — blueprint requirement #7.
 *
 * ALL SIX STEPS ARE IN THE DOM. That is the fix. The previous version was a
 * tabbed stepper that rendered only the active panel, which meant five of the
 * six client-supplied steps existed nowhere in the served HTML: invisible to
 * every crawler, and to anyone who did not think to press a tab. A section
 * whose whole purpose is to answer "what actually happens if I book this?"
 * was answering one sixth of it.
 *
 * It is also no longer a machine. There is no auto-advance, no tab keyboard
 * pattern to learn and no roving focus to get wrong — six cards, read top to
 * bottom, done. The interaction the old one offered was cost without benefit.
 *
 * Every title and description is CLIENT-SUPPLIED, verbatim (CD p4).
 */
export function Process() {
  return (
    <section id="process" className="band section" aria-labelledby="process-heading">
      <div className="shell">
        <Reveal className="max-w-[52ch]">
          <p className="eyebrow">{draftCopy.processEyebrow}</p>
          <h2 id="process-heading" className="h2 mt-3">
            {draftCopy.processHeading}
          </h2>
          <p className="quote mt-4 text-[1.5rem] text-ink-soft">{processStrapline}</p>
        </Reveal>

        <Reveal
          as="ol"
          self={false}
          className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3"
        >
          {steps.map((step) => (
            <li key={step.n} className="reveal card flex gap-4 p-6">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-tint text-[0.875rem] font-semibold text-sky-deep"
              >
                {step.n}
              </span>
              <div>
                <h3 className="h3">{step.title}</h3>
                <p className="body mt-1.5 text-[0.9375rem]">{step.description}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
