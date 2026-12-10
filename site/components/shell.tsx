'use client';

import { SiteShell as KitShell, type SiteFooterProps, type SiteNav } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type ReactNode, useMemo } from 'react';

export interface NavProject {
  readonly slug: string;
  readonly name: string;
  readonly pages: readonly { readonly title: string; readonly href: string }[];
}

interface ShellProps {
  readonly projects: readonly NavProject[];
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly brandName: string;
  readonly brandIcon: ReactNode;
  readonly children: ReactNode;
}

/** Builds the sidebar: site pages first, then one collapsible group per project (the active one opens). */
export function buildNav(projects: readonly NavProject[]): SiteNav {
  return {
    label: 'Datasets',
    items: [
      { title: 'Home', href: '/' },
      { title: 'All projects', href: '/projects/', badge: String(projects.length) },
      { title: 'Compare projects', href: '/compare/' },
      { title: 'Changelog', href: '/changelog/' },
    ],
    groups: projects.map((project) => ({
      title: project.name,
      items: project.pages.map((page) => ({ title: page.title, href: page.href })),
    })),
  };
}

/** Client wrapper around the oriz-kit shell: reads the current path and passes next/link. */
export function Shell({ projects, footer, brandName, brandIcon, children }: ShellProps) {
  const pathname = usePathname() ?? '/';
  const nav = useMemo(() => buildNav(projects), [projects]);
  return (
    <KitShell
      brand={{ name: brandName, href: '/', icon: brandIcon }}
      nav={nav}
      currentPath={pathname}
      linkComponent={Link}
      footer={footer}
      search={{ placeholder: 'Search datasets and pages...' }}
      mainClassName="block"
    >
      {children}
    </KitShell>
  );
}
