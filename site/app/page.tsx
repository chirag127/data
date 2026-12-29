import { JsonLd } from '@chirag127/oriz-seo';
import { Card, Cards } from 'fumadocs-ui/components/card';
import Link from 'next/link';
import { ProjectFilter } from '@/components/project-filter';
import { loadSiteCatalog } from '@/lib/content';
import { siteWebSiteJsonLd } from '@/lib/seo';
import { PROJECT_TYPES, TYPE_GROUP_LABELS, TYPE_LABELS } from '@/lib/types';

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

export default function HomePage() {
  const catalog = loadSiteCatalog();
  const { site } = catalog.config;
  const types = PROJECT_TYPES.filter((type) => catalog.projects.some((project) => project.type === type));
  return (
    <div data-pagefind-body className="flex flex-col gap-8">
      <JsonLd data={siteWebSiteJsonLd(catalog)} />
      <section className="flex flex-col gap-4 py-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.title}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{site.description}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects/"
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 motion-reduce:transition-none"
          >
            Browse all projects
          </Link>
          <Link
            href="/changelog/"
            className="inline-flex h-10 items-center rounded-md border px-4 text-sm font-medium transition-colors hover:bg-accent motion-reduce:transition-none"
          >
            What changed
          </Link>
          {site.repoUrl ? (
            <a
              href={site.repoUrl}
              className="inline-flex h-10 items-center rounded-md px-4 text-sm font-medium underline-offset-4 hover:underline"
            >
              Source code
            </a>
          ) : null}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">At a glance</h2>
        <p className="text-muted-foreground">
          {plural(catalog.projects.length, 'project', 'projects')} with{' '}
          {plural(catalog.totalPages, 'page', 'pages')} of guides, stats, licenses and policies.
        </p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {types.map((type) => (
            <li key={type} className="rounded-lg border bg-card p-4">
              <p className="font-medium">{TYPE_GROUP_LABELS[type]}</p>
              <p className="text-sm text-muted-foreground">
                {plural(
                  catalog.projects.filter((project) => project.type === type).length,
                  'project',
                  'projects',
                )}
              </p>
            </li>
          ))}
          <li className="rounded-lg border bg-card p-4">
            <p className="font-medium">Releases</p>
            <p className="text-sm text-muted-foreground">
              {plural(catalog.totalReleases, 'release', 'releases')}
            </p>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Browse</h2>
        <Cards>
          <Card
            title="All projects"
            href="/projects/"
            description={`A table of all ${plural(catalog.projects.length, 'project', 'projects')}, grouped by type.`}
          />
          <Card
            title="Compare projects"
            href="/compare/"
            description="License, install link and policies side by side."
          />
          <Card
            title="Changelog"
            href="/changelog/"
            description={`${plural(catalog.totalReleases, 'release', 'releases')} across every project, newest first.`}
          />
        </Cards>
      </section>

      <section className="flex flex-col gap-3" data-pagefind-ignore>
        <h2 className="text-xl font-semibold">Projects</h2>
        <ProjectFilter
          items={catalog.projects.map((project) => ({
            slug: project.slug,
            name: project.name,
            summary: project.summary,
            href: project.href,
            typeLabel: TYPE_LABELS[project.type],
            updated: project.updated,
          }))}
        />
      </section>
    </div>
  );
}
