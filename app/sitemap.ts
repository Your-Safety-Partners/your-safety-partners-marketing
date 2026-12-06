import { MetadataRoute } from 'next';
import { PageDocument } from '#prismicio-types.js';
import { createClient } from '@/prismicio';
import { getIndustryDocuments, getIndustryPath } from '@/lib/industry';
import {
  getResourceDocuments,
  getResourcePath,
  RESOURCES_PATH,
} from '@/lib/resources';
import { MODULE_SITEMAP_PATHS } from '@/lib/module-routes';
import { SITE_URL } from '@/lib/seo-metadata';

// Always use the canonical production domain (with www) for sitemap URLs.
const baseUrl = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const client = createClient();

  // 1. Static/Base routes
  const routes = [
    '',
    '/contact',
    '/book-a-demo',
    '/features',
    '/about-us',
    '/privacy-policy',
    RESOURCES_PATH,
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // 2. Prismic Pages
  let prismicPages: PageDocument[] = [];
  try {
    prismicPages = await client.getAllByType('page');
  } catch (e) {
    console.error('Sitemap Prismic Error:', e);
  }
  const prismicRoutes = prismicPages.map((page) => ({
    url: `${baseUrl}/${page.uid}`,
    lastModified: new Date(page.last_publication_date),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // 3. Industry pages
  let industryRoutes: MetadataRoute.Sitemap = [];
  try {
    const industries = await getIndustryDocuments();
    industryRoutes = industries.map((industry) => ({
      url: `${baseUrl}${getIndustryPath(industry.uid)}`,
      lastModified: new Date(industry.last_publication_date),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));
  } catch (e) {
    console.error('Sitemap industry error:', e);
  }

  // 4. Resource articles
  let resourceRoutes: MetadataRoute.Sitemap = [];
  try {
    const resources = await getResourceDocuments();
    resourceRoutes = resources.map((resource) => ({
      url: `${baseUrl}${getResourcePath(resource.uid)}`,
      lastModified: new Date(resource.last_publication_date),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (e) {
    console.error('Sitemap resource error:', e);
  }

  const moduleRoutes = MODULE_SITEMAP_PATHS.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...routes,
    ...prismicRoutes,
    ...moduleRoutes,
    ...industryRoutes,
    ...resourceRoutes,
  ];
}
