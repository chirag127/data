import { existsSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import {
  gitTags,
  gitToplevel,
  headCommit,
  isRepoRoot,
  lastCommitDate,
  repoRelative,
  samePath,
  trackedFiles,
} from './git';
import {
  buildPrivacyDoc,
  buildTermsDoc,
  contactUrl,
  escapeMd,
  fieldsNeedingReview,
  mdLink,
  mdTable,
} from './legal';
import {
  type DataList,
  type DataStat,
  type FileTreeEntry,
  type HistoryEntry,
  type ListStats,
  type PreparedProject,
  type ProjectConfig,
  type ProjectPage,
  type SiteCatalog,
  type SiteConfig,
  TYPE_LABELS,
} from './types';

export interface ReadmeSection {
  readonly heading: string;
  readonly body: string;
}

const README_NAMES = ['README.md', 'readme.md', 'Readme.md'] as const;
const LICENSE_NAMES = ['LICENSE', 'LICENSE.md', 'LICENSE.txt'] as const;
const TREE_DEPTH = 2;
const TREE_WIDTH = 15;

interface ReadmePageSpec {
  readonly slug: string;
  readonly title: string;
  readonly label?: string;
  readonly order: number;
  readonly description: (name: string) => string;
  readonly headings: readonly string[];
}

const README_PAGE_SPECS: readonly ReadmePageSpec[] = [
  {
    slug: 'features',
    title: 'Features',
    order: 12,
    description: (name) => `What ${name} can do.`,
    headings: ['features', 'what it does', 'highlights', 'key features'],
  },
  {
    slug: 'usage',
    title: 'Usage',
    order: 25,
    description: (name) => `How to use ${name}.`,
    headings: [
      'usage',
      'use',
      'how to use',
      'how it works',
      'behavior',
      'behaviour',
      'getting started',
      'quick start',
    ],
  },
  {
    slug: 'configuration',
    title: 'Configuration',
    order: 35,
    description: (name) => `Settings and options of ${name}.`,
    headings: ['configuration', 'config', 'settings', 'options', 'environment variables'],
  },
  {
    slug: 'faq',
    title: 'Frequently asked questions',
    label: 'FAQ',
    order: 70,
    description: (name) => `Common questions about ${name}.`,
    headings: ['faq', 'frequently asked questions', 'questions'],
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    order: 75,
    description: (name) => `Known limits of ${name} and what to do when something goes wrong.`,
    headings: [
      'troubleshooting',
      'known limitations',
      'limitations',
      'limits',
      'known issues',
      'compatibility',
      'risk',
      'risk note',
    ],
  },
];

export const FORMAT_LABELS: Record<DataList['format'], string> = {
  adblock: 'Adblock filter list',
  hosts: 'Hosts file',
  other: 'Plain file',
};

export const COUNT_UNITS: Record<DataList['format'], string> = {
  adblock: 'rules',
  hosts: 'domains',
  other: 'lines',
};

export function abpSubscribeHref(list: DataList): string {
  return `abp:subscribe?location=${encodeURIComponent(list.url)}&title=${encodeURIComponent(list.name)}`;
}

export function splitSections(markdown: string): { intro: string; sections: ReadmeSection[] } {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const intro: string[] = [];
  const sections: { heading: string; lines: string[] }[] = [];
  let fence: { char: string; size: number } | undefined;

  for (const line of lines) {
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) {
        fence = { char: marker.charAt(0), size: marker.length };
      } else if (marker.charAt(0) === fence.char && marker.length >= fence.size && line.trim() === marker) {
        fence = undefined;
      }
    }
    const heading = fence || marker ? undefined : /^##[ \t]+(.+?)[ \t]*#*[ \t]*$/.exec(line)?.[1];
    if (heading !== undefined) {
      sections.push({ heading, lines: [] });
    } else {
      (sections.at(-1)?.lines ?? intro).push(line);
    }
  }

  return {
    intro: intro.join('\n').trim(),
    sections: sections.map((section) => ({
      heading: section.heading,
      body: section.lines.join('\n').trim(),
    })),
  };
}

export function normalizeHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function rewriteRelativeLinks(markdown: string, blobBase: string, rawBase: string): string {
  return markdown.replace(
    /(!?)\[([^\]]*)\]\(\s*([^)\s]+)([^)]*)\)/g,
    (all, bang: string, text: string, url: string, rest: string) => {
      if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(url)) return all;
      const clean = url.replace(/^\.\//, '').replace(/^\//, '');
      return `${bang}[${text}](${bang ? rawBase : blobBase}${clean}${rest})`;
    },
  );
}

