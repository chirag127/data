export const PROJECT_TYPES = [
  'extension',
  'userscript',
  'cli',
  'library',
  'plugin',
  'webapp',
  'android',
  'data',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const TYPE_LABELS: Record<ProjectType, string> = {
  extension: 'Browser extension',
  userscript: 'Userscript',
  cli: 'CLI tool',
  library: 'Library',
  plugin: 'Agent plugin',
  webapp: 'Web app',
  android: 'Android app',
  data: 'Filter list or data',
};

export const TYPE_GROUP_LABELS: Record<ProjectType, string> = {
  extension: 'Browser extensions',
  userscript: 'Userscripts',
  cli: 'CLI tools',
  library: 'Libraries',
  plugin: 'Agent plugins',
  webapp: 'Web apps',
  android: 'Android apps',
  data: 'Filter lists and data',
};

export const NEEDS_REVIEW = 'needs review';
export type NeedsReview = typeof NEEDS_REVIEW;
export type Reviewable<T> = T | NeedsReview;

export interface CollectedItem {
  readonly data: string;
  readonly purpose: string;
}

export interface StoredItem {
  readonly data: string;
  readonly location: string;
}

export interface SentItem {
  readonly data: string;
  readonly recipient: string;
  readonly purpose: string;
}

export interface PermissionItem {
  readonly name: string;
  readonly reason: string;
}

export interface LegalData {
  readonly lastUpdated: string;
  readonly contact?: string;
  readonly dataCollected: Reviewable<CollectedItem[]>;
  readonly dataStored: Reviewable<StoredItem[]>;
  readonly dataSent: Reviewable<SentItem[]>;
  readonly retention: string;
  readonly permissions: Reviewable<PermissionItem[]>;
  readonly notes?: string;
}

export interface StoreLink {
  readonly label: string;
  readonly url: string;
}

export interface DataList {
  readonly name: string;
  readonly url: string;
  readonly file?: string;
  readonly format: 'adblock' | 'hosts' | 'other';
  readonly description?: string;
}

export interface DataStat {
  readonly label: string;
  readonly value: string;
}

export interface ProjectDetails {
  readonly subscribeUrl?: string;
  readonly lists?: readonly Partial<DataList>[];
  readonly stats?: readonly { readonly label: string; readonly value: string | number }[];
  readonly licenseFile?: string;
}

export interface ProjectConfig {
  readonly slug: string;
  readonly name: string;
  readonly type: ProjectType;
  readonly repoUrl: string;
  readonly path?: string;
  readonly homepage?: string;
  readonly license?: string;
  readonly summary: string;
  readonly changelogFile?: string;
  readonly docsDir?: string;
  readonly storeLinks?: readonly StoreLink[];
  readonly details?: ProjectDetails;
  readonly legal?: LegalData;
}

export interface SiteMetaConfig {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly base?: string;
  readonly repoUrl?: string;
}

export interface SiteConfig {
  readonly site: SiteMetaConfig;
  readonly projects: readonly ProjectConfig[];
}

export interface ListStats {
  readonly count: number;
  readonly network?: number;
  readonly cosmetic?: number;
  readonly version?: string;
  readonly lastModified?: string;
  readonly expires?: string;
}

export interface HistoryEntry {
  readonly name: string;
  readonly date?: string;
  readonly url: string;
}

export interface FileTreeEntry {
  readonly name: string;
  readonly isDir: boolean;
  readonly truncated?: boolean;
  readonly children?: readonly FileTreeEntry[];
}

export type ProjectPageKind =
  | 'overview'
  | 'subscribe'
  | 'stats'
  | 'license'
  | 'privacy'
  | 'terms'
  | 'source'
  | 'support'
  | 'readme-section'
  | 'changelog';

export interface ProjectPage {
  readonly projectSlug: string;
  /** Empty string for overview; otherwise path without leading/trailing slash, e.g. "privacy". */
  readonly slug: string;
  readonly segments: readonly string[];
  readonly href: string;
  readonly title: string;
  readonly label: string;
  readonly description: string;
  readonly order: number;
  readonly kind: ProjectPageKind;
  readonly markdown: string;
  readonly lastUpdated?: string;
  readonly editUrl?: string;
}

export interface PreparedProject {
  readonly config: ProjectConfig;
  readonly slug: string;
  readonly name: string;
  readonly type: ProjectType;
  readonly summary: string;
  readonly href: string;
  readonly license?: string;
  readonly licenseFileText?: string;
  readonly lists: readonly DataList[];
  readonly measuredLists: readonly { readonly list: DataList; readonly stats: ListStats }[];
  readonly stats: readonly DataStat[];
  readonly trackedFiles: readonly string[];
  readonly fileTree: readonly FileTreeEntry[];
  readonly pages: readonly ProjectPage[];
  readonly history: readonly HistoryEntry[];
  readonly updated?: string;
  readonly needsReview: readonly string[];
}

export interface SiteCatalog {
  readonly config: SiteConfig;
  readonly projects: readonly PreparedProject[];
  readonly totalPages: number;
  readonly totalReleases: number;
  readonly siteLastUpdated?: string;
  readonly siteEditUrl?: string;
}
