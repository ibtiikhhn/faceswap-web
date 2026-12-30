import { templateCategories } from '@/content/template-categories';
import type { MetadataRoute } from 'next';
import { getPublishedPostSitemapEntries } from '@/server/cms';
import { absoluteUrl, httpUrl, publicIndexingEnabled } from '@/lib/seo';
import { japaneseLandingPages, brazilianLandingPages, localizedPath } from '@/lib/localization';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!publicIndexingEnabled()) return [];
  const posts = await getPublishedPostSitemapEntries();
  return [
    ...['/', '/face-swap', '/realistic-face-swap', '/multiple-face-swap', '/face-changer', '/custom-face-swap', '/face-edit', '/face-morph', '/examples', '/templates', '/face-swap-for-memes', '/pricing', '/blog', '/privacy', '/terms', '/refunds'].map(path => ({ url: absoluteUrl(path) })),
    ...japaneseLandingPages.map(page => ({ url: absoluteUrl(localizedPath(page, 'ja')) })),
    ...brazilianLandingPages.map(page => ({ url: absoluteUrl(localizedPath(page, 'pt-BR')) })),
    ...templateCategories.map(category => ({ url: absoluteUrl('/templates/' + category.slug) })),
    ...posts.flatMap(post => {
      const url = absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`);
      const canonical = httpUrl(post.canonicalUrl);
      if (canonical && canonical !== url) return [];
      return [{ url, lastModified: new Date(post.updatedAt) }];
    }),
  ];
}
