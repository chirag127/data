import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { loadSiteCatalog } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: 'Changelog',
    description: 'Releases across every project, newest first.',
    path: '/changelog/',
  });
}

const LIMIT = 300;

export default function ChangelogPage() {
  const catalog = loadSiteCatalog();
  const entries = catalog.projects
    .flatMap((project) => project.history.map((entry) => ({ project, entry })))
    .sort((a, b) => (b.entry.date ?? '').localeCompare(a.entry.date ?? ''));
  const shown = entries.slice(0, LIMIT);
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Changelog', href: '/changelog/' }]} />
      <article data-pagefind-body className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Changelog</h1>
        {entries.length === 0 ? (
          <p className="text-muted-foreground">
            No project has published a release, tag or changelog entry yet.
          </p>
        ) : (
          <>
            <p className="text-muted-foreground">
              Releases and changelog entries from every project, newest first.
              {entries.length > shown.length
                ? ` The newest ${shown.length} of ${entries.length} are shown.`
                : ''}
            </p>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th scope="col" className="p-3 font-medium">
                      Date
                    </th>
                    <th scope="col" className="p-3 font-medium">
                      Project
                    </th>
                    <th scope="col" className="p-3 font-medium">
                      Version
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map(({ project, entry }) => (
                    <tr key={`${project.slug}:${entry.name}`} className="border-t">
                      <td className="p-3 whitespace-nowrap">{entry.date ?? ''}</td>
                      <td className="p-3">
                        <Link href={project.href} className="underline-offset-4 hover:underline">
                          {project.name}
                        </Link>
                      </td>
                      <td className="p-3">
                        <a href={entry.url} className="underline-offset-4 hover:underline">
                          {entry.name}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </article>
    </div>
  );
}
