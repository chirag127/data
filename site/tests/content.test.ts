import { describe, expect, it } from 'vitest';
import { allSiteUrls, countRules, loadSiteCatalog, splitSections } from '@/lib/content';
import { buildPrivacyDoc, escapeMd, fieldsNeedingReview } from '@/lib/legal';
import type { ProjectConfig } from '@/lib/types';

// URLs the old Starlight site served (from its live sitemap on 2026-12-11). Every one must still exist.
const OLD_URLS = [
  '/',
  '/changelog/',
  '/compare/',
  '/projects/',
  '/data/',
  '/data/license/',
  '/data/privacy/',
  '/data/stats/',
  '/data/subscribe/',
  '/data/support/',
  '/data/terms/',
  '/india-holidays-api/',
  '/india-holidays-api/privacy/',
  '/india-holidays-api/source/',
  '/india-holidays-api/terms/',
  '/indian-banks-api/usage/',
  '/mobile-chipsets/privacy/',
  '/mobile-chipsets/terms/',
  '/tds-rates/usage/',
  '/wifi-standards/usage/',
];

describe('site catalog', () => {
  const catalog = loadSiteCatalog();

  it('has one project per config entry, each with an overview first', () => {
    expect(catalog.projects.length).toBe(catalog.config.projects.length);
    for (const project of catalog.projects) {
      expect(project.pages[0]?.kind).toBe('overview');
      expect(project.pages[0]?.href).toBe(`/${project.slug}/`);
    }
  });

  it('keeps every old URL path', () => {
    const urls = new Set(allSiteUrls(catalog));
    for (const url of OLD_URLS) expect(urls, url).toContain(url);
  });

  it('builds privacy and terms pages only for projects with legal data', () => {
    for (const project of catalog.projects) {
      const slugs = project.pages.map((page) => page.slug);
      expect(slugs.includes('privacy')).toBe(project.config.legal !== undefined);
      expect(slugs.includes('terms')).toBe(project.config.legal !== undefined);
    }
  });

  it('has no duplicate page slugs inside a project', () => {
    for (const project of catalog.projects) {
      const slugs = project.pages.map((page) => page.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
});

describe('legal renderer', () => {
  const project: ProjectConfig = {
    slug: 'x',
    name: 'X',
    type: 'data',
    repoUrl: 'https://github.com/example/x',
    summary: 'x',
  };

  it('renders the date as written and says no data is collected', () => {
    const doc = buildPrivacyDoc(project, {
      lastUpdated: '2026-12-10',
      dataCollected: [],
      dataStored: [],
      dataSent: [],
      retention: 'None.',
      permissions: [],
    });
    expect(doc.markdown).toContain('Last updated: 2026-12-10');
    expect(doc.markdown).toContain('does not collect any data');
    expect(doc.pendingSections).toEqual([]);
  });

  it('flags fields marked needs review', () => {
    expect(
      fieldsNeedingReview({
        lastUpdated: '2026-12-10',
        dataCollected: 'needs review',
        dataStored: [],
        dataSent: [{ data: 'a', recipient: 'Needs Review', purpose: 'b' }],
        retention: 'x',
        permissions: [],
      }),
    ).toEqual(['dataCollected', 'dataSent[0].recipient']);
  });

  it('escapes Markdown control characters', () => {
    expect(escapeMd('a_b <c>')).toBe('a\\_b &lt;c&gt;');
  });
});

describe('helpers', () => {
  it('splits README sections and ignores headings in code fences', () => {
    const { sections } = splitSections('intro\n## Use\nrun it\n```\n## not a heading\n```\n## Test\nok');
    expect(sections.map((section) => section.heading)).toEqual(['Use', 'Test']);
  });

  it('counts adblock network and cosmetic rules', () => {
    const stats = countRules('! Version: 1\n||ads.example^\nexample.com##.ad\n', 'adblock');
    expect(stats).toMatchObject({ count: 2, network: 1, cosmetic: 1, version: '1' });
  });
});
