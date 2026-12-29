import {
  type BreadcrumbItem,
  breadcrumbListJsonLd,
  buildLlmsTxt,
  buildMetadata,
  datasetJsonLd,
  type JsonLdObject,
  type SiteConfig as SeoSiteConfig,
  webSiteJsonLd,
} from '@chirag127/oriz-seo';
import type { Metadata } from 'next';
import { loadSiteCatalog } from './content';
import type { PreparedProject, SiteCatalog } from './types';

export function getSeoSiteConfig(catalog: SiteCatalog = loadSiteCatalog()): SeoSiteConfig {
  return {
    name: catalog.config.site.title,
    url: catalog.config.site.url,
    tagline: catalog.config.site.description,
    description: catalog.config.site.description,
    locale: 'en_US',
    defaultOgImage: 'favicon.svg',
    logoPath: 'favicon.svg',
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    },
    manifest: false,
  };
}

export function pageMetadata(input: {
  readonly title?: string;
  readonly description?: string;
  readonly path?: string;
  readonly noindex?: boolean;
}): Metadata {
  const catalog = loadSiteCatalog();
  const site = getSeoSiteConfig(catalog);
  if (!input.title) {
    return buildMetadata({ site });
  }
  return buildMetadata({
    site,
    page: {
      title: input.title,
      description: input.description ?? catalog.config.site.description,
      path: input.path,
      noindex: input.noindex,
    },
  });
}

export function siteWebSiteJsonLd(catalog: SiteCatalog = loadSiteCatalog()): JsonLdObject {
  return webSiteJsonLd({
    name: catalog.config.site.title,
    url: catalog.config.site.url,
    description: catalog.config.site.description,
    inLanguage: 'en',
  });
}

export function projectDatasetJsonLd(project: PreparedProject, catalog: SiteCatalog): JsonLdObject {
  const base = catalog.config.site.url.replace(/\/+$/, '');
  return datasetJsonLd({
    name: project.name,
    description: project.summary,
    url: `${base}${project.href}`,
    creatorName: 'Chirag Singhal',
    license: project.license,
    dateModified: project.updated,
    distributionUrl: project.config.homepage,
    encodingFormat: project.config.homepage?.endsWith('.json') ? 'application/json' : undefined,
  });
}

export function breadcrumbsJsonLd(items: readonly BreadcrumbItem[], catalog: SiteCatalog): JsonLdObject {
  const base = catalog.config.site.url.replace(/\/+$/, '');
  return breadcrumbListJsonLd(
    items.map((item) => ({
      name: item.name,
      url: item.url.startsWith('http') ? item.url : `${base}${item.url}`,
    })),
  );
}

export function generateLlmsTxt(catalog: SiteCatalog = loadSiteCatalog()): string {
  return buildLlmsTxt({
    name: catalog.config.site.title,
    tagline: catalog.config.site.description,
    siteUrl: catalog.config.site.url,
    intro: [
      `${catalog.projects.length} projects with ${catalog.totalPages} pages of documentation, stats, source trees, licenses, privacy policies and terms of use.`,
    ],
    sections: [
      {
        heading: 'Site',
        entries: [
          { label: 'Home', href: '/', summary: 'Overview and project search.' },
          { label: 'All projects', href: '/projects/', summary: 'Table of every project grouped by type.' },
          {
            label: 'Compare projects',
            href: '/compare/',
            summary: 'Licenses, install links and policies side by side.',
          },
          { label: 'Changelog', href: '/changelog/', summary: 'Releases across every project.' },
        ],
      },
      {
        heading: 'Projects',
        entries: catalog.projects.map((project) => ({
          label: project.name,
          href: project.href,
          summary: project.summary,
        })),
      },
    ],
    optional: [
      {
        label: 'Full documentation (llms-full.txt)',
        href: '/llms-full.txt',
        summary: 'Complete text of all project pages.',
      },
    ],
  });
}

export function generateLlmsFullTxt(catalog: SiteCatalog = loadSiteCatalog()): string {
  const lines: string[] = [
    `<SYSTEM>This is the full developer documentation for ${catalog.config.site.title}</SYSTEM>`,
    '',
    `# ${catalog.config.site.title}`,
    '',
    `> ${catalog.config.site.description}`,
    '',
    `${catalog.projects.length} projects with ${catalog.totalPages} pages.`,
  ];

  for (const project of catalog.projects) {
    for (const page of project.pages) {
      lines.push(
        '',
        `# ${project.name}: ${page.title}`,
        '',
        `URL: ${catalog.config.site.url.replace(/\/+$/, '')}${page.href}`,
        '',
        `> ${page.description}`,
        '',
        page.markdown.trim(),
      );
    }
  }
  lines.push('');
  return lines.join('\n');
}
