import { buildSitemap } from '@chirag127/oriz-seo';
import type { MetadataRoute } from 'next';
import { allSiteUrls, loadSiteCatalog } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const catalog = loadSiteCatalog();
  return buildSitemap(allSiteUrls(catalog), { baseUrl: catalog.config.site.url });
}
