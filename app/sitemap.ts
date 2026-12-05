import type { MetadataRoute } from 'next';
import { getAllSeoSlugs } from '@/lib/seo-routes';
import { SEO_ARTICLES } from '@/lib/articles';
import { SITE_URL } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const lastModified = new Date();

  const localRoutes: MetadataRoute.Sitemap = getAllSeoSlugs().map((slug) => ({
    url: `${baseUrl}/sewa-mobil/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: slug.includes('-') && !slug.endsWith('-sidoarjo') ? 0.7 : 0.85,
  }));

  const articleRoutes: MetadataRoute.Sitemap = SEO_ARTICLES.map((article) => ({
    url: `${baseUrl}/artikel/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...articleRoutes,
    ...localRoutes,
  ];
}
