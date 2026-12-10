import {
  type LegalData,
  NEEDS_REVIEW,
  type ProjectConfig,
  type ProjectType,
  type Reviewable,
  TYPE_LABELS,
} from './types';

const REVIEW_BODY =
  'This section has not been checked against the code yet. Do not rely on it until it is reviewed.';
const REVIEW_CELL = 'Needs review (not checked yet)';
const DEFAULT_LICENSE = 'MIT';

const PRODUCT_NOUN: Record<ProjectType, string> = {
  extension: 'the extension',
  userscript: 'the userscript',
  cli: 'the tool',
  library: 'the library',
  plugin: 'the plugin',
  webapp: 'the web app',
  android: 'the app',
  data: 'the list',
};

const DELETE_ACTION: Record<ProjectType, string> = {
  extension: 'remove the extension from your browser, or clear its data in the browser settings',
  userscript: 'remove the userscript from your userscript manager, or clear its stored values there',
  cli: 'delete the files listed above',
  library: 'delete the data listed above from the program that uses the library',
  plugin: 'remove the plugin and delete the files listed above',
  webapp: 'clear the site data for this site in your browser settings',
  android: "clear the app's storage in Android settings, or uninstall the app",
  data: 'remove the list from the tool you subscribed with',
};

const FIELD_ORDER = ['dataCollected', 'dataStored', 'dataSent', 'retention', 'permissions'] as const;

