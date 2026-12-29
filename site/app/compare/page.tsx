import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { loadSiteCatalog } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { TYPE_LABELS } from '@/lib/types';

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: 'Compare projects',
    description: 'All projects side by side.',
    path: '/compare/',
  });
}

const INSTALL_SLUGS = ['install', 'download', 'launch', 'subscribe'];

export default function ComparePage() {
  const catalog = loadSiteCatalog();
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Compare projects', href: '/compare/' }]} />
      <article data-pagefind-body className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Compare projects</h1>
        <p className="text-muted-foreground">
          All projects side by side. An empty cell means the project has no data for it yet.
        </p>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                {[
                  'Project',
                  'Type',
                  'Latest version',
                  'License',
                  'Last change',
                  'Install',
                  'Privacy',
                  'Pages',
                ].map((heading) => (
                  <th key={heading} scope="col" className="p-3 font-medium whitespace-nowrap">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {catalog.projects.map((project) => {
                const slugs = new Map(project.pages.map((page) => [page.slug, page.href]));
                const install = INSTALL_SLUGS.find((slug) => slugs.has(slug));
                const privacy = slugs.get('privacy');
                return (
                  <tr key={project.slug} className="border-t">
                    <td className="p-3">
                      <Link href={project.href} className="font-medium underline-offset-4 hover:underline">
                        {project.name}
                      </Link>
                    </td>
                    <td className="p-3 whitespace-nowrap">{TYPE_LABELS[project.type]}</td>
                    <td className="p-3">{project.history[0]?.name ?? ''}</td>
                    <td className="p-3 whitespace-nowrap">{project.license ?? ''}</td>
                    <td className="p-3 whitespace-nowrap">{project.updated ?? ''}</td>
                    <td className="p-3">
                      {install ? (
                        <Link href={slugs.get(install) ?? '#'} className="underline-offset-4 hover:underline">
                          Install
                        </Link>
                      ) : null}
                    </td>
                    <td className="p-3">
                      {privacy ? (
                        <Link href={privacy} className="underline-offset-4 hover:underline">
                          Privacy
                        </Link>
                      ) : null}
                    </td>
                    <td className="p-3 tabular-nums">{project.pages.length}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}
