import { JsonLd } from '@chirag127/oriz-seo';
import { Card, Cards } from 'fumadocs-ui/components/card';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { FileTree } from '@/components/file-tree';
import { PageToc } from '@/components/toc';
import { getProjectPage, loadSiteCatalog } from '@/lib/content';
import { MarkdownContent, tocOf } from '@/lib/markdown';
import { breadcrumbsJsonLd, pageMetadata, projectDatasetJsonLd } from '@/lib/seo';

interface Params {
  readonly project: string;
  readonly slug?: string[];
}

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return loadSiteCatalog().projects.flatMap((project) =>
    project.pages.map((page) => ({ project: project.slug, slug: [...page.segments] })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { project: projectSlug, slug = [] } = await params;
  const found = getProjectPage(projectSlug, slug);
  if (!found) return {};
  const { project, page } = found;
  return pageMetadata({
    title: page.kind === 'overview' ? project.name : `${page.title}: ${project.name}`,
    description: page.description,
    path: page.href,
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { project: projectSlug, slug = [] } = await params;
  const found = getProjectPage(projectSlug, slug);
  if (!found) notFound();
  const { project, page, prev, next } = found;
  const catalog = loadSiteCatalog();
  const toc = tocOf(page.markdown);
  const crumbs =
    page.kind === 'overview'
      ? [{ label: 'Home', href: '/' }, { label: 'All projects', href: '/projects/' }, { label: project.name, href: page.href }]
      : [
          { label: 'Home', href: '/' },
          { label: 'All projects', href: '/projects/' },
          { label: project.name, href: project.href },
          { label: page.title, href: page.href },
        ];

  return (
    <div className="flex flex-col gap-6">
      <JsonLd
        data={[
          projectDatasetJsonLd(project, catalog),
          breadcrumbsJsonLd(
            crumbs.map((crumb) => ({ name: crumb.label, url: crumb.href ?? page.href })),
            catalog,
          ),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_13rem]">
        <article data-pagefind-body className="min-w-0">
          <header className="mb-6 flex flex-col gap-2">
            <p className="text-sm text-muted-foreground" data-pagefind-ignore>
              {project.name}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">{page.title}</h1>
            <p className="text-muted-foreground">{page.description}</p>
          </header>

          <div className="prose max-w-none">
            <MarkdownContent markdown={page.markdown} />
          </div>

          {page.kind === 'overview' ? (
            <section className="mt-8 flex flex-col gap-3">
              <h2 className="text-xl font-semibold">Pages</h2>
              <Cards>
                {project.pages
                  .filter((item) => item.kind !== 'overview')
                  .map((item) => (
                    <Card
                      key={item.slug}
                      title={item.title}
                      href={item.href}
                      description={item.description}
                    />
                  ))}
              </Cards>
            </section>
          ) : null}

          {page.kind === 'source' && project.fileTree.length > 0 ? (
            <section className="mt-6" data-pagefind-ignore>
              <FileTree entries={project.fileTree} />
            </section>
          ) : null}

          <footer className="mt-10 flex flex-col gap-4 border-t pt-4 text-sm" data-pagefind-ignore>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-muted-foreground">
              {page.lastUpdated ? <span>Last updated: {page.lastUpdated}</span> : null}
              {page.editUrl ? (
                <a href={page.editUrl} className="underline-offset-4 hover:underline">
                  Edit this page on GitHub
                </a>
              ) : null}
            </div>
            <nav aria-label="Previous and next page" className="grid gap-3 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={prev.href}
                  className="rounded-lg border p-3 transition-colors hover:bg-accent motion-reduce:transition-none"
                >
                  <span className="block text-xs text-muted-foreground">Previous</span>
                  {prev.label}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={next.href}
                  className="rounded-lg border p-3 text-right transition-colors hover:bg-accent motion-reduce:transition-none"
                >
                  <span className="block text-xs text-muted-foreground">Next</span>
                  {next.label}
                </Link>
              ) : null}
            </nav>
          </footer>
        </article>
        <aside className="hidden xl:block">
          <PageToc items={toc} />
        </aside>
      </div>
    </div>
  );
}