export function escapeMd(text: string): string {
  return text.replace(/[\\`*_[\]<>#|{}]/g, (char) => {
    if (char === '<') return '&lt;';
    if (char === '>') return '&gt;';
    return `\\${char}`;
  });
}

export function mdLink(label: string, url: string): string {
  return `[${escapeMd(label)}](${url.replace(/[()\s]/g, encodeURIComponent)})`;
}

export function mdTable(headers: readonly string[], rows: readonly (readonly string[])[]): string {
  const line = (cells: readonly string[]) => `| ${cells.map((cell) => escapeMd(cell)).join(' | ')} |`;
  return [line(headers), `| ${headers.map(() => '---').join(' | ')} |`, ...rows.map(line)].join('\n');
}

export function markedNeedsReview(value: unknown): boolean {
  return typeof value === 'string' && value.trim().toLowerCase() === NEEDS_REVIEW;
}

type ListState = 'review' | 'none' | 'some';

function listState<T>(value: Reviewable<readonly T[]>): ListState {
  if (!Array.isArray(value)) return 'review';
  return value.length === 0 ? 'none' : 'some';
}

export interface LegalSection {
  readonly heading: string;
  readonly body: string;
  readonly review: boolean;
}

export interface LegalDocument {
  readonly lastUpdated: string;
  readonly pendingSections: readonly string[];
  readonly kind: 'policy' | 'terms';
  readonly sections: readonly LegalSection[];
  readonly markdown: string;
}

function reviewQuote(body = REVIEW_BODY): string {
  return `> **Needs review:** ${body}`;
}

export function contactUrl(project: ProjectConfig): string {
  return project.legal?.contact ?? `${project.repoUrl.replace(/\/+$/, '')}/issues`;
}

function contactLink(project: ProjectConfig): string {
  const label = project.legal?.contact ? 'the project contact page' : 'the project issue tracker';
  return mdLink(label, contactUrl(project));
}

export function fieldsNeedingReview(legal: LegalData): string[] {
  const fields: string[] = [];
  for (const field of FIELD_ORDER) {
    const value: unknown = legal[field];
    if (!Array.isArray(value)) {
      if (markedNeedsReview(value)) fields.push(field);
      continue;
    }
    value.forEach((item: unknown, index) => {
      if (typeof item !== 'object' || item === null) return;
      for (const [key, cell] of Object.entries(item)) {
        if (markedNeedsReview(cell)) fields.push(`${field}[${index}].${key}`);
      }
    });
  }
  if (legal.notes !== undefined && markedNeedsReview(legal.notes)) fields.push('notes');
  return fields;
}

function listSection<T>(
  heading: string,
  value: Reviewable<readonly T[]>,
  emptyText: string,
  headers: readonly string[],
  row: (item: T) => readonly string[],
): LegalSection {
  if (!Array.isArray(value)) return { heading, body: reviewQuote(), review: true };
  if (value.length === 0) return { heading, body: emptyText, review: false };
  const rows = value.map(row);
  const table = mdTable(
    headers,
    rows.map((cells) => cells.map((cell) => (markedNeedsReview(cell) ? REVIEW_CELL : cell))),
  );
  const review = rows.some((cells) => cells.some(markedNeedsReview));
  const body = review
    ? `${table}\n\n${reviewQuote('Some entries in this table have not been checked against the code yet.')}`
    : table;
  return { heading, body, review };
}

function textSection(heading: string, value: string): LegalSection {
  return markedNeedsReview(value)
    ? { heading, body: reviewQuote(), review: true }
    : { heading, body: escapeMd(value), review: false };
}

function assemble(legal: LegalData, kind: 'policy' | 'terms', sections: LegalSection[]): LegalDocument {
  const pendingSections = sections.filter((section) => section.review).map((section) => section.heading);
  const parts: string[] = [`Last updated: ${escapeMd(legal.lastUpdated)}`];
  if (pendingSections.length > 0) {
    const what = kind === 'policy' ? 'this policy' : 'these terms';
    parts.push(
      `> **Parts of ${what} need review:** These sections have not been checked against the code yet: ${pendingSections.map(escapeMd).join('; ')}. Do not rely on them until they are reviewed.`,
    );
  }
  for (const section of sections) {
    parts.push(`## ${section.heading}`, section.body);
  }
  return {
    lastUpdated: legal.lastUpdated,
    pendingSections,
    kind,
    sections,
    markdown: `${parts.join('\n\n')}\n`,
  };
}

function dataUseSection(name: string, legal: LegalData): LegalSection {
  const heading = 'How data is used';
  const collected = listState(legal.dataCollected);
  const sent = listState(legal.dataSent);
  if (collected === 'review' || sent === 'review') return { heading, body: reviewQuote(), review: true };
  if (collected === 'none' && sent === 'none') {
    return {
      heading,
      body: `${name} does not collect or send data, so no data is sold or shared.`,
      review: false,
    };
  }
  return {
    heading,
    body: `${name} uses data only for the purposes listed in the tables on this page, and for nothing else.`,
    review: false,
  };
}

function choicesSection(project: ProjectConfig, name: string, legal: LegalData): LegalSection {
  const heading = 'Your choices and deleting data';
  const stored = listState(legal.dataStored);
  const sent = listState(legal.dataSent);
  if (stored === 'review' || sent === 'review') return { heading, body: reviewQuote(), review: true };
  if (stored === 'none' && sent === 'none') {
    return { heading, body: `There is nothing to delete. ${name} keeps no data.`, review: false };
  }
  const lines: string[] = [];
  if (stored === 'some') {
    lines.push(
      `Data that ${name} stores stays under your control. To delete it, ${DELETE_ACTION[project.type]}.`,
    );
  }
  if (sent === 'some') {
    lines.push(
      `Data that was already sent is handled by the services listed above. To ask about it, use ${contactLink(project)}.`,
    );
  }
  return { heading, body: lines.join('\n\n'), review: false };
}

function securitySection(project: ProjectConfig, name: string, legal: LegalData): LegalSection {
  const heading = 'Security';
  const collected = listState(legal.dataCollected);
  const stored = listState(legal.dataStored);
  const sent = listState(legal.dataSent);
  if (sent === 'review') return { heading, body: reviewQuote(), review: true };
  if (sent === 'some') {
    return {
      heading,
      body: `${name} sends data only to the services listed above. Once they receive it, those services protect it under their own policies. If you find a security problem in ${name}, report it at ${contactLink(project)}.`,
      review: false,
    };
  }
  if (collected === 'none' && stored === 'none') {
    return { heading, body: `${name} handles no data, so there is no data to protect.`, review: false };
  }
  return {
    heading,
    body: `${name} itself sends no data over the network. Data it keeps stays in the places listed above, protected by your device and the software that ${name} runs in.`,
    review: false,
  };
}

function childrenSection(name: string, legal: LegalData): LegalSection {
  const heading = "Children's privacy";
  const collected = listState(legal.dataCollected);
  const sent = listState(legal.dataSent);
  if (collected === 'none' && sent === 'none') {
    return { heading, body: `${name} collects no data from anyone, including children.`, review: false };
  }
  return {
    heading,
    body: `${name} is not directed at children under 13, or under 16 where local law sets that age. It does not knowingly collect personal information from children. If you think a child has shared personal information through it, contact the project and the information will be deleted.`,
    review: false,
  };
}

export function buildPrivacyDoc(project: ProjectConfig, legal: LegalData): LegalDocument {
  const name = escapeMd(project.name);
  const noun = PRODUCT_NOUN[project.type];
  const typeLabel = TYPE_LABELS[project.type].toLowerCase();

  const sections: LegalSection[] = [
    {
      heading: 'About this policy',
      body: `This policy explains what data ${name} handles, where it goes and why. ${name} is an open source ${escapeMd(typeLabel)}. It is maintained by the people who publish ${mdLink('its source repository', project.repoUrl)}. This policy is written from the project's source code and manifest, and it covers ${noun} only.`,
      review: false,
    },
    listSection(
      'What data is collected',
      legal.dataCollected,
      `None. ${name} does not collect any data.`,
      ['Data', 'Why'],
      (item) => [item.data, item.purpose],
    ),
    dataUseSection(name, legal),
    listSection(
      'Where data is stored',
      legal.dataStored,
      `None. ${name} does not store any data.`,
      ['Data', 'Where'],
      (item) => [item.data, item.location],
    ),
    listSection(
      'What data is shared, and with whom',
      legal.dataSent,
      `None. ${name} does not send or share any data.`,
      ['Data', 'Sent to', 'Why'],
      (item) => [item.data, item.recipient, item.purpose],
    ),
    textSection('How long data is kept', legal.retention),
    choicesSection(project, name, legal),
    securitySection(project, name, legal),
    listSection(
      'Permissions and why they are needed',
      legal.permissions,
      `None. ${name} asks for no special permissions.`,
      ['Permission', 'Why it is needed'],
      (item) => [item.name, item.reason],
    ),
    childrenSection(name, legal),
  ];

  if (legal.notes !== undefined && legal.notes.trim() !== '') {
    sections.push(textSection('Notes', legal.notes));
  }

  sections.push(
    {
      heading: 'Changes to this policy',
      body: 'When this policy changes, the date at the top changes too. Every change is recorded in the history of the source repository.',
      review: false,
    },
    {
      heading: 'Contact',
      body: `Questions about privacy go to ${contactLink(project)}.`,
      review: false,
    },
  );
  return assemble(legal, 'policy', sections);
}

function thirdPartySection(project: ProjectConfig, legal: LegalData): LegalSection | undefined {
  const lines: string[] = [];
  const stores = project.storeLinks ?? [];
  if (stores.length > 0) {
    lines.push(
      "When you get the software from a store, that store's own terms also apply to the download:",
      stores.map((store) => `- ${mdLink(store.label, store.url)}`).join('\n'),
    );
  }
  if (Array.isArray(legal.dataSent) && legal.dataSent.length > 0) {
    const recipients = [
      ...new Set(legal.dataSent.map((item) => item.recipient).filter((r) => !markedNeedsReview(r))),
    ];
    if (recipients.length > 0) {
      lines.push(
        'Some features send data to other services. Their own terms and privacy policies apply to that data:',
        recipients.map((recipient) => `- ${escapeMd(recipient)}`).join('\n'),
      );
    }
  }
  if (lines.length === 0) return undefined;
  return { heading: 'Stores and other services', body: lines.join('\n\n'), review: false };
}

export function buildTermsDoc(project: ProjectConfig, legal: LegalData): LegalDocument {
  const name = escapeMd(project.name);
  const repo = mdLink('the source repository', project.repoUrl);
  const license = (project.license ?? DEFAULT_LICENSE).trim();

  const licenseSection: LegalSection =
    license !== '' && !markedNeedsReview(license)
      ? {
          heading: 'License',
          body: `${name} is free and open source software under the ${escapeMd(license)} license. You may use, copy, change and share it under that license. The full license text is in ${repo}. Where these terms and the license differ, the license wins.`,
          review: false,
        }
      : {
          heading: 'License',
          body: `${reviewQuote('The license for this project has not been recorded on this page yet.')}\n\n${name} is open source software. Its license is in ${repo}, and that license sets what you may do with the code.`,
          review: true,
        };

  const sections: LegalSection[] = [
    {
      heading: 'Agreement',
      body: `These terms apply when you use ${name}. By using it, you agree to them. If you do not agree, do not use it.`,
      review: false,
    },
    licenseSection,
    {
      heading: 'Acceptable use',
      body: [
        `- Do not use ${name} to break the law or to break other people's rights.`,
        '- Do not use it to harm, harass, track or spy on other people.',
        '- Do not use it to send spam or malware, or to attack or overload any system.',
        '- Follow the terms of the websites, stores and services you use it with.',
      ].join('\n'),
      review: false,
    },
    {
      heading: 'No warranty',
      body: `${name} is provided "as is" and "as available", without warranty of any kind, express or implied. This includes any warranty of merchantability, fitness for a particular purpose and non-infringement. The authors do not promise that it is free of errors or that it will always work.`,
      review: false,
    },
    {
      heading: 'Limit of liability',
      body: `To the fullest extent the law allows, the authors and contributors are not liable for any claim, damages or other liability that comes from using ${name}, or from not being able to use it. This covers direct, indirect, incidental and consequential damages, including lost data and lost profits. Some places do not allow these limits, so some of them may not apply to you.`,
      review: false,
    },
  ];

  const thirdParty = thirdPartySection(project, legal);
  if (thirdParty) sections.push(thirdParty);

  sections.push(
    {
      heading: 'Privacy',
      body: `How ${name} handles data is described in ${mdLink('the privacy policy', `/${project.slug}/privacy/`)}.`,
      review: false,
    },
    {
      heading: 'Changes to these terms',
      body: `When these terms change, the date at the top changes too. Every change is recorded in the history of the source repository. If you keep using ${name} after a change, the new terms apply.`,
      review: false,
    },
    {
      heading: 'Contact',
      body: `Questions about these terms go to ${contactLink(project)}.`,
      review: false,
    },
  );
  return assemble(legal, 'terms', sections);
}
