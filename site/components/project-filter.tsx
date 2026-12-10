'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';

export interface FilterItem {
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly href: string;
  readonly typeLabel: string;
  readonly updated?: string;
}

/** Client-side filter over project names and summaries (no network, no index download). */
export function ProjectFilter({ items }: { readonly items: readonly FilterItem[] }) {
  const [query, setQuery] = useState('');
  const inputId = useId();
  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return items;
    return items.filter((item) => {
      const text = `${item.name} ${item.summary} ${item.slug}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [items, query]);

  return (
    <section aria-labelledby={`${inputId}-label`} className="flex flex-col gap-3">
      <label id={`${inputId}-label`} htmlFor={inputId} className="text-sm font-medium">
        Filter projects
      </label>
      <input
        id={inputId}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type a name or a word, for example: syllabus"
        className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {visible.length === items.length
          ? `Showing all ${items.length} projects.`
          : `Showing ${visible.length} of ${items.length} projects.`}
      </p>
      {visible.length === 0 ? (
        <p className="text-sm">No projects match. Clear the filter to see all of them.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {visible.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                className="flex h-full flex-col gap-1 rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
              >
                <span className="font-medium">{item.name}</span>
                <span className="text-sm text-muted-foreground">{item.summary}</span>
                <span className="mt-auto pt-2 text-xs text-muted-foreground">
                  {item.typeLabel}
                  {item.updated ? ` · Last change ${item.updated}` : ''}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
