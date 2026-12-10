import type { TOCItemType } from 'fumadocs-core/toc';

/** Plain on-page table of contents (right column on wide screens). No JavaScript. */
export function PageToc({ items }: { readonly items: readonly TOCItemType[] }) {
  const shown = items.filter((item) => item.depth >= 2 && item.depth <= 3);
  if (shown.length === 0) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-2 font-medium">On this page</p>
      <ul className="flex flex-col gap-1.5 border-l pl-3">
        {shown.map((item) => (
          <li key={item.url} className={item.depth === 3 ? 'pl-3' : undefined}>
            <a
              href={item.url}
              className="text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
