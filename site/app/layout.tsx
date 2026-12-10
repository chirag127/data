import { themeInitScript } from '@chirag127/layout';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Shell } from '@/components/shell';
import { loadSiteCatalog } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = pageMetadata({});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground"
    aria-hidden="true"
  >
    DATA
  </span>
);

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const catalog = loadSiteCatalog();
  const projects = catalog.projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    pages: project.pages.map((page) => ({ title: page.label, href: page.href })),
  }));
  const repoUrl = catalog.config.site.repoUrl ?? 'https://github.com/chirag127/data';
  const year = new Date().getFullYear();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <RootProvider theme={{ enabled: false }} search={{ enabled: false }}>
          <Shell
            projects={projects}
            brandName={catalog.config.site.title}
            brandIcon={BRAND_ICON}
            footer={{
              brandName: catalog.config.site.title,
              tagline: catalog.config.site.description,
              columns: [
                {
                  title: 'Site',
                  items: [
                    { title: 'All projects', href: '/projects/' },
                    { title: 'Compare projects', href: '/compare/' },
                    { title: 'Changelog', href: '/changelog/' },
                  ],
                },
                {
                  title: 'More',
                  items: [
                    { title: 'Source code (MIT)', href: repoUrl },
                    { title: 'Report a problem', href: `${repoUrl}/issues` },
                    { title: 'Oriz home', href: 'https://oriz.in/' },
                  ],
                },
              ],
              bottom: `© ${year} Chirag Singhal. Data licenses are listed on each project page.`,
            }}
          >
            {children}
          </Shell>
        </RootProvider>
      </body>
    </html>
  );
}
