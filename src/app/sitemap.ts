import { MetadataRoute } from 'next';
import { getBlogPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/site';

const STATIC_LAST_MODIFIED = new Date('2026-12-09');

const BILINGUAL_PAIRS: Array<[esPath: string, enPath: string]> = [
  ['/', '/en'],
  ['/desarrollo-software', '/en/desarrollo-software'],
  ['/automatizacion', '/en/automatizacion'],
  ['/privacidad', '/en/privacidad'],
  ['/terminos', '/en/terminos'],
];

const MONOLINGUAL_ROUTES = ['/blog', '/blog/autor/edixon-serrano'];

export default function sitemap(): MetadataRoute.Sitemap {
  const bilingualRoutes: MetadataRoute.Sitemap = BILINGUAL_PAIRS.flatMap(([esPath, enPath]) => {
    const languages = {
      es: absoluteUrl(esPath),
      en: absoluteUrl(enPath),
    };

    return [
      {
        url: absoluteUrl(esPath),
        lastModified: STATIC_LAST_MODIFIED,
        alternates: { languages },
      },
      {
        url: absoluteUrl(enPath),
        lastModified: STATIC_LAST_MODIFIED,
        alternates: { languages },
      },
    ];
  });

  const monolingualRoutes: MetadataRoute.Sitemap = MONOLINGUAL_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    lastModified: STATIC_LAST_MODIFIED,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getBlogPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.lastUpdated || post.date),
  }));

  return [...bilingualRoutes, ...monolingualRoutes, ...blogRoutes];
}
