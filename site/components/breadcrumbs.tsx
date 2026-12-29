'use client';

import { type NavItem, OrizBreadcrumbs } from '@chirag127/oriz-react';
import Link from 'next/link';

export function Breadcrumbs({ items }: { readonly items: readonly NavItem[] }) {
  return <OrizBreadcrumbs items={items} linkComponent={Link} />;
}
