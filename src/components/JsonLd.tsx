/**
 * Renders a structured-data block.
 *
 * A Server Component with no 'use client', so the JSON is in the raw HTML a
 * crawler fetches rather than appearing only after hydration. `data` is always
 * built from our own typed constants in src/lib/seo.ts — never from user input,
 * a URL parameter or a CMS field — which is what makes
 * dangerouslySetInnerHTML safe here.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