function headerField(line: string, name: string): string | undefined {
  const match = new RegExp(`^!\\s*${name}\\s*:\\s*(.+)$`, 'i').exec(line);
  return match?.[1]?.trim();
}

export function countRules(content: string, format: DataList['format']): ListStats {
  const lines = content.split(/\r?\n/).map((line) => line.trim());

  if (format === 'hosts') {
    let count = 0;
    for (const line of lines) {
      const entry = line.replace(/#.*$/, '').trim();
      if (entry === '') continue;
      const parts = entry.split(/\s+/);
      count += parts.length > 1 ? parts.length - 1 : 1;
    }
    return { count };
  }

  if (format === 'other') {
    return { count: lines.filter((line) => line !== '').length };
  }

  let count = 0;
  let network = 0;
  let cosmetic = 0;
  let version: string | undefined;
  let lastModified: string | undefined;
  let expires: string | undefined;
  for (const line of lines) {
    if (line === '') continue;
    if (line.startsWith('!')) {
      version ??= headerField(line, 'Version');
      lastModified ??= headerField(line, 'Last modified');
      expires ??= headerField(line, 'Expires');
      continue;
    }
    if (/^\[.*\]$/.test(line) || line === '#' || /^#\s/.test(line)) continue;
    count += 1;
    if (/#@?[?$%]?#/.test(line)) cosmetic += 1;
    else network += 1;
  }
  return { count, network, cosmetic, version, lastModified, expires };
}

function fence(content: string, lang = 'text'): string {
  const longest = Math.max(2, ...(content.match(/`+/g) ?? []).map((run) => run.length));
  const marks = '`'.repeat(longest + 1);
  return `${marks}${lang}\n${content.replace(/\s+$/, '')}\n${marks}`;
}

function resolveInRepo(repoRoot: string, relPath: string): string {
  const absolute = resolve(repoRoot, relPath);
  const rel = relative(repoRoot, absolute);
  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw new Error(`Path leaves the repo: ${relPath}`);
  }
  return absolute;
}

function sourceLink(
  site: SiteConfig['site'],
  project: ProjectConfig,
  repoRoot: string,
  projectRoot: string,
  file: string,
): { repo: string; path: string } | undefined {
  const rel = repoRelative(file);
  if (!rel) return undefined;
  const clean = (url: string) => url.replace(/\/+$/, '');
  if (isRepoRoot(projectRoot) && samePath(rel.top, projectRoot)) {
    return { repo: clean(project.repoUrl), path: rel.path };
  }
  if (site.repoUrl && samePath(rel.top, gitToplevel(repoRoot))) {
    return { repo: clean(site.repoUrl), path: rel.path };
  }
  return undefined;
}

function editUrlFor(
  site: SiteConfig['site'],
  project: ProjectConfig,
  repoRoot: string,
  projectRoot: string,
  file: string | undefined,
): string | undefined {
  if (!file) return undefined;
  const link = sourceLink(site, project, repoRoot, projectRoot, resolve(file));
  if (!link || !/^https:\/\/github\.com\//i.test(link.repo)) return undefined;
  return `${link.repo}/edit/HEAD/${link.path.split('/').map(encodeURIComponent).join('/')}`;
}

interface TreeNode {
  children: Map<string, TreeNode>;
}

function buildTreeEntries(node: TreeNode, depth: number): FileTreeEntry[] {
  const entries = [...node.children.entries()].sort(([a, na], [b, nb]) => {
    const dirA = na.children.size > 0 ? 0 : 1;
    const dirB = nb.children.size > 0 ? 0 : 1;
    return dirA - dirB || a.localeCompare(b);
  });
  const result: FileTreeEntry[] = [];
  for (const [name, child] of entries.slice(0, TREE_WIDTH)) {
    const isDir = child.children.size > 0;
    if (isDir) {
      result.push({
        name,
        isDir: true,
        truncated: depth + 1 >= TREE_DEPTH,
        children: depth + 1 < TREE_DEPTH ? buildTreeEntries(child, depth + 1) : [],
      });
    } else {
      result.push({ name, isDir: false });
    }
  }
  if (entries.length > TREE_WIDTH) {
    result.push({ name: '...', isDir: false, truncated: true });
  }
  return result;
}

function buildFileTree(files: readonly string[]): FileTreeEntry[] {
  const root: TreeNode = { children: new Map() };
  for (const file of files) {
    let node = root;
    for (const part of file.split('/')) {
      let next = node.children.get(part);
      if (!next) {
        next = { children: new Map() };
        node.children.set(part, next);
      }
      node = next;
    }
  }
  return buildTreeEntries(root, 0);
}

function readDetails(project: ProjectConfig): {
  lists: DataList[];
  stats: DataStat[];
  licenseFile?: string;
} {
  const details = project.details ?? {};
  const lists: DataList[] = [];
  for (const item of details.lists ?? []) {
    if (!item.name || !item.url) continue;
    lists.push({
      name: item.name,
      url: item.url,
      file: item.file,
      format: item.format ?? 'adblock',
      description: item.description,
    });
  }
  if (details.subscribeUrl && !lists.some((item) => item.url === details.subscribeUrl)) {
    lists.unshift({ name: project.name, url: details.subscribeUrl, format: 'adblock' });
  }
  const stats: DataStat[] = (details.stats ?? []).map((item) => ({
    label: item.label,
    value: String(item.value),
  }));
  return { lists, stats, licenseFile: details.licenseFile };
}

function findLicenseText(repoRoot: string, projectRoot: string, licenseFile?: string): string | undefined {
  if (licenseFile) {
    const abs = resolveInRepo(repoRoot, licenseFile);
    return existsSync(abs) ? readFileSync(abs, 'utf8') : undefined;
  }
  for (const name of LICENSE_NAMES) {
    const candidate = join(projectRoot, name);
    if (existsSync(candidate)) return readFileSync(candidate, 'utf8');
  }
  return undefined;
}

function pageHref(projectSlug: string, pageSlug: string): string {
  return pageSlug === '' ? `/${projectSlug}/` : `/${projectSlug}/${pageSlug}/`;
}

function makeLicenseMarkdown(project: ProjectConfig, licenseText?: string): string {
  const parts: string[] = [];
  if (!project.license && !licenseText) {
    parts.push(
      `> **Needs review:** No license is set for this project in the site config, and no license file was found. Check ${mdLink('the source repository', project.repoUrl)} before you reuse the data.`,
    );
  } else {
    if (project.license) {
      parts.push(`${escapeMd(project.name)} is published under the ${escapeMd(project.license)} license.`);
    }
    parts.push(
      'You may use, copy and share the data under the terms of that license. Keep the license notice when you share copies.',
    );
    if (licenseText) {
      parts.push('## License text', fence(licenseText, 'text'));
    }
  }
  parts.push(`The license file and its history are in ${mdLink('the source repository', project.repoUrl)}.`);
  return `${parts.join('\n\n')}\n`;
}

function makeSupportMarkdown(project: ProjectConfig): string {
  return [
    `To ask a question or report a problem, open an issue on ${mdLink('the project issue tracker', contactUrl(project))}.`,
    'Please include the version you use and the steps that show the problem.',
    '',
  ].join('\n\n');
}

function makeOverviewMarkdown(project: ProjectConfig): string {
  const links = [`- ${mdLink('Source code', project.repoUrl)}`];
  if (project.homepage) links.push(`- ${mdLink('Homepage', project.homepage)}`);
  links.push(`- ${mdLink('Report a problem or ask a question', contactUrl(project))}`);
  return [
    escapeMd(project.summary),
    `Type: ${TYPE_LABELS[project.type]}.`,
    '## Links',
    links.join('\n'),
    '',
  ].join('\n\n');
}

function makeSubscribeMarkdown(project: ProjectConfig, lists: readonly DataList[]): string {
  if (lists.length === 0) {
    return `No list address is set for this project yet. Check ${mdLink('the source repository', project.repoUrl)} for the files.\n`;
  }
  const parts = [
    lists.length === 1
      ? 'Add the list to your blocker once. It then updates on its own.'
      : `This project has ${lists.length} lists. Add the ones you want. Each one updates on its own.`,
  ];
  for (const list of lists) {
    if (lists.length > 1) parts.push(`## ${escapeMd(list.name)}`);
    if (list.description) parts.push(escapeMd(list.description));
    parts.push(`Format: ${FORMAT_LABELS[list.format]}. List address:\n\n${fence(list.url, 'text')}`);
  }
  return `${parts.join('\n\n')}\n`;
}

function makeStatsMarkdown(
  project: ProjectConfig,
  measured: readonly { readonly list: DataList; readonly stats: ListStats }[],
  stats: readonly DataStat[],
): string {
  if (measured.length === 0 && stats.length === 0) {
    return `No stats are published for this project yet. The list files are in ${mdLink('the source repository', project.repoUrl)}.\n`;
  }
  const parts: string[] = [];
  if (stats.length > 0) {
    parts.push(
      mdTable(
        ['Metric', 'Value'],
        stats.map((s) => [s.label, s.value]),
      ),
    );
  }
  if (measured.length > 0) {
    parts.push(
      '## List details',
      mdTable(
        ['List', 'Format', 'Count', 'Version', 'Last modified', 'Update interval'],
        measured.map(({ list, stats: s }) => [
          list.name,
          FORMAT_LABELS[list.format],
          `${s.count.toLocaleString('en-US')} ${COUNT_UNITS[list.format]}`,
          s.version ?? 'Not given',
          s.lastModified ?? 'Not given',
          s.expires ?? 'Not given',
        ]),
      ),
    );
  }
  return `${parts.join('\n\n')}\n`;
}

function makeSourceMarkdown(project: ProjectConfig, files: readonly string[]): string {
  const repo = project.repoUrl.replace(/\/+$/, '');
  return [
    `${escapeMd(project.name)} is open source. These are the main files in ${mdLink('the repository', repo)} (${files.length} tracked files).`,
    '## Get the code',
    fence(`git clone ${repo}.git`, 'sh'),
    '',
  ].join('\n\n');
}

function readSitePaths(): { siteDir: string; repoRoot: string; configPath: string } {
  const cwd = process.cwd();
  const direct = join(cwd, 'site.config.json');
  if (existsSync(direct)) {
    return { siteDir: cwd, repoRoot: resolve(cwd, '..'), configPath: direct };
  }
  const nested = join(cwd, 'site', 'site.config.json');
  if (existsSync(nested)) {
    return { siteDir: join(cwd, 'site'), repoRoot: cwd, configPath: nested };
  }
  throw new Error(`Could not locate site.config.json from ${cwd}`);
}

let cachedCatalog: SiteCatalog | undefined;

export function loadSiteCatalog(options?: { repoRoot?: string; configPath?: string }): SiteCatalog {
  if (!options && cachedCatalog) return cachedCatalog;

  const defaults = readSitePaths();
  const repoRoot = options?.repoRoot ?? defaults.repoRoot;
  const configPath = options?.configPath ?? defaults.configPath;
  const config = JSON.parse(readFileSync(configPath, 'utf8')) as SiteConfig;

  const dates = new Map<string, string | undefined>();
  const dateOf = (file: string | undefined): string | undefined => {
    if (!file) return undefined;
    if (!dates.has(file)) dates.set(file, lastCommitDate(file));
    return dates.get(file);
  };

  const roots = config.projects.map((project) =>
    project.path ? resolveInRepo(repoRoot, project.path) : repoRoot,
  );

  const projects: PreparedProject[] = [];

  for (const [index, project] of config.projects.entries()) {
    const projectRoot = roots[index] ?? repoRoot;
    const shared = roots.filter((root) => samePath(root, projectRoot)).length > 1;
    const ownFolder = !shared && (!samePath(projectRoot, repoRoot) || isRepoRoot(projectRoot));

    const details = readDetails(project);
    const measuredLists = details.lists
      .filter((list): list is DataList & { file: string } => list.file !== undefined)
      .map((list) => {
        const abs = resolveInRepo(repoRoot, list.file);
        const content = readFileSync(abs, 'utf8');
        return { list, stats: countRules(content, list.format) };
      });

    const licenseText = findLicenseText(repoRoot, projectRoot, details.licenseFile);
    const files = ownFolder ? trackedFiles(projectRoot) : [];
    const fileTree = files.length > 0 ? buildFileTree(files) : [];

    const configDate = dateOf(configPath);
    const configEditUrl = editUrlFor(config.site, project, repoRoot, projectRoot, configPath);

    const pages: ProjectPage[] = [
      {
        projectSlug: project.slug,
        slug: '',
        segments: [],
        href: pageHref(project.slug, ''),
        title: project.name,
        label: 'Overview',
        description: project.summary,
        order: 0,
        kind: 'overview',
        markdown: makeOverviewMarkdown(project),
        lastUpdated: configDate,
        editUrl: configEditUrl,
      },
      {
        projectSlug: project.slug,
        slug: 'subscribe',
        segments: ['subscribe'],
        href: pageHref(project.slug, 'subscribe'),
        title: 'Subscribe',
        label: 'Subscribe',
        description: `How to add ${project.name} to your blocker or DNS filter.`,
        order: 10,
        kind: 'subscribe',
        markdown: makeSubscribeMarkdown(project, details.lists),
        lastUpdated: configDate,
        editUrl: configEditUrl,
      },
      {
        projectSlug: project.slug,
        slug: 'stats',
        segments: ['stats'],
        href: pageHref(project.slug, 'stats'),
        title: 'Stats',
        label: 'Stats',
        description: `Rule counts and list details for ${project.name}.`,
        order: 20,
        kind: 'stats',
        markdown: makeStatsMarkdown(project, measuredLists, details.stats),
        lastUpdated: configDate,
        editUrl: configEditUrl,
      },
      {
        projectSlug: project.slug,
        slug: 'license',
        segments: ['license'],
        href: pageHref(project.slug, 'license'),
        title: 'License',
        label: 'License',
        description: `License for ${project.name}.`,
        order: 85,
        kind: 'license',
        markdown: makeLicenseMarkdown(project, licenseText),
        lastUpdated: configDate,
        editUrl: configEditUrl,
      },
    ];

    if (project.legal) {
      const privacy = buildPrivacyDoc(project, project.legal);
      const terms = buildTermsDoc(project, project.legal);
      pages.push(
        {
          projectSlug: project.slug,
          slug: 'privacy',
          segments: ['privacy'],
          href: pageHref(project.slug, 'privacy'),
          title: 'Privacy policy',
          label: 'Privacy policy',
          description: `What data ${project.name} collects, stores and sends.`,
          order: 90,
          kind: 'privacy',
          markdown: privacy.markdown,
          lastUpdated: project.legal.lastUpdated,
          editUrl: configEditUrl,
        },
        {
          projectSlug: project.slug,
          slug: 'terms',
          segments: ['terms'],
          href: pageHref(project.slug, 'terms'),
          title: 'Terms of use',
          label: 'Terms of use',
          description: `Terms for using ${project.name}.`,
          order: 91,
          kind: 'terms',
          markdown: terms.markdown,
          lastUpdated: project.legal.lastUpdated,
          editUrl: configEditUrl,
        },
      );
    }

    if (ownFolder) {
      const readmePath = README_NAMES.map((name) => join(projectRoot, name)).find((file) => existsSync(file));
      if (readmePath) {
        const link = sourceLink(config.site, project, repoRoot, projectRoot, readmePath);
        const folder = link ? link.path.split('/').slice(0, -1).join('/') : '';
        const prefix = folder === '' ? '' : `${folder}/`;
        const repo = link?.repo ?? project.repoUrl.replace(/\/+$/, '');
        const ref = headCommit(dirname(readmePath)) ?? 'HEAD';
        const blobBase = `${repo}/blob/${ref}/${prefix}`;
        const rawBase = `${repo}/raw/${ref}/${prefix}`;
        const { sections } = splitSections(readFileSync(readmePath, 'utf8'));
        const readmeFileName = readmePath.split(/[\\/]/).pop() ?? 'README.md';
        const readmeLink = mdLink('README', `${blobBase}${readmeFileName}`);
        const readmeDate = dateOf(readmePath);
        const readmeEdit = editUrlFor(config.site, project, repoRoot, projectRoot, readmePath);
        const have = new Set(pages.map((p) => p.slug));

        for (const spec of README_PAGE_SPECS) {
          if (have.has(spec.slug)) continue;
          const matched = sections.filter(
            (section) => spec.headings.includes(normalizeHeading(section.heading)) && section.body !== '',
          );
          if (matched.length === 0) continue;
          const parts = [`This page comes from the project ${readmeLink}.`];
          for (const section of matched) {
            if (matched.length > 1) parts.push(`## ${section.heading.trim()}`);
            parts.push(rewriteRelativeLinks(section.body, blobBase, rawBase));
          }
          pages.push({
            projectSlug: project.slug,
            slug: spec.slug,
            segments: [spec.slug],
            href: pageHref(project.slug, spec.slug),
            title: spec.title,
            label: spec.label ?? spec.title,
            description: spec.description(project.name),
            order: spec.order,
            kind: 'readme-section',
            markdown: `${parts.join('\n\n')}\n`,
            lastUpdated: readmeDate,
            editUrl: readmeEdit,
          });
        }
      }

      if (files.length > 0) {
        pages.push({
          projectSlug: project.slug,
          slug: 'source',
          segments: ['source'],
          href: pageHref(project.slug, 'source'),
          title: 'Source code',
          label: 'Source code',
          description: `Files in the ${project.name} repository and how to get them.`,
          order: 87,
          kind: 'source',
          markdown: makeSourceMarkdown(project, files),
          lastUpdated: dateOf(projectRoot),
          editUrl: undefined,
        });
      }
    }

    pages.push({
      projectSlug: project.slug,
      slug: 'support',
      segments: ['support'],
      href: pageHref(project.slug, 'support'),
      title: 'Support',
      label: 'Support',
      description: `How to get help with ${project.name}.`,
      order: 95,
      kind: 'support',
      markdown: makeSupportMarkdown(project),
      lastUpdated: configDate,
      editUrl: configEditUrl,
    });

    const [home, ...rest] = pages;
    const sortedPages = [
      ...(home ? [home] : []),
      ...rest
        .map((page, idx) => ({ page, idx }))
        .sort((a, b) => a.page.order - b.page.order || a.idx - b.idx)
        .map((entry) => entry.page),
    ];

    const tags = ownFolder && isRepoRoot(projectRoot) ? gitTags(projectRoot) : [];
    const repoClean = project.repoUrl.replace(/\/+$/, '');
    const history: HistoryEntry[] = tags.map((tag) => ({
      name: tag.name,
      date: tag.date,
      url: `${repoClean}/tree/${encodeURIComponent(tag.name)}`,
    }));

    projects.push({
      config: project,
      slug: project.slug,
      name: project.name,
      type: project.type,
      summary: project.summary,
      href: pageHref(project.slug, ''),
      license: project.license,
      licenseFileText: licenseText,
      lists: details.lists,
      measuredLists,
      stats: details.stats,
      trackedFiles: files,
      fileTree,
      pages: sortedPages,
      history,
      updated: ownFolder ? dateOf(projectRoot) : undefined,
      needsReview: project.legal ? fieldsNeedingReview(project.legal) : [],
    });
  }

  const totalPages = projects.reduce((sum, p) => sum + p.pages.length, 0);
  const totalReleases = projects.reduce((sum, p) => sum + p.history.length, 0);
  const firstProject = config.projects[0];
  const siteEditUrl =
    firstProject && config.site.repoUrl
      ? editUrlFor(
          config.site,
          { ...firstProject, repoUrl: config.site.repoUrl },
          repoRoot,
          repoRoot,
          configPath,
        )
      : undefined;

  const catalog: SiteCatalog = {
    config,
    projects,
    totalPages,
    totalReleases,
    siteLastUpdated: dateOf(configPath),
    siteEditUrl,
  };

  if (!options) cachedCatalog = catalog;
  return catalog;
}

export function getProjectBySlug(slug: string): PreparedProject | undefined {
  return loadSiteCatalog().projects.find((project) => project.slug === slug);
}

export function getProjectPage(
  projectSlug: string,
  segments: readonly string[],
): { project: PreparedProject; page: ProjectPage; prev?: ProjectPage; next?: ProjectPage } | undefined {
  const project = getProjectBySlug(projectSlug);
  if (!project) return undefined;
  const pageSlug = segments.join('/');
  const index = project.pages.findIndex((page) => page.slug === pageSlug);
  if (index === -1) return undefined;
  const page = project.pages[index];
  if (!page) return undefined;
  return {
    project,
    page,
    prev: index > 0 ? project.pages[index - 1] : undefined,
    next: index + 1 < project.pages.length ? project.pages[index + 1] : undefined,
  };
}

export function allSiteUrls(catalog: SiteCatalog): string[] {
  const urls = ['/', '/projects/', '/compare/', '/changelog/'];
  for (const project of catalog.projects) {
    for (const page of project.pages) {
      urls.push(page.href);
    }
  }
  return urls.sort();
}
