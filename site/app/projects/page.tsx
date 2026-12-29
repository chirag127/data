import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { loadSiteCatalog } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { PROJECT_TYPES, TYPE_GROUP_LABELS } from '@/lib/types';

export function generateMetadata(): Metadata {
  const catalog = loadSiteCatalog();
  return pageMetadata({
    title: 'All projects',
    description: `Every project on ${catalog.config.site.title}.`,
    path: '/projects/',
  });
}

export default function ProjectsPage() {
  const catalog = loadSiteCatalog();
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'All projects', href: '/projects/' }]} />
      <article data-pagefind-body className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">All projects</h1>
          <p className="text-muted-foreground">
            Every project on this site, grouped by type. {catalog.projects.length} projects in all. Press
            Ctrl+K to search every page.
          </p>
        </header>
        {PROJECT_TYPES.map((type) => {
          const ofType = catalog.projects.filter((project) => project.type === type);
          if (ofType.length === 0) return null;
          return (
            <section key={type} className="flex flex-col gap-3">
              <h2 className="text-xl font-semibold">{TYPE_GROUP_LABELS[type]}</h2>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th scope="col" className="p-3 font-medium">
                        Project
                      </th>
                      <th scope="col" className="p-3 font-medium">
                        What it does
                      </th>
                      <th scope="col" className="p-3 font-medium">
                        Latest version
                      </th>
                      <th scope="col" className="p-3 font-medium">
                        Last change
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ofType.map((project) => (
                      <tr key={project.slug} className="border-t align-top">
                        <td className="p-3">
                          <Link
                            href={project.href}
                            className="font-medium underline-offset-4 hover:underline"
                          >
                            {project.name}
                          </Link>
                        </td>
                        <td className="p-3 text-muted-foreground">{project.summary}</td>
                        <td className="p-3">{project.history[0]?.name ?? ''}</td>
                        <td className="p-3 whitespace-nowrap">
                          {project.updated ?? project.history[0]?.date ?? ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </article>
    </div>
  );
}
