import { buildRobots } from '@chirag127/oriz-seo';
import type { MetadataRoute } from 'next';
import { loadSiteCatalog } from '@/lib/content';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return buildRobots({ baseUrl: loadSiteCatalog().config.site.url });
}
