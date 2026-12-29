'use client';

import type { SidebarProps } from '@chirag127/oriz-core';
import { OrizPageFrame, type OrizFooterProps } from '@chirag127/oriz-react';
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
  readonly footer: Omit<OrizFooterProps, 'linkComponent'>;
  readonly brandName: string;
  readonly brandIcon: ReactNode;
  readonly children: ReactNode;
}

/** Builds the sidebar: site pages first, then one collapsible group per project (the active one opens). */
export function buildNav(projects: readonly NavProject[]): SidebarProps {
  return {
    label: 'Datasets',
    items: [
      { label: 'Home', href: '/' },
      { label: `All projects (${projects.length})`, href: '/projects/' },
      { label: 'Compare projects', href: '/compare/' },
      { label: 'Changelog', href: '/changelog/' },
    ],
    groups: projects.map((project) => ({
      label: project.name,
      collapsible: true,
      items: project.pages.map((page) => ({ label: page.title, href: page.href })),
    })),
  };
}

/** Client wrapper around the oriz-kit shell: reads the current path and passes next/link. */
export function Shell({ projects, footer, brandName, brandIcon, children }: ShellProps) {
  const pathname = usePathname() ?? '/';
  const nav = useMemo(() => buildNav(projects), [projects]);
  return (
    <OrizPageFrame
      header={{
        name: brandName,
        homeHref: '/',
        brandIcon,
        search: { bundlePath: '/pagefind/', placeholder: 'Search datasets and pages...' },
      }}
      sidebar={nav}
      currentPath={pathname}
      linkComponent={Link}
      footer={footer}
    >
      {children}
    </OrizPageFrame>
  );
}
