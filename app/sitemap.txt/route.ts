import { NextResponse } from 'next/server';
import { getAllSeoSlugs } from '@/lib/seo-routes';
import { SEO_ARTICLES } from '@/lib/articles';
import { SITE_URL } from '@/lib/site-url';

export async function GET() {
  const baseUrl = SITE_URL;

  const urls: string[] = [
    `${baseUrl}/`,
    ...SEO_ARTICLES.map((article) => `${baseUrl}/artikel/${article.slug}`),
    ...getAllSeoSlugs().map((slug) => `${baseUrl}/sewa-mobil/${slug}`),
  ];

  return new NextResponse(urls.join('\n') + '\n', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
