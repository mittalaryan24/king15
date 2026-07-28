import Link from 'next/link';

/**
 * Visible breadcrumbs, matching the BreadcrumbList schema on the same page.
 *
 * Both are needed. The schema is what lets Google replace the raw URL in a
 * result with a readable trail; the visible trail is what a person landing on
 * a service page from search uses to discover the other seven. Shipping the
 * markup without the visible trail is also against Google's own guidance,
 * since structured data is supposed to describe what is on the page.
 */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.875rem] text-ink-soft">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-ink">
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link href={crumb.path} className="transition-colors hover:text-sky-deep">
                    {crumb.name}
                  </Link>
                  <span aria-hidden="true" className="text-line">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
