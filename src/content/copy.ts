/**
 * DRAFT COPY — authored by us, NOT supplied by the client.
 *
 * Everything in this file is temporary and must be approved or replaced before
 * launch. It is kept in one place precisely so it can be reviewed in one pass.
 *
 * Rules it was written under:
 *   - no cliché photography language ("moments that last forever", "where
 *     stories come alive", "turning moments into memories")
 *   - no invented client names, project names, locations, awards or numbers
 *   - nothing that contradicts or paraphrases a client-supplied line
 *
 * The one client-supplied line, "Not just pictures. Pure emotions.", lives in
 * src/content/site.ts and is used verbatim.
 */

export const draftCopy = {
  /**
   * Homepage h1. States the studio's actual product — judgement — rather than
   * describing photography. Replaceable.
   */
  heroLead: 'We shoot a thousand frames.',
  heroTurn: 'You see the one.',

  /** Factual, derived from client-supplied service areas. */
  heroSub:
    'Photography and cinematic production across Delhi NCR — Faridabad, Gurgaon and Noida.',

  /** Chapter 02. Deliberately plain; states what the studio does, claims nothing. */
  studioBody:
    'KING15 works across eight kinds of shoot, from a delivery-day film for a new car ' +
    'to a wedding, a brand shoot, or a room that has to sell itself. The equipment ' +
    'changes. The standard does not.',

  /** Chapter 04 framing — neutral, because this is not verified KING15 work. */
  sheetNote:
    'A sheet of frames showing the range of work KING15 takes on. Selected for ' +
    'composition, not for the client list.',

  /** Chapter 05 — sits under the brand line. Does not paraphrase it. */
  manifestoBody:
    'Anyone can hand over four hundred photographs. The work is deciding which ' +
    'eleven you will still want to look at in ten years.',

  /** Chapter 08 */
  bookLead: 'Tell us what you are shooting.',
  bookBody:
    'Dates, location and what the day looks like. We will come back with what it ' +
    'takes and what it costs.',
} as const;
